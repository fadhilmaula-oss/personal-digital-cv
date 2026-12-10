# Personal Digital CV — Muhammad Fadhil Maula

Website Personal Digital CV yang dibangun untuk tugas mata kuliah **Manajemen Jaringan Telekomunikasi** dan dirancang sebagai portofolio web statis untuk dipublikasikan melalui GitHub dan Vercel.

Desain mengusung konsep **Editorial Slate & Signal Arc**: tipografi yang tenang dan mudah dibaca, tata letak asimetris tanpa kartu seragam, serta komponen interaktif **Alur Pemantauan Site Wilayah 3T (NOC MSS BAKTI)** yang terinspirasi langsung dari pengalaman operasional jaringan telekomunikasi.

## Teknologi yang Digunakan

- **HTML5** semantik (`header`, `nav`, `main`, `section`, `aside`, `footer`) dengan metadata SEO dasar dan Open Graph (`lang="id"`).
- **CSS3** menggunakan *custom properties* (variabel CSS untuk mode terang dan gelap), Grid, Flexbox, dan dukungan `prefers-reduced-motion`.
- **JavaScript (Vanilla)** tanpa framework dan tanpa backend untuk:
  - Toggle mode terang/gelap yang tersimpan di `localStorage`.
  - Navigasi *sticky* dengan penyorotan section aktif saat *scroll* (`IntersectionObserver`) dan menu seluler responsif.
  - Tombol **Salin email** dengan umpan balik langsung (`Email disalin`).
  - Buka/tutup rincian studi kasus proyek.
  - Tab interaktif alur pemantauan site NOC (dapat dioperasikan dengan keyboard dan klik).
- **Google Fonts**: `Newsreader` (judul) dan `Public Sans` (isi teks & antarmuka).

## Struktur Folder

```text
personal-digital-cv/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   ├── cv.pdf            # Placeholder — ganti dengan CV PDF asli
│   ├── favicon.svg
│   ├── foto.webp         # Placeholder — ganti dengan foto profil asli
│   ├── og-cover.png
│   └── projects/         # Simpan foto/screenshot proyek di sini
└── README.md
```

## Cara Menjalankan Secara Lokal

Karena seluruh halaman bersifat statis tanpa backend maupun proses *build*, proyek ini dapat langsung dijalankan dari server lokal sederhana.

**Menggunakan Python:**

```bash
python -m http.server 8080
```

Lalu buka `http://localhost:8080` di browser.

**Atau menggunakan ekstensi Live Server** di VS Code / editor sejenis dengan membuka `index.html`.

## Live Demo & Tautan

- Live Demo (Vercel): `https://TODO-isi-url-vercel-anda.vercel.app` *(placeholder — perbarui setelah deploy)*
- Repositori GitHub: [github.com/fadhilmaula-oss/personal-digital-cv](https://github.com/fadhilmaula-oss/personal-digital-cv)
- Profil GitHub: [github.com/fadhilmaula-oss](https://github.com/fadhilmaula-oss)
- Profil LinkedIn: `<!-- TODO: tambahkan tautan profil LinkedIn Anda -->`

## Daftar Bagian yang Perlu Dilengkapi (`TODO`)

Cari komentar `<!-- TODO` di dalam `index.html` untuk melengkapi data pribadi Anda sebelum dipublikasikan:

1. Ganti `assets/foto.webp` dengan foto profil asli Anda (format `.webp` disarankan).
2. Ganti `assets/cv.pdf` dengan file CV PDF asli Anda.
3. Tambahkan URL profil **LinkedIn** lengkap pada bagian Kontak di `index.html` dan `README.md` (tautan GitHub `https://github.com/fadhilmaula-oss` sudah terpasang).
4. Tambahkan gambar/screenshot proyek di `assets/projects/` serta angka hasil terukur bila ada.
5. Lengkapi 1–2 kalimat minat pribadi, riwayat SMA/SMK (opsional), pengalaman organisasi/kepanitiaan (opsional), dan tautan verifikasi sertifikat Credly (opsional).
6. Pastikan tidak ada data sensitif (nomor HP pribadi, alamat rumah lengkap, NIK, atau tanggal lahir lengkap) sebelum repositori dibuat publik.

## Keterangan Pembuatan

Website ini dibuat dengan metode **vibe coding** menggunakan **Google Antigravity**.
