# Personal Digital CV — Muhammad Fadhil Maula

Website CV pribadi yang dibuat untuk tugas mata kuliah **Manajemen Jaringan Telekomunikasi** (Politeknik Negeri Semarang) dengan metode **Vibe Coding**, yaitu pengembangan aplikasi dengan bantuan AI Coding Agent.

- **Website:** https://cvfadhilmaula.vercel.app
- **Repository:** https://github.com/fadhilmaula-oss/personal-digital-cv

## Tentang proyek

Website ini memperkenalkan saya sebagai mahasiswa Sarjana Terapan Teknik Telekomunikasi dengan pengalaman magang sebagai Network Operations Center (NOC) pada proyek MSS BAKTI. Konsep visualnya mengambil motif sinyal dan gelombang radio dari dunia telekomunikasi, dengan tema gelap sebagai tampilan awal dan mode terang sebagai pilihan.

## Isi website

Profil, Tentang Saya, Pendidikan, Pengalaman (lengkap dengan alur pemantauan site 3T), Proyek Kampus, Keahlian, Sertifikat (dengan pratinjau foto), dan Kontak.

## Fitur dan interaksi

- Mode gelap sebagai tampilan awal, dengan tombol ganti tema (pilihan tersimpan di browser)
- Navigasi sticky berefek kaca (*liquid glass*) saat di-scroll, dengan penanda section aktif
- Tombol **Hubungi Saya** yang membawa pengunjung ke bagian Kontak dengan smooth scroll
- Smooth scrolling (Lenis) dan animasi masuk berbasis scroll (GSAP + ScrollTrigger): judul muncul per kata dan kartu masuk bertahap
- Latar bertema jaringan telekomunikasi: node, garis koneksi, paket data yang mengalir, dan partikel digital (subtle, mengikuti tema gelap/terang)
- Konten tiap section muncul bertahap: judul, lalu caption, lalu isi dan elemen pendukung
- Rincian proyek yang bisa dibuka dan ditutup, serta tab interaktif alur pemantauan NOC
- Galeri foto dokumentasi magang dan proyek kampus dengan lightbox (navigasi tombol, panah keyboard, dan geser jari)
- Tombol salin email, unduh CV (PDF), dan pratinjau sertifikat dalam jendela pop-up
- Responsif untuk desktop, tablet, dan smartphone; mendukung navigasi keyboard dan preferensi *reduced motion*

## Teknologi

| Kebutuhan | Yang digunakan |
| --- | --- |
| Struktur, tampilan, interaksi | HTML5, CSS3, JavaScript (vanilla) |
| Animasi | [GSAP 3.13](https://gsap.com/) + ScrollTrigger |
| Smooth scroll | [Lenis 1.3](https://github.com/darkroomengineering/lenis) |
| Font | Newsreader dan Public Sans (Google Fonts) |
| Hosting | Vercel (situs statis, tanpa build) |

GSAP dan Lenis dimuat lewat CDN. Tidak ada backend, database, maupun API berbayar.

## Struktur folder

```
personal-digital-cv/
├── index.html
├── css/
│   ├── style.css        # gaya utama, tema terang/gelap
│   ├── animations.css   # gaya animasi dan hover
│   ├── header.css       # posisi header dan tombol Hubungi Saya
│   ├── background.css   # kanvas latar jaringan
│   ├── sections.css     # ringkasan hero dan section Pendidikan
│   └── gallery.css      # galeri foto dan lightbox
├── js/
│   ├── main.js          # tema, navigasi, salin email, tab NOC, pratinjau sertifikat
│   ├── animations.js    # Lenis + GSAP: smooth scroll, judul per kata, urutan kemunculan konten
│   ├── background.js    # animasi latar jaringan (canvas)
│   └── gallery.js       # lightbox galeri foto
├── assets/
│   ├── certificates/    # foto sertifikat
│   ├── gallery/         # foto dokumentasi (magang/ dan proyek/)
│   ├── foto.webp
│   ├── cv.pdf
│   └── favicon.svg
├── .agents/skills/cv-aesthetic-design/   # skill desain untuk AI coding agent
└── AGENTS.md            # instruksi proyek untuk AI coding agent
```

## Menjalankan di komputer sendiri

Karena situs ini statis, cukup jalankan server lokal dari folder proyek:

```bash
# pilih salah satu
python -m http.server 8000
npx serve .
```

Lalu buka `http://localhost:8000`. Bisa juga memakai ekstensi *Live Server* di VS Code.

## Deploy

Repository ini terhubung ke Vercel (Framework Preset: **Other**, tanpa build command). Setiap `git push` ke branch `main` otomatis membuat deployment baru.

## Proses Vibe Coding

- **AI Coding Agent:** Google Antigravity untuk membangun dan menjalankan proyek di laptop
- **Asisten AI tambahan:** Claude, untuk menyusun prompt, merancang skill desain, dan merevisi kode
- **Alur kerja:**
  1. Menyusun prompt bertahap: rencana desain (3 opsi arah visual) → pembangunan website → kritik dan perbaikan → pengisian data asli.
  2. Memasang skill desain khusus (`.agents/skills/cv-aesthetic-design`) dan `AGENTS.md` agar agent menghindari tampilan generik bergaya template.
  3. Memeriksa hasil di localhost (desktop dan mobile), lalu memperbaiki iteratif.
  4. Push ke GitHub dan deploy otomatis ke Vercel.
- **Revisi lanjutan:** efek kaca, smooth scroll, animasi per kata, urutan kemunculan konten, latar jaringan, foto sertifikat, galeri dokumentasi, dan tombol kontak dikerjakan lewat prompt revisi per fitur.

Seluruh isi (teks, data pengalaman, proyek, dan sertifikat) berasal dari CV pribadi saya; AI membantu pada struktur kode, desain, dan penulisan ulang kalimat.

## Privasi

Hanya informasi yang aman dipublikasikan yang dicantumkan: nama, email profesional, tautan LinkedIn dan GitHub. Alamat rumah, nomor identitas, dan nomor telepon tidak ditampilkan.

## Penulis

**Muhammad Fadhil Maula** — Teknik Telekomunikasi, Politeknik Negeri Semarang
GitHub: [@fadhilmaula-oss](https://github.com/fadhilmaula-oss) · LinkedIn: [muhammad-fadhil-maula](https://www.linkedin.com/in/muhammad-fadhil-maula/)
