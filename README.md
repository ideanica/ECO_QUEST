# ECO QUEST: Save Our Planet

Gim edukasi lingkungan berbasis web untuk pembelajaran interaktif tentang sampah, air, penghijauan, dan penghematan energi. Dibangun sepenuhnya dengan **HTML5, CSS3, dan JavaScript vanilla** — tanpa framework, tanpa backend, tanpa dependensi eksternal, dan seluruh ilustrasi berupa SVG lokal yang dibuat khusus untuk proyek ini.

Pemain diajak membaca materi singkat, memainkan **5 level misi** bersama **Mira** (Eco Guardian) dan rubah **Rubi**, mengumpulkan **Eco Points** dan **badge**, lalu mengukur pemahaman lewat **Evaluasi Kuis 12 soal**.

---

## Cara Menjalankan

### Opsi 1 — server statis lokal (disarankan)

```bash
cd /home/nica/Documents/ECO-QUEST
python3 -m http.server 8000
```

Buka `http://localhost:8000/index.html` di browser (Chrome, Firefox, Edge, atau Safari). Alternatif server lain: `npx serve .`, `php -S localhost:8000`, atau VS Code Live Server.

### Opsi 2 — buka langsung

Klik dua kali `index.html` (atau buka `file:///.../ECO-QUEST/index.html`). Seluruh fitur — termasuk penyimpanan `localStorage` — berjalan tanpa server karena tidak ada `fetch` ke berkas lokal maupun API luar.

> Catatan: data pemain dan papan peringkat tersimpan di `localStorage` browser yang dipakai. Membuka lewat `file://` dan lewat `http://localhost:8000` memiliki penyimpanan terpisah.

---

## Ringkasan Fitur

| Bagian | Isi |
| --- | --- |
| **Sampul (Home)** | Judul, ilustrasi Mira & Rubi, CTA utama (Mulai Misi / Isi Nickname), statistik singkat pemain, menu utama (Beranda, Tujuan, Materi, Uji Pemahaman/Uji Kompetensi, Pengembangan), dan empat kartu keunggulan. |
| **Tujuan (Petunjuk)** | Tujuan pembelajaran, langkah bermain, penjelasan skor & bintang, aturan timer, daftar badge, dan CTA kontekstual (mulai / lanjut misi / ulangi level). |
| **Pengembangan** | Tentang media, cara pengembangan (HTML/CSS/JS vanilla, SVG lokal, Web Audio, localStorage), fitur yang dikembangkan, dan rencana pengembangan lanjutan. |
| **Materi** | 5 bab: Jenis-Jenis Sampah, Prinsip 3R, Pencemaran Air, Penghijauan, serta Hemat Energi & Air. Navigasi tab per bab, penanda "sudah dibaca" yang tersimpan, dan CTA "Mainkan Level Terkait". |
| **Peta Misi** | 5 level berurutan (terkunci/terbuka/selesai), bintang dan skor terbaik, tombol Mulai/Ulangi, serta ringkasan progres & status hadiah akhir. |
| **Permainan** | 5 level dengan 3 mode tantangan: **pilang sampah** (tap objek lalu tap tempat sampah, atau seret & lepas ke tempat sampah yang sama-sama bisa diklik), **pilihan gambar/objek** (spot), dan **pilihan keputusan** (choice). HUD berisi Waktu, Poin, Tahap langkah, progress bar, tombol Jeda, dan tombol Keluar. |
| **Umpan Balik** | Setelah tiap jawaban muncul panel benar/salah dengan penjelasan edukatif, ekspresi karakter (senang/surprised/berpikir/cheer), dan tombol Lanjut. |
| **Hasil Level** | Modal hasil menampilkan skor per komponen (jawaban + bonus selesai + bonus sempurna), bintang, skor terbaik, status rekor, serta aksi: lanjut ke level berikutnya, ulangi, kembali ke peta, atau membuka hadiah/badge. |
| **Badge & Perayaan** | 5 badge (satu per level): Trash Hero, River Protector, Green Guardian, Energy Saver, Eco Master. Perayaan badge muncul saat pertama kali diraih dan semua badge dapat dilihat di halaman Hadiah. |
| **Reward** | Ringkasan total Eco Points, level selesai, bintang, badge, dan nilai kuis; koleksi badge (meraih/terkunci); status akhir "Eco Master Sejati" setelah semua level selesai; CTA ke kuis, peta/level, dan peringkat. |
| **Kuis (Evaluasi)** | 12 soal pilihan ganda, satu soal per layar dengan nomor & progress bar. Urutan soal dan opsi diacak aman dengan pemetaan jawaban benar. Tidak ada jawaban yang diungkap sebelum dikonfirmasi. Hasil menampilkan jumlah benar, skor 0–100, kategori pemahaman, pembahasan seluruh soal, dan tombol Ulangi. |
| **Papan Peringkat** | Peringkat lokal (tanpa server) berisi 10 pemain teratas (maks. 100 tersimpan), diurutkan berdasarkan total skor, level selesai, tanggal, lalu nama. Menyorot pemain aktif ("Kamu") dan peringkatnya, dengan banner penjelasan bahwa ini adalah data demo/lokal. |
| **Profil** | Ganti nickname (validasi 2–20 karakter, spasi dirapikan, karakter aman ditampilkan apa adanya), statistik, sakelar Musik & Efek Suara, serta Reset Progres dengan konfirmasi. |
| **Audio** | Efek suara dan musik latar lembut disintesis langsung dengan **Web Audio API** (tanpa file audio eksternal). Tidak berbunyi sebelum interaksi pertama pengguna (kebijakan autoplay browser). Tombol Musik & SFX tersedia di header dan sakelar di halaman Profil; statusnya tersimpan dan tersinkron antar keduanya. |

### Alur & Navigasi

- Routing hash: `#/home`, `#/guide`, `#/about`, `#/learn`, `#/map`, `#/game`, `#/reward`, `#/quiz`, `#/leaderboard`, `#/profile`.
- Mendukung tombol Back/Forward browser, tautan langsung (deep link), dan normalisasi hash kosong/tidak dikenal ke `#/home` (serta `#/game` tanpa sesi aktif dialihkan ke `#/map`).
- **Penjaga keluar**: saat level sedang berjalan, berpindah halaman lewat navigasi, tombol Keluar HUD, tombol Jeda → Keluar, atau Escape selalu memunculkan konfirmasi. Timer berhenti saat konfirmasi/jeda dan tidak berjalan di balik modal.

---

## Cara Bermain & Kontrol

| Aksi | Mouse / Sentuh | Keyboard |
| --- | --- | --- |
| Memilih jawaban pilihan | Klik / tap kartu opsi | `Tab` lalu `Enter`/`Space` |
| Pilang sampah (Level 1 & 5) | Ketuk objek lalu ketuk tempat sampah, **atau** seret objek ke tempat sampah | Fokuskan objek → `Enter`, pindah fokus ke tempat sampah → `Enter` |
| Lanjut setelah umpan balik | Klik "Lanjut" | `Enter` pada tombol |
| Jeda / lanjut | Tombol Jeda / "Lanjutkan" | `Esc` saat bermain untuk pause; `Esc` saat pause untuk lanjut |
| Menutup dialog | Tombol tutup / klik latar | `Esc` |
| Menu navigasi (mobile) | Tombol menu (hamburger) | `Enter`/`Space`, lalu `Esc`/klik untuk menutup |

- Timer level hanya **45–90 detik** (Level 1: 90 dtk, Level 2: 90 dtk, Level 3: 80 dtk, Level 4: 75 dtk, Level 5: 90 dtk).
- Semua level berisi **12 langkah**. Jika waktu habis, level tidak selesai, tidak ada bonus, dan level berikutnya tetap terkunci.

---

## Skor, Bintang, dan Progres

| Komponen | Nilai |
| --- | --- |
| Jawaban benar | +10 |
| Jawaban salah | 0 (tanpa pengurangan tersembunyi) |
| Menyelesaikan level | +50 (hanya jika tidak kehabisan waktu) |
| Semua jawaban benar (perfect) | +30 (hanya jika tidak kehabisan waktu) |
| **Skor maksimum per level** | **200** (12 × 10 + 50 + 30) |
| **Total Eco Points** | Jumlah skor terbaik dari 5 level (maks. 1000) |

**Bintang** dihitung dari persentase skor terhadap 200:

| Bintang | Syarat | Skor yang mungkin |
| --- | --- | --- |
| ★★★ | ≥ 95% | 200 (semua benar) |
| ★★ | ≥ 80% | 160 (11 benar) |
| ★ | ≥ 60% | 120–150 (8–10 benar) |
| 0 | < 60% | ≤ 110 |

- Mengulang level **tidak menggandakan skor**: yang disimpan adalah skor terbaik (`bestScore`), dan total selalu dihitung dari jumlah skor terbaik seluruh level.
- Mencapai skor terbaik baru akan memperbarui `bestScore`, `bestStars`, dan entri papan peringkat. Percobaan tetap dihitung di `attempts`.
- Level terbuka berurutan: Level 1 selalu terbuka; level berikutnya terbuka setelah level sebelumnya **selesai** (`completed: true`), yaitu menuntaskan seluruh 12 langkah sebelum waktu habis — berapa pun skornya. Kehabisan waktu tidak membuka level berikutnya.

**Kuis** dinilai terpisah dari skor permainan:

| Kategori | Rentang nilai |
| --- | --- |
| Eco Master | 85–100 |
| Eco Guardian | 70–84 |
| Eco Explorer | 55–69 |
| Calon Eco Guardian | 0–54 |

Nilai kuis = `Math.round(jumlah benar / 12 × 100)`, disimpan di `progress.quiz` (`attempts`, `bestScore`, `lastScore`, `lastDate`) dan **tidak** memengaruhi Eco Points maupun peringkat.

### Penyimpanan Lokal (`localStorage`)

| Kunci | Isi |
| --- | --- |
| `ecoQuest.state.v1` | `player` (`id`, `nickname`, `createdAt`), `progress` (`levels`, `materialsRead`, `badges`, `quiz`), `settings` (`musicOn`, `sfxOn`) |
| `ecoQuest.leaderboard.v1` | Daftar pemain (maks. 100) dengan `playerId`, `name`, `totalScore`, `levelsCompleted`, `badges`, `date` |

Pemuatan data selalu disanitasi: JSON rusak/kosong kembali ke default, nilai di luar batas dijepit, entri tidak valid dibuang, duplikat `playerId` digabung, dan nama pemain dirender dengan `textContent` sehingga aman dari injeksi HTML/XSS.

---

## Struktur Proyek

```text
ECO-QUEST/
├── index.html              # Markup seluruh layar, modal, toast, dan urutan muat skrip
├── README.md               # Dokumentasi ini
├── PROMPT_ECO_QUEST.md     # Spesifikasi awal proyek (referensi)
├── css/
│   ├── style.css           # Reset, variabel warna/tipografi, layout, header, sampul, tipografi
│   ├── components.css      # Komponen: tombol, panel, kartu, tabel, modal, badge, kuis, papan peringkat
│   ├── game.css            # HUD, panggung, tempat sampah, kartu opsi, umpan balik, hasil
│   └── responsive.css      # Media query tablet/mobile + prefers-reduced-motion
├── js/
│   ├── data.js             # Konten: materi, level, objek, ikon, badge, kategori & soal kuis
│   ├── ui.js               # Helper DOM, ikon, modal (focus trap + Esc), konfirmasi, toast
│   ├── scoring.js          # Rumus skor, bonus, bintang
│   ├── timer.js            # Countdown, pause/resume, callback waktu habis
│   ├── storage.js          # Penyimpanan & sanitasi state, progres level, kuis, reset
│   ├── leaderboard.js      # Penyusunan, pengurutan, upsert, batas 100/10, sinkronisasi
│   ├── audio.js            # Sintesis Web Audio API (SFX + ambient), toggle tersimpan
│   ├── navigation.js       # Router hash, penjaga keluar saat level aktif, menu mobile
│   ├── levels.js           # Perender langkah level: klasifikasi, spot, pilihan
│   ├── game.js             # Mesin sesi level: HUD, timer, jawaban, umpan balik, hasil, badge
│   ├── quiz.js             # Alur kuis, pengacakan aman, penilaian, pembahasan
│   └── main.js             # Inisialisasi aplikasi, hook tiap layar, profil, reward, sampul
├── assets/
│   ├── characters/         # 8 SVG: Mira & Rubi (senang, tertawa, kaget, berpikir)
│   ├── backgrounds/        # 7 SVG: sampul, kota, sungai, hutan, bukit, rumah, penanaman
│   ├── objects/            # 23 SVG objek sampah, lingkungan, peralatan
│   ├── icons/              # 43 SVG ikon UI & kategori
│   ├── badges/             # 5 SVG badge penghargaan
│   ├── audio/              # README (audio disintesis via Web Audio API)
│   └── reference/          # Concept board referensi visual (tidak diubah)
├── tools/                  # Skrip Python pembuat aset SVG (gen_*.py) — opsional untuk regenerasi
└── tests/                  # Skrip uji E2E headless Chrome + CDP (Node, tanpa dependensi npm)
```

> `js/ui.js` adalah modul tambahan di luar daftar awal spesifikasi; isinya helper UI kecil yang dipakai bersama agar `main.js`, `game.js`, dan `quiz.js` tidak menduplikasi kode modal/DOM.

---

## Aset & Audio

- **Seluruh ilustrasi** (karakter, latar, objek, ikon, badge) adalah SVG vektor buatan sendiri yang dihasilkan oleh `tools/gen_icons.py`, `gen_objects.py`, `gen_characters.py`, `gen_backgrounds.py`, dan `gen_badges.py`. Tidak ada URL eksternal, gambar hotlink, atau emoji sebagai ikon utama.
- **Font**: memakai tumpukan font sistem (tanpa Google Fonts) sehingga tampilan tetap konsisten saat offline.
- **Audio**: efek suara dan latar ambien disintesis dengan Web Audio API di `js/audio.js`. Folder `assets/audio/` hanya berisi keterangan; dapat diisi file lokal di masa depan tanpa mengubah kode inti.
- Palet warna mengikuti referensi visual: Forest Green `#246B45`, Leaf Green `#63B95D`, Mint `#DDF3D8`, Sky Blue `#8ED8EF`, Cream `#FFF7E6`, Warm Yellow `#FFC857`, Earth Brown `#8B5E3C`, Text Dark `#26352B`.

### Regenerasi aset (opsional)

```bash
cd /home/nica/Documents/ECO-QUEST/tools
python3 gen_icons.py && python3 gen_objects.py && python3 gen_characters.py \
  && python3 gen_backgrounds.py && python3 gen_badges.py
```

---

## Aksesibilitas & Responsivitas

- Navigasi keyboard penuh: tautan skip, fokus terlihat (`:focus-visible`), perangkap fokus di modal, `Esc` menutup modal/pause, `aria-current` pada navigasi aktif, `aria-pressed` pada objek pilang sampah, `aria-live` untuk toast/umpan balik, dan label ARIA pada progress bar kuis serta tombol ikon.
- Kategori tempat sampah dibedakan dengan **label teks + ikon + warna**, bukan warna saja.
- Alternatif tap disediakan untuk semua interaksi seret & lepas.
- `prefers-reduced-motion: reduce` dinonaktifkan animasi/transisi dan scroll halus melalui `css/responsive.css` + helper `EQ.UI.prefersReducedMotion()`.
- Tata letak responsif diuji pada lebar 360, 390, 768, 1024, dan 1400 px; tab materi berubah menjadi strip gulir horizontal di layar ≤ 980 px; tabel peringkat dapat digulir horizontal di layar kecil.

---

## Pengujian & Hasil

Pengujian dilakukan pada aplikasi yang berjalan di `http://127.0.0.1:8000/index.html` menggunakan **headless Chrome 158** yang dikendalikan lewat Chrome DevTools Protocol dengan skrip Node (`tests/`, Node 26, tanpa dependensi npm). Semua pemeriksaan DOM/interaksi memakai klik dan event nyata, bukan hanya pemanggilan fungsi internal.

### Ringkasan hasil

| Suite (file di `tests/`) | Cakupan utama | Hasil |
| --- | --- | --- |
| `e2e-core.mjs` | Onboarding & validasi nickname; CTA Petunjuk → Materi; peta terkunci/terbuka; Level 1 dimainkan penuh dengan klik nyata; hasil sempurna 200, badge, level 2 terbuka; ulangi dengan 1 salah → 160/2★ dan skor terbaik tidak berubah; persistensi setelah reload; CTA Petunjuk setelah ada progres; statistik sampul. | **139 lolos, 0 gagal** |
| `e2e-advanced.mjs` | Aturan skor & ambang bintang murni; timer (jalan, pause, habis); Level 2: pause via tombol & Esc, konfirmasi keluar dari pause/HUD/tautan navigasi/`hashchange`, batal & konfirmasi, restart, konfirmasi exit; jalur waktu habis (skor hanya poin jawaban, tanpa bonus, 0★, tanpa badge/unlock, record `completed:false`); penyelesaian penuh Level 2–5 (termasuk seret & lepas Level 5); perayaan 5 badge; aksi akhir Level 5; halaman Reward lengkap (1000/1000, 15/15 bintang, 5/5 badge); sinkronisasi papan peringkat; peta "semua selesai". | **111 lolos, 0 gagal** |
| `e2e-quiz.mjs` | Intro kuis (jumlah soal, kategori, statistik); 12 soal satu per layar dengan nomor & progress bar ARIA; tidak ada jawaban terungkap sebelum dikonfirmasi; tombol Lanjut nonaktif sebelum memilih; opsi dapat diganti; skor 100 (Eco Master), 0 (Calon Eco Guardian), 9/12 = 75 (Eco Guardian); pembahasan seluruh 12 soal; `bestScore` dipertahankan; penyimpanan kuis terpisah dari skor permainan; urutan soal & opsi teracak dengan pemetaan jawaban benar tetap tepat; ulangi; konfirmasi keluar; persistensi; prompt nickname lalu mulai otomatis. | **469 lolos, 0 gagal** |
| `e2e-app.mjs` | Rute langsung & navigasi (satu layar aktif, `aria-current`, back/forward, rute tidak valid); data `localStorage` rusak/berbahaya → default & sanitasi; pengurutan papan peringkat, tie-break, 10 teratas, podium, nama XSS literal, batas 100, upsert; halaman peringkat (sorotan "Kamu", teks peringkat, CTA kosong); halaman Reward parsial & tamu; profil: ganti nickname (trim, kolaps spasi, batal), toggle audio tersimpan setelah reload; reset progres (batal lalu konfirmasi: progres & kuis bersih, pemain & pengaturan tetap, papan peringkat jadi satu entri 0); tamu → CTA isi nickname. | **126 lolos, 0 gagal** |
| `audit.mjs` | Audit jaringan seluruh layar + kuis + level 5 + badge/reward: **130 permintaan aset, 0 respons HTTP ≥ 400, 0 gagal muat**, semua `<img>` termuat; emulasi `prefers-reduced-motion: reduce`: helper & media query aktif, `scroll-behavior: auto`, transisi/animasi tombol nonaktif, permainan & timer tetap berjalan. | **7 lolos, 0 gagal** |
| `visual-check.mjs` | Pemeriksaan luapan horizontal di 8 layar pada lebar 360/390/768/1024/1400 px dan modal (nickname, intro, pause, konfirmasi, hasil waktu habis) pada 360/390 px. | **0 masalah layar, 0 masalah modal** |

**Total: 845 asersi E2E lolos, 0 gagal**, ditambah audit jaringan/reduced-motion dan pemeriksaan luapan responsif. Tidak ada error JavaScript maupun pesan console error/warning pada semua suite.

### Pemeriksaan manual & tambahan

- Tangkapan layar desktop (1400 px) dan mobile (390 px) untuk seluruh layar, kuis (intro/soal/hasil), permainan Level 2–5, umpan balik, pause, konfirmasi keluar, hasil, perayaan badge, modal nickname, menu mobile terbuka, dan hasil waktu habis telah ditinjau.
- Pembukaan langsung lewat `file://` diuji pada instance Chrome terpisah: aplikasi dimuat, penyimpanan berjalan, level dapat dimainkan, dan konfirmasi keluar berfungsi.
- Tidak ada `TODO`, tombol mati, atau tautan eksternal yang tidak stabil.

### Menjalankan ulang pengujian

Prasyarat: Node 22+ (memakai `WebSocket` bawaan), Chrome/Chromium, dan server statis di port 8000.

```bash
# 1. Jalankan server dari root proyek
cd /home/nica/Documents/ECO-QUEST
python3 -m http.server 8000 --bind 127.0.0.1

# 2. Jalankan Chrome headless dengan remote debugging (terminal terpisah)
google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
  --remote-debugging-port=9222 --user-data-dir=/tmp/eq-chrome about:blank &

# 3. Jalankan suite dari folder tests (terminal terpisah)
cd tests
node e2e-core.mjs
node e2e-advanced.mjs
node e2e-quiz.mjs
node e2e-app.mjs
node audit.mjs
node visual-check.mjs
```

Setiap suite mencetak baris `ok - ...` / `FAIL - ...` dan diakhiri `RESULT: passed=N failed=0`. Jika Chrome headless terasa tidak responsif setelah beberapa skrip berturut-turut, hentikan Chrome, hapus folder profil sementara (`/tmp/eq-chrome`), lalu jalankan ulang.

---

## Batasan & Catatan

- **Tanpa backend**: data pemain, progres, dan papan peringkat hanya tersimpan di `localStorage` perangkat/browser masing-masing. Papan peringkat bersifat lokal/demo (bukan peringkat daring) dan menampilkan banner penjelasan.
- **Bukan pengganti penilaian formal**: kuis adalah alat latihan pemahaman, bukan instrumen asesmen tervalidasi.
- **Audio** membutuhkan interaksi pengguna terlebih dahulu; volume mengikuti pengaturan perangkat. Musik latar berupa loop ambient lembut yang disintesis, bukan lagu.
- **Aset** dibuat secara prosedural sebagai SVG; `assets/reference/eco_quest_visual_reference.png` hanya referensi gaya dan tidak dimuat oleh aplikasi.
- **Struktur & gaya**: kode memakai pola IIFE dengan namespace tunggal `window.EcoQuest` (alias `EQ` di dalam modul) dan `'use strict'`; tidak ada variabel global lain selain namespace tersebut.
