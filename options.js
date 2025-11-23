// Salva as opções no armazenamento do navegador
function saveOptions() {
    const enableAll = document.querySelector("#enableAll").checked;
    const targetSites = document.querySelector("#targetSites").value;

    browser.storage.local.set({
        enableAll: enableAll,
        targetSites: targetSites
    }).then(() => {
        // Feedback visual (Animação do texto verde)
        const status = document.querySelector("#status");
        status.style.opacity = "1";
        
        setTimeout(() => {
            status.style.opacity = "0";
        }, 2000);
    });
}

// Restaura as opções salvas quando abre a tela
function restoreOptions() {
    browser.storage.local.get({
        enableAll: false,
        targetSites: "youtube.com"
    }).then((res) => {
        document.querySelector("#enableAll").checked = res.enableAll;
        document.querySelector("#targetSites").value = res.targetSites;
    });
}

// Event Listeners (Isso faz o clique funcionar)
document.addEventListener("DOMContentLoaded", restoreOptions);
document.querySelector("#save").addEventListener("click", saveOptions);