// Conjunto para armazenar abas já processadas, evitando loops e respeitando a saída manual (F11).
const handledTabs = new Set();

/**
 * Verifica as configurações e aplica o modo Tela Cheia se necessário.
 * @param {number} windowId - ID da janela.
 * @param {string} url - URL atual da aba.
 * @param {number} tabId - ID da aba.
 */
function checkAndFullscreen(windowId, url, tabId) {
    if (!url) return;

    // Cria uma chave única combinando ID da aba e URL.
    const requestKey = `${tabId}|${url}`;

    // Se esta aba/URL já foi tratada nesta sessão, interrompe a execução (respeita o F11).
    if (handledTabs.has(requestKey)) {
        return;
    }

    // Recupera as configurações salvas pelo usuário.
    browser.storage.local.get({
        enableAll: false,
        targetSites: "youtube.com" // Padrão seguro
    }).then((settings) => {
        let shouldGoFullscreen = false;

        // 1. Verifica se a opção "Todos os sites" está ativada explicitamente.
        if (settings.enableAll === true) {
            shouldGoFullscreen = true;
        } else {
            // 2. Lógica de Lista de Sites:
            // Transforma o texto em lista, remove espaços e, CRUCIAL: ignora itens vazios.
            const sites = settings.targetSites.split(',')
                .map(s => s.trim())
                .filter(s => s.length > 0); 
            
            // Só entra no loop de verificação se houver sites válidos na lista.
            if (sites.length > 0) {
                if (sites.some(site => url.includes(site))) {
                    shouldGoFullscreen = true;
                }
            }
        }

        // Aplica o Tela Cheia se aprovado.
        if (shouldGoFullscreen) {
            browser.windows.get(windowId).then((winInfo) => {
                // Só aplica se a janela NÃO estiver em fullscreen.
                if (winInfo.state !== "fullscreen") {
                    setTimeout(() => {
                        browser.windows.update(windowId, { state: "fullscreen" }).then(() => {
                            // Sucesso: registra na memória para evitar repetição.
                            handledTabs.add(requestKey);
                        }).catch(() => {
                            // Erro silencioso (ex: janela fechada rápido demais).
                        });
                    }, 500); // Delay tático para carregamento do DOM.
                } else {
                    // Já estava em fullscreen: registra para não processar de novo.
                    handledTabs.add(requestKey);
                }
            });
        }
    });
}

// Limpeza de memória: Remove dados quando a aba é fechada.
browser.tabs.onRemoved.addListener((tabId) => {
    for (let key of handledTabs) {
        if (key.startsWith(`${tabId}|`)) {
            handledTabs.delete(key);
        }
    }
});

// Monitora novas janelas criadas.
browser.windows.onCreated.addListener((window) => {
    setTimeout(() => {
        browser.tabs.query({ windowId: window.id, active: true }).then((tabs) => {
            if (tabs.length > 0) checkAndFullscreen(window.id, tabs[0].url, tabs[0].id);
        });
    }, 500);
});

// Monitora navegação e F5.
browser.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    // Ao iniciar um carregamento (F5), limpamos o registro da aba.
    // Isso permite que o script reaplique o fullscreen quando terminar de carregar.
    if (changeInfo.status === 'loading') {
        const requestKey = `${tabId}|${tab.url}`;
        handledTabs.delete(requestKey);
    }

    // Carregamento completo: hora de verificar.
    if (changeInfo.status === 'complete') {
        checkAndFullscreen(tab.windowId, tab.url, tabId);
    }
});