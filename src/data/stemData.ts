export interface SciencePhenomenon {
  id: 'gempa' | 'gunung' | 'banjir';
  title: string;
  discipline: string;
  summary: string;
  stages: {
    step: number;
    label: string;
    explanation: string;
  }[];
  question: string;
  options: string[];
  correctIndex: number;
  feedbackCorrect: string;
  feedbackWrong: string;
}

export interface TechItem {
  id: string;
  name: string;
  shortCode: string;
  disasterType: string;
  description: string;
  correctFunctionId: string;
}

export interface TechFunctionOption {
  id: string;
  label: string;
}

export interface MathDistrictRow {
  kecamatan: string;
  pendudukTerdampak: number;
  bangunanRusak: number;
  totalBangunan: number;
  jarakEvakuasiM: number;
  kecepatanJalanMs: number;
}

export interface MathChallenge {
  id: number;
  question: string;
  hint: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const sciencePhenomena: SciencePhenomenon[] = [
  {
    id: 'gempa',
    title: 'Proses Terjadinya Gempa Bumi Tektonik',
    discipline: 'Fisika Bumi & Geologi',
    summary:
      'Gempa tektonik terjadi ketika energi regangan yang menumpuk di batas lempeng bumi dilepaskan secara tiba-tiba dalam bentuk gelombang seismik.',
    stages: [
      {
        step: 1,
        label: '1. Pergerakan & Tumbukan Lempeng',
        explanation:
          'Lempeng samudra (Indo-Australia) bergerak menunjam di bawah lempeng benua (Eurasia) di zona subduksi dengan kecepatan beberapa sentimeter per tahun.',
      },
      {
        step: 2,
        label: '2. Akumulasi Energi Regangan',
        explanation:
          'Batuan di bidang kontak lempeng saling mengunci sehingga energi mekanik terus menumpuk dan menyebabkan batuan melengkung.',
      },
      {
        step: 3,
        label: '3. Pelepasan Gelombang Seismik',
        explanation:
          'Saat batas elastisitas batuan terlampaui, patahan bergeser mendadak dan memancarkan gelombang P dan S ke permukaan bumi sebagai guncangan gempa.',
      },
    ],
    question:
      'Mengapa guncangan gempa terasa jauh lebih kuat di daerah yang memiliki tanah endapan lunak dibanding daerah berbatu keras pada jarak yang sama?',
    options: [
      'Tanah lunak mempercepat gelombang gempa hingga dua kali lipat tanpa menggetarkan bangunan',
      'Tanah lunak memperlambat rambatan gelombang sehingga amplitudo (simpangan getaran) membesar',
      'Batuan keras menyerap seluruh air hujan sehingga tidak menghantarkan getaran',
      'Tanah lunak menghentikan gelombang S sebelum mencapai permukaan tanah',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Tepat sekali! Fenomena ini disebut amplifikasi seismik: ketika gelombang masuk ke lapisan sedimen lunak, kecepatannya menurun tetapi amplitudo getarannya meningkat sehingga guncangan lebih merusak.',
    feedbackWrong:
      'Kurang tepat. Secara fisika gelombang, lapisan sedimen lunak memperlambat rambatan gelombang seismik namun justru memperbesar amplitudo (besarnya guncangan) di permukaan.',
  },
  {
    id: 'gunung',
    title: 'Proses Letusan Gunung Api (Erupsi)',
    discipline: 'Termodinamika & Vulkanologi',
    summary:
      'Erupsi gunung api terjadi akibat naiknya magma dari mantel bumi menuju permukaan karena perbedaan massa jenis dan tekanan gas terlarut.',
    stages: [
      {
        step: 1,
        label: '1. Pembentukan Magma di Zona Subduksi',
        explanation:
          'Air yang terbawa lempeng menunjam menurunkan titik leleh batuan di mantel bumi sehingga terbentuk kantong magma bersuhu tinggi.',
      },
      {
        step: 2,
        label: '2. Kenaikan Tekanan Gas Terlarut',
        explanation:
          'Magma naik ke dapur magma yang lebih dangkal; penurunan tekanan membuat gas (uap air, CO₂, SO₂) memuai dan mendorong ke atas.',
      },
      {
        step: 3,
        label: '3. Erupsi Melalui Kawah',
        explanation:
          'Jika tekanan melebihi kekuatan batuan penutup, magma meletus keluar sebagai lava, awan panas, serta abu vulkanik.',
      },
    ],
    question:
      'Faktor ilmiah utama yang menentukan apakah letusan gunung api bersifat eksplosif (ledakan dahsyat) atau efusif (lelehan tenang) adalah...',
    options: [
      'Ketinggian puncak gunung dari permukaan laut saja',
      'Banyaknya pepohonan yang tumbuh di lereng kaki gunung',
      'Kekentalan (viskositas) magma dan kandungan gas yang terperangkap di dalamnya',
      'Arah angin muson barat yang bertiup pada musim penghujan',
    ],
    correctIndex: 2,
    feedbackCorrect:
      'Benar! Magma yang kental (kaya silika) memerangkap gelembung gas sehingga tekanan menumpuk tinggi dan memicu letusan eksplosif, sedangkan magma encer mudah melepaskan gas secara efusif.',
    feedbackWrong:
      'Belum tepat. Sifat letusan terutama ditentukan oleh viskositas (kekentalan) magma dan kadar gas terlarut yang menciptakan tekanan di dalam dapur magma.',
  },
  {
    id: 'banjir',
    title: 'Dinamika Siklus Air dan Terjadinya Banjir',
    discipline: 'Hidrologi & Ekologi',
    summary:
      'Banjir terjadi ketika volume air hujan (presipitasi) melebihi kapasitas infiltrasi tanah dan daya tampung saluran sungai atau drainase.',
    stages: [
      {
        step: 1,
        label: '1. Hujan Lebat di Daerah Hulu',
        explanation:
          'Awan hujan melepaskan presipitasi berintensitas tinggi dalam waktu lama di wilayah tangkapan air.',
      },
      {
        step: 2,
        label: '2. Penurunan Infiltrasi Tanah',
        explanation:
          'Permukaan beton/aspal dan hilangnya tutupan vegetasi membuat air tidak meresap ke tanah (infiltrasi rendah), sehingga berubah menjadi limpasan permukaan.',
      },
      {
        step: 3,
        label: '3. Peluapan Sungai & Drainase',
        explanation:
          'Debit air melampaui kapasitas penampang sungai yang dangkal atau tersumbat sampah, lalu menggenangi permukiman.',
      },
    ],
    question:
      'Secara ilmiah, mengapa perubahan kawasan hutan di daerah hulu menjadi permukaan beraspal sangat meningkatkan puncak debit banjir di hilir?',
    options: [
      'Aspal mempercepat penguapan air sungai secara langsung pada malam hari',
      'Berurangnya akar tumbuhan dan pori tanah menurunkan laju infiltrasi sehingga hampir seluruh air hujan menjadi limpasan cepat',
      'Pepohonan di hutan biasanya memproduksi air hujan tambahan ke dalam sungai',
      'Permukaan aspal menarik awan hujan agar hanya turun di daerah perkotaan',
    ],
    correctIndex: 1,
    feedbackCorrect:
      'Tepat! Akar tanaman dan serasah hutan membantu memperlambat aliran air dan meningkatkan infiltrasi ke dalam tanah. Tanpa itu, air langsung meluncur deras ke sungai secara bersamaan.',
    feedbackWrong:
      'Coba periksa kembali konsep siklus hidrologi: permukaan kedap air menghambat infiltrasi sehingga persentase limpasan permukaan meningkat tajam.',
  },
];

export const techItems: TechItem[] = [
  {
    id: 'seismograf',
    name: 'Seismograf Digital',
    shortCode: 'SEISMO-01',
    disasterType: 'Gempa Bumi',
    description:
      'Sensor getaran berpresisi tinggi yang ditanam di batuan dasar untuk merekam gelombang P dan S secara real-time.',
    correctFunctionId: 'fn_seismograf',
  },
  {
    id: 'awlr',
    name: 'Sensor Ketinggian Air (AWLR)',
    shortCode: 'AWLR-02',
    disasterType: 'Banjir',
    description:
      'Tiang pemantau otomatis bertenaga surya di tepi sungai dengan sensor ultrasonik dan kamera pemantau debit.',
    correctFunctionId: 'fn_awlr',
  },
  {
    id: 'buoy',
    name: 'Buoy Tsunami & Sensor Dasar Laut',
    shortCode: 'INATEWS-03',
    disasterType: 'Tsunami',
    description:
      'Pelampung laut dalam yang terhubung dengan sensor tekanan hidrostatis di dasar samudra serta pemancar satelit.',
    correctFunctionId: 'fn_buoy',
  },
  {
    id: 'sig',
    name: 'Peta Digital Kebencanaan (SIG)',
    shortCode: 'GIS-04',
    disasterType: 'Multi-Bencana',
    description:
      'Sistem Informasi Geografis berbasis tablet/komputer yang memadukan lapisan peta rawan bencana, kepadatan penduduk, dan jalur evakuasi.',
    correctFunctionId: 'fn_sig',
  },
];

export const techFunctionOptions: TechFunctionOption[] = [
  {
    id: 'fn_awlr',
    label:
      'Mengukur kenaikan permukaan air sungai secara otomatis dan mengirim peringatan siaga banjir sebelum air meluap ke pemukiman.',
  },
  {
    id: 'fn_sig',
    label:
      'Memetakan zona bahaya, lokasi titik kumpul aman, dan rute evakuasi tercepat berdasarkan analisis data spasial wilayah.',
  },
  {
    id: 'fn_seismograf',
    label:
      'Merekam kekuatan (magnitudo), kedalaman, dan pusat gempa bumi dalam hitungan detik setelah patahan bergeser.',
  },
  {
    id: 'fn_buoy',
    label:
      'Mendeteksi perubahan tekanan kolom air laut akibat pergerakan dasar laut dan meneruskannya ke pusat peringatan tsunami.',
  },
];

// Data latihan/simulasi pembelajaran (bukan data resmi instansi)
export const mathDistrictData: MathDistrictRow[] = [
  {
    kecamatan: 'Kecamatan Pesisir Selatan',
    pendudukTerdampak: 1200,
    bangunanRusak: 45,
    totalBangunan: 300,
    jarakEvakuasiM: 900,
    kecepatanJalanMs: 1.5,
  },
  {
    kecamatan: 'Kecamatan Lembah Harapan',
    pendudukTerdampak: 850,
    bangunanRusak: 60,
    totalBangunan: 240,
    jarakEvakuasiM: 1200,
    kecepatanJalanMs: 1.25,
  },
  {
    kecamatan: 'Kecamatan Bukit Asri',
    pendudukTerdampak: 500,
    bangunanRusak: 18,
    totalBangunan: 200,
    jarakEvakuasiM: 600,
    kecepatanJalanMs: 1.5,
  },
];

export const mathChallenges: MathChallenge[] = [
  {
    id: 1,
    question:
      'Berdasarkan tabel data simulasi, berapa persentase kerusakan bangunan di Kecamatan Lembah Harapan (60 rusak dari 240 total bangunan)?',
    hint: 'Rumus: (Bangunan Rusak ÷ Total Bangunan) × 100%',
    options: ['15%', '20%', '25%', '30%'],
    correctIndex: 2,
    explanation:
      '60 ÷ 240 = 0,25. Dikalikan 100% menghasilkan 25% kerusakan bangunan.',
  },
  {
    id: 2,
    question:
      'Warga Kecamatan Pesisir Selatan harus menempuh jarak evakuasi 900 meter menuju bukit aman dengan kecepatan berjalan cepat rata-rata 1,5 m/detik. Berapa menit waktu tempuhnya?',
    hint: 'Waktu (detik) = Jarak ÷ Kecepatan, lalu bagi 60 untuk menjadi menit.',
    options: ['8 menit', '10 menit', '12 menit', '15 menit'],
    correctIndex: 1,
    explanation:
      'Waktu = 900 m ÷ 1,5 m/detik = 600 detik. Karena 1 menit = 60 detik, maka 600 ÷ 60 = 10 menit.',
  },
  {
    id: 3,
    question:
      'Jika kebutuhan minimum air bersih darurat adalah 15 liter per orang per hari, berapa liter air bersih yang diperlukan dalam 1 hari untuk seluruh penduduk terdampak di Kecamatan Bukit Asri (500 jiwa)?',
    hint: 'Kebutuhan Air = Jumlah Penduduk Terdampak × 15 liter',
    options: ['5.000 liter', '6.500 liter', '7.500 liter', '9.000 liter'],
    correctIndex: 2,
    explanation: '500 jiwa × 15 liter/hari = 7.500 liter air bersih per hari.',
  },
  {
    id: 4,
    question:
      'Diketahui Kecamatan A memiliki indeks Ancaman = 8, Kerentanan = 6, dan Kapasitas = 4. Menggunakan rumus Risiko = (Ancaman × Kerentanan) ÷ Kapasitas, berapakah nilai risikonya?',
    hint: 'Kalikan Ancaman dan Kerentanan terlebih dahulu, lalu bagi dengan Kapasitas.',
    options: ['10', '12', '14', '16'],
    correctIndex: 1,
    explanation: '(8 × 6) ÷ 4 = 48 ÷ 4 = 12 (termasuk kategori Risiko Tinggi).',
  },
];
