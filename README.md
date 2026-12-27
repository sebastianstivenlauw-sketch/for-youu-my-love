# For youu, my love

Landing page romantis bergaya surat cinta yang mekar. Di halaman depan ada tombol hati bertuliskan **I LOVE YOU** yang diapit dua foto potret di kiri dan kanannya. Saat hati ditekan, bunga dan kelopak meletup, musik lembut mulai mengalun, lalu halaman berpindah ke surat cinta yang dikelilingi bunga berputar, bintang jatuh, dan tiga foto yang melebur di sekitarnya (di layar sempit menjadi bayangan samar di dalam kertas).

## Cara membuka

Klik dua kali `index.html` (atau buka di browser). Semua sudah lokal: font, ikon, musik, dan animasi tidak membutuhkan internet.

## Menambahkan foto

Siapkan lima foto di folder `assets/` dengan nama berikut (bebas mau `.jpg`, `.jpeg`, `.png`, atau `.webp` — pilih salah satu ekstensi per foto):

| Nama file | Tempat | Tampil sebagai |
| --- | --- | --- |
| `foto1.*` | Halaman depan | Foto potret pudar di kiri tombol hati |
| `foto2.*` | Halaman depan | Foto potret pudar di kanan tombol hati |
| `surat1.*` | Halaman surat | Latar pudar di kiri kertas surat (layar ≥ 1200px) atau bayangan samar di dalam kertas (layar ≤ 1199px) |
| `surat2.*` | Halaman surat | Latar pudar di kanan kertas surat (layar ≥ 1200px) atau bayangan samar di dalam kertas (layar ≤ 1199px) |
| `surat3.*` | Halaman surat | Latar pudar di kiri bawah kertas surat (layar ≥ 1200px) atau bayangan samar di dalam kertas (layar ≤ 1199px) |

Kedua foto halaman depan selalu tampil bersamaan, tidak bergantian. Di layar lebar ketiga foto surat diletakkan di margin kiri/kanan kertas sehingga tidak tertutup surat; di layar di bawah 1200px ruang samping tidak cukup, jadi ketiganya menjadi bayangan samar di dalam kertas.

Buka ulang halamannya setelah menaruh foto. Nama lama `foto.jpg` tetap didukung sebagai foto pertama halaman depan. Kalau hanya sebagian foto yang ada, yang tersedia tetap tampil; tanpa foto sama sekali, halaman berjalan normal dengan latar polos.

### Mengatur tampilan foto

- **Halaman depan** — aturan `.heart-photo` dan `.heart-photo__frame` pada `styles.css`:
  - `--photo-w` — lebar tiap foto (default `clamp(220px, min(26vw, 38vh), 380px)`), dengan rasio `--photo-ratio: 4 / 5`.
  - `--photo-gap` — jarak foto dari tombol hati (default `clamp(20px, 2.6vw, 44px)`).
  - `--photo-y` — geser naik/turun pasangan foto terhadap tombol (default `10px`).
  - `--photo-focus` — titik fokus potongan foto, misalnya `50% 32%` (bagus untuk wajah di foto potret). Bisa diatur berbeda untuk foto kanan.
  - `--photo-strength` — kepekatan foto (default `0.72`).
  - `--rot` dan `--delay` pada `.heart-photo__frame--left` / `--right` — kemiringan dan jeda munculnya tiap foto.
  - Di layar ≤ 680px, aturan `.heart-photo` di bagian responsif membuat kedua foto sedikit lebih besar dan menempel di tepi kiri/kanan layar, mengintip dari balik tombol.
- **Latar surat (layar ≥ 1200px)** — aturan `.letter-bg__photo` serta `--1`, `--2`, `--3` pada `styles.css`:
  - `--photo-w` — lebar foto mengikuti ruang margin di samping kertas (`clamp(180px, …, 340px)`).
  - `--photo-gap` — jarak foto dari tepi kertas.
  - `--photo-op` — kepekatan foto (default `0.58`, `0.54`, `0.56`).
  - `--rot`, `--delay` — kemiringan dan jeda muncul; posisi kiri/kanan diatur lewat `right`/`left: calc(50% + 339px + var(--photo-gap))` dan `top`/`bottom`.
- **Bayangan di dalam surat (layar ≤ 1199px)** — aturan `.letter-memory--1`, `--2`, `--3`:
  - `--mem-op` — kepekatan bayangan (default `0.2`, `0.18`, `0.19`).
  - `--rot`, `--delay`, serta `top`/`right`/`left`/`bottom` dan `width`.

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
3. **Surat cinta** — surat muncul paragraf demi paragraf dengan latar bunga-bunga yang berputar mengorbit surat, bintang jatuh yang melintas, tiga foto yang melebur di sekitar surat (di layar sempit menjadi bayangan samar di dalam kertas), dan musik yang terus mengalun. Paragraf "Cinta itu bukan hanya tentang memiliki…" ditampilkan dengan gaya kaligrafi.
4. **Kembali ke hati** — tombol di atas surat mengembalikan ke halaman depan dan memudarkan musik; menekan hati lagi akan mengulang semua animasi dan musik dari awal.

## Mudah disesuaikan

- **Isi surat**: ubah paragraf di dalam `<div class="letter-body">` pada `index.html`.
- **Warna**: ubah variabel di bagian `:root` pada `styles.css`.
- **Bunga yang mengorbit**: ubah `orbitDefs` di `script.js` (ukuran, jarak, dan kecepatan putar).
- **Bintang jatuh**: atur `shootLoop` dan `spawnShootingStar` di `script.js`.
- **Ledakan bunga**: ubah `BURST_TYPES`, `SHOWER_TYPES`, `AMBIENT_TYPES`, dan jumlahnya di `celebrate()`.
- **Musik**: ganti file `assets/music.mp3` atau atur `MUSIC_VOLUME` di `script.js`.

## Catatan

- Responsif untuk ponsel, tablet, dan desktop (potret maupun lanskap).
- Mendukung navigasi keyboard: Tab lalu Enter/Space untuk menekan tombol hati, tombol "kembali ke hati", dan tombol musik.
- Menghormati preferensi `prefers-reduced-motion`: ledakan, putaran orbit, bintang jatuh, dan animasi foto dinonaktifkan; bunga tetap tampil diam di posisinya dan semua foto muncul tanpa animasi. Musik tetap berbunyi saat hati ditekan (bisa dijeda lewat tombol musik), hanya animasi batang equalizer-nya yang diam.
