/* ============================================================
   ECO QUEST – data.js
   Seluruh konten pembelajaran, level, objek, badge, dan kuis.
   Dipisahkan dari logika rendering agar mudah dirawat.
   ============================================================ */
(function (EQ) {
  'use strict';

  var CATEGORIES = {
    organik: {
      id: 'organik',
      label: 'Organik',
      short: 'Mudah terurai',
      color: 'yellow',
      binIcon: 'assets/icons/bin-organik.svg',
      icon: 'assets/icons/leaf.svg',
      description: 'Sisa makhluk hidup yang mudah terurai secara alami, misalnya sisa makanan dan daun.'
    },
    anorganik: {
      id: 'anorganik',
      label: 'Anorganik',
      short: 'Tidak mudah terurai',
      color: 'green',
      binIcon: 'assets/icons/bin-anorganik.svg',
      icon: 'assets/icons/recycle.svg',
      description: 'Sampah dari bahan seperti plastik, kertas, kaleng, dan kaca yang butuh waktu lama untuk terurai atau dapat didaur ulang.'
    },
    b3: {
      id: 'b3',
      label: 'B3',
      short: 'Berbahaya & beracun',
      color: 'red',
      binIcon: 'assets/icons/bin-b3.svg',
      icon: 'assets/icons/warning.svg',
      description: 'Bahan Berbahaya dan Beracun. Harus dipisahkan dan dibuang ke tempat khusus, bukan dicampur sampah rumah tangga.'
    }
  };

  var TRASH_ITEMS = [
    {
      id: 'apple', name: 'Sisa Apel', category: 'organik', image: 'assets/objects/obj-apple.svg',
      explanation: 'Sisa apel adalah sampah organik yang mudah terurai. Buang ke tempat sampah organik atau olah menjadi kompos.'
    },
    {
      id: 'banana', name: 'Kulit Pisang', category: 'organik', image: 'assets/objects/obj-banana.svg',
      explanation: 'Kulit pisang termasuk sampah organik. Sisa makanan seperti ini bisa dijadikan kompos.'
    },
    {
      id: 'leaf', name: 'Daun Kering', category: 'organik', image: 'assets/objects/obj-leaf.svg',
      explanation: 'Daun kering berasal dari tumbuhan dan mudah terurai. Daun kering juga bisa dijadikan kompos atau mulsa.'
    },
    {
      id: 'veggie', name: 'Sisa Sayuran', category: 'organik', image: 'assets/objects/obj-veggie.svg',
      explanation: 'Sisa sayuran adalah sampah organik. Pisahkan dari plastik agar bisa diolah menjadi kompos.'
    },
    {
      id: 'bottle', name: 'Botol Plastik', category: 'anorganik', image: 'assets/objects/obj-bottle.svg',
      explanation: 'Botol plastik termasuk sampah anorganik. Plastik butuh waktu sangat lama untuk terurai, jadi kurangi pemakaiannya dan kumpulkan untuk didaur ulang.'
    },
    {
      id: 'can', name: 'Kaleng Minuman', category: 'anorganik', image: 'assets/objects/obj-can.svg',
      explanation: 'Kaleng logam termasuk sampah anorganik. Kaleng dapat dikumpulkan dan didaur ulang menjadi barang baru.'
    },
    {
      id: 'box', name: 'Kardus', category: 'anorganik', image: 'assets/objects/obj-box.svg',
      explanation: 'Kardus termasuk sampah anorganik berbahan kertas. Kardus bisa didaur ulang atau dipakai kembali sebagai kotak penyimpanan.'
    },
    {
      id: 'newspaper', name: 'Koran Bekas', category: 'anorganik', image: 'assets/objects/obj-newspaper.svg',
      explanation: 'Koran bekas termasuk sampah anorganik. Kertas dapat didaur ulang atau digunakan kembali untuk hal lain.'
    },
    {
      id: 'battery', name: 'Baterai Bekas', category: 'b3', image: 'assets/objects/obj-battery.svg',
      explanation: 'Baterai bekas termasuk sampah B3 karena mengandung bahan berbahaya. Kumpulkan di tempat khusus sampah B3, jangan dibuang ke sampah biasa.'
    },
    {
      id: 'lamp', name: 'Lampu Neon', category: 'b3', image: 'assets/objects/obj-lamp.svg',
      explanation: 'Lampu neon bekas termasuk sampah B3 karena mengandung bahan berbahaya seperti merkuri. Buang ke tempat pengumpulan khusus B3.'
    },
    {
      id: 'paint', name: 'Kaleng Cat', category: 'b3', image: 'assets/objects/obj-paint.svg',
      explanation: 'Kaleng cat mengandung bahan kimia berbahaya. Jangan dicampur sampah rumah tangga; serahkan ke tempat pengumpulan sampah B3.'
    },
    {
      id: 'medicine', name: 'Obat Kedaluwarsa', category: 'b3', image: 'assets/objects/obj-medicine.svg',
      explanation: 'Obat kedaluwarsa termasuk sampah B3. Jangan dibuang ke saluran air atau sampah biasa; serahkan ke apotek atau tempat pengumpulan obat kedaluwarsa.'
    }
  ];

  var BADGES = {
    'badge-trash-hero': {
      id: 'badge-trash-hero', name: 'Trash Hero', levelId: 'level-1',
      image: 'assets/badges/badge-trash-hero.svg', icon: 'assets/icons/recycle.svg',
      description: 'Diselesaikan Level 1 – Trash Hero', requirement: 'Selesaikan Level 1: Trash Hero'
    },
    'badge-river-protector': {
      id: 'badge-river-protector', name: 'River Protector', levelId: 'level-2',
      image: 'assets/badges/badge-river-protector.svg', icon: 'assets/icons/water.svg',
      description: 'Diselesaikan Level 2 – River Guardian', requirement: 'Selesaikan Level 2: River Guardian'
    },
    'badge-green-guardian': {
      id: 'badge-green-guardian', name: 'Green Guardian', levelId: 'level-3',
      image: 'assets/badges/badge-green-guardian.svg', icon: 'assets/icons/leaf.svg',
      description: 'Diselesaikan Level 3 – Green Forest', requirement: 'Selesaikan Level 3: Green Forest'
    },
    'badge-energy-saver': {
      id: 'badge-energy-saver', name: 'Energy Saver', levelId: 'level-4',
      image: 'assets/badges/badge-energy-saver.svg', icon: 'assets/icons/energy.svg',
      description: 'Diselesaikan Level 4 – Energy Saver', requirement: 'Selesaikan Level 4: Energy Saver'
    },
    'badge-eco-master': {
      id: 'badge-eco-master', name: 'Eco Master', levelId: 'level-5',
      image: 'assets/badges/badge-eco-master.svg', icon: 'assets/icons/trophy.svg',
      description: 'Diselesaikan Level 5 – Eco Master', requirement: 'Selesaikan Level 5: Eco Master'
    }
  };

  var MATERIALS = [
    {
      id: 'jenis-sampah', number: 1, title: 'Jenis-Jenis Sampah', subtitle: 'Kenali sebelum memilah',
      icon: 'assets/icons/trash.svg', image: 'assets/backgrounds/bg-town.svg',
      imageAlt: 'Ilustrasi kota hijau dengan tempat sampah terpilah',
      readTime: '± 2 menit',
      intro: 'Sampah di sekitar kita dapat dikelompokkan menjadi tiga jenis utama: organik, anorganik, dan B3. Dengan mengenali jenisnya, kita bisa memilah sampah dengan tepat.',
      points: [
        { title: 'Organik', text: 'Berasal dari sisa makhluk hidup dan mudah terurai. Contohnya sisa makanan, kulit buah, sayuran, dan daun kering. Sampah organik bisa dijadikan kompos.' },
        { title: 'Anorganik', text: 'Tidak mudah terurai atau butuh waktu lama. Contohnya plastik, kertas, kardus, kaleng, kaca, dan logam. Banyak yang bisa didaur ulang.' },
        { title: 'B3 (Berbahaya dan Beracun)', text: 'Mengandung bahan berbahaya bagi kesehatan dan lingkungan. Contohnya baterai bekas, lampu neon, kaleng cat, pestisida, dan obat kedaluwarsa. Harus dikumpulkan di tempat khusus B3.' }
      ],
      examples: ['Kulit pisang → sampah organik → kompos', 'Botol plastik → sampah anorganik → daur ulang', 'Baterai bekas → sampah B3 → tempat pengumpulan khusus'],
      tip: 'Jangan mencampur sampah B3 dengan sampah rumah tangga biasa. Pisahkan sejak dari rumah!'
    },
    {
      id: 'prinsip-3r', number: 2, title: 'Prinsip 3R', subtitle: 'Reduce, Reuse, Recycle',
      icon: 'assets/icons/recycle.svg', image: 'assets/backgrounds/bg-town.svg',
      imageAlt: 'Ilustrasi lingkungan kota dengan tempat sampah daur ulang',
      readTime: '± 2 menit',
      intro: '3R adalah tiga langkah sederhana untuk mengurangi timbunan sampah. Urutannya penting: kurangi dulu, gunakan kembali, baru daur ulang.',
      points: [
        { title: 'Reduce – Kurangi', text: 'Kurangi pemakaian barang sekali pakai. Contohnya membawa tumbler dan tas kain, memakai kertas dua sisi, serta membeli barang sesuai kebutuhan.' },
        { title: 'Reuse – Gunakan Kembali', text: 'Pakai ulang barang yang masih layak. Contohnya botol bekas menjadi pot tanaman, kardus menjadi kotak penyimpanan, dan wadah kaca untuk tempat bumbu.' },
        { title: 'Recycle – Daur Ulang', text: 'Olah barang bekas menjadi bahan atau barang baru. Contohnya plastik, kertas, kaleng, dan kaca dikumpulkan untuk didaur ulang, sedangkan sisa organik dijadikan kompos.' }
      ],
      examples: ['Reduce: membawa tas kain saat berbelanja', 'Reuse: memakai kaleng bekas sebagai tempat pensil', 'Recycle: mengumpulkan koran bekas untuk didaur ulang'],
      tip: 'Sebelum mendaur ulang, tanyakan dulu: apakah barang ini bisa dikurangi pemakaiannya atau dipakai kembali?'
    },
    {
      id: 'pencemaran-air', number: 3, title: 'Pencemaran Air', subtitle: 'Menjaga sungai tetap bersih',
      icon: 'assets/icons/water.svg', image: 'assets/backgrounds/bg-river.svg',
      imageAlt: 'Ilustrasi sungai dengan pepohonan di tepinya',
      readTime: '± 2 menit',
      intro: 'Air yang tercemar membuat makhluk hidup sulit bertahan dan mengurangi persediaan air bersih. Kita bisa mencegahnya mulai dari kebiasaan kecil.',
      points: [
        { title: 'Penyebab', text: 'Membuang sampah plastik ke sungai, limbah deterjen berlebihan, limbah minyak, limbah industri atau pertanian, serta buangan dari peternakan yang tidak dikelola.' },
        { title: 'Dampak', text: 'Air menjadi kotor dan berbau, kadar oksigen dalam air menurun sehingga ikan dan makhluk air bisa mati, saluran air tersumbat dan memicu banjir, serta meningkatkan risiko penyakit.' },
        { title: 'Pencegahan', text: 'Buang sampah pada tempatnya, kurangi plastik sekali pakai, hemat pemakaian deterjen, jangan membuang minyak bekas ke saluran air, dan tanam pohon di tepi sungai.' }
      ],
      examples: ['Angkat sampah plastik yang mengapung di sungai', 'Tampung minyak jelantah lalu serahkan ke pengelola limbah', 'Menanam pohon di bantaran sungai untuk menahan erosi'],
      tip: 'Sungai yang bersih bukan hanya tugas petugas. Kebiasaan setiap orang di rumah sangat berpengaruh!'
    },
    {
      id: 'penghijauan', number: 4, title: 'Penghijauan', subtitle: 'Menanam dan merawat pohon',
      icon: 'assets/icons/leaf.svg', image: 'assets/backgrounds/bg-forest.svg',
      imageAlt: 'Ilustrasi hutan hijau dengan pepohonan dan rerumputan',
      readTime: '± 2 menit',
      intro: 'Penghijauan adalah kegiatan menanam dan merawat tumbuhan, terutama pohon, agar lingkungan lebih sehat dan nyaman. Menanam saja belum cukup—bibit juga perlu dirawat.',
      points: [
        { title: 'Manfaat Pohon', text: 'Pohon menghasilkan oksigen melalui fotosintesis, menyerap karbon dioksida, meneduhkan lingkungan, dan membantu menurunkan suhu udara di sekitarnya.' },
        { title: 'Penahan Tanah & Air', text: 'Akar pohon menahan tanah sehingga mengurangi erosi. Tanaman juga membantu memperlambat aliran air dan mendukung resapan air ke dalam tanah.' },
        { title: 'Cara Merawat', text: 'Pilih lokasi dengan tanah longgar, cukup sinar matahari, dan tidak tergenang. Siram secara teratur, bersihkan gulma, tambahkan kompos secukupnya, dan lindungi bibit dari kerusakan.' }
      ],
      examples: ['Menanam bibit di tanah subur yang tidak tergenang air', 'Menyiram tanaman secara rutin, terutama saat musim kemarau', 'Menambahkan mulsa daun kering untuk menjaga kelembapan tanah'],
      tip: 'Bibit yang ditanam dengan benar tetapi tidak dirawat bisa mati. Kunjungi dan periksa tanamannya secara rutin, ya!'
    },
    {
      id: 'hemat-energi', number: 5, title: 'Hemat Energi & Air', subtitle: 'Kebiasaan kecil yang berdampak besar',
      icon: 'assets/icons/energy.svg', image: 'assets/backgrounds/bg-house.svg',
      imageAlt: 'Ilustrasi rumah dengan panel surya dan turbin angin',
      readTime: '± 2 menit',
      intro: 'Energi dan air adalah kebutuhan penting. Menghematnya berarti mengurangi pemborosan dan membantu menjaga lingkungan untuk masa depan.',
      points: [
        { title: 'Hemat Listrik', text: 'Matikan lampu dan alat elektronik saat tidak digunakan, cabut charger yang tidak perlu, gunakan lampu LED, dan manfaatkan cahaya matahari untuk penerangan di siang hari.' },
        { title: 'Hemat Air', text: 'Matikan keran saat menyikat gigi, mandi lebih singkat, perbaiki keran yang bocor, dan gunakan air bekas mencuci sayur untuk menyiram tanaman.' },
        { title: 'Energi Terbarukan', text: 'Energi terbarukan berasal dari sumber yang dapat diperbarui, seperti sinar matahari (panel surya), angin (turbin angin), air, dan panas bumi. Penggunaannya membantu mengurangi ketergantungan pada bahan bakar fosil.' }
      ],
      examples: ['Mematikan lampu dan kipas saat ruangan kosong', 'Mencabut charger setelah ponsel penuh', 'Menggunakan lampu LED dan energi matahari'],
      tip: 'Kebiasaan hemat energi tidak harus mahal. Mulailah dari mematikan alat yang tidak sedang dipakai!'
    }
  ];

  /* Helper untuk membuat langkah pilihan dengan cepat */
  function choice(id, prompt, options, extra) {
    var step = {
      type: 'choice', id: id, prompt: prompt,
      options: options.map(function (opt, i) {
        return {
          id: id + '-' + String.fromCharCode(97 + i),
          label: opt[0], icon: opt[1] || null, correct: !!opt[2], feedback: opt[3]
        };
      })
    };
    if (extra) {
      Object.keys(extra).forEach(function (k) { step[k] = extra[k]; });
    }
    return step;
  }

  function spot(id, prompt, options, extra) {
    var positions = ['left', 'center', 'right'];
    var step = {
      type: 'spot', id: id, prompt: prompt,
      options: options.map(function (opt, i) {
        return {
          id: id + '-' + String.fromCharCode(97 + i), position: positions[i] || 'center',
          label: opt[0], icon: opt[1] || null, correct: !!opt[2], feedback: opt[3]
        };
      })
    };
    if (extra) { Object.keys(extra).forEach(function (k) { step[k] = extra[k]; }); }
    return step;
  }

  var LEVELS = [
    {
      id: 'level-1', order: 1, name: 'Trash Hero', badgeId: 'badge-trash-hero',
      icon: 'assets/icons/recycle.svg', scene: 'town', duration: 90,
      mission: 'Pilah 12 sampah ke tempat sampah yang benar agar Green Valley bersih kembali.',
      instructions: [
        'Seret objek sampah ke tempat sampah yang sesuai, atau ketuk objek lalu ketuk tempat sampah.',
        'Pilih Organik, Anorganik, atau B3 dengan tepat. Perhatikan label dan ikonnya.',
        'Jawaban benar +10 poin. Jawaban salah tidak mengurangi poin, tetapi kamu tidak mendapat poin untuk soal itu.'
      ],
      mascotLine: 'Ayo jadi Trash Hero! Pilah sampah dengan teliti, ya!',
      tip: 'Perhatikan label dan ikon tempat sampah: Organik (daun), Anorganik (daur ulang), B3 (peringatan).',
      steps: TRASH_ITEMS.map(function (item) { return { type: 'classify', id: item.id, itemId: item.id }; })
    },
    {
      id: 'level-2', order: 2, name: 'River Guardian', badgeId: 'badge-river-protector',
      icon: 'assets/icons/water.svg', scene: 'river', duration: 90,
      mission: 'Jadilah penjaga sungai! Ambil keputusan tepat untuk membersihkan dan melindungi aliran sungai Green Valley.',
      instructions: [
        'Baca situasi singkat, lalu pilih satu jawaban yang paling tepat.',
        'Setiap keputusan benar membersihkan sungai dan memberi +10 poin.',
        'Baca umpan balik setelah menjawab—timer berhenti sementara agar kamu bisa belajar.'
      ],
      mascotLine: 'Sungai bersih, ikan senang! Pilih tindakan yang paling bijak, ya.',
      tip: 'Sampah dan bahan kimia di sungai mengganggu makhluk air. Pencegahan selalu lebih baik daripada membersihkan setelah terlanjur.',
      steps: [
        choice('river-1', 'Di sungai Green Valley ada botol plastik, ikan kecil, dan tanaman air. Sampah mana yang harus diangkat?', [
          ['Botol plastik', 'assets/objects/obj-bottle.svg', true, 'Tepat! Botol plastik tidak mudah terurai dan mencemari air. Angkat dan kumpulkan untuk didaur ulang.'],
          ['Ikan kecil', 'assets/objects/obj-fish.svg', false, 'Ikan adalah makhluk hidup yang tinggal di sungai, bukan sampah. Ikan justru perlu kita lindungi.'],
          ['Tanaman air', 'assets/objects/obj-lily.svg', false, 'Tanaman air yang sehat adalah bagian dari ekosistem sungai. Jangan dicabut asal-asalan.']
        ]),
        choice('river-2', 'Kamu menemukan kaleng minuman dan ban bekas di tepi sungai. Apa tindakan yang tepat?', [
          ['Mengangkat dan membawanya ke tempat sampah atau pengumpulan daur ulang', 'assets/icons/recycle.svg', true, 'Bagus! Sampah yang sudah di tepi sungai sebaiknya diangkat dan dikelola dengan benar agar tidak masuk ke air.'],
          ['Mendorongnya ke tengah sungai agar hanyut', 'assets/icons/water.svg', false, 'Jangan! Sampah yang hanyut akan mencemari sungai dan bisa menyumbat aliran di tempat lain.'],
          ['Membiarkannya karena nanti hanyut sendiri', 'assets/icons/clock.svg', false, 'Membiarkan sampah berarti membiarkan pencemaran berlanjut. Sampah anorganik bisa bertahan lama di lingkungan.']
        ]),
        choice('river-3', 'Seorang warga membuang air sisa deterjen langsung ke saluran air yang menuju sungai. Apa yang sebaiknya kamu lakukan?', [
          ['Mengingatkan dengan sopan dan menyarankan mengurangi deterjen serta membuang limbah sesuai aturan', 'assets/icons/guide.svg', true, 'Tepat! Mengingatkan dengan sopan dapat mengubah kebiasaan. Deterjen berlebih dapat mencemari air dan mengganggu kehidupan air.'],
          ['Ikut membuang sisa deterjen ke saluran yang sama', 'assets/icons/water.svg', false, 'Itu justru menambah pencemaran. Limbah deterjen berlebih dapat menurunkan kualitas air sungai.'],
          ['Diam saja karena bukan urusan kita', 'assets/icons/info.svg', false, 'Kepedulian bersama diperlukan untuk menjaga sungai. Kita bisa mengingatkan dengan cara yang baik.']
        ]),
        choice('river-4', 'Sampah atau limbah apa yang paling berbahaya jika dibuang ke sungai?', [
          ['Limbah oli dan bahan kimia', 'assets/objects/obj-drum.svg', true, 'Benar. Oli dan bahan kimia dapat meracuni makhluk air dan sulit dibersihkan dari perairan.'],
          ['Sisa sayuran', 'assets/objects/obj-veggie.svg', false, 'Sisa sayuran adalah sampah organik. Meski tidak seberbahaya bahan kimia, tetap jangan dibuang ke sungai dalam jumlah banyak.'],
          ['Daun kering', 'assets/objects/obj-leaf.svg', false, 'Daun kering termasuk organik dan lebih baik dikompos. Bukan limbah paling berbahaya dibanding bahan kimia.']
        ]),
        choice('river-5', 'Kantong plastik sering menyumbat saluran air. Apa pencegahan yang paling baik?', [
          ['Menggunakan tas kain saat berbelanja', 'assets/objects/obj-bag.svg', true, 'Tepat! Mengurangi pemakaian plastik sekali pakai mencegah sampah plastik masuk ke saluran air sejak awal.'],
          ['Membakar kantong plastik', 'assets/icons/warning.svg', false, 'Membakar plastik menghasilkan asap berbahaya bagi kesehatan dan lingkungan. Ini bukan solusi.'],
          ['Membuang plastik ke sungai agar terbawa arus', 'assets/icons/water.svg', false, 'Plastik di sungai akan mencemari air, membahayakan hewan air, dan bisa menyumbat aliran.']
        ]),
        choice('river-6', 'Apa yang terjadi pada ekosistem sungai jika sampah menumpuk?', [
          ['Kadar oksigen air menurun dan makhluk air bisa mati', 'assets/icons/water.svg', true, 'Benar. Sampah yang membusuk dan bahan pencemar dapat menurunkan oksigen terlarut sehingga makhluk air kesulitan hidup.'],
          ['Air sungai menjadi lebih bersih', 'assets/icons/sparkle.svg', false, 'Justru sebaliknya, sampah dan limbah membuat air kotor dan berbau.'],
          ['Ikan berkembang biak lebih cepat', 'assets/objects/obj-fish.svg', false, 'Pencemaran mengganggu kehidupan ikan, bukan mempercepat perkembangbiakannya.']
        ]),
        choice('river-7', 'Kamu menemukan wadah pestisida terbuka di dekat sungai. Apa tindakan yang paling aman?', [
          ['Tidak menyentuhnya langsung, menjauh, lalu melapor ke orang dewasa atau petugas berwenang', 'assets/icons/warning.svg', true, 'Tepat! Pestisida termasuk bahan berbahaya. Jangan disentuh langsung; minta bantuan orang dewasa atau petugas.'],
          ['Mencuci wadah itu di sungai', 'assets/icons/water.svg', false, 'Berbahaya! Air cucian pestisida akan mencemari sungai dan membahayakan makhluk hidup.'],
          ['Membuang wadah ke sungai agar cepat hilang', 'assets/icons/warning.svg', false, 'Sangat berbahaya. Bahan kimia pestisida dapat meracuni air dan ekosistem sungai.']
        ]),
        choice('river-8', 'Kegiatan mana yang membantu menjaga sungai tetap bersih?', [
          ['Menanam pohon di bantaran sungai dan tidak membuang sampah ke air', 'assets/objects/obj-tree.svg', true, 'Benar! Tanaman di tepi sungai membantu menahan tanah, dan sampah tidak masuk ke aliran air.'],
          ['Membuang sampah ke saluran air agar cepat hanyut', 'assets/icons/trash.svg', false, 'Sampah di saluran air akan menyumbat aliran dan mencemari sungai.'],
          ['Mencuci kendaraan di tepi sungai dengan banyak deterjen', 'assets/icons/water.svg', false, 'Deterjen dan kotoran kendaraan mencemari sungai. Cucilah kendaraan di tempat yang limbahnya dikelola.']
        ]),
        choice('river-9', 'Minyak jelantah dari dapur sebaiknya diapakan?', [
          ['Ditampung lalu diserahkan ke bank sampah atau pengelola limbah', 'assets/icons/recycle.svg', true, 'Tepat! Minyak bekas jangan dibuang ke saluran air. Tampung dan serahkan ke pengelola yang tepat.'],
          ['Dibuang ke sungai', 'assets/icons/water.svg', false, 'Minyak bekas mencemari air dan menyulitkan makhluk air bernapas.'],
          ['Disiramkan ke halaman rumah', 'assets/objects/obj-leaf.svg', false, 'Minyak dapat merusak tanah dan tanaman. Lebih baik ditampung untuk dikelola.']
        ]),
        choice('river-10', 'Sisa makanan di piring sebaiknya tidak dibuang ke sungai. Apa kebiasaan yang lebih baik?', [
          ['Mengambil porsi sesuai kebutuhan atau menjadikannya kompos', 'assets/objects/obj-veggie.svg', true, 'Benar! Mengurangi sisa makanan mencegah pemborosan, dan sisa organik bisa dijadikan kompos.'],
          ['Membuang sisa makanan ke sungai agar ikan makan', 'assets/objects/obj-fish.svg', false, 'Sisa makanan berlebih di air membusuk, menurunkan oksigen, dan mengganggu ikan.'],
          ['Menimbunnya di saluran air', 'assets/icons/trash.svg', false, 'Sampah organik di saluran air membusuk, berbau, dan menyumbat aliran.']
        ]),
        choice('river-11', 'Apa fungsi tanaman di tepi sungai?', [
          ['Menahan erosi tanah dan membantu menyaring sebagian polutan', 'assets/objects/obj-tree.svg', true, 'Tepat. Akar tanaman menahan tanah di tepi sungai, dan vegetasi tepi sungai membantu menjaga kualitas air.'],
          ['Membuat air sungai menjadi lebih keruh', 'assets/icons/water.svg', false, 'Tanaman di tepi sungai justru membantu menjaga tanah dan air, bukan mengeruhkan.'],
          ['Menghalangi ikan berenang di sungai', 'assets/objects/obj-fish.svg', false, 'Tanaman tepi sungai menyediakan tempat hidup bagi berbagai makhluk, termasuk ikan.']
        ]),
        choice('river-12', 'Mencuci atau mandi di sungai dengan sabun berlebihan dapat berdampak...', [
          ['Air tercemar dan kehidupan air terganggu', 'assets/icons/water.svg', true, 'Benar. Sabun dan deterjen berlebih dapat mencemari air serta mengganggu makhluk air.'],
          ['Air menjadi lebih jernih', 'assets/icons/sparkle.svg', false, 'Bahan kimia sabun tidak menjernihkan sungai; justru dapat mencemari air.'],
          ['Ikan menjadi lebih sehat', 'assets/objects/obj-fish.svg', false, 'Zat kimia berlebih di air dapat membahayakan ikan dan makhluk air lainnya.']
        ])
      ]
    },
    {
      id: 'level-3', order: 3, name: 'Green Forest', badgeId: 'badge-green-guardian',
      icon: 'assets/icons/leaf.svg', scene: 'forest', duration: 80,
      mission: 'Tanam bibit di lokasi yang tepat dan lakukan perawatan agar hutan kecil Green Valley tumbuh hijau kembali.',
      instructions: [
        'Pilih lokasi tanam yang paling cocok dari tiga pilihan pada papan hutan.',
        'Selesaikan langkah perawatan tanaman dengan memilih tindakan yang benar.',
        'Setiap jawaban benar membuat hutanmu makin hijau dan memberi +10 poin.'
      ],
      mascotLine: 'Pohon yang tumbuh sehat dimulai dari lokasi dan perawatan yang tepat!',
      tip: 'Tanah longgar, sinar matahari cukup, dan tidak tergenang adalah kunci lokasi tanam yang baik.',
      steps: [
        spot('forest-spot-1', 'Pilih lokasi terbaik untuk menanam bibit pohon pertama di hutan kecil Green Valley.', [
          ['Tepi sungai yang tersapu arus deras', 'assets/objects/obj-watering-can.svg', false, 'Tepi sungai dengan arus deras dapat mengikis tanah dan membuat bibit mudah tumbang.'],
          ['Tanah gundul terbuka yang longgar dan terkena sinar matahari', 'assets/objects/obj-seedling.svg', true, 'Tepat! Bibit butuh tanah yang longgar, cukup sinar matahari, dan tidak tergenang air.'],
          ['Halaman semen tanpa lubang tanam', 'assets/icons/warning.svg', false, 'Akar tidak bisa menembus semen. Bibit tidak akan tumbuh dengan baik di sana.']
        ]),
        spot('forest-spot-2', 'Bibit kedua akan ditanam di dekat sekolah. Di mana tempat yang tepat?', [
          ['Taman sekolah dengan tanah cukup longgar dan sinar matahari', 'assets/objects/obj-seedling.svg', true, 'Bagus! Taman sekolah menyediakan tanah dan cahaya yang cukup untuk bibit.'],
          ['Bawah tangga gelap yang tertutup atap', 'assets/icons/lock.svg', false, 'Bibit butuh sinar matahari untuk fotosintesis. Tempat gelap tidak cocok.'],
          ['Tengah jalan tempat orang berlalu-lalang', 'assets/icons/warning.svg', false, 'Bibit bisa terinjak dan mengganggu jalan. Pilih tempat yang aman.']
        ]),
        spot('forest-spot-3', 'Pilih lokasi untuk bibit ketiga di sekitar sumber mata air.', [
          ['Tepat di dalam saluran air', 'assets/icons/water.svg', false, 'Bibit yang terus terendam bisa membusuk akarnya. Jangan ditanam di dalam saluran air.'],
          ['Di atas tumpukan batu tanpa tanah', 'assets/icons/warning.svg', false, 'Akar membutuhkan tanah untuk tumbuh dan menyerap air serta hara.'],
          ['Area tanah di sekitar mata air, tidak mengganggu aliran dan tidak tergenang', 'assets/objects/obj-seedling.svg', true, 'Tepat! Menanam di tanah sekitar mata air membantu menjaga daerah resapan tanpa menghalangi aliran air.']
        ]),
        spot('forest-spot-4', 'Bibit keempat untuk penghijauan kota. Di mana sebaiknya ditanam?', [
          ['Tanah kosong di sudut taman kota', 'assets/objects/obj-seedling.svg', true, 'Benar! Sudut taman punya tanah dan ruang untuk akar serta tidak mengganggu pengguna jalan.'],
          ['Tengah trotoar pejalan kaki', 'assets/icons/warning.svg', false, 'Trotoar terbuat dari semen dan digunakan pejalan kaki. Bukan lokasi tanam yang aman.'],
          ['Di atas atap rumah beton', 'assets/icons/warning.svg', false, 'Atap beton tidak memiliki tanah yang cukup dan bisa membahayakan bangunan.']
        ]),
        choice('forest-care-1', 'Bibit sudah ditanam. Apa langkah perawatan pertama yang tepat?', [
          ['Menyiram bibit secukupnya agar tanah lembap', 'assets/objects/obj-watering-can.svg', true, 'Tepat! Siram secukupnya agar tanah lembap. Jangan berlebihan sampai tergenang.'],
          ['Membiarkan tanah kering dan retak', 'assets/objects/obj-sun.svg', false, 'Bibit muda membutuhkan air yang cukup, terutama saat awal pertumbuhan.'],
          ['Mencabut daunnya setiap hari', 'assets/icons/leaf.svg', false, 'Daun dibutuhkan untuk fotosintesis. Mencabutnya akan merusak bibit.']
        ]),
        choice('forest-care-2', 'Rumput liar mulai tumbuh di sekitar bibit. Apa yang kamu lakukan?', [
          ['Membersihkan gulma dengan hati-hati agar bibit tidak berebut hara', 'assets/icons/leaf.svg', true, 'Benar! Gulma dapat berebut air, cahaya, dan hara dengan bibit. Bersihkan dengan hati-hati.'],
          ['Membiarkan gulma menutupi bibit', 'assets/objects/obj-leaf.svg', false, 'Gulma yang dibiarkan bisa menghalangi cahaya dan menyerap hara yang dibutuhkan bibit.'],
          ['Menyemprot pestisida dosis tinggi tanpa petunjuk', 'assets/icons/warning.svg', false, 'Pestisida berlebihan berbahaya bagi lingkungan dan bibit. Gunakan cara yang aman dan sesuai petunjuk.']
        ]),
        choice('forest-care-3', 'Tanah di sekitar bibit terlihat kurang hara. Tindakan yang tepat adalah...', [
          ['Menambahkan pupuk organik atau kompos secukupnya lalu menyiram', 'assets/objects/obj-mulch.svg', true, 'Tepat! Kompos memberi hara organik bagi tanaman. Berikan secukupnya, jangan berlebihan.'],
          ['Menuangkan minyak bekas ke tanah', 'assets/objects/obj-drum.svg', false, 'Minyak bekas mencemari tanah dan dapat merusak akar tanaman.'],
          ['Membiarkannya tanpa perawatan', 'assets/icons/clock.svg', false, 'Bibit yang kekurangan hara akan sulit tumbuh sehat. Perawatan ringan sangat membantu.']
        ]),
        choice('forest-care-4', 'Musim kemarau datang. Perawatan penting apa yang perlu dilakukan?', [
          ['Menyiram secara teratur dan menjaga kelembapan tanah, misalnya dengan mulsa', 'assets/objects/obj-mulch.svg', true, 'Benar! Mulsa seperti jerami atau daun kering membantu menjaga kelembapan tanah saat kemarau.'],
          ['Menyiram sekali saja lalu meninggalkan bibit', 'assets/objects/obj-sun.svg', false, 'Saat kemarau bibit membutuhkan perhatian ekstra. Penyiraman sekali saja tidak cukup.'],
          ['Memotong semua akar bibit', 'assets/objects/obj-seedling.svg', false, 'Memotong akar akan membuat bibit mati. Akar sangat penting untuk menyerap air dan hara.']
        ]),
        choice('forest-care-5', 'Ada daun kering dan mati pada bibit. Apa yang sebaiknya dilakukan?', [
          ['Memangkas bagian yang mati dengan hati-hati agar tanaman tetap sehat', 'assets/icons/leaf.svg', true, 'Tepat. Bagian yang mati dapat dipangkas hati-hati agar tidak menjadi sarang hama.'],
          ['Membiarkan semua daun mati menutupi bibit', 'assets/objects/obj-leaf.svg', false, 'Daun mati yang menutupi bibit bisa menghalangi cahaya dan menahan kelembapan berlebih.'],
          ['Mencabut seluruh bibit dari tanah', 'assets/objects/obj-seedling.svg', false, 'Memindahkan atau mencabut bibit sembarangan dapat merusak akar dan membuatnya mati.']
        ]),
        choice('forest-care-6', 'Ulat kecil mulai memakan daun bibit. Tindakan ramah lingkungan yang tepat?', [
          ['Mengambil dan memindahkan ulat dengan hati-hati, lalu menjaga kebersihan sekitar tanaman', 'assets/icons/leaf.svg', true, 'Tepat! Cara manual lebih aman bagi lingkungan. Hindari pestisida berlebihan.'],
          ['Menyemprot pestisida sebanyak-banyaknya', 'assets/icons/warning.svg', false, 'Pestisida berlebihan dapat mencemari tanah dan air serta membunuh serangga bermanfaat.'],
          ['Membiarkan sampai semua daun habis', 'assets/objects/obj-seedling.svg', false, 'Bibit yang kehilangan banyak daun akan sulit tumbuh sehat. Periksa dan rawat secara rutin.']
        ]),
        choice('forest-care-7', 'Seberapa sering sebaiknya memeriksa kondisi bibit?', [
          ['Secara rutin, misalnya setiap hari atau beberapa hari sekali', 'assets/icons/clock.svg', true, 'Benar! Pemeriksaan rutin membantu kita mengetahui kondisi tanah, daun, dan tanda hama lebih awal.'],
          ['Tidak perlu diperiksa setelah ditanam', 'assets/icons/clock.svg', false, 'Tanaman membutuhkan perawatan. Tanpa pemeriksaan, masalah seperti kekeringan atau hama bisa terlambat diketahui.'],
          ['Sekali setahun saja', 'assets/icons/clock.svg', false, 'Sekali setahun terlalu jarang untuk bibit muda yang masih rentan.']
        ]),
        choice('forest-care-8', 'Apa manfaat menambahkan mulsa (jerami atau daun kering) di permukaan tanah?', [
          ['Menjaga kelembapan tanah dan menekan pertumbuhan gulma', 'assets/objects/obj-mulch.svg', true, 'Tepat! Mulsa membantu menjaga kelembapan tanah, mengurangi penguapan, dan menekan gulma.'],
          ['Membuat tanah cepat kering', 'assets/objects/obj-sun.svg', false, 'Justru mulsa membantu mengurangi penguapan sehingga tanah lebih lama lembap.'],
          ['Membuat akar tidak bisa menyerap air', 'assets/icons/water.svg', false, 'Mulsa tidak menghalangi akar menyerap air; air tetap meresap ke tanah di bawahnya.']
        ])
      ]
    },
    {
      id: 'level-4', order: 4, name: 'Energy Saver', badgeId: 'badge-energy-saver',
      icon: 'assets/icons/energy.svg', scene: 'house', duration: 75,
      mission: 'Pilih tindakan hemat energi dan air dari berbagai situasi rumah dan sekolah.',
      instructions: [
        'Perhatikan situasi yang terjadi di rumah atau sekolah.',
        'Pilih tindakan yang paling hemat energi dan air.',
        'Jawaban benar +10 poin dan mengurangi pemborosan energi di Green Valley.'
      ],
      mascotLine: 'Matikan yang tidak dipakai, manfaatkan cahaya alami, dan hemat air!',
      tip: 'Mematikan alat saat tidak digunakan dan mencabut charger dapat mengurangi pemborosan energi listrik.',
      steps: [
        choice('energy-1', 'Pagi hari, ruangan belajar sudah cukup terang oleh sinar matahari. Apa yang kamu lakukan?', [
          ['Mematikan lampu dan memanfaatkan cahaya alami', 'assets/objects/obj-sun.svg', true, 'Tepat! Cahaya matahari dapat digunakan untuk penerangan di siang hari sehingga listrik lebih hemat.'],
          ['Menyalakan semua lampu meski sudah terang', 'assets/icons/energy.svg', false, 'Menyalakan lampu saat sudah terang membuang energi listrik.'],
          ['Menutup gorden lalu menyalakan lampu', 'assets/icons/energy.svg', false, 'Itu justru menambah pemakaian listrik padahal ada cahaya alami yang bisa dimanfaatkan.']
        ]),
        choice('energy-2', 'Kamu selesai belajar dan akan bermain. Apa tindakan hemat energi?', [
          ['Mematikan lampu belajar dan perangkat yang tidak dipakai', 'assets/icons/energy.svg', true, 'Benar! Matikan lampu dan alat elektronik yang sudah tidak digunakan.'],
          ['Membiarkan lampu dan televisi menyala', 'assets/icons/energy.svg', false, 'Membiarkan alat menyala tanpa digunakan membuang energi.'],
          ['Membiarkan pendingin ruangan menyala di kamar kosong', 'assets/icons/energy.svg', false, 'Mendinginkan ruangan kosong hanya membuang energi listrik.']
        ]),
        choice('energy-3', 'Ponselmu sudah penuh daya. Apa yang sebaiknya dilakukan dengan charger-nya?', [
          ['Mencabut charger dari stopkontak', 'assets/icons/energy.svg', true, 'Tepat! Mencabut charger yang tidak digunakan mengurangi pemakaian listrik yang tidak perlu.'],
          ['Membiarkan charger tercolok sepanjang hari', 'assets/icons/energy.svg', false, 'Charger yang terus tercolok tetap dapat memakai daya listrik meskipun ponsel sudah penuh.'],
          ['Menambah banyak kabel sambungan dan membiarkan semuanya tercolok', 'assets/icons/warning.svg', false, 'Itu berisiko dan boros energi. Cabut charger yang tidak dipakai.']
        ]),
        choice('energy-4', 'Ruang kelas kosong saat jam istirahat. Apa yang sebaiknya dilakukan?', [
          ['Mematikan lampu, kipas atau pendingin, dan proyektor yang tidak digunakan', 'assets/icons/energy.svg', true, 'Bagus! Ruang kosong tidak perlu diterangi atau didinginkan. Matikan semua perangkat yang tidak dipakai.'],
          ['Membiarkan lampu menyala terang', 'assets/icons/energy.svg', false, 'Lampu di ruang kosong membuang energi.'],
          ['Menyalakan semua perangkat agar siap saat masuk lagi', 'assets/icons/energy.svg', false, 'Itu pemborosan. Nyalakan kembali hanya saat diperlukan.']
        ]),
        choice('energy-5', 'Lampu di rumahmu perlu diganti. Pilihan mana yang lebih hemat energi?', [
          ['Lampu LED', 'assets/icons/energy.svg', true, 'Tepat! Lampu LED lebih hemat energi dan lebih tahan lama dibanding lampu pijar.'],
          ['Lampu pijar yang cepat panas', 'assets/icons/energy.svg', false, 'Lampu pijar banyak mengubah listrik menjadi panas sehingga kurang hemat energi.'],
          ['Menyalakan dua lampu pijar sekaligus', 'assets/icons/energy.svg', false, 'Semakin banyak lampu pijar yang menyala, semakin besar pemakaian listriknya.']
        ]),
        choice('energy-6', 'Ibu akan menyetrika pakaian. Kebiasaan mana yang menghemat energi?', [
          ['Menyetrika pakaian dalam jumlah wajar sekaligus, lalu mematikan setrika setelah selesai', 'assets/icons/energy.svg', true, 'Benar! Menyetrika dalam satu waktu mengurangi pemakaian berulang, dan setrika dimatikan setelah selesai.'],
          ['Membiarkan setrika menyala seharian', 'assets/icons/warning.svg', false, 'Selain boros energi, setrika menyala tanpa pengawasan juga berbahaya!'],
          ['Menyetrika satu baju lalu pergi meninggalkannya menyala', 'assets/icons/warning.svg', false, 'Itu boros dan berbahaya. Jangan pernah meninggalkan setrika menyala.']
        ]),
        choice('energy-7', 'Saat menyikat gigi dan mandi, kebiasaan mana yang menghemat air?', [
          ['Mematikan keran saat menyikat gigi dan mandi lebih singkat', 'assets/icons/water.svg', true, 'Tepat! Mematikan keran dan memperpendek waktu mandi menghemat banyak air.'],
          ['Membiarkan keran mengalir terus', 'assets/icons/water.svg', false, 'Air yang mengalir terus terbuang sia-sia. Matikan keran saat tidak digunakan.'],
          ['Mengisi bak penuh setiap kali menyikat gigi', 'assets/icons/water.svg', false, 'Menyikat gigi tidak membutuhkan air sebak itu. Cukup gunakan air secukupnya.']
        ]),
        choice('energy-8', 'Sumber energi mana yang termasuk energi terbarukan?', [
          ['Panel surya dan turbin angin', 'assets/backgrounds/bg-house.svg', true, 'Benar! Sinar matahari dan angin adalah sumber energi terbarukan yang dapat diperbarui secara alami.'],
          ['Batu bara', 'assets/icons/warning.svg', false, 'Batu bara adalah bahan bakar fosil yang tidak dapat diperbarui dan akan habis.'],
          ['Minyak bumi', 'assets/icons/warning.svg', false, 'Minyak bumi adalah bahan bakar fosil, bukan energi terbarukan.']
        ]),
        choice('energy-9', 'Hari cukup panas sehingga pendingin ruangan (AC) digunakan. Tindakan bijak untuk menghemat energi adalah...', [
          ['Mengatur AC pada suhu wajar, menutup pintu dan jendela, lalu mematikannya saat ruangan kosong', 'assets/icons/energy.svg', true, 'Tepat! Suhu wajar dan ruangan tertutup membuat AC bekerja lebih efisien. Matikan saat ruangan kosong.'],
          ['Menyetel AC pada suhu paling dingin sepanjang hari', 'assets/icons/energy.svg', false, 'Suhu terlalu dingin membuat AC bekerja lebih keras dan boros energi.'],
          ['Membuka jendela lebar-lebar sambil menyalakan AC', 'assets/icons/warning.svg', false, 'Udara panas dari luar masuk sehingga AC bekerja lebih keras. Tutup jendela saat AC menyala.']
        ]),
        choice('energy-10', 'Agar kulkas tidak boros energi, kebiasaan yang tepat adalah...', [
          ['Membuka pintu kulkas sebentar saat mengambil makanan dan menutupnya rapat', 'assets/icons/energy.svg', true, 'Benar! Membuka kulkas terlalu lama membuat udara dingin keluar dan kulkas bekerja lebih keras.'],
          ['Membiarkan pintu kulkas terbuka lama agar dingin merata', 'assets/icons/energy.svg', false, 'Itu justru membuat kulkas bekerja lebih keras dan boros energi.'],
          ['Membuka-tutup pintu kulkas berulang kali tanpa keperluan', 'assets/icons/energy.svg', false, 'Kebiasaan ini membuang udara dingin dan menambah pemakaian listrik.']
        ]),
        choice('energy-11', 'Air bekas mencuci sayur dan buah masih bisa dimanfaatkan untuk...', [
          ['Menyiram tanaman', 'assets/objects/obj-watering-can.svg', true, 'Tepat! Air bekas bilasan sayur dan buah dapat digunakan untuk menyiram tanaman sehingga lebih hemat.'],
          ['Dibuang ke saluran air bersih', 'assets/icons/water.svg', false, 'Membuang air bekas ke saluran air berarti membuang kesempatan menghemat air.'],
          ['Diminum kembali', 'assets/icons/warning.svg', false, 'Air bekas cucian tidak layak diminum karena bisa mengandung kotoran dan sisa pestisida.']
        ]),
        choice('energy-12', 'Ada keran di sekolah yang menetes terus. Apa yang sebaiknya kamu lakukan?', [
          ['Melapor kepada guru atau petugas agar segera diperbaiki', 'assets/icons/water.svg', true, 'Tepat! Keran bocor harus segera dilaporkan agar diperbaiki. Air yang menetes terus lama-lama terbuang banyak.'],
          ['Membiarkannya karena airnya hanya sedikit', 'assets/icons/water.svg', false, 'Tetesan kecil yang terus-menerus bisa menghabiskan banyak air dalam sehari.'],
          ['Membuka keran lain agar airnya keluar lebih cepat', 'assets/icons/warning.svg', false, 'Itu menambah pemborosan air. Laporkan keran yang bocor agar diperbaiki.']
        ])
      ]
    },
    {
      id: 'level-5', order: 5, name: 'Eco Master', badgeId: 'badge-eco-master',
      icon: 'assets/icons/trophy.svg', scene: 'master', duration: 90,
      mission: 'Tantangan akhir! Gabungkan semua pengetahuanmu tentang sampah, air, penghijauan, dan hemat energi.',
      instructions: [
        'Tantangan ini mencampur pemilahan sampah, pilihan tindakan, dan pertanyaan konsep.',
        'Setiap jawaban benar +10 poin. Tidak ada pengurangan poin untuk jawaban salah.',
        'Selesaikan seluruh tantangan sebelum waktu habis untuk meraih badge Eco Master!'
      ],
      mascotLine: 'Ini tantangan terakhir! Gunakan semua yang sudah kamu pelajari. Kamu pasti bisa!',
      tip: 'Baca setiap pilihan dengan teliti. Pikirkan prinsip 3R, dampak pencemaran, manfaat pohon, dan kebiasaan hemat energi.',
      steps: [
        { type: 'classify', id: 'master-newspaper', itemId: 'newspaper' },
        choice('master-1', 'Tindakan mana yang paling sesuai dengan prinsip Reduce?', [
          ['Membeli barang sesuai kebutuhan dan menghindari kemasan sekali pakai', 'assets/icons/leaf.svg', true, 'Tepat! Reduce berarti mengurangi pemakaian, terutama barang sekali pakai, sejak awal.'],
          ['Mengubah kaleng menjadi tempat pensil', 'assets/icons/recycle.svg', false, 'Menggunakan kembali barang bekas untuk fungsi lain termasuk Reuse.'],
          ['Melelehkan plastik bekas menjadi bahan baru', 'assets/icons/recycle.svg', false, 'Mengolah kembali menjadi bahan baru termasuk Recycle.']
        ]),
        { type: 'classify', id: 'master-battery', itemId: 'battery' },
        choice('master-2', 'Sungai tercemar limbah deterjen. Apa solusi pencegahan yang paling tepat?', [
          ['Mengurangi pemakaian deterjen berlebih dan tidak membuang limbah ke saluran air', 'assets/icons/water.svg', true, 'Benar! Mengurangi bahan pencemar di sumbernya adalah pencegahan yang paling efektif.'],
          ['Membuang limbah deterjen ke sawah', 'assets/objects/obj-veggie.svg', false, 'Limbah deterjen tetap mencemari lingkungan, termasuk sawah dan sumber air.'],
          ['Menambah air bersih ke sungai saja', 'assets/icons/water.svg', false, 'Menambah air tidak menghilangkan pencemar. Kita harus mencegah pencemar masuk ke sungai.']
        ]),
        choice('master-3', 'Apa manfaat utama penghijauan bagi lingkungan kota?', [
          ['Udara lebih sejuk dan bersih sehingga lingkungan lebih nyaman', 'assets/objects/obj-tree.svg', true, 'Tepat! Pohon memberi keteduhan, membantu menyerap polutan, dan membuat kota lebih nyaman.'],
          ['Membuat banjir lebih parah', 'assets/icons/water.svg', false, 'Pohon dan ruang hijau justru membantu menyerap air dan mengurangi risiko banjir.'],
          ['Menghilangkan semua makhluk hidup', 'assets/icons/leaf.svg', false, 'Penghijauan justru menyediakan tempat hidup bagi berbagai makhluk.']
        ]),
        { type: 'classify', id: 'master-veggie', itemId: 'veggie' },
        choice('master-4', 'Tindakan mana yang menghemat energi dan air sekaligus?', [
          ['Mematikan lampu dan keran saat tidak digunakan', 'assets/icons/energy.svg', true, 'Benar! Mematikan lampu menghemat listrik dan mematikan keran menghemat air.'],
          ['Membiarkan pendingin ruangan menyala seharian', 'assets/icons/energy.svg', false, 'Itu membuang energi listrik.'],
          ['Mandi sangat lama dengan lampu terang', 'assets/icons/water.svg', false, 'Kebiasaan itu boros air dan energi.']
        ]),
        choice('master-5', 'Sampah B3 harus ditangani bagaimana?', [
          ['Dipisahkan dan dikumpulkan di tempat khusus, tidak dicampur sampah rumah tangga', 'assets/icons/warning.svg', true, 'Tepat! Sampah B3 berbahaya bagi kesehatan dan lingkungan sehingga harus dikelola khusus.'],
          ['Dibuang ke sungai', 'assets/icons/water.svg', false, 'Sangat berbahaya, bahan kimia B3 dapat mencemari air dan meracuni makhluk hidup.'],
          ['Dibakar di halaman rumah', 'assets/icons/warning.svg', false, 'Membakar sampah B3 dapat menghasilkan asap berbahaya dan mencemari udara.']
        ]),
        choice('master-6', 'Mengubah kardus bekas menjadi kotak penyimpanan termasuk tindakan...', [
          ['Reuse', 'assets/objects/obj-box.svg', true, 'Tepat! Menggunakan kembali barang bekas untuk fungsi baru termasuk Reuse.'],
          ['Reduce', 'assets/icons/leaf.svg', false, 'Reduce adalah mengurangi pemakaian barang sejak awal.'],
          ['Recycle', 'assets/icons/recycle.svg', false, 'Recycle adalah mengolah barang bekas menjadi bahan atau barang baru melalui proses daur ulang.']
        ]),
        { type: 'classify', id: 'master-bottle', itemId: 'bottle' },
        choice('master-7', 'Sampah organik paling tepat diolah menjadi...', [
          ['Kompos', 'assets/objects/obj-mulch.svg', true, 'Benar! Sampah organik dapat diolah menjadi kompos yang menyuburkan tanah.'],
          ['Bahan bakar minyak', 'assets/objects/obj-drum.svg', false, 'Sampah organik umumnya tidak diolah menjadi bahan bakar minyak. Kompos adalah pemanfaatan yang tepat.'],
          ['Kaca baru', 'assets/icons/recycle.svg', false, 'Kaca baru dibuat dari daur ulang kaca, bukan sampah organik.']
        ]),
        choice('master-8', 'Kesimpulan: kebiasaan mana yang paling tepat untuk menjaga bumi?', [
          ['Mengurangi sampah, menghemat energi dan air, serta menjaga lingkungan setiap hari', 'assets/icons/leaf.svg', true, 'Tepat! Kebiasaan kecil yang dilakukan konsisten setiap hari memberikan dampak besar bagi bumi.'],
          ['Membuang semua sampah ke sungai agar rumah bersih', 'assets/icons/water.svg', false, 'Itu memindahkan masalah dan mencemari lingkungan.'],
          ['Memakai barang sekali pakai sebanyak mungkin', 'assets/icons/trash.svg', false, 'Barang sekali pakai menambah timbunan sampah dan pemborosan sumber daya.']
        ])
      ]
    }
  ];

  var QUIZ_QUESTIONS = [
    {
      id: 'q1', question: 'Sisa apel dan kulit pisang termasuk jenis sampah apa?',
      options: ['Sampah organik', 'Sampah anorganik', 'Sampah B3', 'Sampah logam'], answer: 0,
      explanation: 'Sisa apel dan kulit pisang berasal dari makhluk hidup dan mudah terurai, sehingga termasuk sampah organik yang dapat dijadikan kompos.'
    },
    {
      id: 'q2', question: 'Baterai bekas sebaiknya dibuang ke mana?',
      options: ['Tempat sampah organik', 'Tempat sampah anorganik', 'Tempat pengumpulan sampah B3', 'Saluran air'], answer: 2,
      explanation: 'Baterai bekas mengandung bahan berbahaya sehingga termasuk sampah B3. Kumpulkan di tempat khusus sampah B3.'
    },
    {
      id: 'q3', question: 'Dalam prinsip 3R, langkah yang paling utama untuk mengurangi timbunan sampah adalah...',
      options: ['Recycle', 'Reuse', 'Reduce', 'Membakar sampah'], answer: 2,
      explanation: 'Reduce adalah langkah pertama dan utama: kurangi pemakaian barang, terutama barang sekali pakai, sebelum menggunakan kembali atau mendaur ulang.'
    },
    {
      id: 'q4', question: 'Contoh tindakan Reuse (gunakan kembali) adalah...',
      options: ['Membawa tumbler saat membeli minuman', 'Menggunakan botol bekas sebagai pot tanaman', 'Mendaur ulang koran menjadi kertas baru', 'Membuang sisa makanan ke sungai'], answer: 1,
      explanation: 'Reuse berarti memakai kembali barang yang masih layak. Botol bekas yang dijadikan pot tanaman adalah contoh Reuse. Membawa tumbler adalah Reduce, sedangkan mengolah koran menjadi kertas baru adalah Recycle.'
    },
    {
      id: 'q5', question: 'Mengapa membuang sampah ke saluran air dapat menyebabkan banjir?',
      options: ['Karena sampah menyerap air hujan', 'Karena sampah menyumbat aliran air', 'Karena sampah membuat tanah lebih subur', 'Karena sampah mempercepat penguapan'], answer: 1,
      explanation: 'Sampah yang menumpuk di saluran air menghalangi aliran air sehingga air meluap dan dapat menyebabkan banjir.'
    },
    {
      id: 'q6', question: 'Apa dampak membuang deterjen berlebihan ke sungai?',
      options: ['Air sungai menjadi lebih jernih', 'Mencemari air dan mengganggu kehidupan air', 'Membuat ikan berkembang lebih cepat', 'Menambah oksigen di air'], answer: 1,
      explanation: 'Deterjen berlebihan mencemari air dan dapat mengganggu kehidupan makhluk air, misalnya menurunkan kualitas air dan mengganggu ikan.'
    },
    {
      id: 'q7', question: 'Manfaat penghijauan di kawasan kota adalah...',
      options: ['Membuat udara lebih sejuk dan lingkungan lebih nyaman', 'Mengurangi daerah resapan air', 'Membuat tanah menjadi tandus', 'Menghilangkan semua jenis burung'], answer: 0,
      explanation: 'Pohon memberi keteduhan, membantu menyerap karbon dioksida, dan membuat udara serta lingkungan kota lebih sejuk dan nyaman.'
    },
    {
      id: 'q8', question: 'Bagaimana akar pohon membantu lingkungan?',
      options: ['Menahan tanah sehingga mengurangi erosi', 'Membuat tanah cepat kering', 'Menambah sampah plastik di tanah', 'Mempercepat aliran air ke sungai'], answer: 0,
      explanation: 'Akar pohon mencengkeram tanah sehingga tanah tidak mudah terkikis oleh air dan angin (erosi).'
    },
    {
      id: 'q9', question: 'Lokasi terbaik untuk menanam bibit pohon adalah...',
      options: ['Tanah longgar, cukup sinar matahari, dan tidak tergenang air', 'Di dalam ruangan gelap', 'Tepat di dalam saluran air', 'Di atas lantai beton'], answer: 0,
      explanation: 'Bibit membutuhkan tanah yang longgar untuk akar, sinar matahari untuk fotosintesis, dan lokasi yang tidak tergenang agar akar tidak membusuk.'
    },
    {
      id: 'q10', question: 'Cara menghemat energi listrik di rumah adalah...',
      options: ['Menyalakan lampu di siang hari meski terang', 'Mematikan alat listrik saat tidak digunakan dan memanfaatkan cahaya alami', 'Membiarkan charger tercolok terus-menerus', 'Menyetel AC pada suhu paling dingin seharian'], answer: 1,
      explanation: 'Mematikan alat listrik yang tidak digunakan dan memanfaatkan cahaya matahari di siang hari dapat menghemat energi listrik.'
    },
    {
      id: 'q11', question: 'Sumber energi berikut yang termasuk energi terbarukan adalah...',
      options: ['Batu bara', 'Minyak bumi', 'Sinar matahari dan angin', 'Gas bumi'], answer: 2,
      explanation: 'Sinar matahari dan angin adalah sumber energi terbarukan karena dapat diperbarui secara alami dan tidak akan habis dalam waktu singkat.'
    },
    {
      id: 'q12', question: 'Kebiasaan yang menghemat air saat menyikat gigi adalah...',
      options: ['Membiarkan keran menyala terus', 'Mematikan keran saat menyikat gigi', 'Mandi lebih lama', 'Mengisi bak penuh setiap kali'], answer: 1,
      explanation: 'Mematikan keran saat menyikat gigi mencegah air terbuang sia-sia. Cukup gunakan air secukupnya saat berkumur.'
    }
  ];

  var QUIZ_CATEGORIES = [
    { min: 85, id: 'master', label: 'Eco Master', icon: 'assets/icons/trophy.svg', description: 'Luar biasa! Pemahamanmu tentang lingkungan sangat kuat.' },
    { min: 70, id: 'guardian', label: 'Eco Guardian', icon: 'assets/icons/leaf.svg', description: 'Bagus! Pemahamanmu sudah baik. Pelajari kembali bagian yang masih keliru, ya.' },
    { min: 55, id: 'explorer', label: 'Eco Explorer', icon: 'assets/icons/guide.svg', description: 'Cukup baik. Baca ulang materi lalu coba kuis sekali lagi!' },
    { min: 0, id: 'learner', label: 'Calon Eco Guardian', icon: 'assets/icons/learn.svg', description: 'Jangan menyerah! Pelajari materi dengan tenang lalu ulangi kuis.' }
  ];

  EQ.Data = {
    CATEGORIES: CATEGORIES,
    TRASH_ITEMS: TRASH_ITEMS,
    BADGES: BADGES,
    MATERIALS: MATERIALS,
    LEVELS: LEVELS,
    QUIZ_QUESTIONS: QUIZ_QUESTIONS,
    QUIZ_CATEGORIES: QUIZ_CATEGORIES,
    getTrashItem: function (id) {
      for (var i = 0; i < TRASH_ITEMS.length; i++) { if (TRASH_ITEMS[i].id === id) return TRASH_ITEMS[i]; }
      return null;
    },
    getLevel: function (id) {
      for (var i = 0; i < LEVELS.length; i++) { if (LEVELS[i].id === id) return LEVELS[i]; }
      return null;
    },
    getMaterial: function (id) {
      for (var i = 0; i < MATERIALS.length; i++) { if (MATERIALS[i].id === id) return MATERIALS[i]; }
      return null;
    }
  };
})(window.EcoQuest = window.EcoQuest || {});
