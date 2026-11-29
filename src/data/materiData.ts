export interface MateriSection {
  id: 'A' | 'B' | 'C' | 'D' | 'E';
  code: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  keyConcepts: {
    heading: string;
    points: string[];
  }[];
  realExample: {
    title: string;
    description: string;
  };
  funFact: string;
  reflectionQuestion: string;
  reflectionGuide: string;
}

export interface SdgItem {
  number: number;
  title: string;
  indonesianTitle: string;
  colorHex: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
  explanation: string;
  mitigationLink: string;
  studentAction: string;
}

export const sdgItems: SdgItem[] = [
  {
    number: 4,
    title: 'Quality Education',
    indonesianTitle: 'Pendidikan Berkualitas',
    colorHex: '#C5192D',
    bgClass: 'bg-rose-50',
    borderClass: 'border-rose-200',
    textClass: 'text-rose-800',
    explanation:
      'Menjamin pendidikan yang inklusif dan berkualitas serta meningkatkan literasi kebencanaan bagi seluruh peserta didik.',
    mitigationLink:
      'Program Satuan Pendidikan Aman Bencana (SPAB) melatih siswa memahami tanda bahaya, membaca peta jalur evakuasi, dan mengambil keputusan tepat saat krisis.',
    studentAction:
      'Mengikuti simulasi evakuasi sekolah secara aktif, membuat poster edukasi siaga bencana, dan membagikan info resmi BMKG/BNPB.',
  },
  {
    number: 9,
    title: 'Industry, Innovation and Infrastructure',
    indonesianTitle: 'Industri, Inovasi, dan Infrastruktur',
    colorHex: '#FD6925',
    bgClass: 'bg-orange-50',
    borderClass: 'border-orange-200',
    textClass: 'text-orange-800',
    explanation:
      'Membangun infrastruktur yang tangguh terhadap bencana serta mendorong inovasi teknologi demi keselamatan masyarakat.',
    mitigationLink:
      'Penerapan rekayasa bangunan tahan gempa, sistem drainase berpori, sensor ketinggian air sungai, dan teknologi peringatan dini tsunami (InaTEWS).',
    studentAction:
      'Mempelajari prinsip rekayasa sederhana seperti rangka silang penahan gempa dan saluran resapan biopori di lingkungan rumah maupun sekolah.',
  },
  {
    number: 11,
    title: 'Sustainable Cities and Communities',
    indonesianTitle: 'Kota dan Permukiman Berkelanjutan',
    colorHex: '#FD9D24',
    bgClass: 'bg-amber-50',
    borderClass: 'border-amber-200',
    textClass: 'text-amber-800',
    explanation:
      'Menjadikan kota dan permukiman inklusif, aman, tangguh terhadap bencana, dan tertata sesuai daya dukung lingkungan.',
    mitigationLink:
      'Penataan tata ruang berbasis peta rawan bencana (SIG), penyediaan ruang terbuka hijau sebagai titik kumpul evakuasi, dan pelestarian jalur evakuasi.',
    studentAction:
      'Tidak membuang sampah ke selokan, menjaga area titik kumpul sekolah tetap lapang, serta mengenali lokasi aman di sekitar tempat tinggal.',
  },
  {
    number: 13,
    title: 'Climate Action',
    indonesianTitle: 'Penanganan Perubahan Iklim',
    colorHex: '#3F7E44',
    bgClass: 'bg-emerald-50',
    borderClass: 'border-emerald-200',
    textClass: 'text-emerald-800',
    explanation:
      'Mengambil tindakan cepat untuk mengatasi perubahan iklim dan dampaknya terhadap peningkatan bencana hidrometeorologi.',
    mitigationLink:
      'Perubahan iklim memicu curah hujan ekstrem, banjir, kekeringan, dan badai. Penanaman mangrove di pesisir serta penghijauan lereng mengurangi risiko bencana.',
    studentAction:
      'Menanam pohon di lingkungan sekolah, menghemat energi listrik dan air, serta memilah sampah untuk mengurangi emisi gas rumah kaca.',
  },
];

export const materiSections: MateriSection[] = [
  {
    id: 'A',
    code: 'Subbab A',
    title: 'Mengenal Bencana Alam di Indonesia',
    subtitle: 'Pengertian, jenis, faktor penyebab, dan karakteristik bencana alam',
    image: '/src/assets/images/materi_alam_indonesia_1795901527220.jpg',
    imageAlt: 'Diagram penampang geologi kepulauan Indonesia, lempeng tektonik, gunung api, dan daerah aliran sungai',
    imageCaption:
      'Ilustrasi kondisi geologis dan hidrometeorologis Indonesia yang berada pada pertemuan tiga lempeng tektonik aktif serta wilayah beriklim tropis.',
    keyConcepts: [
      {
        heading: '1. Pengertian Bencana Alam',
        points: [
          'Menurut UU No. 24 Tahun 2007, bencana adalah peristiwa atau rangkaian peristiwa yang mengancam dan mengganggu kehidupan masyarakat akibat faktor alam, nonalam, maupun manusia.',
          'Bencana menimbulkan korban jiwa, kerusakan lingkungan, kerugian harta benda, serta dampak psikologis.',
        ],
      },
      {
        heading: '2. Jenis-Jenis Bencana Alam',
        points: [
          'Bencana Geologis: berasal dari dinamika bumi, seperti gempa bumi, gunung meletus, tsunami, dan tanah longsor.',
          'Bencana Hidrometeorologis: dipengaruhi cuaca, iklim, dan siklus air, seperti banjir, banjir bandang, kekeringan, dan angin puting beliung.',
        ],
      },
      {
        heading: '3. Penyebab dan Proses Terjadinya',
        points: [
          'Indonesia terletak pada pertemuan tiga lempeng besar: Indo-Australia, Eurasia, dan Pasifik (jalur Cincin Api Pasifik / Ring of Fire) sehingga rawan gempa dan letusan gunung api.',
          'Aktivitas manusia seperti penebangan hutan di lereng curam, penyempitan sungai, dan penumpukan sampah memperparah risiko banjir serta tanah longsor.',
        ],
      },
    ],
    realExample: {
      title: 'Contoh Nyata di Indonesia',
      description:
        'Letusan Gunung Merapi di perbatasan Jawa Tengah dan DI Yogyakarta merupakan fenomena geologis akibat subduksi Lempeng Indo-Australia di bawah Lempeng Eurasia. Sementara itu, banjir di wilayah perkotaan padat penduduk sering terjadi ketika curah hujan tinggi bertemu dengan saluran air yang tersumbat sampah dan berkurangnya lahan resapan.',
    },
    funFact:
      'Indonesia memiliki sekitar 127 gunung api aktif—terbanyak di dunia—dan wilayahnya dilalui lebih dari 295 sesar aktif sehingga edukasi kebencanaan menjadi keterampilan hidup yang wajib dikuasai sejak bangku SMP.',
    reflectionQuestion:
      'Berdasarkan kondisi geografis tempat tinggalmu saat ini (dataran rendah, pesisir, atau perbukitan), jenis bencana alam apa yang paling berpotensi terjadi dan mengapa?',
    reflectionGuide:
      'Amati bentang alam di sekitar rumah atau sekolahmu: daerah dekat sungai/cekungan lebih berisiko banjir; lereng terjal rawan longsor; pesisir selatan Jawa/barat Sumatra rawan gempa dan tsunami; daerah dekat gunung api rawan hujan abu dan lahar.',
  },
  {
    id: 'B',
    code: 'Subbab B',
    title: 'Dampak Bencana terhadap Kehidupan Masyarakat',
    subtitle: 'Analisis dampak sosial, ekonomi, lingkungan, dan pembangunan wilayah',
    image: '/src/assets/images/hero_mitigasi_sdgs_1795901526883.jpg',
    imageAlt: 'Ilustrasi masyarakat tangguh bencana yang menjaga sekolah, lingkungan pesisir, dan fasilitas umum',
    imageCaption:
      'Kesiapsiagaan masyarakat dan infrastruktur yang baik menentukan seberapa cepat kehidupan sosial dan ekonomi pulih pascabencana.',
    keyConcepts: [
      {
        heading: '1. Dampak Sosial dan Kemanusiaan',
        points: [
          'Hilangnya tempat tinggal memaksa warga mengungsi ke posko darurat dengan keterbatasan privasi dan sanitasi.',
          'Kegiatan belajar mengajar terhenti karena gedung sekolah rusak atau dijadikan lokasi pengungsian, serta muncul trauma psikologis pada anak-anak.',
        ],
      },
      {
        heading: '2. Dampak Ekonomi',
        points: [
          'Rusaknya lahan pertanian, pasar tradisional, jalan raya, dan jaringan listrik memutus distribusi barang serta menurunkan pendapatan keluarga.',
          'Biaya pemulihan dan rekonstruksi membutuhkan anggaran besar yang seharusnya bisa dialokasikan untuk pembangunan fasilitas publik baru.',
        ],
      },
      {
        heading: '3. Dampak Lingkungan dan Pembangunan',
        points: [
          'Banjir dan longsor mencemari sumber air bersih, merusak kesuburan tanah, dan mengubah bentang alam.',
          'Hasil pembangunan bertahun-tahun (jembatan, rumah sakit, jaringan irigasi) dapat mundur drastis apabila infrastruktur tidak dirancang tahan bencana.',
        ],
      },
    ],
    realExample: {
      title: 'Contoh Nyata Dampak Multidimensi',
      description:
        'Ketika sebuah jembatan penghubung antarkecamatan putus diterjang banjir bandang, dampaknya langsung terasa secara berantai: petani gagal menjual hasil panen ke pasar (ekonomi), siswa tidak bisa berangkat ke sekolah (sosial), dan truk bantuan medis harus memutar jauh sehingga memperlambat penanganan darurat.',
    },
    funFact:
      'Menurut kajian kebencanaan global, setiap Rp15.000 yang diinvestasikan untuk pencegahan dan mitigasi sebelum bencana dapat menghemat hingga Rp60.000–Rp100.000 biaya perbaikan pascabencana.',
    reflectionQuestion:
      'Mengapa rusaknya satu infrastruktur utama seperti jalan atau jaringan air bersih saat bencana dapat memicu gangguan sosial dan ekonomi secara bersamaan?',
    reflectionGuide:
      'Karena kehidupan masyarakat saling terhubung: jalan yang putus menghambat distribusi pangan, perdagangan, akses siswa ke sekolah, serta mobilitas tenaga kesehatan menuju fasilitas layanan.',
  },
  {
    id: 'C',
    code: 'Subbab C',
    title: 'Konsep Mitigasi dan Siklus Penanggulangan Bencana',
    subtitle: 'Mitigasi struktural, nonstruktural, serta tindakan sebelum, saat, dan setelah bencana',
    image: '/src/assets/images/simulasi_bencana_scene_1795901528392.jpg',
    imageAlt: 'Siswa SMP berlatih evakuasi teratur mengikuti garis hijau menuju titik kumpul aman',
    imageCaption:
      'Latihan evakuasi rutin di sekolah merupakan wujud nyata mitigasi nonstruktural untuk membentuk respons cepat dan tenang.',
    keyConcepts: [
      {
        heading: '1. Pengertian Mitigasi Bencana',
        points: [
          'Mitigasi adalah serangkaian upaya untuk mengurangi risiko bencana, baik melalui pembangunan fisik maupun penyadaran serta peningkatan kemampuan menghadapi ancaman bencana.',
        ],
      },
      {
        heading: '2. Mitigasi Struktural vs Nonstruktural',
        points: [
          'Mitigasi Struktural: pembangunan fisik untuk meredam bencana, seperti rumah tahan gempa, tanggul penahan banjir, pemecah gelombang, dan dinding penahan lereng.',
          'Mitigasi Nonstruktural: kebijakan, edukasi, pemetaan wilayah rawan, pemasangan rambu jalur evakuasi, dan simulasi latihan penyelamatan diri.',
        ],
      },
      {
        heading: '3. Siklus Sebelum, Saat, dan Setelah Bencana',
        points: [
          'Prabencana (Sebelum): menyiapkan tas siaga bencana, mengenali jalur evakuasi, mengikuti simulasi rutin, dan menjaga kebersihan lingkungan.',
          'Tanggap Darurat (Saat): tetap tenang, lindungi kepala ("Berlutut, Berlindung, Bertahan" saat gempa), evakuasi ke tempat tinggi/titik kumpul, hindari listrik dan bangunan rapuh.',
          'Pascabencana (Setelah): memeriksa kondisi diri dan sekitar, menjauhi bangunan retak, mengikuti informasi resmi BNPB/BMKG, dan bergotong royong memulihkan lingkungan.',
        ],
      },
    ],
    realExample: {
      title: 'Tas Siaga Bencana di Rumah dan Sekolah',
      description:
        'Menyiapkan satu ransel berisi air minum kemasan, makanan tahan lama, senter, peluit, kotak P3K, masker, dan salinan dokumen penting di tempat yang mudah dijangkau merupakan langkah mitigasi sederhana yang dapat dilakukan oleh keluarga siswa SMP.',
    },
    funFact:
      'Membawa peluit di dalam tas siaga sangat dianjurkan karena suara peluit dapat terdengar hingga radius ratusan meter dengan tenaga yang jauh lebih hemat daripada berteriak apabila seseorang terjebak di reruntuhan.',
    reflectionQuestion:
      'Sebutkan minimal 3 barang wajib dalam Tas Siaga Bencana yang paling dibutuhkan siswa SMP selama 72 jam pertama setelah bencana terjadi!',
    reflectionGuide:
      'Contoh barang penting: air minum dan makanan ringan tahan lama, kotak P3K + obat pribadi, senter + baterai cadangan, peluit darurat, masker, serta kartu identitas/dokumen penting dalam plastik kedap air.',
  },
  {
    id: 'D',
    code: 'Subbab D',
    title: 'Mitigasi Bencana Berbasis Pendekatan STEM',
    subtitle: 'Integrasi Science, Technology, Engineering, dan Mathematics dalam kesiapsiagaan',
    image: '/src/assets/images/stem_teknologi_ews_1795901528651.jpg',
    imageAlt: 'Empat teknologi peringatan dini: seismograf, sensor tinggi air sungai, buoy tsunami, dan peta digital SIG',
    imageCaption:
      'Pendekatan STEM memadukan pemahaman ilmiah, sensor teknologi peringatan dini, rekayasa struktur aman, dan analisis data matematis.',
    keyConcepts: [
      {
        heading: '1. Science (Sains) & Technology (Teknologi)',
        points: [
          'Science menjelaskan hukum fisika gelombang seismik, tekanan magma, dan siklus air agar kita memahami pola terjadinya bencana.',
          'Technology menghadirkan seismograf digital, sensor ketinggian muka air sungai (AWLR), buoy pendeteksi tsunami, Sistem Informasi Geografis (SIG), dan aplikasi info BMKG untuk peringatan dini.',
        ],
      },
      {
        heading: '2. Engineering (Rekayasa)',
        points: [
          'Merancang bangunan tahan gempa menggunakan pondasi beton bertulang, sambungan fleksibel, atap ringan, dan pengaku silang (cross-bracing).',
          'Mendesain sistem drainase perkotaan dengan kemiringan tepat, lubang resapan biopori, dan paving berpori agar limpasan air hujan terkendali.',
        ],
      },
      {
        heading: '3. Mathematics (Matematika)',
        points: [
          'Menghitung indeks risiko bencana dengan rumus konseptual: Risiko = (Ancaman × Kerentanan) ÷ Kapasitas.',
          'Menghitung waktu tempuh evakuasi (Waktu = Jarak ÷ Kecepatan), persentase kerusakan bangunan, serta kebutuhan logistik air dan pangan bagi pengungsi.',
        ],
      },
    ],
    realExample: {
      title: 'Sinergi STEM dalam Sistem Peringatan Dini Tsunami (InaTEWS)',
      description:
        'Sains menganalisis rambatan gelombang gempa di dasar laut; Teknologi menggunakan seismometer dan sensor pasang surut untuk mendeteksi anomali dalam hitungan menit; Rekayasa membangun sirine dan shelter evakuasi vertikal; Matematika menghitung estimasi waktu tiba gelombang ke garis pantai agar warga sempat mengevakuasi diri.',
    },
    funFact:
      'Kecepatan rambat gelombang gempa bumi (gelombang P) di kerak bumi mencapai 6–8 km/detik, jauh lebih cepat daripada kecepatan gelombang tsunami di laut dalam yang berkisar 700–800 km/jam—celah waktu inilah yang dimanfaatkan teknologi peringatan dini!',
    reflectionQuestion:
      'Berdasarkan rumus Risiko = (Ancaman × Kerentanan) ÷ Kapasitas, faktor mana yang paling realistis ditingkatkan oleh masyarakat sekolah dan mengapa?',
    reflectionGuide:
      'Faktor Kapasitas paling realistis ditingkatkan melalui edukasi, latihan evakuasi, pemasangan rambu, dan penguatan bangunan, sehingga nilai pembagi membesar dan tingkat risiko menurun drastis meskipun ancaman alamnya tetap ada.',
  },
  {
    id: 'E',
    code: 'Subbab E',
    title: 'Mitigasi Bencana dan Sustainable Development Goals (SDGs)',
    subtitle: 'Keterkaitan mitigasi bencana dengan SDG 4, SDG 9, SDG 11, dan SDG 13',
    image: '/src/assets/images/game_pahlawan_mitigasi_1795901529045.jpg',
    imageAlt: 'Pelajar SMP sebagai agen mitigasi bencana menuju kota hijau dan berkelanjutan',
    imageCaption:
      'Generasi muda berperan penting menyukseskan Tujuan Pembangunan Berkelanjutan (SDGs) melalui literasi kebencanaan dan aksi peduli lingkungan.',
    keyConcepts: [
      {
        heading: '1. Mengapa Mitigasi Bencana Kunci Keberhasilan SDGs?',
        points: [
          'Sustainable Development Goals (SDGs) adalah 17 tujuan global PBB hingga tahun 2030 untuk kesejahteraan manusia dan kelestarian bumi.',
          'Tanpa mitigasi bencana yang kuat, capaian pendidikan, ekonomi, dan infrastruktur kota dapat hancur dalam hitungan jam ketika bencana melanda.',
        ],
      },
      {
        heading: '2. Empat Tujuan Utama yang Terkait Langsung',
        points: [
          'SDG 4 (Pendidikan Berkualitas): memperluas literasi kebencanaan dan sekolah aman bencana.',
          'SDG 9 (Industri, Inovasi, dan Infrastruktur): menciptakan bangunan tangguh dan teknologi peringatan dini.',
          'SDG 11 (Kota dan Permukiman Berkelanjutan): tata ruang aman dan komunitas siaga bencana.',
          'SDG 13 (Penanganan Perubahan Iklim): mengurangi risiko bencana iklim melalui adaptasi dan penghijauan.',
        ],
      },
    ],
    realExample: {
      title: 'Aksi Pelajar SMP Mendukung SDGs',
      description:
        'Di beberapa sekolah pesisir Indonesia, siswa kelas IX bersama guru IPS dan IPA membuat peta jalur evakuasi sekolah (SDG 4 & 11), menanam bibit mangrove untuk menahan abrasi serta gelombang tinggi (SDG 13), dan membuat model miniatur jembatan tahan gempa dari stik kayu (SDG 9).',
    },
    funFact:
      'Hutan mangrove yang sehat di kawasan pesisir terbukti secara ilmiah mampu meredam energi gelombang laut dan angin badai hingga 30%–50% sekaligus menyerap karbon lebih banyak daripada hutan daratan biasa.',
    reflectionQuestion:
      'Pilihlah satu dari empat tujuan SDGs (SDG 4, 9, 11, atau 13) dan rencanakan satu aksi nyata sederhana yang dapat dilakukan kelasmu bulan ini!',
    reflectionGuide:
      'Contoh rencana: membuat sudut informasi siaga bencana di mading kelas (SDG 4), mengaudit drainase halaman sekolah dan membuat lubang biopori (SDG 9 & 13), atau menandai titik kumpul aman di lapangan sekolah (SDG 11).',
  },
];
