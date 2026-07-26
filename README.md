# Portfolio — Febi Dena Ashari

Website portofolio personal untuk **Febi Dena Ashari** — Communication, Content & Media Production.
Seluruh isinya diambil dari dokumen `Portfolio Febi Dena_Fikom Unpad.pdf`.

Situs statis murni: HTML + CSS + JavaScript vanilla. Tidak ada build step, tidak ada dependency.

---

## Struktur

```
index.html                     seluruh konten halaman
assets/
  css/style.css                seluruh styling
  js/main.js                   nav, modal, lightbox, animasi angka, reveal
  img/
    profile.jpg                foto profil
    logo/                      logo brand & organisasi
    work/                      cuplikan karya per brand
    org/                       dokumentasi organisasi
    project/                   cover 10 proyek + final project
    academic/                  transkrip, jurnal, LKMM, sertifikat BNSP
  doc/
    Portfolio-Febi-Dena-Ashari.pdf   versi PDF yang bisa diunduh pengunjung
```

## Menjalankan secara lokal

Cukup buka `index.html` lewat browser. Atau jalankan server kecil supaya semua path relatif aman:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Isi halaman

| Bagian | Isi |
| --- | --- |
| Hero | Nama, peran, ringkasan, statistik (IPK, brand, organisasi, proyek) |
| Tentang | Profil lengkap + kartu pendidikan, sertifikasi, fokus bidang, basis |
| Kompetensi | 4 pilar: Communication, Content, Media Production, Management |
| Pengalaman | 7 brand/klien — klik kartu untuk membuka detail (tugas, tools, impact, galeri, link reels) |
| Organisasi | HIMA MPM, BEM Fikom Unpad, BEM KMSV Unpad, Radio Mahasiswa Unpad |
| Proyek | 10 karya terpilih + Final Project "Suara dari Unpad: Jejak Calung Jinjing" |
| Akademik | IPK 3.72, daftar mata kuliah, publikasi jurnal, LKMM, sertifikasi BNSP |
| Kontak | WhatsApp, email, LinkedIn, dua akun Instagram, unduh PDF |

## Cara mengubah isi

Semua teks ada langsung di `index.html`, jadi bisa diedit tanpa tools khusus.

- **Menambah brand baru** — salin satu blok `<button class="exp-card" data-detail="detail-xxx">` di bagian
  Pengalaman, lalu salin juga blok `<div class="detail" id="detail-xxx">` yang ada di bagian paling
  bawah file (di dalam `<div hidden>`). Kedua `xxx` harus sama.
- **Mengganti foto** — timpa file di `assets/img/...` dengan nama yang sama.
- **Mengganti warna** — ubah variabel di bagian `:root` pada `assets/css/style.css`
  (`--cream`, `--crimson`, `--ink`).

## Dua link yang perlu diperiksa

Dua tautan di PDF asli tidak bisa dipakai apa adanya di web:

1. **LinkedIn** — PDF hanya menuliskan nama "Febi Dena Ashari" tanpa URL. Untuk sementara tombolnya
   mengarah ke halaman pencarian LinkedIn. Ganti dengan URL profil asli di `index.html`
   (cari `linkedin.com/search`).
2. **Final Project** — link di PDF mengarah ke folder "Starred" Google Drive pribadi yang tidak bisa
   dibuka orang lain. Tombol pada kartu Final Project saat ini diarahkan ke artikel ilmiahnya.
   Kalau ada link video yang sudah di-share publik, ganti di blok `.final`.

Selain itu, pastikan semua file Google Drive yang ditautkan sudah berstatus
**"Anyone with the link can view"**.

## Publikasi

**GitHub Pages** — push isi folder ini ke sebuah repository, lalu di *Settings → Pages* pilih branch
`main` dan folder `/ (root)`.

**Netlify / Vercel** — drag & drop folder ini, atau hubungkan repository-nya. Tidak perlu build command;
publish directory-nya adalah root.

Setelah punya domain, perbarui `<link rel="canonical">` dan `og:image` di bagian `<head>` `index.html`.

## Catatan teknis

- Responsif dari 360px hingga layar lebar; tidak ada scroll horizontal.
- Modal dan lightbox mendukung keyboard: `Esc` untuk menutup, `Tab` terkunci di dalam modal.
- Menghormati `prefers-reduced-motion` — animasi dimatikan bagi yang membutuhkannya.
- Font dimuat dari Google Fonts (Anton, Poppins, Sacramento); butuh koneksi internet saat pertama dibuka.
