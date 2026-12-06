# Urjuzah Mi’iyyah Anak — v1.2.4

Web app hafalan 100 bait sirah Nabi ﷺ (Al-Urjuzah al-Mi’iyyah) untuk anak-anak:
terjemah Indonesia, teks Latin, 10 level, kuis, hadiah, sertifikat, profil anak, dan PWA (bisa offline).

## Isi folder
- index.html — aplikasi (satu file)
- manifest.webmanifest, sw.js — PWA & offline
- icon.svg, icon-192.png, icon-512.png, apple-touch-icon.png — ikon
- og-image.png — gambar pratinjau saat tautan dibagikan

## Deploy (Cloudflare Pages)
1. Unggah semua file di folder ini ke satu proyek (tanpa build command).
2. Di index.html, ubah og:image menjadi alamat lengkap, mis. https://domain-anda/og-image.png
3. Saat mengubah isi app, ubah nama cache `C` di sw.js (mis. um-v1.2.4) agar pengguna mendapat versi terbaru.

## Catatan
- Terjemah dan teks fakta/akhlak disusun oleh asisten AI; mohon ditinjau ustadz sebelum dipakai luas.
- Teks Latin (transliterasi) dibuat otomatis dari teks Arab berharakat; mohon ditinjau sebelum dipakai luas.
- Progres tersimpan di browser (localStorage) per profil.

## Riwayat versi
- v1.2.4 — banner level tidak lagi memakai ikon orang/bayi/tangan; hanya pemandangan, hewan, dan benda.
- v1.2.3 — “Tahukah kamu” langsung terbuka; beranda laptop 2 kolom seimbang; tombol kuis sejajar dengan pilihan jawaban; tantangan kuis 2 kolom.
- v1.2.2 — footer Kurniapedia diganti dengan versi baru (ikon email), tetap di tab Profil.
- v1.2.1 — tata letak responsif: HP (menu bawah, layar kecil & landscape), tablet (peta & daftar bait berkolom), laptop (menu samping, beranda 2 kolom, hover, tombol panah/angka).
- v1.2.0 — tampilan & alur ramah anak (maskot, peta petualangan, langkah berikutnya otomatis, latihan tutup bait 3 tingkat); kuis kini hanya dari bait yang sudah dihafal (min. 3 bait/level), bintang mengikuti jumlah hafalan, opsi kuis bertulisan Latin, penjelasan saat salah.
- v1.1.1 — footer dengan pembatas, hanya tampil di tab Profil, tautan tanpa garis bawah.
- v1.1.0 — teks Latin per bait (bisa disembunyikan), footer Kurniapedia.
- v1.0.0 — rilis pertama: 100 bait + terjemah, 10 level, kuis, hadiah, sertifikat, profil, PWA.
