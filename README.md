# Xiavion Development Discord Bot

7/24 online, ses kanalında sağırlaştırılmış halde bekleyen Discord botu.

## Kurulum

```bash
npm install
```

Ses kanalı özelliği için (opsiyonel):
```bash
npm install @discordjs/voice @discordjs/opus
```

## Yapılandırma

`.env.example` dosyasını `.env` olarak kopyalayın:
```bash
cp .env.example .env
```

`.env` dosyasını düzenleyin:
```env
DISCORD_TOKEN=your_bot_token_here
VOICE_CHANNEL_ID=your_voice_channel_id_here  # opsiyonel
```

## Discord Developer Portal

1. https://discord.com/developers/applications adresine git
2. New Application → Bot oluştur
3. Bot → Token kopyala → `.env`'e yapıştır
4. Bot → Privileged Gateway Intents → **Server Members Intent** ve **Message Content Intent** aç
5. OAuth2 → URL Generator → `bot` scope seç → izinler: `Connect`, `Speak`
6. Sunucuna davet et

## Çalıştırma

```bash
npm start
```

### 7/24 Açık Tutmak için (VPS)

```bash
npm install -g pm2
pm2 start index.js --name xiavion-bot -- -r dotenv/config
pm2 save
pm2 startup
```

## Özellikler

- ✅ Durum: `Playing XIAVION DEVELOPMENT AT YOUR SERVICE`
- 🔇 Ses kanalında sağırlaştırılmış (deafened) halde bekler
- 🔄 Hata durumunda çökmez, loglara yazar
