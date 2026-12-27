# For youu, my love

Landing page romantis bergaya surat cinta yang mekar. Di halaman depan ada tombol hati bertuliskan **I LOVE YOU** yang diapit dua foto potret di kiri dan kanannya. Saat hati ditekan, bunga dan kelopak meletup, musik lembut mulai mengalun, lalu halaman berpindah ke surat cinta yang dikelilingi bunga berputar, bintang jatuh, dan tiga foto yang melebur di sekitarnya (foto1 dan foto2 juga ditempel rapat di belakang tombol hati).

## Cara membuka

Klik dua kali `index.html` (atau buka di browser). Semua sudah lokal: font, ikon, musik, dan animasi tidak membutuhkan internet.

## Menambahkan foto

Siapkan lima foto di folder `assets/` dengan nama berikut (bebas mau `.jpg`, `.jpeg`, `.png`, atau `.webp` — pilih salah satu ekstensi per foto):

| Nama file | Tempat | Tampil sebagai |
| --- | --- | --- |
| `foto1.*` | Halaman depan | Foto potret pudar di kiri tombol hati |
| `foto2.*` | Halaman depan | Foto potret pudar di kanan tombol hati |
| `surat1.*` | Halaman surat | Bayangan samar di dalam kertas surat |
| `surat2.*` | Halaman surat | Bayangan samar di dalam kertas surat |
| `surat3.*` | Halaman surat | Bayangan samar di dalam kertas surat |

Kedua foto halaman depan selalu tampil bersamaan, tidak bergantian. Jarak foto dari tombol hati diatur dengan `--photo-gap` (default `0px`), sehingga foto1 dan foto2 berada tepat di samping tombol hati.

Buka ulang halamannya setelah menaruh foto. Nama lama `foto.jpg` tetap didukung sebagai foto pertama halaman depan. Kalau hanya sebagian foto yang ada, yang tersedia tetap tampil; tanpa foto sama sekali, halaman berjalan normal dengan latar polos.

### Mengatur tampilan foto

- **Halaman depan** — aturan `.heart-photo` dan `.heart-photo__frame` pada `styles.css`:
  - `--photo-w` — lebar tiap foto (default `clamp(220px, min(26vw, 38vh), 380px)`), dengan rasio `--photo-ratio: 4 / 5`.
  - `--photo-gap` — jarak foto dari tombol hati (default `0px`).
  - `--photo-y` — geser naik/turun pasangan foto terhadap tombol (default `10px`).
  - `--photo-focus` — titik fokus potongan foto, misalnya `50% 32%` (bagus untuk wajah di foto potret). Bisa diatur berbeda untuk foto kanan.
  - `--photo-strength` — kepekatan foto (default `0.72`).
  - `--rot` dan `--delay` pada `.heart-photo__frame--left` / `--right` — kemiringan dan jeda munculnya tiap foto.
- **Isi surat** — aturan `.letter-memory` serta `--1`, `--2`, `--3` pada `styles.css`:
  - `--mem-op` — kepekatan bayangan (default `0.2`, `0.18`, `0.19`).
  - `--rot`, `--delay` — kemiringan dan jeda muncul; posisi kiri/kanan diatur lewat `top`/`right`/`left`/`bottom` dan `width`. Surat2 (`.letter-memory--2`) ditempatkan di tengah kertas dan tidak pakai mask, sehingga seluruh gambarnya terlihat.

## Musik

Musik mulai berbunyi begitu tombol hati ditekan, mengalun lembut (loop) selama surat terbuka, dan berhenti saat kembali ke halaman depan. Tombol **musik** di pojok kanan atas (berupa ikon equalizer di ponsel) bisa dipakai untuk menjeda atau melanjutkan lagu; saat dijeda, batang equalizer-nya ikut diam.

- Lagu bawaan adalah melodi instrumental orisinal (music box + piano lembut, ±78 detik) di `assets/music.mp3`.
- Mau pakai lagu sendiri? Timpa `assets/music.mp3` dengan file lagu pilihanmu (nama file sama), lalu buka ulang halamannya. Format lain juga didukung: `assets/music.m4a`, `assets/music.ogg`, atau `assets/music.wav` (dicoba berurutan setelah `.mp3`).
- Kalau file musik dihapus, halaman tetap berjalan normal tanpa suara dan tombol musik disembunyikan.
- Volume diatur lewat `MUSIC_VOLUME` di `script.js` (default `0.55`).

## Isi folder

- `index.html` — struktur halaman, teks surat, dan ilustrasi SVG.
- `styles.css` — warna, tipografi, tata letak, animasi, dan efek foto.
- `script.js` — ledakan bunga & hati, hujan kelopak, bunga yang mengorbit, bintang jatuh, pemuatan foto, musik, dan perpindahan halaman.
- `assets/fonts/` — Cormorant Garamond, Jost, dan Pinyon Script (format WOFF2).
- `assets/` — tempat menyimpan lima foto (`foto1`, `foto2`, `surat1`, `surat2`, `surat3`) dan lagu (`music.mp3`).

## Alur halaman

1. **Halaman depan** — judul "For youu, my love", foto `foto1` di kiri dan `foto2` di kanan tombol hati, dan cincin cahaya.
2. **Hati ditekan** — hati berdenyut, bunga mawar, blossom, hati, kelopak, dan kilau meletup keluar; hujan kelopak turun dari atas; musik mulai mengalun dan halaman berganti ke surat.
3. **Surat cinta** — surat muncul paragraf demi paragraf dengan latar bunga-bunga yang berputar mengorbit surat, bintang jatuh yang melintas, tiga foto yang masuk ke dalam isi surat (sebagai bayangan samar di dalam kertas), dan musik yang terus mengalun. Paragraf "Cinta itu bukan hanya tentang memiliki…" ditampilkan dengan gaya kaligrafi.
4. **Kembali ke hati** — tombol di atas surat mengembalikan ke halaman depan dan memudarkan musik; menekan hati lagi akan mengulang semua animasi dan musik dari awal.

## Mudah disesuaikan

- **Isi surat**: ubah paragraf di dalam `<div class="letter-body">` pada `index.html`.
- **Warna**: ubah variabel di bagian `:root` pada `styles.css`.
- **Bunga yang mengorbit**: ubah `orbitDefs` di `script.js` (ukuran, jarak, dan kecepatkan putar).
- **Bintang jatuh**: atur `shootLoop` dan `spawnShootingStar` di `script.js`.
- **Ledakan bunga**: ubah `BURST_TYPES`, `SHOWER_TYPES`, `AMBIENT_TYPES`, dan jumlahnya di `celebrate()`.
- **Musik**: ganti file `assets/music.mp3` atau atur `MUSIC_VOLUME` di `script.js`.

## Catatan

- Tata letak konsisten di semua ukuran layar.
- Mendukung navigasi keyboard: Tab lalu Enter/Space untuk menekan tombol hati, tombol "kembali ke hati", dan tombol musik.
- Menghormati preferensi `prefers-reduced-motion`: ledakan, putaran orbit, bintang jatuh, dan animasi foto dinonaktifkan; bunga tetap tampil diam di posisinya dan semua foto muncul tanpa animasi. Musik tetap berbunyi saat hati ditekan (bisa dijeda lewat tombol musik), hanya animasi batang equalizer-nya yang diam.
