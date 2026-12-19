# Portfolio — Atika Maulida Fandy

Portfolio website berbasis **Svelte 5 + Vite**, dibuat dari CV `CV_ATIKA.pages`.
Konten sudah disunting agar lebih profesional dan konsisten (grammar, tense, ejaan tools,
headline, dan ringkasan karier). Tidak ada angka prestasi yang ditambahkan tanpa sumber di CV.

## Menjalankan

```bash
npm install
npm run dev
```

Buka URL yang ditampilkan Vite (biasanya `http://localhost:5173`).

## Build & deploy

```bash
npm run build
npm run preview
```

`npm run build` melakukan dua hal:
1. `vite build` → menghasilkan aset di `dist/`.
2. `node scripts/prerender.mjs` → menyisipkan HTML yang sudah dirender Svelte ke `dist/index.html`
   agar konten tetap terbaca oleh crawler tanpa JavaScript.

Folder `dist/` siap di-upload ke GitHub Pages, Netlify, atau Vercel.

### Cloudflare Pages

`wrangler.jsonc` sudah menetapkan `pages_build_output_dir: "./dist"`. Di dashboard
Cloudflare, gunakan **Build command:** `npm run build` dan biarkan **Build output directory**
diatur oleh file tersebut (bukan `build`). Jika nama proyek Pages Anda bukan `my-porto`,
ubah nilai `name` di `wrangler.jsonc` sesuai nama proyek di dashboard.

### SEO

- `index.html` berisi title, description, `robots`, dan Open Graph (termasuk `og-image.png` 1200×630).
- Untuk mengaktifkan tag `canonical`, isi `siteUrl` di `src/lib/data/profile.js` dengan URL final
  setelah deploy, lalu jalankan `npm run build` lagi.

## Mengubah konten

Semua teks ada di satu file: `src/lib/data/profile.js`.
- `summary` — intro di Hero. `aboutParagraphs` — teks About (sengaja beda dari Hero).
- `stats`, `facts` — kartu statistik dan "At a glance".
- `experience`, `competencies`, `deliverables`, `tools` — Experience & Skills.
- `education`, `email`, `phone`, `linkedin`, `cvPdf` — pendidikan, kontak, dan CV download.
- `availability` — status di Hero.

Warna, font, dan komponen tombol ada di `src/app.css` (variabel CSS di `:root`).
Gaya tiap section ada di file `.svelte` masing-masing di `src/lib/components/`.

## File CV

- `CV_Atika_Maulida_Fandy_en.txt` — versi teks polos yang sudah disunting.
- `CV_Atika_Maulida_Fandy_en.md` — versi Markdown (untuk dibaca/copy).
- `CV_Atika_Maulida_Fandy_en.html` — sumber PDF: buka di browser lalu **Print → Save as PDF**
  ke `public/CV_Atika_Maulida_Fandy_en.pdf` (A4, margin 14mm, background grafis aktif).
- `public/CV_Atika_Maulida_Fandy_en.pdf` — PDF yang ditautkan tombol **Download CV**.

## Catatan asumsi

- URL LinkedIn diasumsikan `https://www.linkedin.com/in/atikamaulida/` (di CV ditulis `In.atikamaulida`). Mohon dicek kembali.
- Nama kampus memakai nama resmi Bahasa Indonesia: `Universitas Muhammadiyah Jakarta (UMJ)`.
- Foto profil belum ada di CV, sehingga dipakai monogram **AMF**. Untuk memakai foto, tambahkan `public/profile.jpg` lalu ganti blok monogram di `Hero.svelte`.
- Bagian "Documents I own" berisi dokumen yang **memang disebut di CV**, bukan proyek rekaan. Jika punya contoh dokumen nyata (dianonimkan), bisa ditautkan dari sana.
- Tidak ada "skill meter" dengan angka: persentase sebelumnya adalah rekaan dan sudah dihapus.
