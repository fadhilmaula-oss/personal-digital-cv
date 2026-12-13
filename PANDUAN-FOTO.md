# Panduan Menambah Foto Dokumentasi (VS Code)

Galeri sudah dipasang di website: **1 galeri di Pengalaman (magang NOC)** dan **1 galeri di rincian tiap proyek kampus** (3 proyek). Kamu hanya perlu menaruh foto dengan nama yang sesuai. Foto yang belum ada otomatis tidak ditampilkan, jadi tidak ada gambar rusak.

## 1. Struktur folder

```
personal-digital-cv/
└── assets/
    └── gallery/
        ├── magang/
        │   ├── magang-01.webp
        │   ├── magang-02.webp
        │   └── magang-03.webp
        └── proyek/
            ├── lte-atoll-01.webp
            ├── lte-atoll-02.webp
            ├── iot-kangkung-01.webp
            ├── iot-kangkung-02.webp
            ├── packet-tracer-kampus-01.webp
            └── packet-tracer-kampus-02.webp
```

## 2. Siapkan fotonya

1. Pilih foto terbaik: jelas, terang, dan tidak memuat data sensitif (wajah orang lain tanpa izin, nomor identitas, alamat, QR code, atau layar yang menampilkan password dan IP internal perusahaan). Tutup dengan blur atau crop kalau ada.
2. Buka **squoosh.app**, tarik fotonya, pilih format **WebP**, dan atur lebar sekitar **1600px**. Targetnya di bawah 300 KB per foto.
3. Beri nama huruf kecil, tanpa spasi, persis seperti daftar di atas. Vercel membedakan huruf besar dan kecil.

## 3. Masukkan foto lewat VS Code

1. Buka folder proyek di VS Code (**File → Open Folder**).
2. Di panel **Explorer** (kiri), buka `assets` lalu `gallery`.
3. Seret foto dari File Explorer Windows ke folder `magang` atau `proyek` di panel itu. Atau klik kanan folder, pilih **Reveal in File Explorer**, lalu salin foto ke sana.
4. Foto yang sudah masuk akan muncul di daftar Explorer.

## 4. Cara foto dipanggil di `index.html`

Tiap foto adalah satu blok `<li>` seperti ini:

```html
<li class="gallery-item">
  <button type="button" class="gallery-thumb"
          data-gallery="magang"
          data-full="assets/gallery/magang/magang-01.webp"
          data-caption="Dokumentasi magang NOC di PT BKU (1)">
    <img src="assets/gallery/magang/magang-01.webp"
         alt="Dokumentasi magang NOC di PT BKU (1)"
         loading="lazy" width="400" height="300"
         onerror="this.closest('.gallery-item').remove()">
  </button>
</li>
```

Bagian yang boleh kamu ubah:

| Atribut | Fungsi |
| --- | --- |
| `data-full` dan `src` | Alamat foto (keduanya harus sama) |
| `data-caption` dan `alt` | Keterangan foto. Muncul di pop-up dan dibaca pembaca layar |
| `data-gallery` | Nama grup. Foto dengan nama grup sama bisa digeser di pop-up. Jangan diubah kecuali menambah grup baru |

**Mengganti keterangan:** tekan **Ctrl + F** di VS Code, cari `Dokumentasi magang NOC di PT BKU (1)`, lalu ubah ke keterangan sebenarnya (misalnya "Memantau status site di dashboard PRTG"). Ubah di dua tempat: `data-caption` dan `alt`.

## 5. Menambah jumlah foto

1. Cari satu blok `<li class="gallery-item"> ... </li>` di galeri yang diinginkan.
2. Salin seluruh blok itu (pilih, **Ctrl + C**), tempel di bawahnya (**Ctrl + V**).
3. Ubah nomor di nama file pada `data-full`, `src`, dan keterangannya, misalnya `magang-04.webp`.
4. Simpan foto dengan nama itu di folder yang sama.

## 6. Menambah galeri di tempat lain

Tempel kerangka ini di mana pun kamu mau (misalnya di bawah proyek baru), lalu isi dengan blok `<li>` seperti di langkah 4. Pakai **nama `data-gallery` yang unik** untuk tiap galeri, misalnya `kegiatan-1`:

```html
<ul class="gallery" aria-label="Dokumentasi kegiatan">
  <!-- blok <li class="gallery-item"> di sini -->
</ul>
```

## 7. Cara kerja galeri dan lightbox

- **Grid responsif:** foto tersusun otomatis (minimal 150px per kolom, jadi 2 kolom di HP).
- **Lightbox:** klik foto, lalu foto tampil besar di pop-up. Tombol **‹ ›**, panah keyboard, atau geser jari untuk pindah foto. Tutup dengan **×**, tombol **Esc**, atau klik area gelap.
- **Foto belum ada:** thumbnail otomatis dihapus, dan galeri yang kosong semua disembunyikan.

## 8. Tes dan publikasikan

1. Jalankan website lokal, buka bagian Pengalaman dan Proyek (klik **Lihat rincian**), lalu klik fotonya.
2. Cek tampilan HP lewat **F12** lalu ikon perangkat.
3. Kirim ke GitHub:
   ```
   git add .
   git commit -m "Tambah foto dokumentasi"
   git push
   ```
4. Tunggu deployment Vercel berstatus **Ready**, lalu buka website dengan **Ctrl + Shift + R**.

## Kalau foto tidak muncul

1. Nama file di folder harus **persis sama** dengan yang tertulis di `index.html`, termasuk huruf kecil dan ekstensi `.webp`.
2. Pastikan foto ada di `assets/gallery/magang/` atau `assets/gallery/proyek/`, bukan hanya di `assets/gallery/`.
3. Pastikan fotonya ikut ter-push: `git status` harus bersih setelah commit, dan foto terlihat di GitHub.
4. Buka alamat langsung di browser, misalnya `https://cvfadhilmaula.vercel.app/assets/gallery/magang/magang-01.webp`. Kalau 404, file belum sampai ke Vercel.
