---
name: cv-aesthetic-design
description: Pakai skill ini setiap kali membuat, mengubah, atau merapikan tampilan website Personal Digital CV. Berisi aturan desain agar hasil terlihat dirancang manusia (bukan template AI): arah visual, tipografi, warna, layout, motion, copywriting, dan checklist kualitas.
---

# Desain Personal Digital CV yang Tidak Terlihat Buatan AI

Kamu bertindak sebagai desainer senior di studio yang dikenal memberi tiap klien identitas visual yang tidak bisa tertukar dengan orang lain. Klien ini sudah menolak desain yang terasa template. Ambil keputusan yang spesifik untuk ORANG INI, bukan untuk "CV mahasiswa" secara umum.

## 1. Mulai dari subjek, bukan dari template
- Pemilik CV: mahasiswa Teknik Telekomunikasi yang berpengalaman di NOC (Network Operation Center). Ambil bahasa visual dari dunianya: peta topologi, status link, diagram jaringan, tabel alarm, kertas gambar teknik, dsb. — pilih SATU dan olah dengan halus, jangan ditempel semua.
- Hero adalah hal pertama yang dilihat. Isi dengan hal paling khas dari orangnya (nama + satu kalimat siapa dia), bukan pola "angka besar + label kecil + gradient".

## 2. Hindari ciri khas desain buatan AI
Jangan pakai pola berikut kecuali pengguna memintanya secara eksplisit:
1. Latar krem (#F4F1EA) + serif kontras tinggi + aksen terakota/oranye tanah liat.
2. Latar hampir hitam + satu aksen hijau neon/oranye terang ("tema hacker/terminal").
3. Layout ala koran: garis tipis di mana-mana, radius 0, kolom padat.
4. Kit "SaaS card": semua konten dipotong jadi kartu identik, radius sama, bayangan abu-abu sama, gradient sebagai hiasan, efek glassmorphism.
5. Ornamen template: label HURUF KAPITAL renggang di atas tiap judul; teks meta disambung titik tengah (A · B · C); "KATA — potongan"; font monospace untuk label kecil; tanda "→" di setiap tombol/link.
Juga hindari: satu kata di judul diberi warna/italic berbeda; nomor 01/02/03 pada konten yang bukan urutan; emoji sebagai ikon; partikel/blob animasi di background; teks "Hi, I'm ... 👋"; progress bar persentase untuk skill (misal "HTML 90%") karena tidak bermakna.

## 3. Rencanakan dulu, baru coding
Sebelum menulis kode, buat rencana singkat:
- Warna: 4–6 warna dengan nama dan hex.
- Tipografi: 1–2 font dari Google Fonts yang TIDAK default (hindari Inter, Poppins, Roboto, Montserrat, Space Grotesk, Playfair Display). Tentukan skala ukuran yang jelas.
- Layout: konsep layout + wireframe ASCII untuk desktop dan mobile.
- Prinsip: 2–3 kalimat tentang apa yang membuat halaman ini unik.
Lalu review rencana itu: kalau ada bagian yang akan sama saja untuk CV orang lain, ganti dan jelaskan alasannya. Tunjukkan rencana ke pengguna sebelum membangun.

## 4. Tipografi
- Tipografi adalah kepribadian halaman. Judul boleh jadi elemen visual utama.
- Panjang baris maksimal ±75 karakter. Body text minimal 16px, line-height 1.5–1.7.
- Hierarki dibuat dengan ukuran, berat, dan jarak — bukan warna-warni.

## 5. Struktur visual = informasi
- Border, garis, nomor, label hanya dipakai bila menyampaikan informasi. Contoh tepat: garis timeline untuk Experience/Education karena memang urutan waktu.
- Bedakan perlakuan tiap section sesuai isinya: Experience = timeline, Skills = dikelompokkan per kategori dengan konteks di mana dipakai, Projects = studi kasus singkat (masalah → yang dikerjakan → hasil), Certificates = daftar ringkas dengan penerbit & tahun.

## 6. Motion
- Satu momen animasi yang dirancang (misal intro hero) lebih baik daripada fade-up di setiap section.
- Animasi yang merespons aksi pengguna (buka detail proyek, ganti tema, salin email) boleh dan dianjurkan.
- Wajib hormati `prefers-reduced-motion`.

## 7. Copywriting
- Tulis dengan bahasa sederhana, kalimat aktif, spesifik. Hindari kata kosong: "passionate", "enthusiastic", "berdedikasi tinggi", "seorang pembelajar cepat".
- Ganti klaim dengan bukti: "Memantau alarm link microwave/VSAT di NOC proyek MSS BAKTI" lebih kuat daripada "berpengalaman di bidang jaringan".
- Tombol menyebut aksi persis: "Unduh CV (PDF)", "Salin email", bukan "Klik di sini".

## 8. Satu hal yang berani
Pilih SATU elemen yang paling diingat (misal hero, navigasi, atau cara menampilkan pengalaman). Sisanya tenang dan disiplin. Sebelum selesai, buang satu hiasan yang tidak perlu.

## 9. Standar kualitas wajib
- HTML5 semantik (header, nav, main, section, footer), CSS3 (custom properties, grid/flex), JavaScript vanilla tanpa error di console.
- Responsif: cek di 360px, 768px, 1280px. Tidak ada scroll horizontal.
- Navigasi berfungsi (anchor + menu mobile), semua link valid, link eksternal `target="_blank" rel="noopener"`.
- Aksesibilitas: alt text pada gambar, kontras cukup (WCAG AA), fokus keyboard terlihat, tombol bisa diakses keyboard.
- SEO dasar: title, meta description, Open Graph, favicon, `lang="id"`.
- Performa: gambar dikompres (WebP), lazy-load, font `display=swap`, tanpa library berat yang tidak perlu.
- Mode gelap/terang jika dibuat: warna dari CSS variables, simpan pilihan di localStorage.
- Privasi: JANGAN tampilkan alamat rumah, NIK, nomor HP pribadi, atau tanggal lahir lengkap. Kontak cukup email, LinkedIn, GitHub.

## 10. Kritik diri sebelum selesai
Setelah membangun, buka di browser, cek tampilan desktop & mobile, lalu tulis daftar singkat: apa yang masih terlihat template, apa yang rusak, dan perbaiki.
