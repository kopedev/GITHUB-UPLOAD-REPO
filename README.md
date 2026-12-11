# GitHub Upload Repo

## Pasang
Unggah semua file/folder ini ke repo GitHub, lalu Settings → Pages → pilih branch → Save.

## Iklan (aman)
1. Isi `ads.html` dengan kode iklan resmi, lalu tambahkan domain jaringan iklan ke CSP di `ads.html`.
2. Di `js/ads.js` ubah `on:false` menjadi `on:true`.
3. Jangan pernah menaruh skrip iklan di `index.html` atau `js/file.dat`: skrip iklan di halaman yang sama bisa mencuri token pengguna.
4. Jika jaringan iklan menolak frame sandbox, pakai domain terpisah untuk iklan (ubah `ADS.src` dan `frame-src` di CSP `index.html`). Jangan melonggarkan sandbox dengan `allow-same-origin`.
5. Siapkan halaman Kebijakan Privasi dan persetujuan cookie sesuai aturan jaringan iklan dan hukum yang berlaku. Cek juga ketentuan GitHub Pages dan syarat domain jaringan iklan.

## Checklist keamanan publikasi
- Aktifkan 2FA/passkey di akun GitHub pemilik repo.
- Aktifkan branch protection di `main` (wajib pull request) dan Secret scanning + Dependabot.
- Jangan simpan token/kunci apa pun di repo ini.
- Satu URL resmi; beri tahu pengguna agar hanya memakai URL itu (salinan orang lain bisa disisipi pencuri token).
- Setelah mengubah file, naikkan `V` di `sw.js` agar cache pengguna diperbarui.


## Tentang
Dibuat oleh Kope Dev dan tidak meniru GitHub.

## Privasi
Semua data (token terenkripsi, riwayat, pengaturan) tersimpan lokal di perangkat pengguna. Tidak ada server pengembang, tidak ada iklan pihak ketiga; yang muncul hanya ajakan mendukung developer.
