import type { EvaluasiQuestion } from '../types';

export const evaluasiQuestions: EvaluasiQuestion[] = [
  // 4 Soal Pemahaman Konsep Bencana & Mitigasi (Q1 - Q4)
  {
    id: 1,
    category: 'Konsep Bencana & Mitigasi',
    materiRef: 'Subbab A & C — Konsep Bencana & Mitigasi',
    question:
      'Secara geologis, mengapa wilayah Indonesia memiliki tingkat kerawanan tinggi terhadap gempa bumi, letusan gunung api, dan tsunami?',
    options: [
      'Indonesia terletak di antara dua samudra luas dengan curah hujan rendah sepanjang tahun',
      'Wilayah Indonesia berada pada pertemuan tiga lempeng tektonik aktif dunia dan jalur Cincin Api Pasifik',
      'Sebagian besar wilayah Indonesia terdiri atas gurun pasir dan dataran tinggi es',
      'Indonesia memiliki garis pantai terpendek di kawasan Asia Tenggara',
    ],
    correctIndex: 1,
    explanation:
      'Indonesia berada pada pertemuan Lempeng Indo-Australia, Eurasia, dan Pasifik serta dilalui jalur Ring of Fire sehingga aktivitas tektonik dan vulkaniknya sangat tinggi.',
  },
  {
    id: 2,
    category: 'Konsep Bencana & Mitigasi',
    materiRef: 'Subbab A & C — Konsep Bencana & Mitigasi',
    question:
      'Bencana yang proses terjadinya dipengaruhi oleh kondisi cuaca, curah hujan ekstrem, dan siklus air—seperti banjir, kekeringan, serta puting beliung—termasuk kelompok bencana...',
    options: [
      'Bencana geologis',
      'Bencana astronomis',
      'Bencana hidrometeorologis',
      'Bencana teknologi industri',
    ],
    correctIndex: 2,
    explanation:
      'Bencana hidrometeorologis adalah bencana yang dipicu oleh dinamika atmosfer, air, dan iklim seperti banjir, tanah longsor akibat hujan deras, badai, dan kekeringan.',
  },
  {
    id: 3,
    category: 'Konsep Bencana & Mitigasi',
    materiRef: 'Subbab A & C — Konsep Bencana & Mitigasi',
    question:
      'Manakah pasangan contoh kegiatan mitigasi struktural dan mitigasi nonstruktural yang paling tepat?',
    options: [
      'Struktural: membuat peta jalur evakuasi; Nonstruktural: membangun tanggul sungai',
      'Struktural: membangun rumah tahan gempa dan tanggul; Nonstruktural: simulasi evakuasi dan edukasi kebencanaan',
      'Struktural: menyusun peraturan sekolah aman bencana; Nonstruktural: memasang pemecah gelombang laut',
      'Struktural: berlatih baris-berbaris; Nonstruktural: mengecor pondasi beton bertulang',
    ],
    correctIndex: 1,
    explanation:
      'Mitigasi struktural berupa pembangunan atau rekayasa fisik (rumah tahan gempa, tanggul), sedangkan mitigasi nonstruktural berupa edukasi, aturan, pemetaan, dan latihan kesiapsiagaan.',
  },
  {
    id: 4,
    category: 'Konsep Bencana & Mitigasi',
    materiRef: 'Subbab A & C — Konsep Bencana & Mitigasi',
    question:
      'Saat terjadi guncangan gempa bumi ketika kamu berada di dalam ruang kelas, langkah penyelamatan yang paling benar adalah...',
    options: [
      'Segera berlutut, berlindung di bawah meja yang kokoh sambil memegang kaki meja dan melindungi kepala',
      'Berdiri di dekat jendela kaca untuk memantau kondisi di halaman sekolah',
      'Berlari berebut keluar melalui tangga darurat saat guncangan masih berlangsung kencang',
      'Tetap duduk tenang di kursi tanpa melindungi kepala',
    ],
    correctIndex: 0,
    explanation:
      'Gerakan "Drop, Cover, Hold On" (Berlutut, Berlindung, Bertahan) melindungi tubuh dari jatuhan benda dan pecahan kaca selama guncangan utama berlangsung.',
  },

  // 3 Soal Analisis Dampak Bencana (Q5 - Q7)
  {
    id: 5,
    category: 'Dampak Bencana',
    materiRef: 'Subbab B — Dampak Bencana',
    question:
      'Setelah banjir besar melanda suatu kecamatan, banyak gedung sekolah rusak sehingga proses belajar terhenti dan siswa mengalami trauma. Kondisi ini termasuk dampak bencana di bidang...',
    options: [
      'Dampak geologis',
      'Dampak sosial dan psikologis masyarakat',
      'Dampak astronomis',
      'Dampak pertambangan',
    ],
    correctIndex: 1,
    explanation:
      'Terganggunya layanan pendidikan, kehidupan pengungsian, hilangnya rasa aman, dan trauma psikologis merupakan dampak langsung bencana pada aspek sosial masyarakat.',
  },
  {
    id: 6,
    category: 'Dampak Bencana',
    materiRef: 'Subbab B — Dampak Bencana',
    question:
      'Mengapa bencana tanah longsor yang memutus jalan penghubung antardesa berdampak serius terhadap kondisi ekonomi petani setempat?',
    options: [
      'Hasil panen tidak dapat didistribusikan ke pasar sehingga membusuk dan menurunkan pendapatan petani',
      'Jalan yang tertutup otomatis mengubah jenis tanaman petani menjadi tanaman hias',
      'Harga jual hasil pertanian langsung naik menjadi milik petani tanpa biaya angkut',
      'Petani tidak lagi membutuhkan air irigasi untuk sawahnya',
    ],
    correctIndex: 0,
    explanation:
      'Dalam kajian IPS, terputusnya sarana transportasi menghambat distribusi barang produksi ke pasar, mengakibatkan kerugian pendapatan bagi produsen dan kelangkaan barang bagi konsumen.',
  },
  {
    id: 7,
    category: 'Dampak Bencana',
    materiRef: 'Subbab B — Dampak Bencana',
    question:
      'Selain merusak rumah penduduk, banjir lumpur yang membawa limbah rumah tangga ke area persawahan dan sumur warga menimbulkan dampak lingkungan berupa...',
    options: [
      'Peningkatan kualitas air minum secara alami',
      'Pencemaran sumber air bersih dan rusaknya ekosistem lahan pertanian',
      'Terbentuknya cadangan minyak bumi baru',
      'Hilangnya risiko erosi di daerah hulu',
    ],
    correctIndex: 1,
    explanation:
      'Limbah dan sedimen lumpur yang terbawa banjir mencemari sumur air bersih, menurunkan kualitas sanitasi, serta merusak ekosistem tanah pertanian.',
  },

  // 2 Soal Science dan Technology (Q8 - Q9)
  {
    id: 8,
    category: 'Science & Technology',
    materiRef: 'Subbab D — Science & Technology',
    question:
      'Secara ilmiah (Science), mengapa penggundulan hutan di daerah lereng perbukitan dapat memicu banjir di dataran rendah sekaligus tanah longsor di lereng?',
    options: [
      'Tanpa akar pohon dan serasah, laju peresapan air (infiltrasi) turun drastis dan tanah kehilangan pengikat sehingga mudah meluncur',
      'Daun pohon di hutan menyerap seluruh cahaya matahari sehingga tanah menjadi membeku',
      'Hutan gundul mempercepat pergerakan lempeng samudra di bawah gunung',
      'Pohon yang ditebang langsung berubah menjadi sumber mata air baru',
    ],
    correctIndex: 0,
    explanation:
      'Vegetasi berakar kuat mengikat butiran tanah dan membantu infiltrasi air hujan. Hilangnya hutan meningkatkan limpasan permukaan (banjir) dan kejenuhan massa tanah (longsor).',
  },
  {
    id: 9,
    category: 'Science & Technology',
    materiRef: 'Subbab D — Science & Technology',
    question:
      'Teknologi pemetaan digital yang memadukan data daerah rawan bencana, sebaran penduduk, dan lokasi jalur evakuasi aman disebut...',
    options: [
      'Seismometer mekanik',
      'Sistem Informasi Geografis (SIG)',
      'Panel surya termal',
      'Barograf digital',
    ],
    correctIndex: 1,
    explanation:
      'Sistem Informasi Geografis (SIG) mengolah data spasial berlapis untuk memetakan tingkat bahaya, kerentanan wilayah, serta merencanakan rute evakuasi tercepat.',
  },

  // 3 Soal Engineering dan Mathematics (Q10 - Q12)
  {
    id: 10,
    category: 'Engineering & Mathematics',
    materiRef: 'Subbab D — Engineering & Mathematics',
    question:
      'Prinsip rekayasa (Engineering) manakah yang paling efektif mencegah bangunan sekolah roboh akibat gaya geser horizontal saat gempa bumi?',
    options: [
      'Menggunakan genteng tanah liat yang sangat berat tanpa pengikat atap',
      'Membangun dinding asimetris berbentuk huruf L tanpa sambungan',
      'Menggunakan pondasi beton bertulang, pengaku silang (cross-bracing), denah simetris, dan atap ringan',
      'Mengurangi jumlah kolom penyangga agar ruang kelas terlihat lebih luas',
    ],
    correctIndex: 2,
    explanation:
      'Pondasi bertulang mengikat bangunan ke tanah, pengaku silang menahan gaya geser, denah simetris mencegah puntiran torsi, dan atap ringan memperkecil gaya inersia.',
  },
  {
    id: 11,
    category: 'Engineering & Mathematics',
    materiRef: 'Subbab D — Engineering & Mathematics',
    question:
      'Sebuah wilayah memiliki 400 bangunan. Setelah gempa, tercatat 60 bangunan mengalami kerusakan. Berapa persentase kerusakan bangunan di wilayah tersebut?',
    options: ['10%', '12%', '15%', '20%'],
    correctIndex: 2,
    explanation:
      'Persentase kerusakan = (60 ÷ 400) × 100% = 0,15 × 100% = 15%.',
  },
  {
    id: 12,
    category: 'Engineering & Mathematics',
    materiRef: 'Subbab D — Engineering & Mathematics',
    question:
      'Berdasarkan data simulasi: indeks Ancaman = 6, indeks Kerentanan = 5, dan indeks Kapasitas masyarakat = 5. Menggunakan rumus Risiko = (Ancaman × Kerentanan) ÷ Kapasitas, berapakah nilai risikonya?',
    options: ['5', '6', '11', '30'],
    correctIndex: 1,
    explanation:
      'Risiko = (6 × 5) ÷ 5 = 30 ÷ 5 = 6 (kategori Risiko Sedang).',
  },

  // 3 Soal Hubungan Mitigasi Bencana dengan SDGs (Q13 - Q15)
  {
    id: 13,
    category: 'Mitigasi & SDGs',
    materiRef: 'Subbab E — Mitigasi Bencana & SDGs',
    question:
      'Program Satuan Pendidikan Aman Bencana (SPAB) di SMP yang melatih siswa membaca peta evakuasi serta meningkatkan literasi kebencanaan mendukung langsung tujuan pembangunan berkelanjutan...',
    options: [
      'SDG 4 (Pendidikan Berkualitas)',
      'SDG 7 (Energi Bersih dan Terjangkau)',
      'SDG 8 (Pertumbuhan Ekonomi)',
      'SDG 14 (Ekosistem Lautan)',
    ],
    correctIndex: 0,
    explanation:
      'SDG 4 (Quality Education) memastikan setiap peserta didik memperoleh pengetahuan dan keterampilan keselamatan, termasuk literasi mitigasi bencana.',
  },
  {
    id: 14,
    category: 'Mitigasi & SDGs',
    materiRef: 'Subbab E — Mitigasi Bencana & SDGs',
    question:
      'Bagaimana hubungan antara pembangunan sistem peringatan dini banjir dan infrastruktur rumah tahan gempa dengan pencapaian SDG 9 dan SDG 11?',
    options: [
      'Keduanya mempercepat peningkatan emisi karbon di perkotaan',
      'Inovasi teknologi peringatan dini dan infrastruktur tangguh (SDG 9) menciptakan kota serta permukiman yang aman dan tangguh bencana (SDG 11)',
      'Keduanya hanya bertujuan memperindah taman kota tanpa memedulikan keselamatan warga',
      'Menghilangkan kebutuhan akan pendidikan kebencanaan di sekolah',
    ],
    correctIndex: 1,
    explanation:
      'SDG 9 mendorong infrastruktur tangguh dan inovasi teknologi kebencanaan, yang secara langsung mewujudkan permukiman aman dan tangguh dalam SDG 11.',
  },
  {
    id: 15,
    category: 'Mitigasi & SDGs',
    materiRef: 'Subbab E — Mitigasi Bencana & SDGs',
    question:
      'Perubahan iklim global memicu peningkatan curah hujan ekstrem dan naiknya permukaan air laut. Aksi siswa SMP yang mendukung SDG 13 (Climate Action) sekaligus mitigasi bencana adalah...',
    options: [
      'Membakar sampah plastik di halaman sekolah setiap akhir pekan',
      'Menanam pohon pelindung, membuat lubang biopori, menghemat energi, dan melestarikan mangrove pesisir',
      'Menutup seluruh halaman sekolah dengan beton kedap air agar terlihat bersih',
      'Menggunakan kendaraan bermotor untuk jarak dekat di dalam kompleks sekolah',
    ],
    correctIndex: 1,
    explanation:
      'Penghijauan, pembuatan biopori, penghematan energi, dan pelestarian mangrove mengurangi emisi sekaligus meningkatkan daya tahan lingkungan terhadap bencana iklim (SDG 13).',
  },
];
