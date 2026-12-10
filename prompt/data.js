/* data.js - PRD & prompt untuk 8 entri di galeri template YUNTU.
   Dimuat lewat <script src="data.js"></script> sebelum skrip halaman.
   Tanpa import, tanpa build. Semua teks bahasa Indonesia. */
window.PROMPTS = {
  meta: {
    judul: 'PRD & Prompt',
    subjudul: 'Spesifikasi kerja tiap template: masalah, lingkup, kriteria terima, dan prompt yang bisa langsung dieksekusi.',
    versi: '1.0',
    diperbarui: '2026-12-10',
    palet: {
      catatan: 'Satu palet untuk seluruh halaman. Terang dan gelap memakai nama token yang sama.',
      terang: [
        { nama: 'paper', nilai: '#faf9f5', pakai: 'latar halaman' },
        { nama: 'paper-2', nilai: '#f2efe6', pakai: 'panel dan permukaan kedua' },
        { nama: 'paper-3', nilai: '#ffffff', pakai: 'permukaan paling terang: kartu, input, kode' },
        { nama: 'ink', nilai: '#1a1915', pakai: 'teks utama, garis tegas, tombol solid' },
        { nama: 'ink-2', nilai: '#4a473e', pakai: 'teks isi sekunder' },
        { nama: 'muted', nilai: '#6f6c63', pakai: 'label dan metadata' },
        { nama: 'faint', nilai: '#8c8a84', pakai: 'teks paling redup, hex, penomoran' },
        { nama: 'line', nilai: '#d8d5ca', pakai: 'garis pemisah halus' },
        { nama: 'line-2', nilai: '#b9b4a6', pakai: 'garis pemisah lebih tegas dan bingkai' },
        { nama: 'sage', nilai: '#5a7d5e', pakai: 'aksen utama, penanda, fokus' },
        { nama: 'sage-2', nilai: '#7a9a7e', pakai: 'aksen sekunder dan garis aksen' },
        { nama: 'sage-3', nilai: '#e7eee3', pakai: 'latar sorotan dan pilihan aktif' },
        { nama: 'sh', nilai: '#1a1915', pakai: 'warna bayangan offset keras' }
      ],
      gelap: [
        { nama: 'paper', nilai: '#141310', pakai: 'latar halaman' },
        { nama: 'paper-2', nilai: '#1b1a16', pakai: 'panel dan permukaan kedua' },
        { nama: 'paper-3', nilai: '#232119', pakai: 'permukaan paling terang: kartu, input, kode' },
        { nama: 'ink', nilai: '#f2efe6', pakai: 'teks utama, garis tegas, tombol solid' },
        { nama: 'ink-2', nilai: '#c8c3b5', pakai: 'teks isi sekunder' },
        { nama: 'muted', nilai: '#9a968c', pakai: 'label dan metadata' },
        { nama: 'faint', nilai: '#7d796f', pakai: 'teks paling redup, hex, penomoran' },
        { nama: 'line', nilai: '#2e2c26', pakai: 'garis pemisah halus' },
        { nama: 'line-2', nilai: '#454138', pakai: 'garis pemisah lebih tegas dan bingkai' },
        { nama: 'sage', nilai: '#8fb08f', pakai: 'aksen utama, penanda, fokus' },
        { nama: 'sage-2', nilai: '#a3c1a3', pakai: 'aksen sekunder dan garis aksen' },
        { nama: 'sage-3', nilai: '#22301f', pakai: 'latar sorotan dan pilihan aktif' },
        { nama: 'sh', nilai: '#3a372f', pakai: 'warna bayangan offset keras' }
      ]
    }
  },
  entries: [

    /* ============================================================
       1. DASHBOARD
       ============================================================ */
    {
      id: 'dashboard',
      label: 'Admin Console',
      jalur: 'dashboard/index.html',
      jenis: 'Template',
      ringkas: 'Admin console dua tema dengan tujuh tampilan: Ringkasan, Request, Kunci API, Pemakaian, Tagihan, Pengaturan, dan Dokumentasi. Grafik batang 7/30/90 hari, tabel log yang bisa dicari, difilter, diurutkan, dan dipaginasi, ekspor CSV, pembuatan kunci API, serta palet perintah Ctrl+K. Seluruhnya satu berkas tanpa dependency.',
      pengguna: 'Operator internal, tim produk, dan pemilik akun yang memantau pemakaian API, biaya, dan status kunci.',
      masalah: [
        'Panel internal biasanya ditempel dari library yang berat, sehingga butuh build step hanya untuk melihat satu tabel.',
        'Tabel log tanpa pencarian, filter, dan paginasi memaksa orang menggulir ratusan baris untuk satu request gagal.',
        'Tema gelap sering ditambal belakangan sehingga kontras status dan grafik rusak.',
        'Aksi destruktif seperti mencabut kunci atau menghapus baris berjalan tanpa konfirmasi dan tanpa jalan kembali.',
        'Data contoh yang diacak saat render membuat angka berubah setiap kali halaman dimuat, sulit dipakai untuk review desain.'
      ],
      lingkup: {
        masuk: [
          'Tujuh view yang bisa dituju lewat hash dan bertahan saat halaman dimuat ulang.',
          'Grafik batang dengan tiga rentang waktu, tooltip, dan navigasi panah.',
          'Tabel log lengkap: cari, filter status, urut kolom, pilih baris, aksi per baris, paginasi, ekspor CSV.',
          'Manajemen kunci API: buat, salin, cabut dengan konfirmasi.',
          'Preferensi tampilan yang disimpan di localStorage.',
          'Palet perintah Ctrl+K dan pintasan garis miring untuk fokus pencarian.',
          'Tema terang dan gelap dengan tombol di topbar dan switch di Pengaturan.'
        ],
        keluar: [
          'Backend, autentikasi nyata, dan panggilan API sungguhan.',
          'Grafik library eksternal, framework CSS, atau bundler.',
          'Multi-bahasa; seluruh salinan tetap bahasa Indonesia.',
          'Data yang berubah antar-render; semua angka berasal dari dataset tetap.'
        ]
      },
      userStories: [
        { sebagai: 'operator', ingin: 'melihat ringkasan request, biaya, dan latensi dalam satu layar', agar: 'tahu kondisi layanan tanpa membuka empat alat berbeda' },
        { sebagai: 'operator', ingin: 'menyaring log berdasarkan status dan mencari satu ID request', agar: 'menemukan kegagalan spesifik dalam hitungan detik' },
        { sebagai: 'pemilik akun', ingin: 'membuat dan menyalin kunci API baru', agar: 'bisa menempelkannya ke environment tanpa salah ketik' },
        { sebagai: 'operator', ingin: 'mengunduh baris log yang sedang tampil sebagai CSV', agar: 'bisa mengolahnya di spreadsheet untuk laporan bulanan' },
        { sebagai: 'pengguna keyboard', ingin: 'menjalankan navigasi dan perintah tanpa mouse', agar: 'tetap cepat saat bekerja di terminal dan browser bergantian' }
      ],
      fitur: [
        { area: 'Navigasi', nama: 'Tujuh view berbasis hash', detail: 'Ringkasan, Request, Kunci API, Pemakaian, Tagihan, Pengaturan, Dokumentasi. Klik menu mengubah location.hash, memperbarui aria-current, dan memulihkan view yang benar saat halaman dimuat ulang.' },
        { area: 'Metrik', nama: 'Empat kartu KPI', detail: 'Angka, satuan, delta naik/turun, dan pembanding periode. Nilainya berasal dari dataset tetap per rentang, bukan angka acak saat render.' },
        { area: 'Grafik', nama: 'Batang 7/30/90 hari', detail: 'Tab rentang menggambar ulang label dan tinggi batang. Tooltip muncul saat hover dan bisa digeser dengan panah kiri/kanan pada kontainer grafik.' },
        { area: 'Tabel', nama: 'Log request', detail: '48 baris contoh deterministik. Pencarian teks, filter status, urut kolom, pilih baris, menu aksi per baris berisi salin ID, duplikat, dan hapus dengan undo.' },
        { area: 'Paginasi', nama: 'Kontrol halaman', detail: 'Sepuluh baris per halaman, tombol sebelumnya/berikutnya, nomor halaman dengan elipsis, dan checkbox pilih-semua dengan keadaan indeterminate.' },
        { area: 'Ekspor', nama: 'Unduh CSV', detail: 'Tombol ekspor menyusun CSV dari baris yang sedang tampil lewat Blob dan URL.createObjectURL, memicu unduhan, lalu menampilkan toast berisi nama berkas.' },
        { area: 'Kunci API', nama: 'Buat, salin, cabut', detail: 'Nama kunci baru ditambahkan ke tabel dengan kunci bergaya sk-live-, tombol Salin memakai navigator.clipboard dengan fallback, dan cabut meminta konfirmasi dialog.' },
        { area: 'Tagihan', nama: 'Paket, kartu, invoice', detail: 'Pemilih metode bayar memperbarui teks ringkasan, tabel invoice punya aksi unduh, dan pemakaian per model tampil sebagai bar proporsional.' },
        { area: 'Pengaturan', nama: 'Preferensi persisten', detail: 'Switch kepadatan, sparkline, animasi, ringkasan email, dan tema. Disimpan di localStorage kunci yuntu-prefs dan diterapkan saat halaman dimuat.' },
        { area: 'Palet perintah', nama: 'Ctrl+K', detail: 'Pencarian perintah, panah atas/bawah untuk memilih, Enter menjalankan, Escape menutup. Tombol garis miring memfokuskan kolom pencarian log.' },
        { area: 'Umpan balik', nama: 'Toast dan dialog', detail: 'Toast tiga detik dengan aksi Urungkan untuk hapus baris. Dialog memakai elemen dialog native sehingga focus trap dan Escape bekerja tanpa kode tambahan.' },
        { area: 'Responsif', nama: 'Drawer mobile', detail: 'Di bawah 900px sidebar berubah menjadi drawer dengan scrim, tombol tutup, dan penguncian gulir body. Topbar tetap menempel di atas.' }
      ],
      kriteria: [
        'Ketujuh menu berpindah view, hash ikut berubah, dan memuat ulang halaman pada hash yang sama membuka view yang sama.',
        'Mengetik di pencarian log menyaring baris, jumlah di kanan bawah ikut berubah, dan paginasi kembali ke halaman satu.',
        'Ekspor CSV mengunduh berkas dengan jumlah baris sama dengan yang tampil dan memunculkan toast.',
        'Ctrl+K membuka palet, panah memindahkan pilihan, Enter menjalankan perintah, Escape menutup tanpa meninggalkan fokus di dalam.',
        'Switch tema mengubah seluruh permukaan, tersimpan setelah reload, dan tidak ada elemen yang tetap berwarna terang di mode gelap.',
        'Pada 390px tidak ada overflow horizontal; sidebar tertutup dan bisa dibuka lewat tombol menu.',
        'Semua tombol menghasilkan respons terlihat: view, toast, dialog, atau perubahan angka. Tidak ada tombol mati.'
      ],
      nonFungsional: [
        'Satu berkas di bawah 200 KB, tanpa permintaan jaringan selain Google Fonts.',
        'Nol error dan nol peringatan di console saat semua view dibuka.',
        'Target waktu render awal di bawah satu detik pada laptop kelas menengah.',
        'Kontras teks minimal 4.5:1 untuk isi dan 3:1 untuk elemen antarmuka di kedua tema.'
      ],
      nonGoals: [
        'Bukan aplikasi produksi: tidak ada autentikasi, otorisasi, atau penyimpanan server.',
        'Tidak menyambung ke API sungguhan dan tidak memproses pembayaran.',
        'Tidak mengklaim angka sebagai data nyata; semua angka adalah contoh.'
      ],
      skill: [
        { nama: 'Manajemen state vanilla', kenapa: 'Tujuh view, filter tabel, dan preferensi harus konsisten tanpa framework; satu objek state plus fungsi render lebih mudah diaudit.' },
        { nama: 'Aksesibilitas antarmuka', kenapa: 'Dialog native, aria-current, aria-pressed, dan navigasi panah menentukan apakah panel bisa dipakai tanpa mouse.' },
        { nama: 'Desain berbasis token', kenapa: 'Dua tema dengan puluhan permukaan hanya stabil kalau setiap warna berasal dari variabel, bukan hex lepas.' },
        { nama: 'Pengolahan data tabel', kenapa: 'Filter, urut, paginasi, pilih-semua, dan ekspor CSV saling bergantung; urutan operasinya menentukan kebenaran hasil.' }
      ],
      struktur: `dashboard/
  index.html        (satu file: CSS + markup + JS inline)
    <head>          skrip tema pra-render, Google Fonts, token :root + html[data-theme="dark"]
    markup          sidebar 232px, topbar, 7 section .view, dialog, palet perintah, wadah toast
    <script>        dataset tetap, state, render KPI/grafik/log, CSV, kunci, prefs, tema`,
      prompt: `## Tujuan
Bangun admin console mandiri bernama Kontrol untuk panel internal pemakaian API: satu berkas, dua tema, tujuh view, setiap kontrol bekerja. Tanpa tombol hiasan.

## File
- dashboard/index.html - satu-satunya berkas yang dibuat atau diubah.
- Jangan sentuh berkas lain di repo.

## Stack & batasan
- HTML + CSS + JavaScript vanilla dalam satu berkas. Tanpa framework, build, atau JS eksternal.
- Google Fonts boleh: Inter dan JetBrains Mono.
- Salinan bahasa Indonesia; angka memakai toLocaleString locale id-ID.
- Hormati prefers-reduced-motion: matikan animasi grafik dan gulir halus.
- Navigasi keyboard penuh: Tab, Enter/Space, Escape, serta panah pada palet perintah dan grafik.
- Nol error console dan nol overflow horizontal pada 390px.

## Desain
Token di :root, tema terang sebagai default. Semua halaman memakai satu palet. Permukaan: --paper #faf9f5, --paper-2 #f2efe6, --paper-3 #ffffff. Teks: --ink #1a1915, --ink-2 #4a473e, --muted #6f6c63, --faint #8c8a84. Garis: --line #d8d5ca, --line-2 #b9b4a6. Aksi solid memakai --ink dengan teks --paper. Aksen: --sage #5a7d5e, --sage-2 #7a9a7e, permukaan aksen --sage-3 #e7eee3. Bayangan memakai --sh #1a1915. Status hanya untuk status: --ok #4f7253, --warn #8a6a2f, --err #8c3b2e. Fokus --ink. Tema gelap memakai nama token yang sama dengan nilai gelap: --paper #141310, --paper-2 #1b1a16, --paper-3 #232119, --ink #f2efe6, --ink-2 #c8c3b5, --muted #9a968c, --faint #7d796f, --line #2e2c26, --line-2 #454138, --sage #8fb08f, --sage-2 #a3c1a3, --sage-3 #22301f, --sh #3a372f. Tipografi Inter 13px/1.5, judul letter-spacing negatif, label angka JetBrains Mono huruf besar. Radius 6 sampai 8px, lebar isi 1240px, sidebar 232px.

## Tema
Akar memakai html data-theme. Skrip inline di head membaca localStorage kunci yuntu-theme, fallback prefers-color-scheme, lalu set dataset.theme sebelum CSS dilukis. Tombol .theme-toggle berisi dua SVG: matahari kelas tt-sun dan bulan kelas tt-moon, dengan aria-pressed dan aria-label berganti. Transisi hanya warna 180ms; jangan animasikan ukuran atau posisi.

## Fitur wajib
1. Tujuh view: ringkasan, request, kunci, pemakaian, tagihan, pengaturan, dokumentasi. Sinkron dengan location.hash dan aria-current.
2. Empat kartu KPI per rentang, diambil dari dataset tetap.
3. Grafik batang dengan tab 7, 30, 90 hari, tooltip hover, dan panah kiri/kanan.
4. Tabel log: cari, filter status, urut kolom, pilih baris, menu aksi, paginasi 10 baris, ekspor CSV.
5. Kunci API: buat dengan nama, salin, cabut lewat dialog konfirmasi.
6. Preferensi yang tersimpan di localStorage kunci yuntu-prefs.
7. Palet perintah Ctrl+K dengan panah, Enter, Escape.
8. Toast dengan aksi Urungkan dan dialog native untuk aksi berisiko.

## Kriteria terima
- Klik menu mengubah view dan hash; reload membuka view yang sama.
- Pencarian log menyaring baris dan mereset paginasi.
- CSV terunduh dengan jumlah baris yang tampil.
- Ctrl+K, panah, Enter, Escape bekerja dan fokus kembali ke pemicu.
- Tema bertahan setelah reload; tidak ada permukaan terang tersisa di mode gelap.
- Pada 390px tidak ada overflow horizontal dan sidebar bisa dibuka lewat tombol menu.

## Jangan
- Jangan pakai href="#" atau tautan tanpa tujuan.
- Jangan biarkan tombol tanpa efek.
- Jangan tulis hex di luar blok token.
- Jangan mengarang angka sebagai data nyata; beri label contoh pada salinan.`,
      catatan: [
        'Dataset 7/30/90 hari sengaja tetap supaya review desain tidak berubah tiap reload.',
        'Dialog memakai elemen dialog native, jadi focus trap dan Escape tidak perlu ditulis ulang.',
        'Preferensi dan tema memakai kunci localStorage terpisah: yuntu-prefs dan yuntu-theme.'
      ]
    },

    /* ============================================================
       2. AI SAAS
       ============================================================ */
    {
      id: 'ai-saas',
      label: 'AI SaaS Landing',
      jalur: 'ai-saas/index.html',
      jenis: 'Template',
      ringkas: 'Landing page produk AI bernama Nodus: hero dengan terminal yang mengetik sendiri, tiga tab integrasi (curl, python, node), grid kemampuan, tiga paket harga dengan sakelar bulanan/tahunan, dialog konfirmasi paket, dan FAQ. Satu berkas, tanpa framework, tema terang dan gelap.',
      pengguna: 'Pendiri produk AI, tim pemasaran developer tool, dan siapa pun yang butuh halaman peluncuran dengan kredibilitas teknis.',
      masalah: [
        'Landing page AI biasanya penuh klaim tanpa satu pun contoh pemakaian yang bisa disalin.',
        'Contoh kode ditulis sebagai gambar sehingga tidak bisa dipilih dan tidak bisa disalin.',
        'Harga bulanan dan tahunan ditampilkan sebagai dua tabel terpisah, menyulitkan perbandingan.',
        'Tombol paket membuka halaman kosong atau tidak melakukan apa pun.',
        'Halaman berat karena animasi library besar, lalu patah saat pengguna meminta gerak dikurangi.'
      ],
      lingkup: {
        masuk: [
          'Hero dengan terminal beranimasi ketik, tombol ulang, dan tombol salin.',
          'Tiga tab contoh integrasi dengan panel yang bisa difokus dan disalin.',
          'Grid kemampuan produk dan bagian cara kerja.',
          'Tiga paket dengan sakelar siklus dan dialog konfirmasi berisi rincian.',
          'FAQ dengan elemen details, navigasi yang menempel saat digulir, dan menu mobile.',
          'Animasi muncul saat digulir yang dimatikan bila pengguna meminta gerak dikurangi.'
        ],
        keluar: [
          'Checkout dan pembayaran sungguhan; dialog hanya mencatat pilihan di layar.',
          'Dashboard pelanggan, autentikasi, dan backend.',
          'Gambar produk hasil render atau aset berbayar.',
          'Klaim performa yang tidak bisa dibuktikan.'
        ]
      },
      userStories: [
        { sebagai: 'developer', ingin: 'menyalin contoh curl yang benar dalam satu klik', agar: 'bisa mencoba endpoint sebelum mendaftar' },
        { sebagai: 'calon pelanggan', ingin: 'membandingkan harga bulanan dan tahunan di tempat yang sama', agar: 'tahu penghematan tahunan tanpa menghitung manual' },
        { sebagai: 'pengunjung', ingin: 'membaca ringkasan kemampuan tanpa menggulir halaman panjang', agar: 'cepat menilai apakah produk ini relevan' },
        { sebagai: 'pengguna ponsel', ingin: 'membuka menu dan memilih paket dengan satu tangan', agar: 'tidak tersesat di halaman yang padat' },
        { sebagai: 'pembaca', ingin: 'memahami bahwa angka harga adalah contoh', agar: 'tidak salah mengira ini penawaran nyata' }
      ],
      fitur: [
        { area: 'Hero', nama: 'Terminal mengetik', detail: 'Nama model diketik karakter demi karakter, punya tombol ulang untuk memutar animasi, dan tombol salin yang menyalin seluruh isi terminal lalu berubah label menjadi tersalin.' },
        { area: 'Integrasi', nama: 'Tiga tab kode', detail: 'Tab curl, python, dan node memakai peran tab dengan aria-selected dan tabindex berputar; panah kiri/kanan memindahkan tab, panel yang tidak aktif disembunyikan.' },
        { area: 'Kemampuan', nama: 'Grid fitur', detail: 'Kartu berisi judul, penjelasan satu paragraf, dan penanda kecil; seluruhnya teks, tanpa ikon dekoratif yang memperlambat muat.' },
        { area: 'Harga', nama: 'Sakelar siklus', detail: 'Tombol bulanan dan tahunan memakai aria-pressed; harga dihitung ulang, label hemat muncul, dan angka berganti dengan transisi pendek yang dimatikan saat gerak dikurangi.' },
        { area: 'Dialog paket', nama: 'Rincian sebelum lanjut', detail: 'Klik paket membuka dialog berisi nama paket, siklus, harga, total tagihan, dan catatan bahwa ini demo statis; tombol batal dan pakai paket ini sama-sama menutup dialog.' },
        { area: 'FAQ', nama: 'Details native', detail: 'Lima pertanyaan memakai elemen details sehingga bisa dibuka tanpa JavaScript dan tetap terbaca pembaca layar.' },
        { area: 'Navigasi', nama: 'Menempel dan menu mobile', detail: 'Header mendapat garis dan latar buram setelah digulir enam piksel; di layar sempit menu berubah menjadi panel dengan tombol aria-expanded.' },
        { area: 'Animasi', nama: 'Muncul saat digulir', detail: 'Kelas up dan in memakai IntersectionObserver; bila prefers-reduced-motion aktif, semua elemen langsung tampil tanpa transisi.' },
        { area: 'Tema', nama: 'Terang dan gelap', detail: 'Kedua tema memakai nama token yang sama dari satu palet bersama: permukaan --paper dan aksen --sage, bukan warna aksen khusus halaman. Pilihan disimpan di localStorage kunci yuntu-theme.' },
        { area: 'Tipografi', nama: 'Skala dan lebar', detail: 'Inter untuk isi 15.5px dengan tinggi baris 1.6, JetBrains Mono untuk label dan kode, lebar isi maksimum 1120px, judul letter-spacing negatif tajam.' }
      ],
      kriteria: [
        'Tombol ulang memutar animasi terminal dari awal dan tombol salin menyalin teks lengkap, bukan potongan yang sedang tampil.',
        'Tab kode berpindah panel, panah kiri/kanan bekerja, dan hanya satu panel terlihat pada satu waktu.',
        'Sakelar tahunan mengubah ketiga harga, menampilkan label hemat 20 persen, dan kembali konsisten saat ditekan lagi.',
        'Klik paket membuka dialog berisi harga yang sama dengan kartu, dan Escape menutupnya.',
        'Tema bertahan setelah reload dan seluruh permukaan ikut berubah.',
        'Pada 390px tidak ada overflow horizontal dan menu mobile bisa dibuka serta ditutup.',
        'Dengan prefers-reduced-motion aktif, tidak ada animasi ketik maupun transisi muncul.'
      ],
      nonFungsional: [
        'Satu berkas, tanpa gambar berat; semua ilustrasi memakai CSS atau SVG inline.',
        'Nol error console dan nol permintaan jaringan selain Google Fonts.',
        'Semua teks bisa dibaca pada kontras minimal 4.5:1 di kedua tema.',
        'Animasi terminal berhenti saat tab tidak terlihat agar tidak membakar CPU.'
      ],
      nonGoals: [
        'Tidak memproses pembayaran dan tidak mengirim data ke server.',
        'Tidak mengklaim angka pelanggan, uptime, atau penghematan sebagai fakta.',
        'Tidak menyediakan halaman login atau area pelanggan.'
      ],
      skill: [
        { nama: 'Tipografi dan hierarki halaman', kenapa: 'Landing page dinilai dari keterbacaan judul, jarak antarbagian, dan panjang baris; semuanya ditentukan token, bukan selera saat menulis.' },
        { nama: 'Animasi yang bisa dimatikan', kenapa: 'Terminal dan reveal harus tetap rapi saat prefers-reduced-motion aktif, tanpa menyisakan elemen tak terlihat.' },
        { nama: 'Pola tab yang aksesibel', kenapa: 'Peran tab, aria-selected, dan tabindex berputar menentukan apakah contoh kode bisa dipakai tanpa mouse.' },
        { nama: 'Penulisan salinan teknis', kenapa: 'Klaim harus spesifik dan jujur; satu kalimat berlebihan merusak kredibilitas seluruh halaman.' }
      ],
      struktur: `ai-saas/
  index.html        (satu file: CSS + markup + JS inline)
    <head>          skrip tema pra-render, Google Fonts, token :root + html[data-theme="dark"]
    .nav            brand, tautan bagian, toggle tema, tombol menu mobile
    .hero           terminal beranimasi, judul, dua CTA
    #cara-kerja     tiga langkah
    #integrasi      tab curl / python / node
    #produk         grid kemampuan
    #harga          sakelar siklus + tiga paket
    #faq            lima details
    dialog#planDlg  rincian paket
    <script>        animasi ketik, tab, harga, dialog, tema`,
      prompt: `## Tujuan
Bangun landing page produk AI bernama Nodus yang meyakinkan tanpa berbohong: satu berkas, tema ganda, contoh kode yang bisa disalin, dan harga yang bisa dibandingkan di tempat. Semua angka contoh dan harus ditandai.

## File
- ai-saas/index.html - satu-satunya berkas yang dibuat atau diubah.
- Jangan sentuh berkas lain.

## Stack & batasan
- HTML + CSS + JavaScript vanilla dalam satu berkas. Tanpa framework, tanpa build, tanpa pustaka animasi.
- Google Fonts boleh: Inter dan JetBrains Mono.
- Salinan bahasa Indonesia, nada percakapan profesional, tanpa istilah pemasaran kosong.
- Hormati prefers-reduced-motion: hentikan animasi ketik, transisi harga, dan reveal.
- Nol error console. Nol overflow horizontal pada 390px. Semua kontrol bisa dijangkau Tab.

## Desain
Token di :root. Satu palet untuk seluruh halaman: permukaan --paper #faf9f5, --paper-2 #f2efe6, --paper-3 #ffffff. Teks --ink #1a1915, --ink-2 #4a473e, --muted #6f6c63, --faint #8c8a84. Garis --line #d8d5ca, --line-2 #b9b4a6. Aksi --ink #1a1915 dengan teks --paper. Aksen --sage #5a7d5e, --sage-2 #7a9a7e, permukaan aksen --sage-3 #e7eee3. Bayangan --sh #1a1915. Status hanya untuk status: --ok #4f7253, --warn #8a6a2f, --err #8c3b2e. Fokus --ink. Tema gelap memakai nama token yang sama dengan nilai gelap: --paper #141310, --paper-2 #1b1a16, --paper-3 #232119, --ink #f2efe6, --ink-2 #c8c3b5, --muted #9a968c, --faint #7d796f, --line #2e2c26, --line-2 #454138, --sage #8fb08f, --sage-2 #a3c1a3, --sage-3 #22301f, --sh #3a372f. Tipografi Inter 15.5px/1.6 untuk isi, judul 600 dengan letter-spacing -.045em, mono 10px huruf besar untuk label. Lebar isi --max 1120px, padding tepi 24px, radius 6 sampai 8px.

## Tema
html data-theme dengan skrip inline pra-render di head: baca localStorage kunci yuntu-theme, fallback ke prefers-color-scheme, set dataset.theme sebelum cat. Tombol .theme-toggle berisi SVG matahari kelas tt-sun dan SVG bulan kelas tt-moon; tampilkan salah satu lewat selektor html[data-theme="dark"]. Sertakan aria-pressed dan aria-label yang berganti. Transisi hanya warna, 180ms.

## Fitur wajib
1. Terminal hero: ketik nama model per karakter, tombol ulang, tombol salin dengan label tersalin.
2. Tiga tab integrasi curl, python, node dengan peran tab, aria-selected, dan panah kiri/kanan.
3. Grid kemampuan minimal enam kartu teks.
4. Tiga paket: Gratis, Pro, Tim. Sakelar bulanan/tahunan menghitung ulang harga dan menampilkan hemat 20 persen.
5. Klik paket membuka dialog berisi nama, siklus, harga, total, dan catatan demo statis.
6. FAQ lima pertanyaan memakai elemen details.
7. Header menempel dengan latar buram setelah digulir, plus menu mobile dengan aria-expanded.
8. Reveal saat digulir memakai IntersectionObserver, dimatikan saat gerak dikurangi.
9. Tema terang dan gelap tersimpan di localStorage.

## Kriteria terima
- Salin pada terminal menghasilkan teks penuh, bukan potongan.
- Panah kiri/kanan memindahkan tab dan hanya satu panel terlihat.
- Sakelar tahunan mengubah ketiga harga dan menampilkan label hemat.
- Dialog menampilkan harga identik; Escape menutup dan fokus kembali.
- Tema bertahan setelah reload tanpa kedip putih.
- Pada 390px tidak ada overflow horizontal; menu mobile berfungsi.

## Jangan
- Jangan pakai href="#".
- Jangan biarkan tombol tanpa efek atau tab tanpa panel.
- Jangan tulis hex di luar blok token.
- Jangan mengarang jumlah pelanggan, uptime, atau penghematan sebagai fakta.`,
      catatan: [
        'Dialog paket menegaskan bahwa tidak ada tagihan sungguhan; ini menjaga kejujuran demo.',
        'Tab memakai tabindex berputar supaya panah kiri/kanan tidak keluar dari grup.',
        'Animasi terminal berhenti saat dokumen tidak terlihat untuk menghemat CPU.'
      ]
    },

    /* ============================================================
       3. CHAT
       ============================================================ */
    {
      id: 'chat',
      label: 'Chat AI',
      jalur: 'chat/index.html',
      jenis: 'Template',
      ringkas: 'Antarmuka chat AI dua tema dengan rail riwayat yang bisa dicari, pengelompokan hari ini dan kemarin, empat pilihan model dengan gaya jawaban berbeda, lampiran file simulasi, streaming jawaban dengan tombol berhenti, salin pesan, ulangi jawaban, ganti nama percakapan, ekspor, dan penyimpanan di localStorage.',
      pengguna: 'Pembuat produk AI yang butuh kerangka antarmuka chat, dan tim yang ingin menilai alur percakapan sebelum menulis backend.',
      masalah: [
        'Contoh antarmuka chat biasanya hanya satu kolom pesan tanpa riwayat, tanpa model, dan tanpa cara menghapus.',
        'Streaming dipalsukan dengan setTimeout yang tidak bisa dihentikan, sehingga tombol berhenti tidak berarti apa-apa.',
        'Riwayat hilang setiap reload karena tidak ada penyimpanan, padahal itu inti pengalaman chat.',
        'Pesan panjang tanpa tombol salin memaksa orang menyeleksi teks secara manual.',
        'Gulir otomatis bertabrakan dengan keinginan membaca pesan lama.'
      ],
      lingkup: {
        masuk: [
          'Rail riwayat dengan pencarian, dua grup waktu, dan penanda percakapan aktif.',
          'Percakapan baru, ganti nama inline, hapus dengan dialog konfirmasi.',
          'Empat model dengan gaya jawaban berbeda dan menu pemilih.',
          'Lampiran file simulasi: pilih, tampilkan chip dengan ukuran, hapus sebelum kirim.',
          'Streaming jawaban per kata, tombol berhenti, ulangi jawaban terakhir.',
          'Salin pesan, ekspor percakapan, dan penyimpanan localStorage.',
          'Drawer rail di layar sempit dan tema terang/gelap.'
        ],
        keluar: [
          'Panggilan API model sungguhan; jawaban berasal dari template lokal.',
          'Unggah file ke server; lampiran hanya metadata di layar.',
          'Akun, autentikasi, dan sinkronisasi antar-perangkat.',
          'Markdown penuh; hanya paragraf, blok kode, dan daftar sumber yang didukung.'
        ]
      },
      userStories: [
        { sebagai: 'pengguna', ingin: 'mencari percakapan lama berdasarkan kata kunci', agar: 'tidak perlu menggulir seluruh riwayat' },
        { sebagai: 'pengguna', ingin: 'menghentikan jawaban yang sedang mengalir', agar: 'bisa langsung mengoreksi pertanyaan' },
        { sebagai: 'pengguna', ingin: 'memilih model yang menjawab singkat atau mendalam', agar: 'menyesuaikan gaya jawaban dengan kebutuhan' },
        { sebagai: 'pengguna', ingin: 'menyalin satu jawaban utuh', agar: 'bisa menempelkannya ke dokumen kerja' },
        { sebagai: 'pengguna', ingin: 'menutup dan membuka kembali halaman tanpa kehilangan riwayat', agar: 'percakapan terasa seperti alat, bukan demo' }
      ],
      fitur: [
        { area: 'Riwayat', nama: 'Rail dengan pencarian', detail: 'Kolom cari menyaring judul percakapan secara langsung, hasil kosong menampilkan pesan jelas, dan rail bisa ditutup di layar sempit lewat tombol serta scrim.' },
        { area: 'Pengelompokan', nama: 'Hari ini dan kemarin', detail: 'Percakapan dikelompokkan berdasarkan label grup, dengan penanda jumlah pesan belum dibaca pada item tertentu.' },
        { area: 'Percakapan', nama: 'Baru, ganti nama, hapus', detail: 'Tombol baru membuat percakapan kosong dan memfokuskan input. Ganti nama berjalan inline dengan Enter menyimpan dan Escape membatalkan. Hapus memakai dialog konfirmasi.' },
        { area: 'Model', nama: 'Empat pilihan gaya', detail: 'Menu model menampilkan nama, deskripsi singkat, dan penanda aktif. Gaya memengaruhi panjang serta bentuk jawaban: ringkas, seimbang, mendalam, atau konteks lebar.' },
        { area: 'Lampiran', nama: 'Chip file simulasi', detail: 'Tombol lampirkan menambahkan chip berisi nama dan ukuran file, bisa dihapus satu per satu, dan ukuran total memengaruhi estimasi token.' },
        { area: 'Input', nama: 'Textarea tumbuh', detail: 'Tinggi textarea mengikuti isi sampai batas, Enter mengirim dan Shift+Enter menambah baris, tombol kirim nonaktif saat kosong atau saat streaming berjalan.' },
        { area: 'Streaming', nama: 'Kata demi kata', detail: 'Jawaban muncul bertahap dengan kursor berkedip; tombol berhenti menghentikan interval dan menyimpan potongan yang sudah tampil. Saat gerak dikurangi, jawaban langsung utuh.' },
        { area: 'Aksi pesan', nama: 'Salin dan ulangi', detail: 'Setiap jawaban punya tombol salin dengan umpan balik teks, dan jawaban terakhir bisa diulang lewat tombol di bar input.' },
        { area: 'Ekspor', nama: 'Unduh percakapan', detail: 'Menu opsi mengekspor percakapan aktif menjadi berkas teks berisi peran, waktu, dan isi pesan, lalu menampilkan toast.' },
        { area: 'Persistensi', nama: 'localStorage', detail: 'Percakapan, model aktif, dan percakapan terpilih disimpan; saat dimuat, data divalidasi dan dibersihkan sebelum dipakai agar berkas rusak tidak mematahkan halaman.' },
        { area: 'Gulir', nama: 'Menempel di bawah', detail: 'Halaman menggulir otomatis hanya bila pengguna sedang berada di bawah; menggulir ke atas menghentikan pemaksaan posisi.' },
        { area: 'Tema', nama: 'Terang dan gelap', detail: 'Token terpisah untuk rail, gelembung, dan blok kode; pilihan disimpan di localStorage kunci yuntu-theme dan diterapkan sebelum cat.' }
      ],
      kriteria: [
        'Mengirim pesan memunculkan jawaban bertahap, dan tombol berhenti menghentikan aliran tanpa menghapus teks yang sudah tampil.',
        'Pencarian riwayat menyaring item; percakapan yang dipilih tetap terbuka setelah reload.',
        'Ganti nama tersimpan saat Enter dan batal saat Escape; hapus meminta konfirmasi lebih dulu.',
        'Memilih model lain mengubah bentuk jawaban berikutnya dan bertahan setelah reload.',
        'Salin pesan memberi umpan balik dan isi yang tersalin sama dengan teks di layar.',
        'Pada 390px rail menjadi drawer, tidak ada overflow horizontal, dan input tetap terlihat di atas papan ketik.',
        'Dengan prefers-reduced-motion aktif, jawaban muncul langsung tanpa animasi kursor.'
      ],
      nonFungsional: [
        'Satu berkas, tanpa dependency, di bawah 120 KB.',
        'Nol error console meski localStorage kosong, rusak, atau penuh.',
        'Streaming memakai satu interval dan selalu dibersihkan saat selesai atau dihentikan.',
        'Kontras teks pesan minimal 4.5:1 di kedua tema.'
      ],
      nonGoals: [
        'Tidak memanggil model AI sungguhan dan tidak mengirim data keluar.',
        'Tidak menyimpan file; lampiran hanya metadata di memori.',
        'Tidak menjanjikan akurasi jawaban; ini contoh alur, bukan asisten nyata.'
      ],
      skill: [
        { nama: 'Pengelolaan state percakapan', kenapa: 'Percakapan aktif, model, lampiran, dan status streaming harus konsisten; satu objek state mencegah pesan nyasar ke thread lain.' },
        { nama: 'Animasi streaming yang bisa dibatalkan', kenapa: 'Interval harus dibersihkan tepat waktu, jika tidak jawaban ganda muncul dan tombol berhenti berbohong.' },
        { nama: 'Persistensi yang tahan rusak', kenapa: 'Data localStorage bisa kosong atau cacat; validasi saat muat menentukan apakah halaman tetap hidup.' },
        { nama: 'Aksesibilitas area chat', kenapa: 'Fokus, urutan baca, dan label tombol ikon menentukan apakah alur bisa dipakai pembaca layar.' }
      ],
      struktur: `chat/
  index.html        (satu file: CSS + markup + JS inline)
    <head>          skrip tema pra-render, Google Fonts, token :root + html[data-theme="dark"]
    .rail           riwayat: cari, grup hari ini/kemarin, tombol baru
    .main           topbar, judul yang bisa diganti nama, menu model, menu opsi
    .thread         daftar pesan, keadaan kosong
    .composer       textarea, lampiran, pilih model, ulangi, kirim
    dialog          konfirmasi hapus
    <script>        SEED, state, streaming, persistensi, ekspor, tema`,
      prompt: `## Tujuan
Bangun antarmuka chat AI bernama Nodus Chat: rail riwayat yang bisa dicari, empat model dengan gaya jawaban berbeda, streaming yang benar-benar bisa dihentikan, dan riwayat yang bertahan setelah reload. Jawaban simulasi lokal dan harus jujur begitu.

## File
- chat/index.html - satu-satunya berkas yang dibuat atau diubah.
- Jangan sentuh berkas lain di repo.

## Stack & batasan
- HTML + CSS + JavaScript vanilla dalam satu berkas. Tanpa framework, tanpa build, tanpa JS eksternal.
- Google Fonts boleh: Inter dan JetBrains Mono.
- Salinan bahasa Indonesia, nada santai tetapi jelas.
- Hormati prefers-reduced-motion: jawaban tampil langsung, tanpa kursor berkedip.
- Nol error console meski localStorage kosong atau rusak.
- Nol overflow horizontal pada 390px; input tetap terjangkau saat rail terbuka.

## Desain
Token di :root. Satu palet untuk seluruh halaman: --paper #faf9f5, --paper-2 #f2efe6, --paper-3 #ffffff. Teks --ink #1a1915, --ink-2 #4a473e, --muted #6f6c63, --faint #8c8a84. Garis --line #d8d5ca, --line-2 #b9b4a6. Gelembung pengguna memakai --paper-2 dengan garis --line-2. Blok kode memakai --paper-2 dengan teks --ink. Aksen --sage #5a7d5e, --sage-2 #7a9a7e, permukaan aksen --sage-3 #e7eee3. Bayangan --sh #1a1915. Status hanya untuk status: --ok #4f7253, --warn #8a6a2f, --err #8c3b2e. Fokus --ink. Tema gelap memakai nama token yang sama dengan nilai gelap: --paper #141310, --paper-2 #1b1a16, --paper-3 #232119, --ink #f2efe6, --ink-2 #c8c3b5, --muted #9a968c, --faint #7d796f, --line #2e2c26, --line-2 #454138, --sage #8fb08f, --sage-2 #a3c1a3, --sage-3 #22301f, --sh #3a372f. Tipografi Inter 14 sampai 15px, mono JetBrains Mono untuk kode dan label kecil, radius gelembung 10 sampai 12px.

## Tema
html data-theme, skrip inline pra-render membaca localStorage kunci yuntu-theme lalu fallback ke prefers-color-scheme. Tombol .theme-toggle berisi SVG matahari tt-sun dan bulan tt-moon dengan aria-pressed serta aria-label berganti. Transisi warna 180ms saja; jangan animasikan tinggi atau posisi.

## Fitur wajib
1. Rail riwayat dengan pencarian langsung dan dua grup waktu.
2. Percakapan baru, ganti nama inline dengan Enter simpan dan Escape batal, hapus lewat dialog.
3. Menu empat model; gaya memengaruhi panjang dan bentuk jawaban.
4. Lampiran simulasi berupa chip nama dan ukuran, bisa dihapus.
5. Textarea tumbuh, Enter kirim, Shift+Enter baris baru, tombol kirim nonaktif saat kosong.
6. Streaming per kata dengan kursor dan tombol berhenti yang menyimpan potongan.
7. Salin per pesan dengan umpan balik, ulangi jawaban terakhir.
8. Ekspor percakapan aktif ke berkas teks.
9. Persistensi percakapan, model, dan pilihan aktif di localStorage.
10. Gulir otomatis hanya saat pengguna berada di bawah.
11. Drawer rail di layar sempit dengan scrim.

## Kriteria terima
- Kirim memicu jawaban bertahap; berhenti menghentikan aliran dan menyisakan teks.
- Reload mempertahankan percakapan, model, dan percakapan aktif.
- Pencarian menyaring rail; hasil kosong menampilkan pesan, bukan ruang kosong.
- Ganti nama dan hapus berperilaku sesuai konfirmasi.
- Salin menghasilkan teks yang sama dengan yang terlihat.
- Pada 390px tidak ada overflow horizontal dan composer tetap terpakai.

## Jangan
- Jangan pakai href="#".
- Jangan biarkan tombol tanpa efek, termasuk tombol lampirkan dan opsi.
- Jangan tulis hex di luar blok token.
- Jangan mengklaim jawaban berasal dari model sungguhan.`,
      catatan: [
        'Jawaban dibuat dari template lokal yang dipilih berdasarkan kata kunci, jadi tidak ada permintaan jaringan.',
        'Data localStorage divalidasi saat muat; berkas rusak tidak boleh mematahkan halaman.',
        'Estimasi token hanya hitungan kasar dari jumlah karakter, ditandai sebagai perkiraan.'
      ]
    },

    /* ============================================================
       4. AUTH
       ============================================================ */
    {
      id: 'auth',
      label: 'Auth',
      jalur: 'auth/index.html',
      jenis: 'Template',
      ringkas: 'Halaman autentikasi dua panel: kiri sebagai konteks merek, kanan berisi tab Masuk dan Daftar. Validasi per field, meter kekuatan sandi tiga tingkat, tombol lihat sandi, ingat email di localStorage, dialog lupa sandi dengan keadaan terkirim, dan layar konfirmasi cek email.',
      pengguna: 'Tim produk yang butuh halaman masuk dan daftar yang siap dipakai, serta desainer yang ingin menilai keadaan galat dan keadaan selesai.',
      masalah: [
        'Form auth contoh hanya menguji jalur sukses; keadaan galat, memuat, dan selesai tidak pernah digambar.',
        'Pesan galat muncul sebagai alert sehingga pengguna kehilangan konteks field mana yang salah.',
        'Tombol lihat sandi tidak mengembalikan fokus dan tidak memperbarui label aksesibilitas.',
        'Sakelar tab Masuk dan Daftar menghapus isian yang sudah diketik tanpa peringatan.',
        'Halaman mengklaim mengirim email padahal tidak ada backend, menyesatkan penguji.'
      ],
      lingkup: {
        masuk: [
          'Tab Masuk dan Daftar dengan judul serta subjudul yang berganti.',
          'Validasi per field saat blur dan saat submit, dengan pesan bahasa Indonesia di bawah field.',
          'Meter kekuatan sandi tiga tingkat dan tombol lihat/sembunyikan sandi.',
          'Ingat email lewat localStorage, dipulihkan saat halaman dibuka.',
          'Dialog lupa sandi dengan keadaan terkirim dan pengembalian fokus.',
          'Tombol OAuth yang jujur memberi tahu bahwa ini demo.',
          'Layar selesai berisi alamat email dan tombol kembali.'
        ],
        keluar: [
          'Autentikasi nyata, sesi, token, dan panggilan server.',
          'Pendaftaran akun sungguhan atau pengiriman email.',
          'Captcha, verifikasi nomor, dan multi-faktor.',
          'Klaim keamanan tingkat produksi.'
        ]
      },
      userStories: [
        { sebagai: 'pengguna baru', ingin: 'mendaftar dengan sandi yang cukup kuat', agar: 'tidak ditolak setelah mengisi seluruh form' },
        { sebagai: 'pengguna', ingin: 'melihat field mana yang salah dan kenapa', agar: 'bisa memperbaiki tanpa menebak' },
        { sebagai: 'pengguna', ingin: 'menyembunyikan sandi saat orang lain lewat', agar: 'isian tetap privat' },
        { sebagai: 'pengguna lupa sandi', ingin: 'meminta tautan reset dan tahu langkah berikutnya', agar: 'tidak bingung setelah menekan tombol' },
        { sebagai: 'pengguna sering kembali', ingin: 'email terakhir sudah terisi', agar: 'tidak mengetik ulang setiap hari' }
      ],
      fitur: [
        { area: 'Tab', nama: 'Masuk dan Daftar', detail: 'Dua tab dengan peran tab, aria-selected, dan panel yang disembunyikan. Panah kiri/kanan berpindah tab; judul serta subjudul ikut berubah.' },
        { area: 'Validasi', nama: 'Per field', detail: 'Email diperiksa formatnya, sandi minimal delapan karakter dan wajib memuat angka saat daftar, nama minimal dua karakter, dan syarat wajib dicentang.' },
        { area: 'Galat', nama: 'Pesan sebaris', detail: 'Pesan muncul di bawah field dengan aria-live, field mendapat aria-invalid, dan galat dibersihkan saat tab berpindah atau form direset.' },
        { area: 'Kekuatan', nama: 'Meter tiga tingkat', detail: 'Panjang delapan karakter, adanya angka, dan panjang dua belas atau simbol menaikkan tingkat; label berubah dari lemah ke kuat.' },
        { area: 'Sandi', nama: 'Lihat dan sembunyikan', detail: 'Tombol mata mengganti tipe input, memperbarui aria-label dan aria-pressed, lalu mengembalikan fokus ke tombol setelah diklik.' },
        { area: 'Ingat email', nama: 'localStorage', detail: 'Centang ingat saya menyimpan email di kunci yuntu-remember-email; saat halaman dibuka, email diisi ulang dan centang aktif.' },
        { area: 'Lupa sandi', nama: 'Dialog dua keadaan', detail: 'Dialog meminta email, memvalidasi, lalu berganti ke keadaan terkirim yang menyebut email yang dimasukkan tanpa memastikan akun ada.' },
        { area: 'Selesai', nama: 'Layar cek email', detail: 'Setelah submit valid, tombol menunjukkan keadaan memuat lalu berganti ke layar konfirmasi berisi alamat email dan tombol kembali.' },
        { area: 'OAuth', nama: 'Tombol jujur', detail: 'Tombol GitHub dan Google menampilkan toast bahwa ini demo statis, bukan membuka alur palsu yang berujung halaman kosong.' },
        { area: 'Tema', nama: 'Terang dan gelap', detail: 'Permukaan kertas hangat pada tema terang dan permukaan gelap netral pada tema gelap; pilihan disimpan di localStorage kunci yuntu-theme.' }
      ],
      kriteria: [
        'Submit form kosong menandai setiap field wajib dan memfokuskan field pertama yang salah.',
        'Email tanpa format benar menampilkan pesan spesifik dan tidak mengirim form.',
        'Sandi kurang dari delapan karakter atau tanpa angka saat daftar ditolak dengan pesan yang sesuai.',
        'Tombol mata mengganti tipe input, label aksesibilitas ikut berubah, dan fokus kembali ke tombol.',
        'Dialog lupa sandi menutup dengan Escape dan mengembalikan fokus ke tombol pemicu.',
        'Centang ingat saya bertahan setelah reload; menghapusnya membersihkan nilai tersimpan.',
        'Pada 390px panel tunggal, tidak ada overflow horizontal, dan semua field tetap terlihat.'
      ],
      nonFungsional: [
        'Satu berkas, tanpa dependency, di bawah 70 KB.',
        'Nol error console pada semua jalur: valid, tidak valid, dialog, dan tema.',
        'Fokus terlihat jelas di semua kontrol dengan outline 2px.',
        'Tidak ada data yang dikirim keluar; email hanya disimpan lokal bila diminta.'
      ],
      nonGoals: [
        'Tidak melakukan autentikasi dan tidak membuat sesi.',
        'Tidak mengirim email reset atau verifikasi.',
        'Tidak menjadi rujukan keamanan produksi; ini contoh antarmuka dan keadaan.'
      ],
      skill: [
        { nama: 'Validasi form yang manusiawi', kenapa: 'Pesan harus menunjuk field dan alasan, bukan satu kalimat umum di atas form.' },
        { nama: 'Aksesibilitas dialog', kenapa: 'Fokus awal, Escape, dan pengembalian fokus menentukan apakah alur lupa sandi bisa diselesaikan dengan keyboard.' },
        { nama: 'Manajemen keadaan form', kenapa: 'Tab, galat, memuat, dan selesai saling menimpa; urutan reset menentukan apakah galat lama ikut hilang.' },
        { nama: 'Penulisan mikro', kenapa: 'Satu kalimat galat yang tepat mengurangi percobaan ulang lebih banyak daripada pesan panjang.' }
      ],
      struktur: `auth/
  index.html        (satu file: CSS + markup + JS inline)
    <head>          skrip tema pra-render, Google Fonts, token :root + html[data-theme="dark"]
    .side           panel kiri: merek, kutipan, penanda versi
    .panel          tab, judul, form masuk, form daftar, opsi OAuth, footer
    #done           layar cek email
    dialog          reset kata sandi, dua keadaan
    <script>        validasi, meter, ingat email, dialog, tema`,
      prompt: `## Tujuan
Bangun halaman autentikasi dua panel dengan tab Masuk dan Daftar yang benar-benar memvalidasi isian, menunjukkan keadaan galat, memuat, dan selesai. Ini contoh antarmuka, bukan autentikasi nyata; salinan harus jujur.

## File
- auth/index.html - satu-satunya berkas yang dibuat atau diubah.
- Jangan sentuh berkas lain.

## Stack & batasan
- HTML + CSS + JavaScript vanilla dalam satu berkas. Tanpa framework, tanpa build, tanpa JS eksternal.
- Google Fonts boleh: Inter dan JetBrains Mono.
- Salinan bahasa Indonesia, nada tenang dan langsung.
- Hormati prefers-reduced-motion: hilangkan animasi tukar panel dan spinner, ganti dengan perubahan teks.
- Nol error console; nol overflow horizontal pada 390px; semua field terjangkau Tab.

## Desain
Token di :root. Satu palet untuk seluruh halaman: --paper #faf9f5, --paper-2 #f2efe6, --paper-3 #ffffff. Teks --ink #1a1915, --ink-2 #4a473e, --muted #6f6c63, --faint #8c8a84. Garis --line #d8d5ca, --line-2 #b9b4a6. Tombol utama memakai --ink dengan teks --paper. Aksen --sage #5a7d5e, --sage-2 #7a9a7e, permukaan aksen --sage-3 #e7eee3. Meter sandi memakai tangga dari garis ke aksen: --line-2 #b9b4a6, --sage-2 #7a9a7e, --sage #5a7d5e. Bayangan --sh #1a1915. Status hanya untuk status: --ok #4f7253, --warn #8a6a2f, --err #8c3b2e. Fokus --ink. Tema gelap memakai nama token yang sama dengan nilai gelap: --paper #141310, --paper-2 #1b1a16, --paper-3 #232119, --ink #f2efe6, --ink-2 #c8c3b5, --muted #9a968c, --faint #7d796f, --line #2e2c26, --line-2 #454138, --sage #8fb08f, --sage-2 #a3c1a3, --sage-3 #22301f, --sh #3a372f. Tipografi Inter 14px untuk label dan isi, mono untuk penanda kecil, radius 6 sampai 8px.

## Tema
html data-theme dengan skrip inline pra-render di head yang membaca localStorage kunci yuntu-theme dan fallback ke prefers-color-scheme. Tombol .theme-toggle berisi SVG matahari tt-sun dan bulan tt-moon dengan aria-pressed serta aria-label berganti. Transisi warna 180ms; jangan animasikan ukuran panel.

## Fitur wajib
1. Tab Masuk dan Daftar dengan peran tab, aria-selected, dan panah kiri/kanan.
2. Validasi per field saat blur dan submit: format email, sandi minimal 8 karakter, angka wajib saat daftar, nama minimal 2 karakter, syarat wajib.
3. Pesan galat sebaris dengan aria-live dan aria-invalid pada field.
4. Meter kekuatan sandi tiga tingkat dengan label lemah, sedang, kuat.
5. Tombol lihat/sembunyikan sandi yang memperbarui label dan mengembalikan fokus.
6. Ingat email di localStorage kunci yuntu-remember-email, dipulihkan saat muat.
7. Dialog lupa sandi dua keadaan: isi email, lalu konfirmasi terkirim.
8. Keadaan memuat, lalu layar cek email berisi alamat yang diketik.
9. Tombol OAuth menampilkan toast bahwa ini demo.
10. Tema terang dan gelap tersimpan.

## Kriteria terima
- Submit kosong menandai semua field wajib dan memfokuskan yang pertama salah.
- Email salah format dan sandi pendek menghasilkan pesan spesifik.
- Tombol mata mengganti tipe input dan label aksesibilitasnya.
- Escape menutup dialog dan fokus kembali ke tombol pemicu.
- Ingat saya bertahan setelah reload; hapus centang membersihkan nilai.
- Pada 390px hanya satu panel terlihat dan tidak ada overflow horizontal.

## Jangan
- Jangan pakai href="#".
- Jangan biarkan tombol OAuth, lupa sandi, atau lihat sandi tanpa efek.
- Jangan tulis hex di luar blok token.
- Jangan mengklaim email benar-benar terkirim atau akun benar-benar dibuat.`,
      catatan: [
        'Dialog reset menyebut email yang diketik tanpa memastikan akun ada, supaya tidak membocorkan keberadaan akun.',
        'Tombol OAuth sengaja memberi tahu bahwa ini demo daripada membuka alur palsu.',
        'Meter kekuatan hanya heuristik panjang dan variasi karakter, bukan penilaian keamanan.'
      ]
    },

    /* ============================================================
       5. PRICING
       ============================================================ */
    {
      id: 'pricing',
      label: 'Pricing',
      jalur: 'pricing/index.html',
      jenis: 'Template',
      ringkas: 'Halaman harga dengan tiga paket, sakelar bulanan/tahunan berdiskon 20 persen, pemilih mata uang Rupiah dan Dolar memakai kurs tetap, tabel perbandingan yang bisa menyembunyikan baris identik, FAQ akordeon, dan dialog rincian paket.',
      pengguna: 'Tim produk SaaS yang butuh halaman harga mandiri, dan desainer yang perlu menguji perilaku angka saat siklus serta mata uang berubah.',
      masalah: [
        'Halaman harga sering menampilkan angka statis sehingga diskon tahunan hanya klaim di teks.',
        'Perbandingan paket panjang memaksa orang membaca baris yang isinya sama di semua kolom.',
        'Pemilih mata uang mengubah simbol tanpa mengubah nilai, menyesatkan pembeli.',
        'Tombol paket membuka halaman baru yang tidak ada.',
        'FAQ berupa paragraf panjang tanpa cara membuka dan menutup.'
      ],
      lingkup: {
        masuk: [
          'Tiga paket: Gratis, Pro, Tim, dengan harga bulanan dan tahunan.',
          'Sakelar siklus dengan label hemat dan transisi angka singkat.',
          'Pemilih mata uang IDR dan USD memakai kurs tetap yang dinyatakan terbuka.',
          'Dialog rincian paket berisi daftar fitur, siklus, harga, dan total.',
          'Tabel perbandingan dengan tombol sembunyikan baris identik dan hitungan baris tersembunyi.',
          'FAQ akordeon yang bisa dibuka satu per satu.',
          'Header menempel, panel navigasi mobile, dan tema ganda.'
        ],
        keluar: [
          'Checkout, pajak, dan pembayaran sungguhan.',
          'Konversi mata uang waktu nyata; kurs sengaja tetap.',
          'Halaman akun atau dasbor setelah memilih paket.',
          'Diskon khusus, kupon, atau penagihan tahunan otomatis.'
        ]
      },
      userStories: [
        { sebagai: 'calon pembeli', ingin: 'melihat harga tahunan per bulan dan penghematannya', agar: 'bisa memutuskan siklus tanpa kalkulator' },
        { sebagai: 'pembeli internasional', ingin: 'melihat harga dalam Dolar dengan kurs yang jelas', agar: 'tahu perkiraan biaya tanpa menebak' },
        { sebagai: 'pengguna', ingin: 'menyembunyikan baris perbandingan yang sama di semua paket', agar: 'hanya melihat perbedaan yang penting' },
        { sebagai: 'pengguna', ingin: 'membaca rincian satu paket sebelum memilih', agar: 'tidak salah memilih kuota' },
        { sebagai: 'pengguna ponsel', ingin: 'membuka FAQ dan menu tanpa menggulir ke atas', agar: 'tetap menemukan jawaban dengan cepat' }
      ],
      fitur: [
        { area: 'Paket', nama: 'Tiga kartu harga', detail: 'Gratis, Pro, dan Tim dengan harga, catatan singkat, daftar fitur bertanda centang, dan tombol aksi. Paket tengah ditandai sebagai paling sering dipilih.' },
        { area: 'Siklus', nama: 'Bulanan dan tahunan', detail: 'Tombol segmen dengan aria-pressed; tahunan menghitung total dua belas bulan dikali 0,8 lalu dibagi dua belas, menampilkan harga per bulan dan nominal hemat per tahun.' },
        { area: 'Mata uang', nama: 'IDR dan USD', detail: 'Pemilih mengubah semua angka termasuk harga add-on; kurs tetap Rp16.200 per USD dinyatakan di catatan agar tidak terlihat seperti kurs waktu nyata.' },
        { area: 'Transisi', nama: 'Angka berganti', detail: 'Saat siklus atau mata uang berubah, angka diberi kelas swap singkat lalu diganti; bila gerak dikurangi, angka berganti langsung.' },
        { area: 'Dialog', nama: 'Rincian paket', detail: 'Klik tombol paket membuka dialog berisi nama, siklus aktif, harga, total tagihan, daftar fitur, dan catatan demo statis; Escape serta tombol batal menutup.' },
        { area: 'Perbandingan', nama: 'Sembunyikan baris sama', detail: 'Tombol diff membaca teks sel, menyembunyikan baris yang seluruh nilainya identik, menyembunyikan judul grup yang kosong, dan menampilkan jumlah baris yang disembunyikan.' },
        { area: 'FAQ', nama: 'Akordeon', detail: 'Setiap item punya tombol dengan aria-expanded dan panel yang dibuka dengan transisi tinggi; membuka satu item tidak memaksa item lain tertutup.' },
        { area: 'Navigasi', nama: 'Menempel dan mobile', detail: 'Header mendapat garis setelah digulir; di layar sempit menu menjadi panel dengan aria-expanded dan bisa ditutup dengan Escape.' },
        { area: 'Add-on', nama: 'Harga tambahan', detail: 'Baris tambahan seperti request ekstra memakai atribut data-add sehingga harganya ikut berubah saat siklus atau mata uang diganti.' },
        { area: 'Tema', nama: 'Terang dan gelap', detail: 'Permukaan kertas pada tema terang dan permukaan gelap memakai nama token yang sama dari satu palet, dengan aksen --sage yang tidak berubah per halaman; pilihan disimpan di localStorage kunci yuntu-theme.' }
      ],
      kriteria: [
        'Menekan tahunan mengubah ketiga harga, menampilkan label hemat, dan menekan bulanan mengembalikan angka semula.',
        'Mengganti mata uang mengubah semua harga termasuk add-on, dan catatan kurs ikut berubah.',
        'Klik paket membuka dialog dengan harga identik; Escape menutup dan fokus kembali ke tombol.',
        'Tombol perbandingan menyembunyikan baris identik, menampilkan jumlahnya, dan bisa dikembalikan.',
        'FAQ membuka dan menutup dengan aria-expanded yang benar; satu item tidak menutup item lain.',
        'Tema bertahan setelah reload; pada 390px tidak ada overflow horizontal.',
        'Tidak ada tombol yang tidak menghasilkan perubahan terlihat.'
      ],
      nonFungsional: [
        'Satu berkas, tanpa dependency, di bawah 80 KB.',
        'Nol error console pada semua kombinasi siklus dan mata uang.',
        'Angka selalu diformat dengan locale id-ID dan tanpa desimal palsu.',
        'Kontras teks harga dan label minimal 4.5:1 di kedua tema.'
      ],
      nonGoals: [
        'Tidak memproses pembayaran dan tidak menyimpan pilihan paket.',
        'Tidak memakai kurs waktu nyata; kurs tetap dan dinyatakan.',
        'Tidak mengklaim diskon sebagai penawaran yang mengikat.'
      ],
      skill: [
        { nama: 'Pemformatan angka dan mata uang', kenapa: 'Harga adalah inti halaman; locale, pembulatan, dan satuan harus konsisten di kartu, dialog, dan add-on.' },
        { nama: 'Logika perbandingan tabel', kenapa: 'Menyembunyikan baris identik butuh membaca sel, menjaga judul grup, dan menghitung sisa baris dengan benar.' },
        { nama: 'Aksesibilitas akordeon', kenapa: 'aria-expanded dan hubungan tombol-panel menentukan apakah FAQ bisa dipakai tanpa mouse.' },
        { nama: 'Kejujuran penawaran', kenapa: 'Kurs tetap dan label demo harus terlihat, bukan disembunyikan di catatan kaki.' }
      ],
      struktur: `pricing/
  index.html        (satu file: CSS + markup + JS inline)
    <head>          skrip tema pra-render, Google Fonts, token :root + html[data-theme="dark"]
    .nav            brand, tautan, toggle tema, burger
    #paket          sakelar siklus, pemilih mata uang, tiga kartu
    #bandingkan     tabel perbandingan + tombol diff
    #faq            akordeon
    #mulai          ajakan akhir
    dialog#planDlg  rincian paket
    <script>        harga, kurs, dialog, diff, akordeon, tema`,
      prompt: `## Tujuan
Bangun halaman harga mandiri dengan tiga paket, sakelar bulanan/tahunan, pemilih mata uang, tabel perbandingan yang bisa diringkas, dan dialog rincian paket. Semua angka harus konsisten di seluruh halaman dan kejujuran demo harus terlihat.

## File
- pricing/index.html - satu-satunya berkas yang dibuat atau diubah.
- Jangan sentuh berkas lain.

## Stack & batasan
- HTML + CSS + JavaScript vanilla dalam satu berkas. Tanpa framework, tanpa build, tanpa JS eksternal.
- Google Fonts boleh: Inter 400/500/600/700 dan JetBrains Mono 400/500.
- Salinan bahasa Indonesia, angka memakai toLocaleString locale id-ID.
- Hormati prefers-reduced-motion: hilangkan transisi angka dan transisi tinggi akordeon.
- Nol error console pada semua kombinasi siklus dan mata uang. Nol overflow horizontal pada 390px.

## Desain
Token di :root. Satu palet untuk seluruh halaman: --paper #faf9f5, --paper-2 #f2efe6, --paper-3 #ffffff. Teks --ink #1a1915, --ink-2 #4a473e, --muted #6f6c63, --faint #8c8a84. Garis --line #d8d5ca, --line-2 #b9b4a6. Aksi --ink #1a1915 dengan teks --paper. Aksen --sage #5a7d5e, --sage-2 #7a9a7e, permukaan aksen --sage-3 #e7eee3. Bayangan --sh #1a1915. Status hanya untuk status: --ok #4f7253, --warn #8a6a2f, --err #8c3b2e. Fokus --ink. Tema gelap memakai nama token yang sama dengan nilai gelap: --paper #141310, --paper-2 #1b1a16, --paper-3 #232119, --ink #f2efe6, --ink-2 #c8c3b5, --muted #9a968c, --faint #7d796f, --line #2e2c26, --line-2 #454138, --sage #8fb08f, --sage-2 #a3c1a3, --sage-3 #22301f, --sh #3a372f. Tipografi Inter dengan judul 600 letter-spacing negatif, mono 10px huruf besar untuk label kecil, lebar isi maksimum 1120px, radius 8 sampai 12px pada kartu.

## Tema
html data-theme dengan skrip inline pra-render membaca localStorage kunci yuntu-theme lalu fallback ke prefers-color-scheme. Tombol .theme-toggle berisi SVG matahari tt-sun dan bulan tt-moon, aria-pressed dan aria-label berganti. Transisi hanya warna, 180ms.

## Fitur wajib
1. Tiga paket dengan harga, daftar fitur, dan tombol aksi.
2. Sakelar bulanan/tahunan dengan diskon 20 persen; tampilkan harga per bulan dan hemat per tahun.
3. Pemilih mata uang IDR dan USD dengan kurs tetap Rp16.200 per USD yang dinyatakan di catatan.
4. Harga add-on ikut berubah saat siklus atau mata uang diganti.
5. Dialog rincian paket: nama, siklus, harga, total, daftar fitur, catatan demo.
6. Tabel perbandingan dengan tombol sembunyikan baris identik dan hitungan baris tersembunyi.
7. FAQ akordeon dengan aria-expanded dan panel yang bisa dibuka-tutup.
8. Header menempel dan panel navigasi mobile dengan Escape untuk menutup.
9. Tema terang dan gelap tersimpan.

## Kriteria terima
- Tahunan mengubah ketiga harga dan menampilkan hemat; bulanan mengembalikan angka awal.
- Ganti mata uang mengubah kartu, dialog, dan add-on secara konsisten.
- Dialog menampilkan harga sama dengan kartu; Escape menutup dan fokus kembali.
- Tombol perbandingan menyembunyikan baris identik dan menampilkan jumlahnya.
- Akordeon membuka satu item tanpa menutup item lain.
- Pada 390px tidak ada overflow horizontal dan tabel bisa digulir di dalam wadahnya.

## Jangan
- Jangan pakai href="#".
- Jangan biarkan tombol paket, mata uang, atau FAQ tanpa efek.
- Jangan tulis hex di luar blok token.
- Jangan mengklaim kurs waktu nyata atau pembayaran sungguhan.`,
      catatan: [
        'Diskon tahunan dihitung dari dua belas kali harga bulanan dikali 0,8, bukan angka yang ditempel.',
        'Kurs tetap dinyatakan terbuka supaya pembaca tidak mengira itu konversi waktu nyata.',
        'Baris identik di tabel perbandingan dihitung dari teks sel, sehingga penambahan fitur baru tetap bekerja.'
      ]
    },

    /* ============================================================
       6. DOCS
       ============================================================ */
    {
      id: 'docs',
      label: 'Docs',
      jalur: 'docs/index.html',
      jenis: 'Template',
      ringkas: 'Halaman dokumentasi tiga kolom: sidebar empat grup yang bisa dilipat, pencarian dengan hasil yang bisa dipilih lewat keyboard, menu versi, drawer daftar isi di layar sempit, tab kode curl/python/node, tombol salin per blok, dan daftar isi yang menyorot bagian aktif saat digulir.',
      pengguna: 'Tim developer relations dan penulis teknis yang butuh kerangka dokumentasi API tanpa generator situs.',
      masalah: [
        'Dokumentasi contoh biasanya tidak punya pencarian, sehingga pembaca harus menebak letak satu parameter.',
        'Blok kode tanpa tombol salin memaksa penyeleksian manual yang sering salah.',
        'Daftar isi tidak menyorot posisi baca, jadi pembaca kehilangan jejak di halaman panjang.',
        'Sidebar penuh tautan mati dan grup yang tidak bisa dilipat.',
        'Versi dokumen ditampilkan sebagai teks statis tanpa cara berpindah.'
      ],
      lingkup: {
        masuk: [
          'Sidebar dengan empat grup yang bisa dibuka dan ditutup, plus keadaan tanpa hasil.',
          'Pencarian instan yang menyaring tautan sidebar dan menampilkan hasil dengan sorotan kata.',
          'Menu versi dengan pilihan dan penanda aktif.',
          'Drawer daftar isi di bawah 900px dengan scrim dan Escape.',
          'Daftar isi kanan yang menyorot bagian aktif lewat IntersectionObserver.',
          'Tab kode curl, python, node dengan peran tab dan panah.',
          'Tombol salin per panel dengan umpan balik, plus fallback execCommand.',
          'Tabel parameter, blok galat, dan tautan lanjutan.'
        ],
        keluar: [
          'Generator dokumentasi, markdown loader, atau pencarian sisi server.',
          'Multi-bahasa dan versi dokumen yang benar-benar berbeda isinya.',
          'Contoh respons dari API sungguhan.',
          'Analitik atau pelacakan pembaca.'
        ]
      },
      userStories: [
        { sebagai: 'developer', ingin: 'mencari parameter berdasarkan nama dan langsung melompat ke bagiannya', agar: 'tidak membaca seluruh halaman' },
        { sebagai: 'developer', ingin: 'menyalin contoh curl yang benar tanpa salah pilih', agar: 'bisa mencoba endpoint segera' },
        { sebagai: 'pembaca', ingin: 'tahu sedang berada di bagian mana', agar: 'tidak kehilangan posisi saat menggulir halaman panjang' },
        { sebagai: 'pengguna ponsel', ingin: 'membuka daftar isi sebagai panel', agar: 'tidak terjebak di sidebar sempit' },
        { sebagai: 'pembaca versi lama', ingin: 'melihat penanda versi yang sedang dibuka', agar: 'tahu dokumen ini berlaku untuk versi apa' }
      ],
      fitur: [
        { area: 'Sidebar', nama: 'Empat grup terlipat', detail: 'Tombol grup memakai aria-expanded dan mengontrol panelnya; ikon chevron berputar, dan keadaan tertutup tetap terbaca pembaca layar.' },
        { area: 'Pencarian', nama: 'Saring langsung', detail: 'Mengetik menyaring tautan sidebar, menyorot kecocokan, menampilkan daftar hasil dengan peran listbox, dan memunculkan keadaan nol hasil yang jelas.' },
        { area: 'Keyboard', nama: 'Panah dan Enter', detail: 'Panah atas/bawah memindahkan pilihan hasil, Enter membuka bagian terkait, Escape menutup pencarian dan mengembalikan fokus ke tombol pencarian.' },
        { area: 'Versi', nama: 'Menu pilihan', detail: 'Tombol versi membuka daftar dengan peran listbox, menandai pilihan aktif, dan menutup saat Escape atau klik di luar.' },
        { area: 'Daftar isi', nama: 'Sorot bagian aktif', detail: 'IntersectionObserver dengan rootMargin menandai tautan yang sesuai bagian terlihat; saat mencapai dasar halaman, bagian terakhir dipilih.' },
        { area: 'Tab kode', nama: 'curl, python, node', detail: 'Tiga tab dengan aria-selected dan tabindex berputar; panah kiri/kanan berpindah, dan hanya satu panel terlihat.' },
        { area: 'Salin', nama: 'Per blok kode', detail: 'Tombol salin mengambil teks panel aktif, memakai navigator.clipboard, dan jatuh ke textarea plus execCommand bila API tidak tersedia; label berubah menjadi tersalin.' },
        { area: 'Drawer', nama: 'Daftar isi mobile', detail: 'Di bawah 900px sidebar menjadi panel geser dengan scrim, tombol tutup, dan penguncian gulir; Escape menutup dan fokus kembali ke tombol pembuka.' },
        { area: 'Isi', nama: 'Tabel dan blok galat', detail: 'Tabel parameter memakai kepala tetap dan sel kode mono; blok galat menampilkan kode status, arti, dan tindakan yang disarankan.' },
        { area: 'Tema', nama: 'Kertas hangat dan gelap', detail: 'Kedua tema memakai satu palet bersama: latar --paper, sidebar --paper-2, panel --paper-3, dengan aksen --sage; pilihan disimpan di localStorage kunci yuntu-theme.' }
      ],
      kriteria: [
        'Mencari kata yang ada menyaring sidebar dan menampilkan hasil; kata yang tidak ada menampilkan keadaan nol hasil.',
        'Panah dan Enter pada hasil pencarian memindahkan pilihan dan membuka bagian yang benar.',
        'Klik grup sidebar membuka dan menutup panelnya dengan aria-expanded yang sesuai.',
        'Tab kode berpindah panel, panah kiri/kanan bekerja, dan salin menghasilkan teks panel aktif.',
        'Menggulir halaman memindahkan sorotan daftar isi ke bagian yang terlihat.',
        'Di bawah 900px drawer terbuka dan tertutup dengan Escape; pada 390px tidak ada overflow horizontal.',
        'Tema bertahan setelah reload tanpa kedip warna.'
      ],
      nonFungsional: [
        'Satu berkas, tanpa dependency, di bawah 90 KB.',
        'Nol error console; clipboard yang ditolak tidak melempar galat ke pengguna.',
        'Pencarian berjalan di bawah 50ms untuk jumlah tautan di halaman ini.',
        'Kontras teks isi minimal 4.5:1 di kedua tema, termasuk teks kode.'
      ],
      nonGoals: [
        'Tidak memuat konten dari markdown atau API eksternal.',
        'Tidak menyediakan pencarian lintas versi.',
        'Tidak mengklaim contoh respons sebagai keluaran nyata.'
      ],
      skill: [
        { nama: 'Pola navigasi dokumentasi', kenapa: 'Sidebar, pencarian, dan daftar isi harus saling menunjuk tanpa saling menimpa status aktif.' },
        { nama: 'Aksesibilitas combobox', kenapa: 'Hasil pencarian dengan peran listbox dan panah menentukan apakah pencarian bisa dipakai tanpa mouse.' },
        { nama: 'Penulisan teknis', kenapa: 'Tabel parameter dan blok galat harus ringkas serta tepat; satu deskripsi kabur membuat pembaca menebak.' },
        { nama: 'Clipboard yang tahan gagal', kenapa: 'navigator.clipboard bisa ditolak; fallback dan umpan balik menentukan apakah tombol salin terasa bekerja.' }
      ],
      struktur: `docs/
  index.html        (satu file: CSS + markup + JS inline)
    <head>          skrip tema pra-render, Google Fonts, token :root + html[data-theme="dark"]
    .top            brand, pencarian, menu versi, tombol daftar isi
    .side           empat grup tautan yang bisa dilipat
    .doc            judul, paragraf, tabel parameter, tab kode, blok galat
    .toc            daftar isi kanan yang menyorot bagian aktif
    <script>        pencarian, versi, drawer, tab, salin, scrollspy, tema`,
      prompt: `## Tujuan
Bangun halaman dokumentasi API tiga kolom yang benar-benar bisa dipakai: sidebar terlipat, pencarian instan dengan navigasi keyboard, tab kode yang bisa disalin, dan daftar isi yang mengikuti posisi baca. Isi contoh harus jelas.

## File
- docs/index.html - satu-satunya berkas yang dibuat atau diubah.
- Jangan sentuh berkas lain.

## Stack & batasan
- HTML + CSS + JavaScript vanilla dalam satu berkas. Tanpa framework, tanpa build, tanpa JS eksternal.
- Google Fonts boleh: Inter dan JetBrains Mono.
- Salinan bahasa Indonesia, istilah teknis tetap dalam bentuk aslinya.
- Hormati prefers-reduced-motion: matikan transisi drawer, akordeon, dan gulir halus.
- Nol error console, termasuk saat clipboard ditolak. Nol overflow horizontal pada 390px.

## Desain
Token di :root. Satu palet untuk seluruh halaman: --paper #faf9f5, --paper-2 #f2efe6, --paper-3 #ffffff. Teks --ink #1a1915, --ink-2 #4a473e, --muted #6f6c63, --faint #8c8a84. Garis --line #d8d5ca, --line-2 #b9b4a6. Kode memakai --paper-2 sebagai latar, --paper-3 untuk kepala blok, teks --ink, dan --sage-3 untuk sorotan hasil pencarian. Aksen --sage #5a7d5e, --sage-2 #7a9a7e. Bayangan --sh #1a1915. Status hanya untuk status: --ok #4f7253, --warn #8a6a2f, --err #8c3b2e. Fokus --ink. Tema gelap memakai nama token yang sama dengan nilai gelap: --paper #141310, --paper-2 #1b1a16, --paper-3 #232119, --ink #f2efe6, --ink-2 #c8c3b5, --muted #9a968c, --faint #7d796f, --line #2e2c26, --line-2 #454138, --sage #8fb08f, --sage-2 #a3c1a3, --sage-3 #22301f, --sh #3a372f. Tipografi Inter 14 sampai 15px dengan tinggi baris 1.7 untuk isi, JetBrains Mono 12.5px untuk kode, sidebar 260px, daftar isi 200px.

## Tema
html data-theme dengan skrip inline pra-render membaca localStorage kunci yuntu-theme dan fallback ke prefers-color-scheme. Tombol .theme-toggle berisi SVG matahari tt-sun dan bulan tt-moon dengan aria-pressed serta aria-label berganti. Transisi hanya warna, 180ms.

## Fitur wajib
1. Sidebar empat grup yang bisa dilipat dengan aria-expanded.
2. Pencarian yang menyaring tautan, menyorot kecocokan, menampilkan hasil, dan punya keadaan nol hasil.
3. Panah atas/bawah dan Enter pada hasil pencarian; Escape menutup dan mengembalikan fokus.
4. Menu versi dengan peran listbox dan penanda aktif.
5. Daftar isi kanan yang menyorot bagian aktif memakai IntersectionObserver.
6. Tab kode curl, python, node dengan peran tab dan panah kiri/kanan.
7. Tombol salin per panel dengan fallback execCommand dan label tersalin.
8. Drawer daftar isi di bawah 900px dengan scrim, tombol tutup, dan Escape.
9. Tabel parameter dan blok galat berisi kode status, arti, dan tindakan.
10. Tema terang dan gelap tersimpan.

## Kriteria terima
- Pencarian menyaring sidebar; hasil bisa dipilih dengan panah lalu Enter.
- Kata tanpa hasil menampilkan keadaan kosong yang terbaca.
- Grup sidebar membuka dan menutup dengan status aria yang benar.
- Tab kode berpindah panel; salin menyalin isi panel aktif.
- Sorotan daftar isi berpindah saat halaman digulir.
- Di bawah 900px drawer berfungsi dan Escape menutupnya.
- Pada 390px tidak ada overflow horizontal dan blok kode bisa digulir sendiri.

## Jangan
- Jangan pakai href="#".
- Jangan biarkan tautan sidebar atau tombol versi tanpa tujuan.
- Jangan tulis hex di luar blok token.
- Jangan mengklaim contoh respons sebagai keluaran API nyata.`,
      catatan: [
        'Pencarian hanya menyaring tautan di halaman ini; tidak ada indeks sisi server.',
        'Fallback clipboard dipakai saat API modern ditolak browser, sehingga tombol tetap bekerja di konteks tidak aman.',
        'Scrollspy memakai rootMargin negatif agar bagian aktif berganti saat judul mendekati atas, bukan saat sudah lewat.'
      ]
    },

    /* ============================================================
       7. GALERI + SITUS UTAMA
       ============================================================ */
    {
      id: 'galeri',
      label: 'Gallery + Main Site',
      jalur: 'index.html',
      jenis: 'Galeri + Situs',
      ringkas: 'Galeri brutalist berisi sembilan kartu template yang semuanya bisa dibuka, lengkap dengan animasi tumpukan kanvas, maskot yang berkedip, filter kategori, dan hitungan hasil. Situs utama di sekitarnya terdiri dari demo produk KeyForge, lembar penawaran, halaman jasa, halaman otomasi, dan portofolio - semuanya statis, satu berkas per halaman.',
      pengguna: 'Pemilik studio kecil yang menjual jasa halaman dan otomasi, serta calon klien yang menilai kemampuan lewat karya yang bisa dibuka langsung.',
      masalah: [
        'Portofolio sering berupa gambar mockup yang tidak bisa diklik, sehingga klaim tidak bisa diverifikasi.',
        'Galeri template memakai label segera pada kartu yang sebenarnya belum ada, menipu pengunjung.',
        'Setiap halaman memakai gaya berbeda tanpa benang merah, membuat situs terasa seperti kumpulan file lepas.',
        'Halaman jasa menulis harga samar dan berakhir dengan ajakan hubungi sales.',
        'Tema gelap dan terang tidak konsisten antar halaman sehingga perpindahan terasa patah.'
      ],
      lingkup: {
        masuk: [
          'Galeri sembilan kartu live dengan filter kategori dan hitungan hasil.',
          'Animasi kanvas tumpukan template, maskot berkedip, dan tilt kartu saat hover.',
          'Demo produk KeyForge: tab kode, salin perintah pasang, FAQ, dan harga.',
          'Lembar penawaran satu halaman dengan paket, lingkup, dan alur kerja.',
          'Halaman jasa, halaman otomasi, dan portofolio dengan struktur masing-masing.',
          'Tema terang dan gelap dengan kunci localStorage yang sama di semua halaman.',
          'Animasi muncul saat digulir yang dimatikan bila gerak dikurangi.'
        ],
        keluar: [
          'Formulir kontak dengan backend; tautan kontak memakai kanal yang sudah ada.',
          'Sistem pembayaran dan faktur.',
          'Blog, CMS, atau panel admin untuk mengelola galeri.',
          'Halaman yang belum dibuat; tidak ada kartu berlabel segera.'
        ]
      },
      userStories: [
        { sebagai: 'calon klien', ingin: 'membuka setiap contoh dan menilai sendiri', agar: 'percaya pada klaim tanpa perlu penjelasan tambahan' },
        { sebagai: 'pengunjung', ingin: 'menyaring galeri berdasarkan jenis halaman', agar: 'hanya melihat yang relevan dengan kebutuhannya' },
        { sebagai: 'calon klien', ingin: 'melihat harga dan lingkup di halaman penawaran', agar: 'bisa memutuskan tanpa menelepon dulu' },
        { sebagai: 'pembaca ponsel', ingin: 'semua halaman tetap terbaca dan tidak melebar', agar: 'bisa menilai dari perangkat yang dipakai sehari-hari' },
        { sebagai: 'pengunjung', ingin: 'pilihan tema bertahan saat berpindah halaman', agar: 'tidak perlu mengganti tema berulang kali' }
      ],
      fitur: [
        { area: 'Galeri', nama: 'Sembilan kartu live', detail: 'Setiap kartu adalah tautan langsung ke halaman template, dengan pratinjau CSS, kategori, judul, satu paragraf penjelas, dan tag. Tidak ada kartu berlabel segera.' },
        { area: 'Filter', nama: 'Kategori dan hitungan', detail: 'Tombol Semua, Dashboard, AI, Auth, Marketing, dan Docs menyaring kartu berdasarkan atribut data-cat; hitungan di kanan berubah mengikuti jumlah yang tampil.' },
        { area: 'Kanvas', nama: 'Tumpukan template', detail: 'Kanvas dua dimensi menggambar beberapa bidang bertumpuk yang bergerak pelan mengikuti waktu; animasi berhenti saat gerak dikurangi atau tab tidak terlihat.' },
        { area: 'Maskot', nama: 'Berkedip berkala', detail: 'Maskot PNG dengan lapisan SVG mata yang berkedip pada interval tetap, miring mengikuti pointer, dan tidak aktif saat gerak dikurangi.' },
        { area: 'Kartu', nama: 'Tilt saat hover', detail: 'Hanya pada perangkat dengan pointer presisi; kartu sedikit miring mengikuti posisi kursor dan kembali rata saat keluar.' },
        { area: 'Reveal', nama: 'Muncul saat digulir', detail: 'Kelas up dan in memakai IntersectionObserver dengan ambang rendah; bila observer tidak tersedia, semua elemen langsung tampil.' },
        { area: 'KeyForge', nama: 'Demo produk', detail: 'Hero dengan panel kode, tiga tab curl/python/node, tombol salin perintah pasang, bagian fitur, harga, dan FAQ.' },
        { area: 'Penawaran', nama: 'Lembar satu halaman', detail: 'Tampil seperti kertas di atas meja: paket, yang termasuk, di luar paket, dan alur kerja, dengan aksen --sage dan tipografi Inter Tight.' },
        { area: 'Jasa', nama: 'Halaman layanan', detail: 'Tiga contoh jenis usaha, paket harga, empat langkah proses, dan blok pertanyaan umum, ditutup ajakan lewat WhatsApp.' },
        { area: 'Otomasi', nama: 'Halaman layanan', detail: 'Daftar pekerjaan yang bisa diotomasi, perbandingan sebelum-sesudah, paket harga, dan hitungan balik modal sederhana.' },
        { area: 'Portofolio', nama: 'Daftar kerja', detail: 'Daftar proyek bernomor dengan pratinjau, bagian tentang, layanan, dan kontak; tanpa gambar besar dan tanpa animasi berlebihan.' },
        { area: 'Tema', nama: 'Satu kunci lintas halaman', detail: 'Semua halaman membaca localStorage kunci yuntu-theme dan menerapkannya sebelum cat, sehingga pilihan bertahan saat berpindah dari galeri ke situs utama.' }
      ],
      kriteria: [
        'Sembilan kartu galeri bisa diklik dan masing-masing membuka berkas template yang benar.',
        'Filter kategori menyaring kartu dan hitungan di kanan menunjukkan jumlah yang tampil.',
        'Mengganti tema di galeri lalu membuka halaman utama tetap memakai tema yang sama.',
        'Semua halaman pada 390px tidak mengalami overflow horizontal dan teks tetap terbaca.',
        'Dengan prefers-reduced-motion aktif, kanvas, kedipan maskot, tilt, dan reveal berhenti tanpa menyisakan elemen tak terlihat.',
        'Tidak ada tautan href="#" dan tidak ada tombol tanpa efek di keenam halaman.',
        'Setiap klaim di halaman jasa dan otomasi punya dasar yang bisa dibuka pembaca, bukan angka karangan.'
      ],
      nonFungsional: [
        'Tiap halaman satu berkas, tanpa dependency, dan bisa dibuka langsung dari sistem berkas.',
        'Nol error console di semua halaman, termasuk saat localStorage diblokir.',
        'Nol permintaan jaringan selain Google Fonts dan satu berkas maskot.',
        'Kontras teks minimal 4.5:1 di kedua tema pada semua halaman.'
      ],
      nonGoals: [
        'Tidak menjual produk atau memproses pesanan.',
        'Tidak mengumpulkan data pengunjung, tanpa analitik dan tanpa cookie pelacak.',
        'Tidak mengklaim jumlah klien, proyek, atau pendapatan yang tidak dapat dibuktikan.'
      ],
      skill: [
        { nama: 'Desain editorial brutalist', kenapa: 'Galeri bergantung pada grid tegas, garis tipis, dan tipografi serif-mono; tanpa disiplin token hasilnya terlihat berantakan, bukan tegas.' },
        { nama: 'Animasi kanvas yang hemat', kenapa: 'Satu loop requestAnimationFrame harus berhenti saat tidak terlihat, jika tidak baterai terkuras di halaman statis.' },
        { nama: 'Konsistensi lintas halaman', kenapa: 'Enam halaman dengan tata letak berbeda tetap memakai satu palet dan satu kunci tema, sehingga perpindahan tidak terasa patah.' },
        { nama: 'Penulisan penawaran jujur', kenapa: 'Harga, lingkup, dan batasan harus spesifik; klaim samar merusak kepercayaan lebih cepat daripada tidak ada klaim.' },
        { nama: 'Aksesibilitas navigasi', kenapa: 'Menu mobile, filter, dan tautan kartu menentukan apakah situs bisa dipakai tanpa mouse.' }
      ],
      struktur: `HYTAMKAN_YUNTU/
  index.html              galeri brutalist, 8 kartu live, filter, kanvas, maskot
  penawaran.html          lembar penawaran: paket, lingkup, alur
  jasa/index.html         halaman jasa: contoh, paket, proses, tanya
  otomasi/index.html      halaman otomasi: kandidat, paket, ROI
  portofolio/index.html   daftar kerja, tentang, layanan, kontak
  assets/
    mascot.png            maskot galeri
  keyforge/index.html     demo produk: hero, tab kode, harga, FAQ
  dashboard/index.html    admin console
  ai-saas/index.html      landing produk AI
  chat/index.html         antarmuka chat
  auth/index.html         masuk dan daftar
  pricing/index.html      halaman harga
  docs/index.html         dokumentasi API
  prompt/
    index.html            halaman PRD: rail entri, tab, palet
    data.js               berkas ini: PRD dan prompt
  template/
    index.html            stub: pindah ke galeri di akar
    <template>/index.html stub: pindah ke /<template>/`,
      prompt: `## Tujuan
Rapikan galeri dan situs utama sebagai satu keluarga: sembilan kartu yang benar-benar bisa dibuka, plus lima halaman pendukung yang konsisten tema, jujur pada klaim, dan rapi di ponsel.

## File
- index.html - galeri, filter, kanvas, maskot.
- keyforge/index.html - demo produk KeyForge.
- penawaran.html - lembar penawaran.
- jasa/index.html, otomasi/index.html, portofolio/index.html.
- Jangan sentuh berkas di dashboard, ai-saas, chat, auth, pricing, docs, atau prompt/data.js.

## Stack & batasan
- HTML + CSS + JavaScript vanilla, satu berkas per halaman. Tanpa framework, build, atau JS eksternal.
- Google Fonts boleh: Inter, Inter Tight, Fraunces, JetBrains Mono.
- Salinan bahasa Indonesia; nada langsung, tanpa istilah pemasaran kosong.
- Hormati prefers-reduced-motion: hentikan kanvas, kedipan maskot, tilt kartu, dan reveal.
- Nol error console meski localStorage diblokir; nol overflow horizontal pada 390px.

## Desain
Satu palet untuk seluruh halaman, galeri maupun situs utama. Terang: --paper #faf9f5, --paper-2 #f2efe6, --paper-3 #ffffff, --ink #1a1915, --ink-2 #4a473e, --muted #6f6c63, --faint #8c8a84, --line #d8d5ca, --line-2 #b9b4a6. Aksen --sage #5a7d5e, --sage-2 #7a9a7e, permukaan aksen --sage-3 #e7eee3, bayangan keras --sh #1a1915. Gelap memakai nama token yang sama dengan nilai gelap: --paper #141310, --paper-2 #1b1a16, --paper-3 #232119, --ink #f2efe6, --ink-2 #c8c3b5, --muted #9a968c, --faint #7d796f, --line #2e2c26, --line-2 #454138, --sage #8fb08f, --sage-2 #a3c1a3, --sage-3 #22301f, --sh #3a372f. Status hanya untuk status: --ok #4f7253 pada terang dan #8fb08f pada gelap, --warn #8a6a2f dan #d8b878, --err #8c3b2e dan #d98a7d. Tipografi Fraunces untuk judul dan JetBrains Mono untuk label, lebar isi 1160px.

## Tema
Semua halaman memakai html data-theme dan skrip inline pra-render di head yang membaca localStorage kunci yuntu-theme lalu fallback ke prefers-color-scheme. Tombol .theme-toggle berisi SVG matahari tt-sun dan bulan tt-moon dengan aria-pressed serta aria-label berganti. Transisi hanya warna, 180ms. Jangan animasikan tinggi, lebar, atau posisi.

## Fitur wajib
1. Galeri: sembilan kartu live dengan tautan nyata, kategori, dan tag.
2. Filter kategori dengan hitungan hasil yang ikut berubah.
3. Kanvas tumpukan berhenti saat gerak dikurangi.
4. Maskot berkedip dan tilt pada pointer presisi.
5. Reveal digulir dengan IntersectionObserver, fallback langsung tampil.
6. KeyForge: tab kode, salin perintah pasang, FAQ, harga.
7. Penawaran: paket, lingkup, di luar paket, alur.
8. Jasa: contoh usaha, paket, empat langkah, tanya jawab.
9. Otomasi: kandidat, paket, hitungan balik modal.
10. Portofolio: daftar kerja bernomor, tentang, layanan, kontak.
11. Tema bertahan saat berpindah antar halaman.

## Kriteria terima
- Sembilan kartu membuka berkas yang benar; tidak ada kartu berlabel segera.
- Filter menyaring kartu dan hitungan di kanan sesuai.
- Tema dari galeri tetap aktif setelah membuka halaman utama.
- Pada 390px tidak ada overflow horizontal di keenam halaman.
- Dengan gerak dikurangi, tidak ada animasi berjalan atau elemen tersembunyi permanen.
- Tidak ada href="#" atau tombol tanpa efek.

## Jangan
- Jangan pakai href="#".
- Jangan biarkan tautan kartu, filter, atau tombol menu tanpa efek.
- Jangan tulis hex di luar blok token tiap halaman.
- Jangan mengarang jumlah klien, proyek, atau pendapatan.`,
      catatan: [
        'Kesembilan kartu galeri berstatus live dan menunjuk berkas yang benar-benar ada; tidak ada kartu placeholder.',
        'Halaman jasa, otomasi, dan portofolio berbagi kunci tema yang sama sehingga perpindahan tidak terasa patah.',
        'Animasi kanvas dan maskot berhenti saat gerak dikurangi agar halaman tetap terasa statis dan tenang.'
      ]
    },
    /* ============================================================
       8. SHOP
       ============================================================ */
    {
      id: 'shop',
      label: 'Toko & Keranjang',
      jalur: 'shop/index.html',
      jenis: 'Template',
      ringkas: 'Grid produk, filter kategori, keranjang yang tersimpan, kode diskon HEMAT10, dan dialog checkout. Totalnya benar-benar dihitung tanpa framework.',
      pengguna: 'Pembeli toko online, pengelola keranjang, dan desainer yang ingin memproses order',
      masalah: [
        'Grid produk tanpa filter memaksa pengguna melihat seluruh katalog sekaligus.',
        'Keranjang tidak tersimpan setelah reload halaman.',
        'Kode diskon HEMAT10 tidak diterima sistem.',
        'Opsi kirim (Reguler/Cepat/Ambil sendiri) tidak bekerja dengan benar.',
        'Dialog checkout tidak menampilkan nomor pesanan YT-XXXXXX.'
      ],
      lingkup: {
        masuk: [
          'Grid produk 3 kolom dengan 6 barang: Gayo Rp78.000, Toraja Rp84.000, cold brew Rp62.000, grinder Rp315.000, V60 Rp165.000, tote Rp95.000.',
          'Filter 6/3/2/1 per kategori (kopi, alat, merch).',
          'localStorage["yuntu-shop-cart"] untuk menyimpan keranjang di browser.',
          'Kode diskon HEMAT10 memberikan potongan 10 persen dari subtotal.',
          'Opsi pengiriman: Reguler Rp18.000 (3-5 hari), Cepat Rp32.000 (besok), Ambil sendiri Rp0.',
          'Dialog checkout dengan nomor pesanan YT-XXXXXX otomatis tergenerasi.'
        ],
        keluar: [
          'Backend, autentikasi nyata, dan panggilan API sungguhan.',
          'Checkout dan pembayaran real dengan gateway pembayaran.',
          'Konversi mata uang waktu nyata; kurs sengaja tetap.'
        ]
      },
      userStories: [
        { sebagai: 'pembeli', ingin: 'menambahkan produk ke keranjang dan melihat total berubah', agar: 'tahu barang sudah masuk ke keranjang',
          },
        { sebagai: 'pembeli', ingin: 'mengaplikasikan kode HEMAT10 dan melihat diskon berkurang dari subtotal', agar: 'tahu seberapa besar potongan yang didapat',
          },
        { sebagai: 'pembeli', ingin: 'memilih opsi kirim dan melihat total ulang dengan biaya ongkir', agar: 'tahu total akhir sebelum bayar',
          },
        { sebagai: 'pembeli', ingin: 'mengirim dialog checkout dan mendapatkan nomor pesanan YT-XXXXXX', agar: 'mempunya bukti transaksi simulasi',
          },
        { sebagai: 'pengguna', ingin: 'me reload halaman dan keranjang tetap tersimpan dengan tema yang sama', agar: 'belanjaannya tidak hilang saat refresh'
          }
      ],
      fitur: [
        { area: 'Grid produk', nama: '6 barang', detail: 'Gayo Rp78.000, Toraja Rp84.000, cold brew Rp62.000, grinder Rp315.000, V60 Rp165.000, tote Rp95.000, tampil 3 kolom dengan filter kategori.' },
        { area: 'Filter kategori', nama: '6/3/2/1', detail: 'Filter bekerja per kategori: kopi (6), alat (3), merch (2), dan 1 per halaman. Hidden barang sesuai filter.' },
        { area: 'Keranjang', nama: 'Penghitung otomatis', detail: 'Subtotal, diskon HEMAT10 -Rp32.100 dari Rp321.000, total reguler Rp307.900, atau total cepat Rp320.900.' },
        { area: 'Diskon', nama: 'Kode HEMAT10', detail: 'Potongan 10 persen dari subtotal jika kode dimasukan benar. Kode salah menampilkan pesan kesalahan.' },
        { area: 'Pengiriman', nama: 'Pilihan cepat/reguler/ambil sendiri', detail: 'Reguler Rp18.000 (3-5 hari), Cepat Rp32.000 (besok), Ambil sendiri Rp0. Total ikut berubah.' },
        { area: 'Dialog checkout', nama: 'Nomor YT-XXXXXX', detail: 'Nomor pesanan otomatis muncul saat checkout. Empty state saat keranjang kosong.' },
        { area: 'Filter 6/3/2/1', detail: 'Filter bekerja per kategori: kopi (6), alat (3), merch (2), dan 1 per halaman. Hidden barang sesuai filter.' },
        { area: 'prefers-reduced-motion', detail: 'Semua animasi dihentikan saat preferensi gerak dikurangi. Fokus tetap pada elemen utama.' }
      ],
      kriteria: [
        '2 barang → badge 2 terlihat di keranjang',
        'qty +1 → subtotal +Rp78.000',
        'HEMAT10 → diskon -Rp32.100 dari Rp321.000 dan total Rp307.900 dengan kirim reguler',
        'kode salah → msg bad',
        'kirim cepat → total Rp320.900',
        'reload → keranjang 3 dan tema tetap',
        'Escape → fokus #pay',
        'filter 6/3/2/1 bekerja dengan benar'
      ],
      nonFungsional: [
        'Satu berkas di bawah 200 KB, tanpa permintaan jaringan selain Google Fonts.',
        'Nol error dan nol peringatan di console saat semua view dibuka.',
        'Target waktu render awal di bawah satu detik pada laptop kelas menengah.',
        'Kontras teks minimal 4.5:1 untuk isi dan 3:1 untuk elemen antarmuka di kedua tema.',
        'Semua kontrol bisa dijangkau melalui Tab Navigator tanpa mouse.'
      ],
      nonGoals: [
        'Tidak memproses pembayaran dan tidak menyimpan data ke server nyata.',
        'Tidak mengklaim angka sebagai data nyata; semua angka adalah simulasi contoh.',
        'Tidak menyambung ke API sungguhan dan tidak memproses pembayaran.'
      ],
      skill: [
        { nama: 'Manajemen state vanilla', kenapa: 'State keranjang, filter, dan tema harus konsisten tanpa framework; satu objek state plus fungsi render lebih mudah diaudit.' },
        { nama: 'Aksesibilitas antarmuka', kenapa: 'Dialog native, aria-current, aria-pressed, dan navigasi panah menentukan apakah panel bisa dipakai tanpa mouse.' },
        { nama: 'Desain berbasis token', kenapa: 'Dua tema dengan puluhan permukaan hanya stabil kalau setiap warna berasal dari variabel, bukan hex lepas.' },
        { nama: 'Pengolahan data keranjang', kenapa: 'Filter, urut, hitungan items, dan validasi diskon saling bergantung; urutan operasinya menentukan kebenaran hasil.' }
      ],
      struktur: `shop/
  index.html        (satu file: CSS + markup + JS inline)
    <head>          skrip tema pra-render, Google Fonts, token :root + html[data-theme="dark"]
    markup          grid produk 3 kolom, filter, keranjang, dialog checkout, palet warna
    <script>        state state, render keranjang, filter, diskon, dialog, tema`,
      prompt: `## Tujuan
Bangun toko online mandiri bernama Warung Kopi: grid produk, filter kategori, keranjang yang tersimpan, kode diskon 10 persen dengan kode HEMAT10, dan dialog checkout. Semua angka dihitung secara dinamis. Tanpa framework, build, atau JS eksternal. Google Fonts boleh: Inter dan JetBrains Mono. Salinan bahasa Indonesia, angka memakai toLocaleString locale id-ID. Hormati prefers-reduced-motion: matikan animasi grafik dan gulir halus. Navigasi keyboard penuh: Tab, Enter/Space, Escape, serta panah pada palet perintah dan grafik. Nol error console dan nol overflow horizontal pada 390px.

## File
- shop/index.html - satu-satunya berkas yang dibuat atau diubah.
- Jangan sentuh berkas lain di repo.

## Stack & batasan
- HTML + CSS + JavaScript vanilla dalam satu berkas. Tanpa framework, build, atau JS eksternal.
- Google Fonts boleh: Inter dan JetBrains Mono.
- Salinan bahasa Indonesia, angka memakai toLocaleString locale id-ID.
- Hormati prefers-reduced-motion: matikan animasi grafik dan gulir halus.
- Navigasi keyboard penuh: Tab, Enter/Space, Escape, serta panah pada palet perintah dan grafik.
- Nol error console dan nol overflow horizontal pada 390px.

## Desain
Token di :root, tema terang sebagai default. Semua halaman memakai satu palet. Permukaan: --paper #faf9f5, --paper-2 #f2efe6, --paper-3 #ffffff. Teks: --ink #1a1915, --ink-2 #4a473e, --muted #6f6c63, --faint #8c8a84. Garis: --line #d8d5ca, --line-2 #b9b4a6. Aksi solid memakai --ink dengan teks --paper. Aksen: --sage #5a7d5e, --sage-2 #7a9a7e, permukaan aksen --sage-3 #e7eee3. Bayangan memakai --sh #1a1915. Status hanya untuk status: --ok #4f7253, --warn #8a6a2f, --err #8c3b2e. Fokus --ink. Tema gelap memakai nama token yang sama dengan nilai gelap: --paper #141310, --paper-2 #1b1a16, --paper-3 #232119, --ink #f2efe6, --ink-2 #c8c3b5, --muted #9a968c, --faint #7d796f, --line #2e2c26, --line-2 #454138, --sage #8fb08f, --sage-2 #a3c1a3, --sage-3 #22301f, --sh #3a372f. Tipografi Inter 13px/1.5, judul letter-spacing negatif, label angka JetBrains Mono huruf besar. Radius 6 sampai 8px, lebar isi 1240px, sidebar 232px.

## Tema
Akar memakai html data-theme. Skrip inline di head membaca localStorage kunci yuntu-theme, fallback ke prefers-color-scheme, set dataset.theme sebelum cat. Tombol .theme-toggle berisi SVG matahari kelas tt-sun dan bulan kelas tt-moon dengan aria-pressed dan aria-label berganti. Transisi hanya warna 180ms; jangan animasikan ukuran atau posisi.

## Fitur wajib
1. Grid produk 3 kolom dengan 6 barang: Gayo Rp78.000, Toraja Rp84.000, cold brew Rp62.000, grinder Rp315.000, V60 Rp165.000, tote Rp95.000
2. Filter 6/3/2/1 per kategori (kopi, alat, merch)
3. localStorage['yuntu-shop-cart'] untuk menyimpan keranjang
4. Kode diskon HEMAT10 memberikan potongan 10 persen dari subtotal
5. Opsi kirim: Reguler Rp18.000 (3-5 hari), Cepat Rp32.000 (besok), Ambil sendiri Rp0
6. Dialog checkout dengan nomor pesanan YT-XXXXXX
7. State empty saat keranjang kosong
8. prefers-reduced-motion

## Tema
html data-theme dengan skrip inline pra-render di head: baca localStorage kunci yuntu-theme, fallback ke prefers-color-scheme, set dataset.theme sebelum cat. Tombol .theme-toggle berisi SVG matahari kelas tt-sun dan bulan kelas tt-moon dengan aria-pressed dan aria-label berganti. Transisi hanya warna 180ms; jangan animasikan ukuran atau posisi.

## Kriteria terima
- Klik kategori mengubah grid dan menghitung total otomatis
- Kode HEMAT10 memberikan diskon 10 persen dari subtotal
- Total dengan kirim reguler Rp307.900 dari contoh Rp321.000 minus diskon Rp32.100
- Kode salah menampilkan pesan kesalahan
- Kirim cepat total Rp320.900
- Reload halaman mempertahankan isi keranjang dan tema yang sama
- Escape fokus ke tombol bayar (#pay)
- Filter 6/3/2/1 bekerja dengan benar

## Jangan
- Jangan pakai href="#" atau tautan tanpa tujuan.
- Jangan biarkan tombol tanpa efek.
- Jangan tulis hex di luar blok token.
- Jangan mengarang angka sebagai data nyata; beri label contoh pada salinan.`,
},
  ]
};
