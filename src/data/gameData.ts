export type GameDifficulty = 'mudah' | 'sedang' | 'sulit';

export interface GameMissionQuestion {
  id: string;
  missionTitle: string;
  tag: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanationCorrect: string;
  explanationWrong: string;
}

export interface GameLevelConfig {
  id: GameDifficulty;
  label: string;
  subtitle: string;
  pointsPerCorrect: number;
  streakBonus: number;
  questions: GameMissionQuestion[];
}

export const gameLevels: GameLevelConfig[] = [
  {
    id: 'mudah',
    label: 'Level Mudah',
    subtitle: 'Dasar Kesiapsiagaan & Pengenalan Bencana (10 poin/misi)',
    pointsPerCorrect: 10,
    streakBonus: 5,
    questions: [
      {
        id: 'm1',
        missionTitle: 'Misi 1: Tas Siaga Sekolah',
        tag: 'IPS · Kesiapsiagaan',
        question:
          'Agen Mitigasi! Sebelum bencana datang, barang mana yang paling tepat dimasukkan ke dalam Tas Siaga Bencana untuk bertahan 72 jam?',
        options: [
          'Konsol game genggam dan buku komik tebal',
          'Air minum, makanan tahan lama, senter, peluit, dan kotak P3K',
          'Piring keramik dan vas bunga hias',
          'Seragam upacara lengkap dengan sepatu pantofel',
        ],
        correctIndex: 1,
        explanationCorrect:
          'Tepat! Air minum, makanan awet, senter, peluit, dan P3K merupakan kebutuhan dasar bertahan hidup dalam kondisi darurat.',
        explanationWrong:
          'Kurang tepat. Tas siaga berisi kebutuhan darurat vital seperti air minum, makanan tahan lama, senter, peluit, dan P3K.',
      },
      {
        id: 'm2',
        missionTitle: 'Misi 2: Guncangan di Ruang Kelas',
        tag: 'Simulasi · Gempa Bumi',
        question:
          'Lantai kelas bergetar akibat gempa bumi. Tindakan penyelamatan diri pertama yang harus dilakukan Agen adalah...',
        options: [
          'Melompat dari jendela lantai dua secepatnya',
          'Berlutut, berlindung di bawah meja kokoh, dan melindungi kepala (Drop, Cover, Hold On)',
          'Berlari ke papan tulis untuk mencabut jam dinding',
          'Berdiri di tengah pintu sambil menunggu bel pulang',
        ],
        correctIndex: 1,
        explanationCorrect:
          'Hebat! Melindungi kepala di bawah meja kokoh mencegah cedera akibat reruntuhan plafon atau benda jatuh.',
        explanationWrong:
          'Berbahaya! Saat gempa mengguncang dan masih di dalam ruangan, segera berlutut, berlindung di bawah meja kuat, dan lindungi kepala.',
      },
      {
        id: 'm3',
        missionTitle: 'Misi 3: Sinyal Alam Pantai',
        tag: 'Science · Tsunami',
        question:
          'Saat berkunjung ke pantai, air laut mendadak surut jauh setelah gempa kuat. Apa arti tanda alam tersebut?',
        options: [
          'Waktu terbaik mencari kerang di dasar pantai',
          'Air laut sedang menguap akibat panas matahari',
          'Potensi datangnya gelombang tsunami besar dalam hitungan menit',
          'Tanda ikan paus sedang bermigrasi ke samudra lain',
        ],
        correctIndex: 2,
        explanationCorrect:
          'Benar! Air laut surut mendadak setelah gempa adalah peringatan alami tsunami; segera lari ke dataran tinggi!',
        explanationWrong:
          'Hati-hati! Air laut yang surut tiba-tiba setelah gempa merupakan pertanda khas gelombang tsunami akan segera menerjang pantai.',
      },
      {
        id: 'm4',
        missionTitle: 'Misi 4: Pahlawan Lingkungan Sekolah',
        tag: 'SDGs · SDG 13',
        question:
          'Menanam pohon mangrove di wilayah pesisir dan menjaga kebersihan selokan sekolah mendukung tujuan pembangunan berkelanjutan nomor...',
        options: [
          'SDG 13 (Penanganan Perubahan Iklim)',
          'SDG 2 (Tanpa Kelaparan)',
          'SDG 5 (Kesetaraan Gender)',
          'SDG 17 (Kemitraan untuk Mencapai Tujuan)',
        ],
        correctIndex: 0,
        explanationCorrect:
          'Mantap! Aksi adaptasi lingkungan seperti menanam mangrove dan mengurangi risiko bencana iklim termasuk dalam SDG 13.',
        explanationWrong:
          'Belum tepat. Upaya menghadapi perubahan iklim dan risiko bencana hidrometeorologi berfokus pada SDG 13 (Climate Action).',
      },
      {
        id: 'm5',
        missionTitle: 'Misi 5: Alat Pendeteksi Gempa',
        tag: 'Technology · EWS',
        question:
          'Instrumen teknologi yang digunakan ilmuwan BMKG untuk merekam gelombang getaran gempa bumi disebut...',
        options: ['Barometer', 'Seismograf', 'Termometer', 'Anemometer'],
        correctIndex: 1,
        explanationCorrect:
          'Betul! Seismograf merekam gelombang seismik (gelombang P dan S) sehingga pusat serta magnitudo gempa dapat segera dihitung.',
        explanationWrong:
          'Kurang tepat. Barometer mengukur tekanan udara, anemometer mengukur angin, sedangkan pendeteksi gempa adalah Seismograf.',
      },
    ],
  },
  {
    id: 'sedang',
    label: 'Level Sedang',
    subtitle: 'Integrasi STEM & Analisis Dampak Masyarakat (15 poin/misi)',
    pointsPerCorrect: 15,
    streakBonus: 8,
    questions: [
      {
        id: 's1',
        missionTitle: 'Misi 1: Hitung Waktu Evakuasi',
        tag: 'Mathematics · Evakuasi',
        question:
          'Jarak sekolah ke bukit aman adalah 720 meter. Jika siswa berjalan cepat dengan kecepatan rata-rata 1,2 meter/detik, berapa menit waktu tempuhnya?',
        options: ['6 menit', '8 menit', '10 menit', '12 menit'],
        correctIndex: 2,
        explanationCorrect:
          'Akurat! 720 m ÷ 1,2 m/detik = 600 detik = 10 menit. Masih masuk dalam waktu aman evakuasi!',
        explanationWrong:
          'Coba hitung lagi: Waktu = Jarak ÷ Kecepatan = 720 ÷ 1,2 = 600 detik. Bagi 60 detik/menit hasilnya 10 menit.',
      },
      {
        id: 's2',
        missionTitle: 'Misi 2: Rekayasa Rumah Aman',
        tag: 'Engineering · Konstruksi',
        question:
          'Dalam merancang rumah tahan gempa, mengapa penggunaan atap berbahan ringan lebih disarankan daripada atap beton super berat?',
        options: [
          'Agar rumah lebih panas di siang hari',
          'Mengurangi gaya inersia (dorongan massa) di bagian atas bangunan saat diguncang gempa',
          'Supaya suara hujan terdengar lebih nyaring',
          'Agar pondasi rumah tidak perlu ditanam di dalam tanah',
        ],
        correctIndex: 1,
        explanationCorrect:
          'Cerdas! Sesuai hukum Newton (F = m × a), massa atap yang ringan memperkecil gaya guncangan lateral pada dinding dan kolom.',
        explanationWrong:
          'Ingat prinsip fisika F = m × a: semakin besar massa di bagian atas rumah, semakin besar gaya dorong yang merusak struktur saat gempa.',
      },
      {
        id: 's3',
        missionTitle: 'Misi 3: Efek Berantai Ekonomi',
        tag: 'IPS · Dampak Bencana',
        question:
          'Putusnya jembatan akibat banjir bandang membuat harga sayuran di kota naik drastis. Hal ini menunjukkan dampak bencana terhadap sektor...',
        options: [
          'Hiburan dan pariwisata semata',
          'Distribusi logistik dan stabilitas ekonomi masyarakat',
          'Perubahan letak lempeng tektonik',
          'Penurunan jumlah penduduk secara langsung',
        ],
        correctIndex: 1,
        explanationCorrect:
          'Tepat! Dalam ilmu ekonomi IPS, terhambatnya jalur distribusi menurunkan pasokan barang di pasar sehingga harga melonjak.',
        explanationWrong:
          'Kurang tepat. Terputusnya jembatan mengganggu rantai distribusi barang dari produsen ke konsumen yang berdampak langsung pada ekonomi.',
      },
      {
        id: 's4',
        missionTitle: 'Misi 4: Peta Digital Kebencanaan',
        tag: 'Technology · SIG',
        question:
          'Pemanfaatan Sistem Informasi Geografis (SIG) sangat membantu pemerintah daerah dalam mitigasi nonstruktural karena mampu...',
        options: [
          'Menghentikan pergerakan lempeng bumi secara otomatis',
          'Memetakan zona rawan bencana, kepadatan penduduk, dan menentukan rute evakuasi paling efektif',
          'Mengubah curah hujan lebat menjadi kemarau',
          'Menggantikan fungsi seluruh bangunan tahan gempa',
        ],
        correctIndex: 1,
        explanationCorrect:
          'Luar biasa! SIG menggabungkan berbagai lapisan data spasial untuk perencanaan tata ruang aman dan jalur penyelamatan.',
        explanationWrong:
          'SIG tidak menghentikan fenomena alam, melainkan memetakan risiko wilayah dan rute evakuasi secara akurat berbasis data geografis.',
      },
      {
        id: 's5',
        missionTitle: 'Misi 5: Inovasi & Kota Tangguh',
        tag: 'SDGs · SDG 9 & 11',
        question:
          'Pemasangan paving berpori dan pembangunan rumah sakit berstandar tahan gempa merupakan perwujudan nyata dari tujuan SDGs...',
        options: [
          'SDG 9 (Infrastruktur & Inovasi) dan SDG 11 (Kota Berkelanjutan)',
          'SDG 1 (Tanpa Kemiskinan) dan SDG 7 (Energi Bersih)',
          'SDG 3 (Kesehatan) dan SDG 14 (Ekosistem Laut)',
          'SDG 6 (Air Bersih) dan SDG 16 (Perdamaian)',
        ],
        correctIndex: 0,
        explanationCorrect:
          'Benar sekali! Infrastruktur tangguh (SDG 9) adalah fondasi terciptanya kota dan permukiman yang aman dari bencana (SDG 11).',
        explanationWrong:
          'Fokus pada kata kunci "infrastruktur tangguh" (SDG 9) dan "kota/permukiman aman berkelanjutan" (SDG 11).',
      },
    ],
  },
  {
    id: 'sulit',
    label: 'Level Sulit',
    subtitle: 'Pemecahan Masalah Kompleks STEM & Strategi SDGs (20 poin/misi)',
    pointsPerCorrect: 20,
    streakBonus: 10,
    questions: [
      {
        id: 'h1',
        missionTitle: 'Misi 1: Optimasi Indeks Risiko',
        tag: 'Mathematics · Analisis Risiko',
        question:
          'Desa Sukamaju punya indeks Ancaman = 9 dan Kerentanan = 8. Awalnya Kapasitas = 3, lalu ditingkatkan lewat pelatihan & EWS menjadi Kapasitas = 6. Berapa penurunan skor risikonya?',
        options: [
          'Turun dari 24 menjadi 12',
          'Turun dari 18 menjadi 9',
          'Turun dari 24 menjadi 16',
          'Tetap di angka 12',
        ],
        correctIndex: 0,
        explanationCorrect:
          'Brilian! Sebelumnya (9×8)÷3 = 24. Setelah kapasitas naik menjadi 6, risikonya menjadi (9×8)÷6 = 12 (berkurang separuhnya!).',
        explanationWrong:
          'Hitung dengan rumus Risiko = (Ancaman × Kerentanan) ÷ Kapasitas: (9×8)÷3 = 24, lalu (9×8)÷6 = 12.',
      },
      {
        id: 'h2',
        missionTitle: 'Misi 2: Dinamika Gunung Api & Lahar',
        tag: 'Science · Vulkanologi',
        question:
          'Mengapa bahaya lahar hujan tetap mengancam warga di sekitar sungai berhulu di gunung api berbulan-bulan setelah letusan selesai?',
        options: [
          'Karena kawah gunung selalu mengeluarkan lava cair setiap hari tanpa henti',
          'Endapan material abu dan batu panas di lereng atas terbawa air hujan deras menjadi aliran lumpur padat berkecepatan tinggi',
          'Air sungai mendidih akibat panas matahari musim kemarau',
          'Akar pohon di hilir mendorong batu ke arah puncak gunung',
        ],
        correctIndex: 1,
        explanationCorrect:
          'Sangat tepat! Lahar hujan (lahar dingin) terjadi ketika jutaan meter kubik material vulkanik lepas di lereng bercampur air hujan deras dan meluncur lewat alur sungai.',
        explanationWrong:
          'Ingat proses lahar hujan: material abu dan pasir hasil erupsi yang menumpuk di lereng atas tersapu hujan lebat menuju lembah sungai.',
      },
      {
        id: 'h3',
        missionTitle: 'Misi 3: Kebutuhan Logistik Darurat',
        tag: 'Mathematics · Logistik',
        question:
          'Sebuah posko menampung 350 pengungsi. Jika standar minimum air bersih adalah 15 liter/orang/hari dan makanan 2 paket/orang/hari, berapa kebutuhan untuk 3 hari?',
        options: [
          '10.500 liter air & 1.400 paket makanan',
          '15.750 liter air & 2.100 paket makanan',
          '5.250 liter air & 700 paket makanan',
          '18.000 liter air & 2.400 paket makanan',
        ],
        correctIndex: 1,
        explanationCorrect:
          'Tepat! Per hari: 350×15 = 5.250 L air & 350×2 = 700 makanan. Dikalikan 3 hari menjadi 15.750 liter air dan 2.100 paket makanan!',
        explanationWrong:
          'Hitung kebutuhan 1 hari dulu (350×15 = 5.250 liter; 350×2 = 700 paket), lalu kalikan 3 hari: 15.750 liter & 2.100 paket.',
      },
      {
        id: 'h4',
        missionTitle: 'Misi 4: Desain Drainase Berkelanjutan',
        tag: 'Engineering · Hidrologi',
        question:
          'Dalam proyek rekayasa tata kota anti-banjir, mengapa kombinasi saluran miring 3% + lubang biopori + paving berpori jauh lebih baik daripada sekadar membuat selokan beton sempit?',
        options: [
          'Karena selokan sempit tidak bisa menampung sampah plastik',
          'Meningkatkan infiltrasi air ke dalam tanah sekaligus menjaga kecepatan aliran tanpa menyebabkan erosi atau luapan',
          'Paving berpori membuat suhu permukaan aspal meningkat tajam',
          'Kemiringan 3% menghentikan seluruh air hujan agar tidak mengalir ke sungai',
        ],
        correctIndex: 1,
        explanationCorrect:
          'Analisis teknik yang sangat baik! Konsep eco-drainage menyerap sebagian air hujan ke tanah dan mengalirkan sisanya secara terkendali.',
        explanationWrong:
          'Prinsip drainase berkelanjutan memadukan kapasitas aliran (kemiringan optimal 2%–4%) dan peresapan air tanah (biopori + paving berpori).',
      },
      {
        id: 'h5',
        missionTitle: 'Misi 5: Strategi Terpadu SDGs Sekolah',
        tag: 'IPS & SDGs · Sintesis',
        question:
          'Sekolah mengadakan latihan evakuasi rutin (A), memasang pengaku silang di dinding kelas (B), dan menanam pohon di lereng belakang sekolah (C). Urutan SDGs yang didukung A, B, dan C adalah...',
        options: [
          'A: SDG 4, B: SDG 9, C: SDG 13',
          'A: SDG 13, B: SDG 4, C: SDG 9',
          'A: SDG 9, B: SDG 11, C: SDG 4',
          'A: SDG 1, B: SDG 2, C: SDG 3',
        ],
        correctIndex: 0,
        explanationCorrect:
          'Sempurna, Pahlawan Mitigasi! Edukasi/latihan = SDG 4, penguatan struktur bangunan = SDG 9, dan penghijauan/adaptasi iklim = SDG 13.',
        explanationWrong:
          'Cocokkan satu per satu: Latihan edukasi = SDG 4 (Pendidikan), rekayasa bangunan = SDG 9 (Infrastruktur), penghijauan = SDG 13 (Iklim).',
      },
    ],
  },
];
