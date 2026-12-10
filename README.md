<div align="center">

<img src="./media/banner.svg" alt="Baileys Next — WibuKarbit999/baileys" width="100%" />

<br /><br />

<p>
  <a href="https://github.com/WibuKarbit999/baileys">
    <img src="https://img.shields.io/badge/version-1.0.4-00f5d4?style=for-the-badge&logo=github&logoColor=0b1026&labelColor=0f172a" alt="Version 1.0.4" />
  </a>
  <img src="https://img.shields.io/badge/WA%20Web-2.3000.1058071693-25D366?style=for-the-badge&logo=whatsapp&logoColor=white&labelColor=0f172a" alt="WA Web 2.3000.1058071693" />
  <img src="https://img.shields.io/badge/Node.js-%3E%3D20.0.0-339933?style=for-the-badge&logo=node.js&logoColor=white&labelColor=0f172a" alt="Node.js >= 20" />
  <img src="https://img.shields.io/badge/Module-Pure%20ESM-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black&labelColor=0f172a" alt="Pure ESM" />
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-a855f7?style=for-the-badge&logo=open-source-initiative&logoColor=white&labelColor=0f172a" alt="MIT License" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/Auth-node%3Asqlite%20%7C%20PG%20%7C%20MySQL%20%7C%20Mongo%20%7C%20Redis-38bdf8?style=flat-square" alt="Multi Auth" />
  <img src="https://img.shields.io/badge/Interactive-Button%20%7C%20Carousel%20%7C%20NativeFlow%20%7C%20AIRich-f472b6?style=flat-square" alt="Interactive" />
  <img src="https://img.shields.io/badge/Identity-PN%20%E2%86%94%20LID%20%E2%86%94%20%40Username-fbbf24?style=flat-square" alt="LID and Username" />
  <img src="https://img.shields.io/badge/Custom-Chat%20%26%20Group%20Theme%20%2B%20Wallpaper-c084fc?style=flat-square" alt="Chat Theme" />
  <img src="https://img.shields.io/badge/Startup-Clean%20(No%20Banner%20Spam)-22c55e?style=flat-square" alt="Clean Startup" />
</p>

<p>
  <a href="#-instalasi"><strong>📦 Instalasi</strong></a> •
  <a href="#-fitur-unggulan"><strong>✨ Fitur Unggulan</strong></a> •
  <a href="#-mulai-cepat"><strong>🚀 Mulai Cepat</strong></a> •
  <a href="#-chat--group-theme--wallpaper"><strong>🎨 Tema &amp; Wallpaper</strong></a> •
  <a href="#-messagebuilder--interaktif"><strong>🧩 MessageBuilder</strong></a> •
  <a href="#-whatsapp-username--lid"><strong>👤 Username &amp; LID</strong></a> •
  <a href="#-auth-providers"><strong>🔐 Auth Providers</strong></a>
</p>

<img src="https://user-images.githubusercontent.com/74038190/212257468-1e9a91f1-b636-4676-a213-39d67b2d5d67.gif" width="100%" alt="Rainbow Divider" />

</div>

> [!IMPORTANT]
> **`WibuKarbit999/baileys`** adalah library WhatsApp Web Multi-Device tidak resmi berbasis ekosistem **Baileys** (sinkronisasi protokol WA Web `2.3000.1058071693`, bebas banner startup, serta diperkaya helper kustom untuk Tema/Wallpaper Grup, `node:sqlite`, `MessageBuilder`, `@username`, Newsletter, dan VoIP). Library ini tidak berafiliasi dengan WhatsApp atau Meta. Gunakan secara bertanggung jawab sesuai Ketentuan Layanan WhatsApp.

---

## ✨ Fitur Unggulan

| Kategori | Status | Ringkasan Kemampuan |
| :--- | :---: | :--- |
| **🌐 WA Web Proto Terbaru** | ![Proto](https://img.shields.io/badge/2.3000.1058071693-25D366?style=flat-square) | Sinkronisasi proto WA Web terbaru (`WAProto`) dengan skrip verifikasi `verify:proto`, `verify:mex`, dan `verify:argo`. |
| **🎨 Chat & Group Theme** | ![Theme](https://img.shields.io/badge/Built--in%20Helper-f472b6?style=flat-square) | Ubah tema warna preset, tonal/minimal scheme, reset tema, hingga unggah wallpaper foto kustom (`HKDF` + MMS `chat-wallpaper-image`) langsung dari `sock`. |
| **👤 WhatsApp Username & LID** | ![LID](https://img.shields.io/badge/PN%20%7C%20LID%20%7C%20%40user-fbbf24?style=flat-square) | Dukungan penuh `@username` (`onWhatsAppUsername`, `getUsernames`, `getUsername`, `setUsername`, `validateUsername`), `participantUsername`, `remoteJidUsername`, dan pemetaan LID. |
| **🧩 MessageBuilder Terintegrasi** | ![Builder](https://img.shields.io/badge/Button%20%7C%20Carousel%20%7C%20AI-a855f7?style=flat-square) | Ekspor langsung `MessageBuilder`, `Button`, `ButtonV2`, `Carousel`, `AIRich`, `Toolkit`, Native Flow, dan Interactive Cards tanpa paket tambahan. |
| **🔐 8+ Auth Storage Backend** | ![SQLite](https://img.shields.io/badge/node%3Asqlite%20Native-38bdf8?style=flat-square) | `useNodeSqliteAuthState` (zero native build di Node ≥ 22.5/24), Multi-File, Single-File, `better-sqlite3`, PostgreSQL, MySQL, MongoDB, Redis, dan NekoDB. |
| **📢 Newsletter & Status** | ![Channel](https://img.shields.io/badge/Channel%20API-06b6d4?style=flat-square) | `sendNewsletterStatus`, `sendNewsletterStatusReaction`, `revokeNewsletterStatus`, `getNewsletterStatuses`, `getNewsletterStatusUpdates`. |
| **🎙️ VoIP & Media Modern** | ![VoIP](https://img.shields.io/badge/baileys%2Fvoip-10b981?style=flat-square) | Subpath ekspor `baileys/voip`, Audio Sticker, Scheduled Messages, Status Stickers, Link Preview Metadata, Payments, & Voice Recognition. |
| **⚡ Startup Bersih** | ![Clean](https://img.shields.io/badge/Zero%20Spam%20Banner-22c55e?style=flat-square) | Bebas banner startup pihak ketiga — output terminal bot langsung bersih sejak baris pertama. |

---

## 🏗️ Arsitektur Modul

```mermaid
flowchart LR
    A["makeWASocket(config)"] --> B["Socket Core & Communities"]
    B --> C["Auth Providers\n(node:sqlite / SQL / NoSQL / File)"]
    B --> D["Message Pipeline\n(Decode / Build / Modern / Native Flow)"]
    B --> E["Identity Layer\n(PN ↔ LID ↔ @Username)"]
    B --> F["Rich Helpers\n(Chat Theme / Wallpaper / Newsletter)"]
    B --> G["MessageBuilder\n(Button / Carousel / AIRich / Toolkit)"]
    B --> H["Media & VoIP\n(baileys/voip / Audio Sticker / Voice)"]

    style A fill:#0f172a,stroke:#00f5d4,stroke-width:2px,color:#f8fafc
    style B fill:#1e1b4b,stroke:#38bdf8,stroke-width:2px,color:#f8fafc
    style C fill:#064e3b,stroke:#34d399,stroke-width:1.5px,color:#ecfdf5
    style D fill:#4c1d95,stroke:#c084fc,stroke-width:1.5px,color:#faf5ff
    style E fill:#78350f,stroke:#fbbf24,stroke-width:1.5px,color:#fffbeb
    style F fill:#831843,stroke:#f472b6,stroke-width:1.5px,color:#fdf2f8
    style G fill:#1e3a8a,stroke:#60a5fa,stroke-width:1.5px,color:#eff6ff
    style H fill:#134e4a,stroke:#2dd4bf,stroke-width:1.5px,color:#f0fdfa
```

---

## 📦 Instalasi

> [!TIP]
> Gunakan **Node.js `>= 22.5.0`** (direkomendasikan **Node.js 24 LTS**) jika ingin memakai **`useNodeSqliteAuthState`** bawaan tanpa kompilasi `node-gyp`. Minimum runtime: **Node.js `>= 20.0.0`**.

### Install langsung sebagai `@whiskeysockets/baileys` (Drop-in Replacement)

```bash
npm install @whiskeysockets/baileys@github:WibuKarbit999/baileys
```

Atau tambahkan langsung ke `package.json`:

```json
{
  "type": "module",
  "dependencies": {
    "@whiskeysockets/baileys": "github:WibuKarbit999/baileys"
  }
}
```

### Atau install sebagai paket `baileys`

```bash
npm install github:WibuKarbit999/baileys
```

---

## 🚀 Mulai Cepat

Contoh koneksi lengkap dengan **Native `node:sqlite`** (1 file `.db`, atomic WAL, bebas ribuan file JSON) + Pairing Code / QR:

```js
import makeWASocket, {
  DisconnectReason,
  fetchLatestBaileysVersion,
  makeCacheableSignalKeyStore,
  useNodeSqliteAuthState
} from '@whiskeysockets/baileys'
import pino from 'pino'

const logger = pino({ level: 'silent' })

async function startBot() {
  // Zero-dependency SQLite bawaan Node.js (>= 22.5 / 24+)
  const { state, saveCreds } = await useNodeSqliteAuthState({
    dbPath: './session/session.db',
    session: 'main'
  })

  const { version } = await fetchLatestBaileysVersion()

  const sock = makeWASocket({
    version,
    logger,
    auth: {
      creds: state.creds,
      keys: makeCacheableSignalKeyStore(state.keys, logger)
    },
    browser: ['Android', 'Chrome', '13.0.0'],
    markOnlineOnConnect: true
  })

  sock.ev.on('creds.update', saveCreds)

  sock.ev.on('connection.update', ({ connection, lastDisconnect, qr }) => {
    if (qr) console.log('Scan QR atau gunakan sock.requestPairingCode(nomor)')
    if (connection === 'open') console.log('✅ Terhubung ke WhatsApp!')
    if (connection === 'close') {
      const code = lastDisconnect?.error?.output?.statusCode
      if (code !== DisconnectReason.loggedOut) startBot()
    }
  })

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    if (type !== 'notify') return
    for (const msg of messages) {
      if (!msg.message || msg.key.fromMe) continue
      const text = msg.message.conversation || msg.message.extendedTextMessage?.text || ''
      if (text === '.ping') {
        await sock.sendMessage(msg.key.remoteJid, { text: '🏓 Pong!' }, { quoted: msg })
      }
    }
  })
}

startBot()
```

---

## 🎨 Chat & Group Theme + Wallpaper

Helper tema & wallpaper sudah terpasang otomatis di setiap instance `sock` — mendukung warna solid, preset resmi WhatsApp, foto wallpaper kustom (otomatis terenkripsi `HKDF` & diunggah via MMS `chat-wallpaper-image`), serta reset ke bawaan:

```js
import fs from 'node:fs'
import { CHAT_THEME_COLORS, CHAT_THEME_PRESETS } from '@whiskeysockets/baileys'

// 1. Ganti tema grup dengan preset resmi
await sock.setGroupTheme(groupJid, {
  colorSchemeId: CHAT_THEME_COLORS.TyrianPurple
})

// 2. Ganti wallpaper grup dengan warna solid (hex)
await sock.setGroupWallpaper(groupJid, {
  solidColor: { light: '#ff69b4', dark: '#2b1025', isDoodleEnabled: true }
})

// 3. Ganti wallpaper grup dengan gambar kustom (Buffer / path / URL)
await sock.setGroupWallpaper(groupJid, {
  image: fs.readFileSync('./wallpaper.jpg'),
  dimLevel: 0
})

// 4. Reset tema ke bawaan WhatsApp
await sock.clearGroupTheme(groupJid)
```

<details>
<summary><strong>🌈 Lihat daftar lengkap helper & konstanta Tema/Wallpaper</strong></summary>

- **Method di `sock`**: `setChatTheme`, `setGroupTheme`, `setChatWallpaper`, `setGroupWallpaper`, `clearChatTheme`, `clearGroupTheme`, `downloadChatWallpaper`
- **Konstanta Ekspor**: `CHAT_THEME_COLORS`, `CHAT_THEME_COLOR_PRESETS`, `CHAT_THEME_PRESETS`, `CHAT_ANIMATED_WALLPAPER_PRESETS`, `SOLID_WALLPAPER_PALETTE`, `CHAT_WALLPAPER_KEYS`, `CHAT_WALLPAPER_MEDIA_TYPE`

</details>

---

## 🧩 MessageBuilder & Interaktif

`MessageBuilder`, `Button`, `ButtonV2`, `Carousel`, `AIRich`, dan `Toolkit` sudah terintegrasi langsung tanpa perlu instalasi library tambahan:

```js
import { Button, Carousel, AIRich, MessageBuilder } from '@whiskeysockets/baileys'

// Kirim pesan tombol interaktif modern
await sock.sendMessage(jid, {
  text: 'Pilih menu di bawah:',
  footer: 'Powered by Baileys Next',
  interactiveButtons: [
    { name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: '⚡ Status', id: '.ping' }) },
    { name: 'cta_url', buttonParamsJson: JSON.stringify({ display_text: '🌐 GitHub', url: 'https://github.com/WibuKarbit999/baileys' }) }
  ]
})
```

---

## 👤 WhatsApp Username & LID

Library ini mendukung identitas modern WhatsApp (**Phone Number**, **LID**, dan **`@username`**) secara penuh:

```js
import { validateUsername, displayUsername } from '@whiskeysockets/baileys'

// Validasi format username lokal
const check = validateUsername('@wibukarbit')
// => { isValid: true }

// Lookup JID (@lid / PN) dari @username
const found = await sock.onWhatsAppUsername('wibukarbit')
// => [{ jid: '130017870778401@lid', exists: true }]

// Ambil username dari daftar JID
const names = await sock.getUsernames('130017870778401@lid')
// => [{ jid: '130017870778401@lid', username: 'wibukarbit' }]

// Metadata pesan masuk otomatis membawa username bila tersedia dari WA:
// msg.key.participantUsername | msg.key.remoteJidUsername
// groupMetadata.participants[i].username
```

---

## 🔐 Auth Providers

Pilih backend penyimpanan sesi sesuai kebutuhan skala botmu:

| Provider | Ekspor | Keterangan |
| :--- | :--- | :--- |
| **Native `node:sqlite`** | `useNodeSqliteAuthState` | **Rekomendasi Utama** — Zero native build (`node-gyp` free) di Node ≥ 22.5, dukung multi-sesi dalam 1 `.db`. |
| **Multi-File JSON** | `useMultiFileAuthState` | Standar Baileys (banyak file JSON per folder). |
| **Single-File JSON** | `useSingleFileAuthState` | Satu file JSON sederhana untuk proyek kecil. |
| **SQLite (`better-sqlite3`)** | `useSqliteAuthState` | SQLite performa tinggi untuk Node 20+. |
| **PostgreSQL / MySQL** | `usePostgresAuthState` / `useMySQLAuthState` | Cocok untuk bot skala besar & cluster. |
| **MongoDB / Redis / NekoDB** | `useMongoAuthState` / `useRedisAuthState` / `useNekoDBAuth` | Penyimpanan terdistribusi / NoSQL. |

---

## 🛠️ Skrip Pengembangan & Verifikasi

```bash
npm test                 # Jalankan seluruh unit test bawaan
npm run lint:boundaries  # Cek batas arsitektur modul (dependency-cruiser)
npm run verify:proto     # Verifikasi skema WAProto terhadap bundle WA Web
npm run verify:mex       # Verifikasi query MEX (termasuk username)
npm run update:version   # Perbarui default versi WA Web
npm run proto:update     # Sinkronisasi & verifikasi WAProto end-to-end
```

---

## 📄 Kredit & Lisensi

Dirilis di bawah lisensi "MIT" (LICENSE).

- Merupakan pengembangan lanjutan dari Elaina Baileys, yang dibangun di atas ekosistem Baileys ("@whiskeysockets/baileys"). Hak cipta, pemberitahuan lisensi, dan atribusi dari proyek upstream tetap dipertahankan sesuai ketentuan pada "LICENSE" (LICENSE) dan "NOTICE.md" (NOTICE.md).
- Dokumentasi fitur eksperimental WhatsApp Web tersedia di "EXPERIMENTAL.md" (EXPERIMENTAL.md).

<div align="center"><img src="https://user-images.githubusercontent.com/74038190/212257468-1e9a91f1-b636-4676-a213-39d67b2d5d67.gif" width="100%" alt="Rainbow Divider" /><sub>Developed and maintained with ❤️ by <a href="https://github.com/WibuKarbit999"><strong>WibuKarbit999</strong></a></sub>

</div>
