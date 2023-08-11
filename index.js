// Carrega as variáveis de ambiente do arquivo .env
require('dotenv').config();

const tmi = require('tmi.js');

// --- Configuração do Cliente TMI.js ---
const client = new tmi.Client({
    options: { debug: true }, // Ativa o log de debug no console
    identity: {
        username: process.env.TWITCH_USERNAME,
        password: process.env.TWITCH_OAUTH_TOKEN
    },
    channels: [ process.env.TWITCH_CHANNEL ]
});

// Conecta o cliente ao chat da Twitch
client.connect().catch(console.error);

// --- Manipulador de Eventos ---

// Evento 'message': disparado para cada mensagem no chat
client.on('message', (channel, tags, message, self) => {
    // Ignora as próprias mensagens do bot para evitar loops
    if (self) return;

    // 'tags' contém informações sobre o usuário (display-name, etc.)
    const displayName = tags['display-name'];

    // Responde a uma mensagem simples
    if (message.toLowerCase() === '!hello') {
        client.say(channel, `Olá, ${displayName}! Eu estou funcionando.`);
    }

    // Responde a um comando com lógica
    if (message.toLowerCase() === '!dice') {
        const num = Math.ceil(Math.random() * 6);
        client.say(channel, `${displayName} rolou um dado e tirou: ${num}`);
    }
});

// Evento 'connected': disparado quando o bot se conecta com sucesso
client.on('connected', (address, port) => {
    console.log(`-------------------------------------------`);
    console.log(`✅ Bot conectado com sucesso a ${address}:${port}`);
    console.log(`Observando o canal: ${process.env.TWITCH_CHANNEL}`);
    console.log(`-------------------------------------------`);
});