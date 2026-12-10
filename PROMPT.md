# Prompt Vibe Coding — Personal Digital CV

Kirim prompt secara BERTAHAP (satu tahap, tunggu hasil, baru lanjut). Ini kunci agar hasilnya rapi dan tidak generik.

---

## Tahap 1 — Rencana desain (JANGAN langsung coding)

```
Gunakan skill cv-aesthetic-design (file .agents/skills/cv-aesthetic-design/SKILL.md) dan baca AGENTS.md, lalu ikuti aturannya selama seluruh pengerjaan.

Saya akan membuat website Personal Digital CV untuk tugas kuliah Manajemen Jaringan Telekomunikasi. Teknologi: HTML5, CSS3, JavaScript vanilla (tanpa framework, tanpa backend). Akan dipublikasikan ke GitHub (public) dan Vercel.

Tentang saya:
- Nama: Muhammad Fadhil Maula
- Mahasiswa Sarjana Terapan Teknik Telekomunikasi, Jurusan Teknik Elektro, Politeknik Negeri Semarang
- Pengalaman utama: magang NOC (Network Operation Center) di PT Bintang Komunikasi Utama, proyek MSS BAKTI (Feb–Agu 2026)
- Minat: jaringan & operasional telekomunikasi (NOC, monitoring, troubleshooting), fiber optik, IoT
- Kesan yang ingin ditampilkan: [TODO: misal "tenang, teliti, teknis tapi ramah"]

Tema visual yang saya mau: [TODO: tulis tema, contoh: "terinspirasi diagram topologi jaringan & lembar kerja teknik, terang, bersih" — atau biarkan kamu yang mengusulkan 3 opsi]

Sebelum menulis kode, berikan:
1. 3 arah desain yang berbeda (masing-masing: palet 4–6 hex, 1–2 font Google Fonts, konsep layout + wireframe ASCII desktop & mobile, satu elemen "signature" yang paling diingat).
2. Untuk tiap opsi, review: bagian mana yang berisiko terlihat seperti template AI, dan bagaimana kamu menghindarinya.
Saya akan memilih satu.
```

## Tahap 2 — Bangun website

```
Saya pilih opsi [A/B/C] (dengan perubahan: [TODO, opsional]).

Bangun website-nya sesuai rencana itu dan skill cv-aesthetic-design. Struktur file: index.html, css/style.css, js/main.js, assets/, README.md.

Gunakan DATA ASLI berikut (dari CV saya). Boleh dirapikan kalimatnya agar enak dibaca di web, tapi jangan menambah fakta yang tidak ada.

PROFILE
- Nama: Muhammad Fadhil Maula
- Peran singkat: Mahasiswa Teknik Telekomunikasi · NOC Intern (silakan rumuskan satu kalimat yang natural)
- Lokasi: Semarang, Indonesia
- Foto: assets/foto.webp (buat placeholder dulu)

ABOUT ME
Mahasiswa Teknik Telekomunikasi semester 7 Politeknik Negeri Semarang dengan pengalaman magang di Network Operations Center (NOC). Memahami infrastruktur jaringan, troubleshooting perangkat jaringan, serta analisis kualitas dan performa jaringan telekomunikasi. Memiliki kemampuan analitis dan komunikasi yang baik, dan ingin berkarier di bidang jaringan dan operasional telekomunikasi.
[TODO: tambahkan 1–2 kalimat minat/karakter pribadi]

EDUCATION
- Politeknik Negeri Semarang — Sarjana Terapan (S.Tr.) Teknik Telekomunikasi, 2023 – sekarang
- [TODO: SMA/SMK, opsional]

EXPERIENCE (tampilkan sebagai timeline)
- PT Bintang Komunikasi Utama (BKU) — Network Operations Center (NOC) Intern, Proyek MSS BAKTI
  18 Februari 2026 – 7 Agustus 2026
  • Memantau dan menganalisis kinerja site telekomunikasi (indikator BTS, VSAT, dan panel surya) di wilayah 3T untuk mencapai target SLA di atas 97%.
  • Menganalisis dan menyelesaikan masalah secara remote pada perangkat jaringan (routing, VLAN, modem) dan infrastruktur BTS menggunakan website monitoring internal dan PRTG.
  • Berkoordinasi langsung dengan Local Coordinator (LC) dan teknisi lapangan untuk mengoptimalkan kinerja site dan menyelesaikan gangguan jaringan fisik.
- [TODO: organisasi/kepanitiaan jika ada]

PROJECTS (tampilkan sebagai studi kasus singkat: masalah → yang dikerjakan → hasil → teknologi; bisa diklik untuk detail)
1. Perancangan jaringan seluler 4G LTE (2024–2025) — merancang jaringan 4G LTE dan menentukan lokasi BTS optimal di sekitar kampus. Teknologi: Atoll.
2. Monitoring & penyiraman otomatis tanaman kangkung berbasis IoT (2024–2025) — sistem monitoring dan penyiraman otomatis. Teknologi: ESP32, Node-RED, MQTT.
3. Desain infrastruktur jaringan kampus (2024–2025) — merancang jaringan untuk Gedung Magister dan Sekolah C. Teknologi: Cisco Packet Tracer.
[TODO: tambahkan foto/screenshot tiap proyek di assets/projects/ dan detail hasil jika ada]

SKILLS (kelompokkan per kategori + konteks pemakaian; JANGAN pakai progress bar persen)
- Infrastruktur Fiber Optik: splicing, instalasi kabel, arsitektur FTTH
- Sistem Jaringan: Cisco routing & switching, konfigurasi Mikrotik, konfigurasi access point
- Network Monitoring & Troubleshooting: pemantauan BTS dan VSAT, analisis gangguan jaringan, penanganan alarm, PRTG
- Tools: Atoll, Cisco Packet Tracer, Node-RED, ESP32/MQTT
- Soft skills: komunikasi bahasa Indonesia & Inggris, kerja tim, disiplin, bertanggung jawab

CERTIFICATES
- CCNA: Switching, Routing, and Wireless Essentials — Cisco Networking Academy (2025)
- CCNA: Enterprise Networking, Security, and Automation — Cisco Networking Academy (2026)
- Linux Unhatched — Cisco Networking Academy (2024)
[TODO: link verifikasi/Credly atau gambar sertifikat jika ada]

CONTACT
- Email: mfadhilmaulaa@gmail.com (tombol "Salin email" dengan feedback "Email disalin")
- LinkedIn: [TODO]
- GitHub: [TODO]
- JANGAN tampilkan nomor HP di website.

INTERAKSI (pilih yang cocok dengan desain, jangan semua jadi animasi):
- Navigasi sticky + highlight section aktif saat scroll, menu mobile yang rapi
- Toggle mode terang/gelap (simpan di localStorage)
- Detail proyek bisa dibuka/tutup
- Tombol "Unduh CV (PDF)" ke assets/cv.pdf
- Satu interaksi khas yang nyambung dengan pengalaman NOC (misal status site/SLA atau topologi) — usulkan dan buat, tapi tetap halus dan tidak berlebihan

Tandai semua bagian yang harus saya isi dengan komentar <!-- TODO -->. Tambahkan SEO dasar (title, meta description, Open Graph, favicon, lang="id"). Buat juga README.md berisi deskripsi proyek, teknologi, struktur folder, cara menjalankan lokal, link live demo (placeholder), dan keterangan bahwa dibuat dengan metode vibe coding menggunakan Google Antigravity.
```

## Tahap 3 — Kritik & perbaikan

```
Jalankan website secara lokal dan periksa di lebar 360px, 768px, dan 1280px. Lalu:
1. Daftar semua yang masih terlihat generik / seperti template AI menurut SKILL.md bagian 2, dan perbaiki.
2. Cek: tidak ada error console, semua link & anchor berfungsi, tidak ada scroll horizontal di mobile, fokus keyboard terlihat, kontras teks cukup, prefers-reduced-motion dihormati.
3. Ikuti saran Chanel: buang satu hiasan yang tidak perlu.
Jelaskan apa saja yang kamu ubah.
```

## Tahap 4 — Isi data asli & siap deploy

```
Saya sudah mengisi data asli dan menaruh foto (assets/foto.webp) serta cv.pdf. Periksa ulang semua TODO yang tersisa, kompres gambar jika perlu, rapikan copywriting (hindari kata seperti "passionate", "berdedikasi tinggi"; ganti dengan fakta spesifik), dan pastikan proyek siap di-deploy ke Vercel sebagai static site. Buat juga file .gitignore.
```

---

## Prompt perbaikan cepat (pakai kapan saja)

- "Bagian [X] terlihat seperti template. Usulkan 2 cara lain menampilkannya yang lebih sesuai isinya."
- "Tampilan mobile di bagian [X] berantakan, perbaiki tanpa mengubah desktop."
- "Copywriting bagian About terlalu umum, tulis ulang lebih spesifik dan singkat, bahasa Indonesia yang natural."
- "Kurangi animasi. Sisakan hanya yang merespons aksi pengguna dan satu intro di hero."
