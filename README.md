# Finblossom Portal — "Select Your Project"

Portal utama untuk **https://www.finblossom.id/** dengan konsep interaktif ala *"Select Your Character"* untuk mengarahkan pengunjung ke 3 lini produk & jasa Finblossom:

1. **Kiri (`SLOT 01`)**: **NFC & Smart Tap** — Kartu NFC Google Review & ekosistem tap
2. **Tengah / Utama (`SLOT 02 ★`)**: **Website & Aplikasi** — Layanan utama pembuatan website & aplikasi
3. **Kanan (`SLOT 03`)**: **Satset Wedding** — Undangan pernikahan digital (`https://satset-wedding.finblossom.id/`)

## Cara Mengubah URL Subdomain & Teks

Buka file [`config.js`](./config.js) dan ubah properti `url` pada masing-masing item di dalam `projects`:

```js
url: "https://nfc.finblossom.id/",            // Subdomain produk NFC
url: "https://web.finblossom.id/",            // Subdomain jasa website & aplikasi
url: "https://satset-wedding.finblossom.id/", // Subdomain Satset Wedding
```

## Deploy

Proyek ini adalah static web murni (`HTML`, `CSS`, `JS`) tanpa proses build yang rumit. Anda bisa langsung upload seluruh isi folder ini ke:
- **Netlify** (drag & drop atau hubungkan repo Git)
- **Cloudflare Pages / Vercel**
- **cPanel / Shared Hosting** (`public_html/`)
