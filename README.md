# Bot Base para Chat da Twitch (JavaScript)

![Node.js](https://img.shields.io/badge/Node.js-18.x-green?logo=nodedotjs)
![tmi.js](https://img.shields.io/badge/tmi.js-v1.8.5-9146FF?logo=twitch)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

Uma estrutura inicial para criar um bot de chat para a Twitch, utilizando Node.js e a biblioteca `tmi.js`. Este bot se conecta a um canal específico e responde a comandos simples no chat.

## ✨ Features

-   **Conexão Simples:** Configuração fácil para se conectar a qualquer canal da Twitch.
-   **Comandos Básicos:** Inclui exemplos de comandos simples como `!hello` e `!dice` (rolar um dado).
-   **Gerenciamento de Credenciais:** Utiliza um arquivo `.env` para manter o nome de usuário e o token OAuth seguros.
-   **Logs de Conexão:** Informa no console quando a conexão é estabelecida com sucesso.

## 📦 Instalação e Configuração

1.  **Clone o repositório e instale as dependências:**
    ```bash
    git clone <URL_DO_SEU_REPOSITORIO>
    cd bot-twitch-base-js
    npm install
    ```

2.  **Configure suas credenciais da Twitch:**
    -   Crie um arquivo `.env` na raiz do projeto.
    -   Preencha as seguintes variáveis:
        ```
        TWITCH_USERNAME=nome_da_conta_bot
        TWITCH_OAUTH_TOKEN=oauth:xxxxxxxxxxxxxxxxx
        TWITCH_CHANNEL=#nomedocanal_para_entrar
        ```
    -   **Para obter o `TWITCH_OAUTH_TOKEN`:** Visite [https://twitchapps.com/tmi/](https://twitchapps.com/tmi/), faça login com a conta do bot e copie o token gerado.

## ▶️ Como Executar

Use `node .` para iniciar o bot.

```bash
node index.js