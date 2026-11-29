export type DisasterId = 'gempa' | 'banjir' | 'longsor' | 'gunung' | 'tsunami';

export interface SimChoice {
  label: string;
  isSafe: boolean;
  consequence: string;
  safeExplanation: string;
}

export interface SimPhase {
  phase: 'Sebelum Bencana' | 'Saat Bencana' | 'Setelah Bencana';
  scenario: string;
  choices: SimChoice[];
}

export interface DisasterSimulation {
  id: DisasterId;
  name: string;
  tagline: string;
  accentColor: string;
  phases: [SimPhase, SimPhase, SimPhase];
}

export const disasterSimulations: DisasterSimulation[] = [
  {
    id: 'gempa',
    name: 'Gempa Bumi',
    tagline: 'Guncangan kerak bumi mendadak akibat pergeseran lempeng atau sesar aktif',
    accentColor: 'orange',
    phases: [
      {
        phase: 'Sebelum Bencana',
        scenario:
          'Kamu dan keluargamu menata ulang ruang belajar di rumah yang berada di wilayah rawan gempa. Lemari buku tinggi berdiri tepat di samping meja belajar tanpa pengait.',
        choices: [
          {
            label: 'Membiarkan lemari berdiri bebas karena terlihat cukup berat dan stabil.',
            isSafe: false,
            consequence:
              'Saat guncangan terjadi, lemari tinggi mudah terguling dan menimpa penghuni ruangan atau menghalangi pintu keluar.',
            safeExplanation:
              'Tindakan aman sebelum gempa adalah mengikat perabot tinggi ke dinding dengan siku pengaman (bracket) dan meletakkan barang berat di rak bawah.',
          },
          {
            label: 'Mengaitkan lemari ke dinding dengan bracket serta menyepakati titik kumpul keluarga.',
            isSafe: true,
            consequence:
              'Ruangan menjadi jauh lebih aman! Ketika gempa melanda, perabot tidak mudah roboh dan seluruh anggota keluarga tahu harus berkumpul di halaman terbuka.',
            safeExplanation:
              'Mitigasi di rumah dimulai dari menata perabot aman, mengenali jalur keluar bebas hambatan, dan menyiapkan tas siaga bencana.',
          },
          {
            label: 'Menaruh pot keramik besar di bagian paling atas lemari agar ruangan terlihat rapi.',
            isSafe: false,
            consequence:
              'Benda berat dan pecah belah di tempat tinggi dapat jatuh tepat ke kepala saat guncangan awal.',
            safeExplanation:
              'Simpan benda berat atau mudah pecah di rak paling bawah yang tertutup rapat.',
          },
        ],
      },
      {
        phase: 'Saat Bencana',
        scenario:
          'Belajaran IPS sedang berlangsung di kelas lantai dua. Tiba-tiba lantai bergetar kuat, lampu kelas bergoyang, dan jendela kaca berderak!',
        choices: [
          {
            label: 'Berlari panik menuruni tangga sambil berdesakan dengan teman sekelas.',
            isSafe: false,
            consequence:
              'Berlari di tangga saat gempa masih mengguncang sangat berisiko menyebabkan jatuh, terinjak, atau tertimpa pecahan kaca koridor.',
            safeExplanation:
              'Saat berada di dalam gedung ketika gempa mengguncang, terapkan gerakan Drop, Cover, Hold On (Berlutut, Berlindung di bawah meja kokoh, Bertahan sambil melindungi kepala).',
          },
          {
            label: 'Berlutut di bawah meja belajar yang kokoh, pegang kaki meja, dan lindungi kepala serta leher.',
            isSafe: true,
            consequence:
              'Kamu terlindungi dari jatuhan plafon dan pecahan kaca hingga guncangan mereda! Setelah guncangan berhenti, kamu dapat keluar tertib.',
            safeExplanation:
              'Prosedur keselamatan resmi BNPB saat gempa di dalam ruangan adalah berlutut, berlindung di kolong meja kuat menjauhi kaca, dan bertahan hingga getaran selesai.',
          },
          {
            label: 'Berdiri di dekat jendela kaca besar untuk melihat apakah gedung sebelah ikut bergoyang.',
            isSafe: false,
            consequence:
              'Tekanan struktur dapat memecahkan kaca jendela dan melukai wajah serta tubuh.',
            safeExplanation:
              'Selalu menjauh dari jendela kaca, cermin, dan lemari gantung selama guncangan berlangsung.',
          },
        ],
      },
      {
        phase: 'Setelah Bencana',
        scenario:
          'Guncangan utama telah berhenti. Kamu berhasil sampai di lapangan terbuka bersama guru dan teman-teman, namun ada isu di media sosial bahwa bendungan dekat sekolah jebol.',
        choices: [
          {
            label: 'Langsung kembali masuk ke ruang kelas yang dindingnya retak untuk mengambil tas dan gawai.',
            isSafe: false,
            consequence:
              'Gempa susulan sering terjadi dan dapat merobohkan dinding yang sudah retak sewaktu-waktu.',
            safeExplanation:
              'Jangan memasuki bangunan yang retak sebelum dinyatakan aman oleh petugas teknis; waspadai gempa susulan.',
          },
          {
            label: 'Tetap di titik kumpul terbuka, memeriksa apakah ada teman yang terluka, dan memverifikasi info lewat kanal resmi BMKG/BPBD.',
            isSafe: true,
            consequence:
              'Seluruh siswa terdata aman, teman yang terkilir mendapat pertolongan P3K, dan kepanikan akibat kabar bohong (hoaks) dapat dicegah.',
            safeExplanation:
              'Pascagempa, utamakan keselamatan jiwa di area terbuka, lakukan pertolongan pertama sebatas kemampuan, dan selalu rujuk informasi resmi BMKG/BNPB/BPBD.',
          },
          {
            label: 'Menyebarkan pesan berantai isu bendungan jebol ke grup warga agar semua orang lari menjauh.',
            isSafe: false,
            consequence:
              'Kabar yang belum terverifikasi memicu kepanikan massal dan kecelakaan di jalan raya.',
            safeExplanation:
              'Saring sebelum berbagi: pastikan kabar kebencanaan hanya bersumber dari instansi resmi.',
          },
        ],
      },
    ],
  },
  {
    id: 'banjir',
    name: 'Banjir',
    tagline: 'Luapan air akibat curah hujan tinggi, penyempitan sungai, dan drainase tersumbat',
    accentColor: 'blue',
    phases: [
      {
        phase: 'Sebelum Bencana',
        scenario:
          'Memasuki awal musim hujan, warga di sekitar perumahanmu melihat saluran air mulai penuh endapan lumpur dan sampah plastik.',
        choices: [
          {
            label: 'Mengajak kerja bakti membersihkan selokan, membuat lubang resapan biopori, dan memantau tinggi muka air.',
            isSafe: true,
            consequence:
              'Aliran drainase kembali lancar dan daya serap tanah meningkat sehingga risiko genangan berkurang signifikan.',
            safeExplanation:
              'Mitigasi banjir prabencana mencakup pembersihan saluran air, pembuatan biopori/sumur resapan, serta pemantauan info cuaca BMKG.',
          },
          {
            label: 'Membuang sampah dedaunan ke selokan agar cepat terbawa arus saat hujan turun.',
            isSafe: false,
            consequence:
              'Sampah menyumbat gorong-gorong dan menyebabkan air meluap ke jalan serta masuk ke rumah warga.',
            safeExplanation:
              'Sampah organik sebaiknya diolah menjadi kompos atau dimasukkan ke lubang biopori, bukan dibuang ke saluran air.',
          },
          {
            label: 'Menunggu hingga air masuk ke halaman rumah baru memindahkan barang elektronik.',
            isSafe: false,
            consequence:
              'Air banjir yang datang mendadak berisiko merusak barang berharga dan menimbulkan bahaya korsleting listrik.',
            safeExplanation:
              'Pindahkan dokumen penting dan peralatan listrik ke tempat lebih tinggi sejak status siaga cuaca ekstrem diumumkan.',
          },
        ],
      },
      {
        phase: 'Saat Bencana',
        scenario:
          'Hujan deras turun selama 4 jam tanpa henti. Air mulai menggenangi jalan depan rumah setinggi lutut orang dewasa dan terus naik.',
        choices: [
          {
            label: 'Mematikan sakelar utama listrik (MCB) rumah, mengamankan tas siaga, dan mengungsi ke tempat tinggi sesuai arahan petugas.',
            isSafe: true,
            consequence:
              'Risiko sengatan listrik di dalam rumah berhasil dihindari dan keluarga tiba di pos pengungsian dalam keadaan selamat.',
            safeExplanation:
              'Saat air mulai masuk rumah, segera putuskan aliran listrik dari meteran/MCB, jangan menyentuh kabel basah, dan evakuasi lebih awal sebelum arus deras.',
          },
          {
            label: 'Bermain air di jalanan yang tergenang atau mencoba menyeberangi arus sungai kecil dengan sepeda motor.',
            isSafe: false,
            consequence:
              'Genangan menyembunyikan lubang gorong-gorong terbuka, kabel listrik putus, dan arus setinggi lutut dapat menghanyutkan kendaraan.',
            safeExplanation:
              'Hindari berjalan atau berkendara menerobos arus banjir karena kedalaman dan bahaya di bawah permukaan air tidak terlihat.',
          },
          {
            label: 'Tetap menyalakan pompa air listrik di lantai dasar agar air bisa disedot keluar.',
            isSafe: false,
            consequence:
              'Stopkontak dan kabel yang terendam banjir sangat berbahaya dan dapat menyebabkan sengatan listrik fatal.',
            safeExplanation:
              'Keselamatan nyawa lebih utama: matikan sumber listrik rumah saat banjir mulai memasuki area lantai.',
          },
        ],
      },
      {
        phase: 'Setelah Bencana',
        scenario:
          'Banjir mulai surut, menyisakan genangan lumpur tipis di halaman serta sumur warga yang keruh.',
        choices: [
          {
            label: 'Langsung meminum air sumur yang tampak mulai bening tanpa dimasak dan menyalakan listrik saat dinding masih basah.',
            isSafe: false,
            consequence:
              'Air sumur pascabanjir sering tercemar bakteri penyebab diare/leptospirosis, dan instalasi basah memicu korsleting.',
            safeExplanation:
              'Gunakan air bersih dari pasokan layak atau masak hingga mendidih, serta pastikan instalasi listrik benar-benar kering sebelum dinyalakan.',
          },
          {
            label: 'Memakai sepatu bot dan sarung tangan saat membersihkan lumpur, memastikan instalasi listrik kering, serta menjaga kebersihan air minum.',
            isSafe: true,
            consequence:
              'Keluarga terhindar dari penyakit pascabanjir seperti leptospirosis, diare, serta aman dari bahaya arus pendek.',
            safeExplanation:
              'Pascabanjir, lindungi kaki/tangan dari luka terbuka saat membersihkan lumpur, periksa kelayakan listrik, dan gunakan air minum yang higienis.',
          },
          {
            label: 'Membuang semua perabot basah ke tepi sungai agar cepat hilang dari halaman rumah.',
            isSafe: false,
            consequence:
              'Membuang limbah ke sungai akan kembali menyumbat aliran dan memicu banjir berulang.',
            safeExplanation:
              'Kumpulkan limbah pascabanjir di titik pengangkutan sampah darurat yang disediakan pemerintah daerah.',
          },
        ],
      },
    ],
  },
  {
    id: 'longsor',
    name: 'Tanah Longsor',
    tagline: 'Pergerakan massa tanah atau batuan menuruni lereng yang labil',
    accentColor: 'amber',
    phases: [
      {
        phase: 'Sebelum Bencana',
        scenario:
          'Desa tempat tinggalmu berada di kaki perbukitan dengan kemiringan curam. Di lereng atas terdapat retakan tanah baru setelah kemarau panjang.',
        choices: [
          {
            label: 'Menebang seluruh pohon berakar dalam di lereng agar lahan bisa ditanami sayuran semusim.',
            isSafe: false,
            consequence:
              'Tanpa akar kuat pengikat tanah, air hujan mudah menjenuhkan lereng sehingga tanah meluncur ke bawah.',
            safeExplanation:
              'Tanam vegetasi berakar tunggang/kuat (seperti bambu atau pohon keras) dan buat terasering serta saluran air yang baik di lereng.',
          },
          {
            label: 'Melaporkan retakan tanah ke perangkat desa/BPBD, menutup retakan dengan tanah liat agar air tak masuk, dan menanam tanaman penguat lereng.',
            isSafe: true,
            consequence:
              'Air hujan tidak mudah menyusup ke celah retakan dan warga sekitar lereng mendapat peringatan kesiapsiagaan dini.',
            safeExplanation:
              'Mengenali gejala awal longsor (retakan tanah, tiang/pohon miring, air mata air mendadak keruh) dan mencegah air masuk retakan adalah mitigasi efektif.',
          },
          {
            label: 'Membangun kolam ikan tepat di bagian atas tebing tanpa lapisan kedap air.',
            isSafe: false,
            consequence:
              'Rembesan air kolam menambah beban massa air di dalam tanah lereng dan mempercepat kelongsoran.',
            safeExplanation:
              'Hindari menampung air atau memotong kaki tebing secara tegak lurus di kawasan rawan longsor.',
          },
        ],
      },
      {
        phase: 'Saat Bencana',
        scenario:
          'Hujan deras mengguyur wilayah perbukitan sejak sore. Terdengar suara gemuruh keras dari arah tebing atas dan air selokan lereng mendadak keruh kecokelatan.',
        choices: [
          {
            label: 'Segera keluar rumah dan berlari menjauh ke arah samping/dataran terbuka yang jauh dari jalur luncuran lereng.',
            isSafe: true,
            consequence:
              'Kamu bergerak keluar dari zona terjangan material tanah dan pepohonan tumbang sehingga selamat.',
            safeExplanation:
              'Jika terdengar suara gemuruh atau retakan meluas, segera evakuasi menjauhi lereng (bergerak menyamping dari arah luncuran, bukan searah aliran material).',
          },
          {
            label: 'Tetap berada di dalam rumah yang dekat tebing sambil merekam video lereng dari jendela.',
            isSafe: false,
            consequence:
              'Material longsor bergerak sangat cepat dan dapat menerjang dinding rumah dalam hitungan detik.',
            safeExplanation:
              'Jangan menunda evakuasi demi mengambil barang atau merekam video saat tanda longsor aktif sudah muncul.',
          },
          {
            label: 'Berlindung di dalam gorong-gorong tepat di kaki tebing yang retak.',
            isSafe: false,
            consequence:
              'Gorong-gorong di kaki lereng justru menjadi jalur timbunan tanah dan aliran lumpur.',
            safeExplanation:
              'Menjauhlah ke lahan terbuka atau area tinggi yang kokoh di luar jangkauan luncuran lereng.',
          },
        ],
      },
      {
        phase: 'Setelah Bencana',
        scenario:
          'Material longsor menutup sebagian jalan desa. Hujan rintik-rintik masih turun di sekitar lokasi kejadian.',
        choices: [
          {
            label: 'Langsung memanjat timbunan tanah longsor seorang diri untuk mencari barang yang tertinggal.',
            isSafe: false,
            consequence:
              'Lereng yang baru longsor masih sangat labil dan sering diikuti longsor susulan ketika hujan masih turun.',
            safeExplanation:
              'Jauhi area mahkota dan timbunan longsor selama kondisi tanah belum stabil; serahkan pencarian korban kepada tim SAR terlatih.',
          },
          {
            label: 'Menjaga jarak aman dari area longsor, melaporkan titik jalan tertutup dan perkiraan warga terdampak ke petugas BPBD/relawan.',
            isSafe: true,
            consequence:
              'Tidak ada korban tambahan akibat longsor susulan dan tim alat berat dapat langsung membuka akses secara terkoordinasi.',
            safeExplanation:
              'Pascalongsor, hindari lokasi rawan susulan, bantu pendataan warga di titik aman, dan ikuti instruksi tim penyelamat.',
          },
          {
            label: 'Mengalirkan air hujan dari selokan atas langsung ke gundukan tanah longsor agar cepat larut.',
            isSafe: false,
            consequence:
              'Penambahan air justru mengubah timbunan tanah menjadi aliran lumpur berbahaya ke permukiman di bawahnya.',
            safeExplanation:
              'Aliran air harus dialihkan menjauhi zona longsoran agar kejenuhan tanah tidak meningkat.',
          },
        ],
      },
    ],
  },
  {
    id: 'gunung',
    name: 'Gunung Meletus',
    tagline: 'Keluarnya magma, gas beracun, abu vulkanik, dan awan panas dari kawah gunung api',
    accentColor: 'orange',
    phases: [
      {
        phase: 'Sebelum Bencana',
        scenario:
          'PVMBG menaikkan status gunung api di kabupatenmu dari Normal menjadi Waspada/Siaga. Abu tipis mulai teramati di atap rumah.',
        choices: [
          {
            label: 'Menyiapkan masker, kacamata pelindung, tas siaga, dan menghafal rute evakuasi resmi menuju pos pengungsian.',
            isSafe: true,
            consequence:
              'Saat perintah evakuasi dikeluarkan, keluarga siap bergerak cepat dan saluran pernapasan terlindungi dari partikel abu halus.',
            safeExplanation:
              'Kesiapsiagaan erupsi meliputi pemantauan status resmi PVMBG/MAGMA Indonesia, menyiapkan pelindung pernapasan/mata, serta memahami radius zona bahaya.',
          },
          {
            label: 'Mendaki ke bibir kawah untuk melihat langsung perubahan warna danau kawah.',
            isSafe: false,
            consequence:
              'Gas vulkanik beracun dan letusan freatik dapat terjadi mendadak tanpa tanda visual lama.',
            safeExplanation:
              'Patuhi batas radius larangan aktivitas yang ditetapkan oleh PVMBG dan pemerintah daerah.',
          },
          {
            label: 'Menutup semua jalur evakuasi desa dengan portal agar tidak dilalui kendaraan luar.',
            isSafe: false,
            consequence:
              'Penutupan akses akan menghambat truk evakuasi dan ambulans saat kondisi memburuk menjadi status Awas.',
            safeExplanation:
              'Jalur evakuasi harus selalu terbuka, bebas hambatan, dan memiliki penanda arah yang jelas.',
          },
        ],
      },
      {
        phase: 'Saat Bencana',
        scenario:
          'Gunung api meletus mengeluarkan kolom abu tebal. Angin membawa hujan abu vulkanik ke daerah pemukiman dan suhu udara terasa pengap.',
        choices: [
          {
            label: 'Menggunakan masker/kain basah penutup hidung-mulut, kacamata pelindung, mengenakan pakaian tertutup, dan mengungsi sesuai jalur aman.',
            isSafe: true,
            consequence:
              'Paru-paru dan mata terlindungi dari partikel silika tajam dalam abu vulkanik, serta keluarga berhasil keluar dari zona bahaya.',
            safeExplanation:
              'Abu vulkanik mengandung partikel kaca mikroskopis yang berbahaya bagi paru-paru dan mata; selalu pakai pelindung dan jauhi alur sungai berhulu di gunung (bahaya lahar/awan panas).',
          },
          {
            label: 'Mengendarai sepeda motor tanpa helm dan tanpa masker dengan kecepatan tinggi di tengah hujan abu tebal.',
            isSafe: false,
            consequence:
              'Abu mengganggu penglihatan, jalanan menjadi sangat licin, dan debu vulkanik terhirup langsung ke saluran napas.',
            safeExplanation:
              'Lindungi mata dan pernapasan, nyalakan lampu kendaraan, dan bergeraklah secara tertib dan hati-hati.',
          },
          {
            label: 'Berdiri di pinggir jembatan sungai yang berhulu di puncak gunung untuk melihat aliran lahar.',
            isSafe: false,
            consequence:
              'Lahar hujan dan awan panas bergerak melalui lembah sungai dengan kecepatan tinggi serta membawa batu besar.',
            safeExplanation:
              'Jauhi lembah dan alur sungai yang berhulu di puncak gunung api saat terjadi erupsi maupun hujan lebat di puncak.',
          },
        ],
      },
      {
        phase: 'Setelah Bencana',
        scenario:
          'Erupsi mereda dan warga diperbolehkan membersihkan lingkungan rumah yang tertutup abu vulkanik setebal beberapa sentimeter.',
        choices: [
          {
            label: 'Membiarkan abu tebal menumpuk di atap rumah hingga musim hujan tiba.',
            isSafe: false,
            consequence:
              'Abu vulkanik yang terkena air hujan menjadi sangat berat seperti semen basah dan dapat meruntuhkan rangka atap rumah.',
            safeExplanation:
              'Segera bersihkan tumpukan abu di atap secara hati-hati menggunakan masker dan alat pengaman sebelum turun hujan.',
          },
          {
            label: 'Membersihkan atap dari abu secara gotong royong memakai masker, menyiram abu perlahan sebelum disapu, dan melindungi sumber air bersih.',
            isSafe: true,
            consequence:
              'Beban atap berkurang sehingga rumah tetap kokoh, debu tidak beterbangan ke paru-paru, dan persediaan air bersih tetap terjaga.',
            safeExplanation:
              'Pascabencana erupsi, bersihkan atap rumah dari abu dengan tetap memakai APD (masker, kacamata, sarung tangan) serta tutup rapat bak penampungan air.',
          },
          {
            label: 'Meminum air hujan yang baru ditampung dari talang atap penuh abu.',
            isSafe: false,
            consequence:
              'Air hujan yang melewati abu vulkanik memiliki tingkat keasaman tinggi dan mengandung mineral berbahaya.',
            safeExplanation:
              'Gunakan sumber air bersih tertutup atau pasokan air layak konsumsi dari posko/PDAM.',
          },
        ],
      },
    ],
  },
  {
    id: 'tsunami',
    name: 'Tsunami',
    tagline: 'Gelombang laut berkecepatan tinggi akibat gempa bawah laut atau longsoran dasar laut',
    accentColor: 'blue',
    phases: [
      {
        phase: 'Sebelum Bencana',
        scenario:
          'Sekolahmu terletak di kawasan pesisir yang berjarak 600 meter dari pantai. Kamu sedang menyusun peta kesiapsiagaan kelas.',
        choices: [
          {
            label: 'Menandai rute tercepat menuju dataran tinggi/gedung evakuasi vertikal minimal ketinggian aman serta mengenali bunyi sirine peringatan.',
            isSafe: true,
            consequence:
              'Seluruh warga sekolah hafal arah evakuasi dan tidak bingung menentukan tujuan saat kondisi darurat.',
            safeExplanation:
              'Kenali jalur evakuasi tsunami menuju tempat tinggi (bukit atau bangunan bertingkat kokoh) yang berjarak aman dari garis pantai.',
          },
          {
            label: 'Menebang hutan mangrove di bibir pantai agar pemandangan laut dari halaman sekolah terlihat lebih luas.',
            isSafe: false,
            consequence:
              'Hilangnya sabuk hijau mangrove menghilangkan peredam alami energi gelombang dan mempercepat abrasi pantai.',
            safeExplanation:
              'Lestarikan mangrove dan vegetasi pantai sebagai benteng alami mitigasi gelombang tsunami dan badai.',
          },
          {
            label: 'Menganggap tsunami hanya bisa terjadi jika ada peringatan di televisi nasional.',
            isSafe: false,
            consequence:
              'Tsunami lokal bisa tiba hanya dalam 10–20 menit setelah gempa kuat, sebelum orang sempat menyalakan televisi.',
            safeExplanation:
              'Gempa kuat di pesisir yang berlangsung lama adalah peringatan dini alami yang harus segera direspons dengan evakuasi.',
          },
        ],
      },
      {
        phase: 'Saat Bencana',
        scenario:
          'Kamu sedang berada di pantai bersama keluarga ketika terjadi gempa bumi sangat kuat selama hampir 1 menit. Tak lama kemudian, air laut tiba-tiba surut jauh dari bibir pantai!',
        choices: [
          {
            label: 'Berlari ke arah laut untuk mengambil ikan-ikan yang terdampar di dasar pantai yang surut.',
            isSafe: false,
            consequence:
              'Surutnya air laut secara tiba-tiba merupakan tanda khas gelombang tsunami besar akan segera menghantam pantai dalam hitungan menit!',
            safeExplanation:
              'Jangan pernah mendekati pantai saat air laut surut mendadak; segera lari menjauhi pantai menuju dataran tinggi.',
          },
          {
            label: 'Langsung meninggalkan pantai menuju dataran tinggi atau gedung evakuasi yang kokoh tanpa menunggu sirine.',
            isSafe: true,
            consequence:
              'Kamu memanfaatkan "golden time" evakuasi dengan sangat tepat sehingga berhasil mencapai bukit aman sebelum gelombang pertama datang.',
            safeExplanation:
              'Prinsip utama evakuasi tsunami (BMKG): jika merasakan gempa kuat/lama di pesisir atau melihat air laut surut, segera evakuasi mandiri ke tempat tinggi tanpa menunda.',
          },
          {
            label: 'Masuk ke dalam mobil bersama seluruh warga di jalan sempit pinggir pantai.',
            isSafe: false,
            consequence:
              'Kemacetan kendaraan di jalan pesisir menjebak pengungsi dan menghambat jalur penyelamatan.',
            safeExplanation:
              'Evakuasi tsunami paling efektif dilakukan dengan berjalan cepat atau berlari menuju titik tinggi terdekat.',
          },
        ],
      },
      {
        phase: 'Setelah Bencana',
        scenario:
          'Gelombang pertama baru saja menerjang pantai dan tampak mulai surut kembali ke laut. Beberapa warga ingin turun mengecek rumah mereka.',
        choices: [
          {
            label: 'Mengajak keluarga langsung turun ke pantai karena mengira bencana sudah selesai.',
            isSafe: false,
            consequence:
              'Tsunami datang dalam rangkaian beberapa gelombang; gelombang kedua atau ketiga sering kali lebih besar dan lebih merusak daripada gelombang pertama!',
            safeExplanation:
              'Tetap berada di tempat tinggi sampai pihak berwenang (BMKG/BPBD) secara resmi menyatakan peringatan tsunami telah berakhir.',
          },
          {
            label: 'Tetap bertahan di dataran tinggi, mewaspadai gelombang susulan, dan menunggu pengumuman resmi berakhirnya ancaman tsunami.',
            isSafe: true,
            consequence:
              'Keluarga terhindar dari gelombang tsunami susulan yang menghantam kawasan pantai 25 menit kemudian.',
            safeExplanation:
              'Selalu tunggu pencabutan status peringatan tsunami dari BMKG/pemerintah setempat sebelum turun dari lokasi evakuasi.',
          },
          {
            label: 'Mendekati tiang listrik yang roboh di genangan air laut untuk melihat kerusakan.',
            isSafe: false,
            consequence:
              'Air laut adalah penghantar listrik yang sangat baik dan genangan pascatsunami penuh puing tajam.',
            safeExplanation:
              'Jauhi genangan air, jaringan listrik putus, serta bangunan rusak hingga petugas menyatakan area aman.',
          },
        ],
      },
    ],
  },
];
