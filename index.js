/**
 * Discord Sync Worker - Sincroniza mensagens em tempo real
 * Gerado automaticamente pelo painel
 * 
 * Hospede em Railway, Render, ou Fly.io (grátis)
 */

const { Client, GatewayIntentBits } = require('discord.js');

// ✅ Configurações já preenchidas
const DISCORD_BOT_TOKEN = 'MTQ2Mzg4Nzc4MDgyMzE3NTMzMg.G2oDI8.9HGlJ_RI_wRQBQbpEfjAdoOPhdgQhzLb4fACpY';
const SUPABASE_URL = 'https://kogozlumqskebcuvrqmc.supabase.co';
const SUPABASE_SERVICE_KEY = 'COLE_SUA_SERVICE_ROLE_KEY_AQUI';

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once('ready', () => {
  console.log(`✅ Bot conectado como ${client.user.tag}`);
  console.log(`📡 Monitorando mensagens em tempo real...`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  const channelId = message.channel.id;
  const content = message.content;
  const authorId = message.author.id;
  const authorUsername = message.author.username;

  console.log(`💬 Mensagem em #${message.channel.name} de ${authorUsername}: ${content.substring(0, 50)}...`);

  try {
    const response = await fetch(`${SUPABASE_URL}/functions/v1/discord-webhook`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`,
      },
      body: JSON.stringify({
        event: 'MESSAGE_CREATE',
        data: {
          channel_id: channelId,
          content: content,
          author: {
            id: authorId,
            username: authorUsername,
            bot: false,
          },
        },
      }),
    });

    if (response.ok) {
      console.log(`✅ Mensagem sincronizada`);
    } else {
      console.error(`❌ Erro: ${await response.text()}`);
    }
  } catch (error) {
    console.error(`❌ Erro de conexão: ${error.message}`);
  }
});

client.on('error', (error) => {
  console.error('❌ Erro do Discord:', error);
});

client.login(DISCORD_BOT_TOKEN);
