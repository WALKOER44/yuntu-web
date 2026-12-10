# YUNTU · galeri template

Kumpulan halaman yang bisa dibuka, bukan screenshot. Sembilan template hidup, dua tema, satu palet, tanpa build step.

**Live:** https://walkoer44.github.io/yuntu-web/

## Isi

| path | isi |
| --- | --- |
| `/` | galeri: 8 kartu, filter kategori, dialog prompt per template |
| `/dashboard/` | admin console: sidebar, tabel log, grafik, ekspor CSV, ⌘K |
| `/ai-saas/` | landing produk AI: hero, tab, mode terang/gelap |
| `/auth/` | masuk & daftar: validasi, meter sandi, dialog lupa sandi |
| `/pricing/` | tiga paket, toggle bulanan/tahunan, tabel perbandingan |
| `/chat/` | antarmuka chat: riwayat, model, streaming yang bisa dihentikan |
| `/docs/` | dokumentasi: sidebar, pencarian, tab kode, daftar isi |
| `/keyforge/` | landing produk: kode multi-bahasa, harga, FAQ |
| `/shop/` | toko: grid produk, filter, keranjang, kode diskon, checkout |
| `/portofolio/` | portofolio studio: daftar kerja, layanan, kontak |
| `/prompt/` | PRD tiap template + prompt siap tempel + tab palet |
| `/jasa/`, `/otomasi/`, `/penawaran.html` | halaman layanan |
| `/template/*` | stub redirect untuk URL lama, jangan dihapus |

## Menjalankan

Tidak ada dependency dan tidak ada build.

```bash
python3 -m http.server 8773 --bind 127.0.0.1
# buka http://127.0.0.1:8773/
```

Halaman memakai path relatif, jadi bisa juga dibuka langsung lewat `file://`.

## Tema

- Akar memakai `<html data-theme="light|dark">`.
- Preferensi disimpan di `localStorage['yuntu-theme']`, dibaca skrip pra-render di `<head>` sebelum CSS dilukis, fallback ke `prefers-color-scheme`.
- Tombol `.theme-toggle` berisi SVG matahari dan bulan, `aria-pressed` dan `aria-label` ikut berganti.
- Beranda default gelap; template default terang.

## Palet

Satu palet untuk seluruh halaman, nama token sama di dua tema.

| token | terang | gelap |
| --- | --- | --- |
| `--paper` | `#faf9f5` | `#141310` |
| `--paper-2` | `#f2efe6` | `#1b1a16` |
| `--paper-3` | `#ffffff` | `#232119` |
| `--ink` | `#1a1915` | `#f2efe6` |
| `--ink-2` | `#4a473e` | `#c8c3b5` |
| `--muted` | `#6f6c63` | `#9a968c` |
| `--faint` | `#8c8a84` | `#7d796f` |
| `--line` | `#d8d5ca` | `#2e2c26` |
| `--line-2` | `#b9b4a6` | `#454138` |
| `--sage` | `#5a7d5e` | `#8fb08f` |
| `--sage-2` | `#7a9a7e` | `#a3c1a3` |
| `--sage-3` | `#e7eee3` | `#22301f` |
| `--sh` | `#1a1915` | `#3a372f` |

Status hanya untuk status: `--ok`, `--warn`, `--err`. Tipografi: Fraunces untuk judul, Inter Tight untuk UI, JetBrains Mono hanya untuk kode dan tabel.

## Prompt per template

Tiap kartu di galeri punya tombol **Prompt**. Isinya spesifikasi lengkap untuk membangun ulang halaman itu: tujuan, file, stack, palet, tema, fitur wajib, kriteria terima, dan larangan. Bisa disalin, diunduh `.md`, atau dibuka versi PRD-nya di `/prompt/`.

## Aturan yang dijaga

- Tanpa framework, bundler, atau JS eksternal.
- Tanpa gradient, blur, `backdrop-filter`, gradient text, atau sudut pil.
- Tanpa `href="#"`, tanpa nomor/email contoh, tanpa angka karangan.
- Tanpa em dash di teks yang dirender, tanpa label huruf besar berjarak.
- Nol error console dan nol overflow horizontal di 1440px maupun 390px.

Cek cepat sebelum push: setiap halaman harus melaporkan `0` untuk em dash, label uppercase, `backdrop-filter`, blur, gradient text, radius ≥999px, emoji, `href="#"`, overflow di 390px, dan error console.
