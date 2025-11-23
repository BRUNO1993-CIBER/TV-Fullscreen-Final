# Auto Fullscreen (Firefox Extension)

Uma extensão configurável para Firefox que força o modo **Tela Cheia (Fullscreen)** automaticamente nos sites que você escolher, ou em toda a sua navegação.

Desenvolvida para WebApps, Painéis de Monitoramento (Dashboards), Traders (TradingView), Quiosques ou apenas para quem gosta de imersão total.

## 🚀 Funcionalidades

- **Configuração Flexível:** Defina exatamente quais sites devem entrar em tela cheia (ex: `youtube.com`, `tradingview.com`).
- **Modo Global:** Opção para ativar o Fullscreen em **todos** os sites automaticamente.
- **Interface Dark Mode:** Painel de configurações moderno e agradável (estilo VS Code).
- **Respeita o Usuário:** Se você apertar `F11` para sair, a extensão não força o retorno até que a página seja recarregada.
- **Reativação no F5:** Se você atualizar a página, o Fullscreen é reaplicado automaticamente.
- **Filtro Inteligente:** O sistema ignora espaços extras e vírgulas erradas na configuração.

## 📦 Instalação e Uso

Você tem duas opções para utilizar esta extensão. Escolha a que melhor se adapta ao seu caso:

### Opção 1: Firefox Add-ons Store (Busca Manual)
A extensão é publicada na loja oficial da Mozilla.
> ⚠️ **Nota:** O usuário é responsável por acessar a [Firefox Add-ons Store](https://addons.mozilla.org/) e pesquisar pelo nome da extensão para realizar a instalação segura e atualizada.

### Opção 2: Instalação Manual (Gerar ZIP / Código Fonte)
Se você prefere baixar este repositório e rodar a extensão localmente, siga estes passos exatos para "compilar" e rodar:

1. **Baixe os arquivos** deste repositório.
2. **Crie o pacote (ZIP):**
   - Selecione **apenas** os arquivos essenciais: `manifest.json`, `background.js`, `options.html`, `options.js` e `icon.png`.
   - Clique com o botão direito > **Enviar para** > **Pasta compactada (ZIP)**.
   - *Atenção: Não zipe a pasta inteira, zipe apenas os arquivos selecionados.*
3. **Carregue no Firefox:**
   - Digite `about:debugging` na barra de endereços.
   - Clique em **Este Firefox** > **Carregar extensão temporária**.
   - Selecione o arquivo `.zip` que você acabou de criar.

## ⚙️ Como Configurar

1. Acesse as configurações da extensão (via `about:addons` ou clicando no ícone da extensão).
2. **Para sites específicos:** Digite os domínios separados por vírgula no campo de texto.
   - Exemplo: `youtube.com, google.com, tradingview.com`
3. **Para tudo:** Marque a caixa "Ativar em TODOS os sites".
4. Clique em **SALVAR CONFIGURAÇÕES**.

## 🛠 Tecnologias

- **Core:** JavaScript (Vanilla JS) otimizado.
- **Interface:** HTML5 + CSS3 (Dark Theme Clean).
- **API:** WebExtensions (Manifest V2).
- **Compatibilidade testada:** Firefox Desktop, WebApps (Linux Mint/Chrome OS).

---

<p align="center">
  Desenvolvido por <strong>BRUNO1993-CIBER</strong>
</p>