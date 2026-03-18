const { Client, GatewayIntentBits, ActivityType } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates,
  ],
});

// Config
const TOKEN = process.env.DISCORD_TOKEN;
const VOICE_CHANNEL_ID = process.env.VOICE_CHANNEL_ID; // İsteğe bağlı: otomatik ses kanalına katılmak için

client.once('ready', async () => {
  console.log(`✅ Logged in as ${client.user.tag}`);

  // Oyun durumu: "XIAVION DEVELOPMENT AT YOUR SERVICE"
  client.user.setPresence({
    activities: [
      {
        name: 'XIAVION DEVELOPMENT AT YOUR SERVICE',
        type: ActivityType.Playing,
      },
    ],
    status: 'online',
  });

  console.log('🎮 Status set: Playing XIAVION DEVELOPMENT AT YOUR SERVICE');

  // Eğer VOICE_CHANNEL_ID varsa ses kanalına katıl ve sağırlaştır
  if (VOICE_CHANNEL_ID) {
    try {
      const { joinVoiceChannel, VoiceConnectionStatus } = require('@discordjs/voice');

      const channel = await client.channels.fetch(VOICE_CHANNEL_ID);
      if (!channel || !channel.isVoiceBased()) {
        console.error('❌ Geçersiz ses kanalı ID\'si.');
        return;
      }

      const connection = joinVoiceChannel({
        channelId: channel.id,
        guildId: channel.guild.id,
        adapterCreator: channel.guild.voiceAdapterCreator,
        selfDeaf: true,   // Sağırlaştırılmış (deafen)
        selfMute: false,  // Sessize almaz
      });

      connection.on(VoiceConnectionStatus.Ready, () => {
        console.log(`🔇 Joined voice channel: ${channel.name} (deafened)`);
      });

      connection.on('error', (err) => {
        console.error('Voice connection error:', err);
      });

    } catch (err) {
      console.error('❌ Ses kanalına katılırken hata:', err.message);
      console.log('💡 @discordjs/voice paketini yükleyin: npm install @discordjs/voice');
    }
  } else {
    console.log('ℹ️  VOICE_CHANNEL_ID ayarlanmamış. Ses kanalı özelliği devre dışı.');
    console.log('   .env dosyasına VOICE_CHANNEL_ID ekleyin.');
  }
});

// Hata yönetimi - botu çökertme
client.on('error', (err) => console.error('Client error:', err));
process.on('unhandledRejection', (err) => console.error('Unhandled rejection:', err));

client.login(TOKEN);
