# MASTER PROMPT: ECO QUEST – SAVE OUR PLANET
## Prompt pengembangan gim edukasi berbasis website

Bertindaklah sebagai **senior front-end game developer, UI/UX designer, dan instructional game designer**. Bangun sebuah gim edukasi berbasis website bernama **ECO QUEST: Save Our Planet** menggunakan **HTML5, CSS3, dan JavaScript vanilla**. Hasil akhirnya harus berupa website yang benar-benar interaktif dan dapat dijalankan di browser, bukan sekadar mockup atau halaman statis.

Gunakan gambar `assets/reference/eco_quest_visual_reference.png` sebagai **referensi arah visual**. Jangan menyalin seluruh komposisinya secara mentah. Ambil bahasa visualnya: 2D cartoon, karakter ramah, warna alam yang cerah dan lembut, panel membulat, tombol tebal yang mudah dikenali, ilustrasi lingkungan, serta tampilan yang menyenangkan untuk pelajar.

---

## 1. Ringkasan produk

- **Nama:** ECO QUEST: Save Our Planet
- **Genre:** Educational Adventure + Mini Games
- **Target:** Pelajar SMP–SMA
- **Bahasa antarmuka:** Bahasa Indonesia
- **Tema:** Pengelolaan sampah, pencemaran air, penghijauan, penghematan energi, dan perilaku ramah lingkungan.
- **Teknologi wajib:** HTML, CSS, JavaScript vanilla.
- **Cara menjalankan:** Buka `index.html` melalui browser atau jalankan melalui local development server sederhana.
- **Ketergantungan:** Hindari framework besar. Jangan mewajibkan backend untuk demo awal.

### Premis cerita
Green Valley dahulu merupakan kawasan yang bersih dan asri. Kebiasaan membuang sampah sembarangan, pencemaran sungai, berkurangnya pepohonan, dan pemborosan energi membuat lingkungan memburuk. Pemain menjadi **Eco Guardian**, seorang penjaga lingkungan muda yang ditemani maskot hewan, untuk memulihkan Green Valley melalui lima misi.

### Tujuan utama
Pemain mempelajari konsep ramah lingkungan melalui materi singkat, mengambil keputusan, menyelesaikan tantangan, memperoleh skor, dan mengerjakan evaluasi akhir.

---

## 2. Fitur dan halaman wajib

Bangun seluruh fitur berikut. Semua tombol dan navigasi harus berfungsi.

### A. Cover / halaman pembuka
- Logo dan judul ECO QUEST.
- Tagline “Petualangan Kecil, Dampak Besar untuk Bumi”.
- Ilustrasi karakter utama dan maskot.
- Background lingkungan hijau dengan elemen kota ramah lingkungan.
- Tombol **Mulai Petualangan**, **Petunjuk**, dan **Tentang Game**.
- Kontrol musik (on/off).
- Animasi ringan pada karakter, daun, awan, atau elemen latar. Hindari animasi berlebihan.

### B. Petunjuk dan tujuan pembelajaran
Jelaskan:
- Cara berpindah halaman.
- Cara memainkan mini-game.
- Cara memperoleh poin dan bintang.
- Batas waktu dan konsekuensi ketika waktu habis.
- Cara membuka level berikutnya.
- Tujuan pembelajaran:
  1. Mengidentifikasi jenis sampah.
  2. Memahami prinsip Reduce, Reuse, Recycle.
  3. Menjelaskan dampak pencemaran air.
  4. Menjelaskan manfaat penghijauan.
  5. Mengidentifikasi perilaku hemat energi dan air.

### C. Materi pembelajaran
Buat materi dalam kartu atau bab interaktif dengan ilustrasi, ringkasan, contoh sehari-hari, dan tombol lanjut:
1. Jenis sampah: organik, anorganik, dan B3. Berikan contoh dan penjelasan yang benar.
2. Prinsip 3R: Reduce, Reuse, Recycle.
3. Pencemaran air: penyebab, dampak, dan pencegahan.
4. Penghijauan: manfaat pohon dan cara merawat tanaman.
5. Hemat energi: mematikan perangkat saat tidak digunakan, menggunakan cahaya alami, dan mengenal energi terbarukan.

Jangan menyajikan paragraf terlalu panjang. Gunakan bahasa yang mudah dipahami pelajar. Hindari klaim ilmiah yang tidak akurat.

### D. Karakter dan ilustrasi
- Karakter utama: Eco Guardian, pelajar/petualang muda dengan pakaian bernuansa hijau.
- Maskot: hewan kecil yang ramah, misalnya rubah atau tupai, sebagai pemandu.
- Karakter memberi dialog, instruksi, dan umpan balik.
- Siapkan ekspresi senang, berpikir, terkejut, dan memberi semangat jika aset memungkinkan.
- Gunakan aset PNG/SVG transparan bila tersedia. Jika tidak ada aset terpisah, buat ilustrasi sementara menggunakan CSS/SVG sederhana atau placeholder yang konsisten. Jangan memakai emoji sebagai pengganti seluruh ilustrasi karakter.

### E. Gameplay dan lima level
Gunakan satu pola interaksi utama yang mudah dikembangkan: **memilih atau drag-and-drop objek ke kategori/area yang tepat**. Variasikan konteks, objek, dan aturan tiap level agar tidak terasa sama.

**Level 1 – Trash Hero**
- Pemain mengklasifikasikan objek ke kategori organik, anorganik, atau B3.
- Sediakan minimal 10 objek berbeda.
- Untuk perangkat sentuh, sediakan alternatif tap objek lalu tap kategori. Jangan hanya mengandalkan drag-and-drop.

**Level 2 – River Guardian**
- Pemain memilih sampah yang harus diangkat dari sungai atau menentukan tindakan yang tepat untuk mencegah pencemaran.
- Berikan umpan balik edukatif setelah setiap keputusan.

**Level 3 – Green Forest**
- Pemain memilih lokasi yang tepat untuk menanam bibit dan menyelesaikan langkah perawatan tanaman.
- Tampilkan perubahan visual lingkungan setelah misi berhasil.

**Level 4 – Energy Saver**
- Pemain memilih tindakan hemat energi dari beberapa situasi rumah/sekolah.
- Berikan poin untuk keputusan yang benar dan penjelasan singkat.

**Level 5 – Eco Master**
- Tantangan gabungan yang menguji materi dari level sebelumnya.
- Campurkan klasifikasi, pilihan tindakan, dan pertanyaan singkat.
- Level terakhir harus terasa sebagai tantangan final.

Setiap level memiliki:
- Nama dan deskripsi misi.
- Instruksi singkat sebelum mulai.
- Indikator level.
- Timer yang terlihat.
- Skor berjalan.
- Progress objek/pertanyaan.
- Tombol jeda dan keluar/konfirmasi.
- Umpan balik jawaban benar/salah.
- Layar hasil setelah selesai.

### F. Mekanik, poin, dan skor
Aturan dasar:
- Jawaban benar: +10 poin.
- Jawaban salah: 0 poin, tampilkan penjelasan; jangan memberi penalti tersembunyi.
- Menyelesaikan level: +50 poin.
- Bonus tanpa kesalahan: +30 poin.
- Skor dan bonus harus dihitung sekali saja, termasuk saat pemain mengulang level.
- Tampilkan skor per level dan total skor secara terpisah.
- Jangan memberikan poin ganda jika pemain mengklik jawaban yang sama berulang kali.

Bintang:
- 1 bintang: minimal 60% skor maksimal level.
- 2 bintang: minimal 80%.
- 3 bintang: minimal 95%.

### G. Timer / batas waktu
- Gunakan hitung mundur JavaScript.
- Durasi dapat berbeda tiap level, misalnya 45–90 detik.
- Ketika waktu habis, hentikan input dan tampilkan ringkasan hasil.
- Timer harus berhenti saat permainan dijeda atau tab/overlay jeda dibuka.
- Pastikan timer dibersihkan saat berpindah level/halaman agar tidak berjalan ganda.
- Jangan mengandalkan angka timer visual saja; gunakan satu sumber waktu yang konsisten.

### H. Level, progres, dan reward
- Level berikutnya terkunci sampai level sebelumnya diselesaikan.
- Tampilkan peta level atau daftar level dengan status terkunci/terbuka/selesai.
- Simpan progres di `localStorage`.
- Reward: bintang, total Eco Points, dan badge:
  - Trash Hero
  - River Protector
  - Green Guardian
  - Energy Saver
  - Eco Master
- Tampilkan layar perayaan singkat saat memperoleh badge.
- Sediakan opsi reset progres dengan dialog konfirmasi.

### I. Leaderboard
- Buat leaderboard lokal menggunakan `localStorage`.
- Minta nama/nickname pemain sebelum sesi pertama.
- Simpan nama, skor total, tanggal, dan progres/level yang diselesaikan.
- Urutkan berdasarkan skor tertinggi.
- Batasi tampilan, misalnya 10 skor terbaik.
- Beri label yang jelas bahwa leaderboard versi demo hanya tersimpan pada browser/perangkat yang sama.
- Pisahkan fungsi leaderboard agar nantinya mudah diganti dengan Firebase atau Supabase.
- Jangan mengklaim leaderboard lokal sebagai peringkat global.

### J. Kuis evaluasi
- Buat minimal 10 soal pilihan ganda dari semua materi.
- Tampilkan satu soal per layar, nomor soal, progress, dan pilihan jawaban.
- Acak urutan soal dan/atau pilihan secara aman, tetapi pastikan jawaban benar tetap sesuai.
- Berikan hasil setelah kuis: jumlah benar, nilai, kategori pemahaman, dan pembahasan jawaban.
- Nilai kuis disimpan terpisah dari skor gameplay.
- Jangan tampilkan jawaban benar sebelum pemain menjawab.
- Sediakan tombol ulangi kuis.

### K. Audio dan efek suara
- Musik latar dapat dinyalakan/dimatikan.
- Efek suara untuk klik, jawaban benar, jawaban salah, level selesai, dan reward.
- Gunakan file audio lokal jika tersedia.
- Jika belum tersedia, buat sistem audio yang tetap aman ketika file tidak ditemukan. Boleh gunakan Web Audio API untuk bunyi UI sederhana.
- Jangan memutar audio otomatis sebelum interaksi pertama pengguna.
- Tampilkan kontrol mute yang konsisten.

### L. Navigasi dan halaman pendukung
Sediakan navigasi yang mudah dipahami untuk:
- Beranda
- Petunjuk
- Materi
- Peta Level / Bermain
- Reward
- Papan Peringkat
- Evaluasi
- Profil pemain / pengaturan sederhana

Gunakan modal atau halaman konfirmasi untuk keluar dari level yang sedang berjalan. Cegah pemain kehilangan progres tanpa peringatan.

---

## 3. Arahan desain UI/UX

### Gaya visual
- 2D cartoon adventure, ceria, ramah, dan edukatif.
- Nuansa alam: hutan, sungai, taman, kota hijau.
- Panel dan kartu rounded dengan bayangan lembut.
- Ilustrasi karakter konsisten di semua halaman.
- Gunakan ikon SVG atau ikon vektor, bukan emoji sebagai ikon UI utama.
- Hindari tampilan dashboard admin yang kaku.
- Hindari terlalu banyak gradient, outline tebal, atau dekorasi yang mengganggu keterbacaan.
- Berikan ruang kosong yang cukup dan hierarki tipografi yang jelas.

### Palet warna awal
- Forest Green: `#246B45`
- Leaf Green: `#63B95D`
- Mint: `#DDF3D8`
- Sky Blue: `#8ED8EF`
- Cream: `#FFF7E6`
- Warm Yellow: `#FFC857`
- Earth Brown: `#8B5E3C`
- Text Dark: `#26352B`

Gunakan warna secara konsisten. Pastikan kontras teks memadai.

### Tipografi
Gunakan font sans-serif yang ramah dan mudah dibaca. Jika memakai Google Fonts, sediakan fallback system font agar website tetap tampil saat offline.

### Responsif dan aksesibilitas
- Utamakan desktop tetapi pastikan nyaman di tablet dan ponsel.
- Tombol cukup besar untuk layar sentuh.
- Jangan mengandalkan warna saja untuk membedakan kategori; gunakan label dan ikon.
- Sediakan alternatif tap untuk drag-and-drop.
- Gunakan semantic HTML, label tombol yang jelas, dan focus state keyboard.
- Hormati `prefers-reduced-motion`.

---

## 4. Arsitektur dan standar kode

Gunakan struktur modular seperti berikut (boleh disesuaikan bila ada alasan teknis):

```text
eco-quest/
├── index.html
├── README.md
├── css/
│   ├── style.css
│   ├── components.css
│   ├── game.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── navigation.js
│   ├── data.js
│   ├── game.js
│   ├── levels.js
│   ├── scoring.js
│   ├── timer.js
│   ├── storage.js
│   ├── leaderboard.js
│   ├── quiz.js
│   └── audio.js
└── assets/
    ├── characters/
    ├── backgrounds/
    ├── objects/
    ├── icons/
    └── audio/
```

Ketentuan teknis:
- Pisahkan data soal, objek, level, dan materi dari logika rendering.
- Gunakan fungsi kecil dengan nama yang jelas.
- Hindari variabel global yang tidak diperlukan.
- Validasi data dari `localStorage` dan sediakan fallback bila data rusak/kosong.
- Gunakan `textContent` untuk teks pemain, bukan menyisipkan input mentah sebagai HTML.
- Jangan membuat tautan/tombol yang tidak berfungsi.
- Jangan meninggalkan `TODO`, placeholder kosong, atau tombol dekoratif pada fitur yang diminta.
- Jangan menggunakan backend/API eksternal untuk fitur inti versi demo.
- Pastikan semua aset lokal memiliki path yang benar.
- Tangani kondisi refresh, level selesai, level gagal, dan permainan diulang.

---

## 5. Alur pengguna yang diharapkan

1. Pemain membuka cover.
2. Pemain memasukkan nickname.
3. Pemain membaca petunjuk dan tujuan pembelajaran.
4. Pemain mempelajari materi.
5. Pemain membuka peta level.
6. Pemain memainkan lima level secara berurutan.
7. Pemain memperoleh skor, bintang, dan badge.
8. Pemain melihat ringkasan progres dan leaderboard lokal.
9. Pemain mengerjakan kuis evaluasi.
10. Pemain melihat hasil akhir dan dapat mengulang permainan atau kuis.

---

## 6. Kriteria penerimaan / checklist pengujian

Sebelum menyatakan selesai, uji semua hal berikut:

- [ ] Cover tampil baik dan tombol navigasi bekerja.
- [ ] Nickname dapat dimasukkan dan disimpan.
- [ ] Petunjuk dan tujuan pembelajaran dapat dibuka.
- [ ] Seluruh materi dapat dibaca dan dinavigasi.
- [ ] Karakter dan ilustrasi tampil tanpa broken image.
- [ ] Musik dan efek suara dapat diaktifkan/dimatikan.
- [ ] Lima level tersedia dan urutan pembukaannya benar.
- [ ] Drag-and-drop bekerja dengan benar pada desktop.
- [ ] Alternatif tap bekerja pada perangkat sentuh.
- [ ] Jawaban benar/salah menampilkan feedback yang sesuai.
- [ ] Skor tidak bertambah ganda.
- [ ] Timer berjalan, berhenti saat pause, dan berhenti saat waktu habis.
- [ ] Level yang telah selesai tidak terkunci setelah refresh.
- [ ] Reward dan badge diberikan sesuai pencapaian.
- [ ] Leaderboard lokal mengurutkan skor dengan benar.
- [ ] Kuis memiliki minimal 10 soal dan penilaian yang benar.
- [ ] Hasil kuis berbeda dari skor gameplay.
- [ ] Reset progres meminta konfirmasi.
- [ ] Layout responsif pada desktop dan mobile.
- [ ] Tidak ada error JavaScript di console.
- [ ] Semua tombol memiliki fungsi nyata.

---

## 7. Instruksi pengerjaan untuk AI coding agent

Kerjakan secara bertahap, tetapi hasil akhirnya harus berupa proyek lengkap:

1. Periksa semua file referensi yang disediakan.
2. Buat struktur proyek dan sistem navigasi.
3. Implementasikan desain cover dan komponen visual.
4. Implementasikan materi dan petunjuk.
5. Implementasikan data serta gameplay lima level.
6. Implementasikan timer, skor, progres, reward, dan penyimpanan.
7. Implementasikan leaderboard lokal dan kuis.
8. Implementasikan audio, responsivitas, dan aksesibilitas.
9. Jalankan dan uji semua alur pengguna.
10. Perbaiki seluruh bug yang ditemukan.

**Prioritas:** fungsionalitas yang benar, pengalaman bermain yang jelas, konsistensi visual, dan kemudahan penggunaan.

Jangan berhenti setelah membuat landing page. Jangan hanya menghasilkan screenshot. Buat aplikasi yang dapat dimainkan dari awal sampai akhir.

Jika ada aset ilustrasi yang belum tersedia, buat placeholder SVG/CSS yang rapi dan konsisten, lalu dokumentasikan aset yang perlu diganti. Jangan menggunakan gambar eksternal dengan URL yang tidak stabil.

### Output akhir
- Seluruh source code proyek.
- Folder aset yang digunakan.
- README berisi cara menjalankan.
- Ringkasan fitur yang sudah selesai.
- Daftar pengujian dan hasilnya.
