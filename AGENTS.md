# HYTAMKAN_YUNTU
Static portfolio website — galeri template dashboard, AI SaaS, auth, marketing dan lainnya, semua interaktif tanpa build step.

## Stack
- HTML5, CSS3, vanilla JavaScript — tidak ada framework atau build tool (lihat index.html baris 1–5 dan linked CSS/JS fonts)

## Perintah
- install: belum tahu
- dev: belum tahu
- build: belum tahu
- test: belum ada

## Struktur
- ai-saas: demo template AI SaaS
- auth: halaman autentifikasi dan form login
- chat: antarmuka chat contoh
- dashboard: halaman dashboard interaktif
- docs: dokumentasi dan panduan penggunaan
- jasa: halaman layanan yang ditawarkan
- keyforge: demo kunci perangkat keras
- shop: halaman produk, keranjang, dan checkout
- otomasi: contoh alur kerja otomatisasi

## Keputusan
- Dikembangkan sebagai situs statis tanpa bundler atau transpiler (Commit df32365, d1ebd5f)
- Tema preferensi disimpan via localStorage dengan fallback prefers-color-scheme (Commit 5de2f3f)
- Bahasa default Indonesia (lang="id" di HTML, Commit 8369498)
- Navigasi galeri mengarah ke halaman utama (Commit 5de2f3f)
- Setiap kategori memiliki direktori tersendiri untuk modularitas (Commit 7824fe0)

## Jebakan
- localStorage theme hilang setelah clear browser cache (script prefers-color-scheme di index.html)
- Font Google Fonts (Fraunces, JetBrains Mono) memerlukan akses internet eksternal
- Halaman keyforge menggunakan redirect meta refresh yang bisa diblokir oleh proxy/sebelah server

## Memori otomatis
<!-- mem:auto -->
<!-- Agen boleh menambah maks 5 baris fakta per tugas selesai. Ganti baris yang sudah basi, jangan menumpuk. -->
- Beranda `/` = galeri (maskot, 9 kartu, dialog prompt `#pdlg`); KeyForge ada di `/keyforge/` sejak commit d1ebd5f.
- Tell AI-slop dijaga 0 di 13 halaman: em dash, uppercase label, backdrop-filter, blur, gradient text, pill. Cek ulang dengan `Node` + CDP, bukan asumsi.
- Font: Fraunces hanya untuk h1/h2, Inter Tight untuk UI, JetBrains Mono hanya kode/tabel. Jangan tambah keluarga baru.
- Filter galeri menyembunyikan `.cw` (bukan `.card`) supaya bilah `.pb` tidak tertinggal.
- Halaman lama `/template/*` adalah stub redirect; jangan dihapus karena link lama sudah tersebar.
<!-- /mem:auto -->