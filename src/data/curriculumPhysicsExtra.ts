import { LearningTopic } from '../types';

export const PHYSICS_EXTRA_TOPICS: LearningTopic[] = [
  {
    id: 'fis-vii-1-sains-pengukuran',
    order: 1,
    grade: 'Kelas VII',
    semester: 'Ganjil',
    subject: 'fisika',
    title: 'Hakikat Ilmu Sains, Metode Ilmiah & Pengukuran',
    gradeRange: 'Kelas VII · Sem Ganjil',
    estimatedMinutes: 30,
    summary:
      'Memahami langkah metode ilmiah, mengidentifikasi variabel percobaan, membedakan besaran pokok dan turunan beserta satuan SI, serta membaca alat ukur panjang dan massa dengan tepat.',
    coreConcept:
      'Mengukur adalah membandingkan besaran dengan satuan baku internasional (SI) menggunakan alat ukur berketelitian sesuai kebutuhan agar hasil pengamatan ilmiah konsisten dan dapat diuji ulang.',
    quickPoints: [
      '7 Besaran Pokok SI: Panjang ($\\text{m}$), Massa ($\\text{kg}$), Waktu ($\\text{s}$), Suhu ($\\text{K}$), Kuat Arus ($\\text{A}$), Intensitas Cahaya ($\\text{cd}$), Jumlah Zat ($\\text{mol}$).',
      'Variabel percobaan: Bebas (yang sengaja diubah), Terikat (yang diamati/diukur hasilnya), Kontrol (yang dijaga tetap sama).',
      'Ketelitian alat: Mistar $0{,}1\\text{ cm}$, Jangka Sorong $0{,}01\\text{ cm}$, Mikrometer Sekrup $0{,}01\\text{ mm}$.',
    ],
    keyFormulas: [
      {
        label: 'Pembacaan Jangka Sorong (Ketelitian 0,01 cm)',
        expression: 'L = \\text{Skala Utama (cm)} + (\\text{Nonius} \\times 0{,}01\\text{ cm})',
        note: 'Baca skala utama tepat di sebelah KIRI angka $0$ skala nonius.',
      },
      {
        label: 'Pembacaan Mikrometer Sekrup (Ketelitian 0,01 mm)',
        expression: 'd = \\text{Skala Utama (mm)} + (\\text{Skala Putar} \\times 0{,}01\\text{ mm})',
        note: 'Perhatikan garis setengah milimeter ($0{,}5\\text{ mm}$) di bagian bawah skala utama.',
      },
      {
        label: 'Volume Benda Tak Beraturan (Gelas Ukur)',
        expression: 'V_{\\text{benda}} = V_{\\text{akhir}} - V_{\\text{awal}}',
        note: 'Gunakan satuan $1\\text{ mL} = 1\\text{ cm}^3$ dengan pembacaan mata sejajar miniskus bawah air.',
      },
    ],
    studyTips: [
      'Ingat singkatan 7 Besaran Pokok: JiWa SMP KIs (Jumlah zat, Waktu, Suhu, Massa, Panjang, Kuat arus, Intensitas cahaya).',
      'Saat membaca neraca tiga lengan, jumlahkan nilai ratusan, puluhan, dan satuan/desimalnya dengan teliti.',
      'Mikrometer sekrup lebih teliti 10 kali lipat daripada jangka sorong karena mampu mengukur hingga $0{,}01\\text{ mm} = 0{,}001\\text{ cm}$.',
    ],
    basicConcepts: [
      {
        title: 'Konversi Satuan Panjang & Massa (SD)',
        level: 'dasar',
        summary: 'Tangga konversi kilometer ke meter, gram ke kilogram, serta liter ke sentimeter kubik.',
        linkedTopicId: 'mtk-sd-0-dasar',
      },
    ],
    advancedConcepts: [
      {
        title: 'Zat & Massa Jenis (Kelas VII)',
        level: 'lanjutan',
        summary: 'Menggunakan hasil ukur massa dan volume untuk menghitung kerapatan zat ($\\rho = m/V$).',
        linkedTopicId: 'fis-vii-2-zat-perubahannya',
      },
    ],
    simulationId: 'ohm',
    questions: [
      {
        id: 'vii-f1-1',
        topicId: 'fis-vii-1-sains-pengukuran',
        subject: 'fisika',
        subtopic: 'Besaran Pokok & Satuan SI',
        difficulty: 'dasar',
        question:
          'Kelompok besaran yang seluruhnya merupakan besaran pokok dengan satuan SI yang tepat adalah...',
        options: [
          'Massa (gram), Panjang (meter), Suhu (Celsius)',
          'Massa (kilogram), Waktu (sekon), Suhu (kelvin)',
          'Kecepatan (m/s), Kuat Arus (ampere), Luas ($\\text{m}^2$)',
          'Volume ($\\text{m}^3$), Waktu (sekon), Massa jenis ($\\text{kg/m}^3$)',
        ],
        correctIndex: 1,
        explanation:
          'Ketujuh besaran pokok dalam SI meliputi massa (kilogram), waktu (sekon), dan suhu (kelvin). Luas, volume, kecepatan, dan massa jenis adalah besaran turunan, sedangkan gram dan Celsius bukan satuan SI.',
        conceptTip: 'Dalam SI, suhu dinyatakan dalam kelvin (K), bukan derajat Celsius ($^\\circ\\text{C}$), dan massa dalam kilogram ($\\text{kg}$).',
        relatedBasic: 'Pengenalan satuan baku',
        relatedAdvanced: 'Analisis dimensi fisika',
      },
      {
        id: 'vii-f1-2',
        topicId: 'fis-vii-1-sains-pengukuran',
        subject: 'fisika',
        subtopic: 'Metode Ilmiah & Variabel',
        difficulty: 'dasar',
        question:
          'Seorang siswa menguji pengaruh intensitas cahaya matahari terhadap kecepatan tumbuh kecambah kacang hijau dengan memakai jenis tanah dan volume air penyiraman yang sama. Variabel terikat pada percobaan tersebut adalah...',
        options: [
          'Intensitas cahaya matahari',
          'Jenis tanah dan volume air',
          'Kecepatan tumbuh kecambah',
          'Jenis biji kacang hijau',
        ],
        correctIndex: 2,
        explanation:
          'Intensitas cahaya adalah variabel bebas (yang sengaja dibedakan). Jenis tanah, volume air, dan jenis biji adalah variabel kontrol (disamakan). Kecepatan tumbuh kecambah adalah variabel terikat karena menjadi hasil yang diukur.',
        conceptTip: 'Ingat: Bebas = penyebab yang kita ubah; Terikat = akibat/hasil yang kita ukur.',
        relatedBasic: 'Observasi ilmiah',
        relatedAdvanced: 'Perancangan eksperimen sains',
      },
      {
        id: 'vii-f1-3',
        topicId: 'fis-vii-1-sains-pengukuran',
        subject: 'fisika',
        subtopic: 'Jangka Sorong',
        difficulty: 'menengah',
        question:
          'Pengukuran diameter pipa menggunakan jangka sorong menunjukkan skala utama tepat di sebelah kiri angka nol skala nonius bernilai $3{,}4\\text{ cm}$, sedangkan garis skala nonius yang tepat berimpit lurus dengan skala utama adalah garis ke-$6$. Diameter pipa tersebut adalah...',
        formula: 'L = \\text{SU} + (\\text{SN} \\times 0{,}01\\text{ cm})',
        options: ['$3{,}406\\text{ cm}$', '$3{,}46\\text{ cm}$', '$3{,}64\\text{ cm}$', '$4{,}00\\text{ cm}$'],
        correctIndex: 1,
        explanation:
          'Skala utama $= 3{,}4\\text{ cm}$. Skala nonius ke-$6$ bernilai $6 \\times 0{,}01\\text{ cm} = 0{,}06\\text{ cm}$. Hasil pengukuran $= 3{,}4 + 0{,}06 = 3{,}46\\text{ cm}$.',
        conceptTip: 'Hasil jangka sorong dalam sentimeter selalu memiliki 2 angka di belakang koma.',
        relatedBasic: 'Penjumlahan bilangan desimal',
        relatedAdvanced: 'Ketidakpastian pengukuran',
      },
      {
        id: 'vii-f1-4',
        topicId: 'fis-vii-1-sains-pengukuran',
        subject: 'fisika',
        subtopic: 'Mikrometer Sekrup',
        difficulty: 'menengah',
        question:
          'Saat mengukur ketebalan pelat logam dengan mikrometer sekrup, garis skala utama yang terakhir tampak bernilai $5{,}5\\text{ mm}$ dan skala putar menunjuk angka $28$. Tebal pelat logam adalah...',
        formula: 'd = \\text{SU} + (\\text{SP} \\times 0{,}01\\text{ mm})',
        options: ['$5{,}28\\text{ mm}$', '$5{,}528\\text{ mm}$', '$5{,}78\\text{ mm}$', '$8{,}30\\text{ mm}$'],
        correctIndex: 2,
        explanation:
          'Skala utama $= 5{,}5\\text{ mm}$. Skala putar $= 28 \\times 0{,}01\\text{ mm} = 0{,}28\\text{ mm}$. Total $= 5{,}5 + 0{,}28 = 5{,}78\\text{ mm}$.',
        conceptTip: 'Jangan lewatkan garis $0{,}5\\text{ mm}$ di bawah skala utama sebelum menambahkan skala putar!',
        relatedBasic: 'Penjumlahan desimal dua angka',
        relatedAdvanced: 'Pengukuran teknik presisi',
      },
      {
        id: 'vii-f1-5',
        topicId: 'fis-vii-1-sains-pengukuran',
        subject: 'fisika',
        subtopic: 'Pengukuran Massa & Volume Tak Beraturan',
        difficulty: 'lanjutan',
        isTka: true,
        question:
          '[Soal TKA] Sebuah batu ditimbang dengan neraca menunjukkan massa $86{,}4\\text{ g}$. Ketika batu dicelupkan ke dalam gelas ukur yang awalnya berisi $50\\text{ mL}$ air, permukaan air naik menjadi $82\\text{ mL}$. Massa jenis batu tersebut dalam satuan SI adalah...',
        formula: 'V = V_2 - V_1, \\qquad \\rho = \\frac{m}{V}',
        options: ['$2.400\\text{ kg/m}^3$', '$2.700\\text{ kg/m}^3$', '$2.800\\text{ kg/m}^3$', '$3.200\\text{ kg/m}^3$'],
        correctIndex: 1,
        explanation:
          'Volume batu $= 82 - 50 = 32\\text{ mL} = 32\\text{ cm}^3$. Massa jenis $= \\frac{86{,}4\\text{ g}}{32\\text{ cm}^3} = 2{,}7\\text{ g/cm}^3$. Konversi ke satuan SI (kali $1.000$): $2{,}7 \\times 1.000 = 2.700\\text{ kg/m}^3$.',
        conceptTip: 'Ingat faktor cepat: $1\\text{ g/cm}^3 = 1.000\\text{ kg/m}^3$.',
        relatedBasic: 'Operasi pembagian desimal',
        relatedAdvanced: 'Zat & Hukum Archimedes',
      },
    ],
  },
  {
    id: 'fis-vii-2-zat-perubahannya',
    order: 2,
    grade: 'Kelas VII',
    semester: 'Ganjil',
    subject: 'fisika',
    title: 'Zat dan Perubahannya (Wujud, Massa Jenis & Perubahan Fisika/Kimia)',
    gradeRange: 'Kelas VII · Sem Ganjil',
    estimatedMinutes: 30,
    summary:
      'Menjelaskan susunan partikel zat padat, cair, dan gas, membedakan perubahan fisika dan kimia, serta menghitung dan menerapkan konsep massa jenis dalam kehidupan sehari-hari.',
    coreConcept:
      'Setiap zat memiliki massa jenis khas ($\\rho = m/V$) yang tidak bergantung pada ukuran potongan benda, dan dapat mengalami perubahan fisika (tanpa zat baru) maupun perubahan kimia (terbentuk zat baru).',
    quickPoints: [
      'Padat: partikel sangat rapat & bergetar di tempat; Cair: agak renggang & dapat mengalir; Gas: sangat renggang & mengisi seluruh ruang.',
      'Perubahan fisika hanya mengubah wujud/bentuk (mencair, menguap, melarut); perubahan kimia menghasilkan zat baru (berkarat, membakar, membusuk).',
      'Jika $\\rho_{\\text{benda}} < \\rho_{\\text{cair}}$ benda terapung; jika sama melayang; jika lebih besar tenggelam.',
    ],
    keyFormulas: [
      {
        label: 'Rumus Massa Jenis',
        expression: '\\rho = \\frac{m}{V} \\quad \\Longleftrightarrow \\quad m = \\rho \\cdot V',
        note: 'Konversi baku: $1\\text{ g/cm}^3 = 1.000\\text{ kg/m}^3$.',
      },
      {
        label: 'Massa Jenis Campuran Dua Zat Cair',
        expression: '\\rho_{\\text{camp}} = \\frac{m_1 + m_2}{V_1 + V_2}',
        note: 'Hitung massa total dibagi volume total campuran.',
      },
    ],
    studyTips: [
      'Tanda khas perubahan kimia: timbul gas/gelembung, terbentuk endapan, berubah warna permanen, atau terjadi perubahan suhu reaksi.',
      'Jika sebuah balok besi dipotong menjadi dua bagian sama besar, massa dan volumenya masing-masing menjadi setengah, tetapi massa jenisnya tetap sama!',
      'Samakan selalu satuan gram dengan $\\text{cm}^3$, atau kilogram dengan $\\text{m}^3$ sebelum membagi.',
    ],
    basicConcepts: [
      {
        title: 'Pengukuran Massa & Volume (Kelas VII)',
        level: 'dasar',
        summary: 'Membaca neraca dan gelas ukur sebagai data menghitung massa jenis.',
        linkedTopicId: 'fis-vii-1-sains-pengukuran',
      },
    ],
    advancedConcepts: [
      {
        title: 'Suhu, Kalor & Pemuaian (Kelas VII)',
        level: 'lanjutan',
        summary: 'Perubahan wujud zat disertai penyerapan atau pelepasan kalor laten.',
        linkedTopicId: 'fis-smp-1-pengukuran-kalor',
      },
      {
        title: 'Tekanan Hidrostatis & Archimedes (Kelas IX)',
        level: 'lanjutan',
        summary: 'Menentukan besar gaya angkat fluida memakai massa jenis cairan.',
        linkedTopicId: 'fis-ix-tekanan-zat',
      },
    ],
    simulationId: 'ohm',
    questions: [
      {
        id: 'vii-f2-1',
        topicId: 'fis-vii-2-zat-perubahannya',
        subject: 'fisika',
        subtopic: 'Wujud Zat & Model Partikel',
        difficulty: 'dasar',
        question:
          'Pernyataan yang paling tepat mengenai sifat susunan partikel zat cair dibandingkan zat padat adalah...',
        options: [
          'Partikel zat cair sangat berjauhan dan gaya tariknya sangat lemah sehingga memenuhi seluruh ruang',
          'Partikel zat cair agak renggang dan masih dapat bergeser bebas sehingga bentuknya mengikuti wadah dengan volume tetap',
          'Partikel zat cair terikat kaku pada posisi tetap sehingga bentuk dan volumenya tidak berubah',
          'Partikel zat cair tidak memiliki massa dan tidak dapat dimampatkan sama sekali',
        ],
        correctIndex: 1,
        explanation:
          'Pada zat cair, gaya tarik antarpartikel lebih lemah daripada zat padat sehingga partikel dapat saling menggelincir/mengalir menyesuaikan bentuk wadah, namun jaraknya tetap cukup rapat sehingga volumenya tetap.',
        conceptTip: 'Bentuk mengikuti wadah + volume tetap = ciri khas zat cair; bentuk & volume berubah = ciri khas gas.',
        relatedBasic: 'Sifat wujud benda',
        relatedAdvanced: 'Teori kinetik dan pemuaian',
      },
      {
        id: 'vii-f2-2',
        topicId: 'fis-vii-2-zat-perubahannya',
        subject: 'fisika',
        subtopic: 'Perubahan Fisika dan Kimia',
        difficulty: 'dasar',
        question:
          'Perhatikan peristiwa berikut: (1) Beras digiling menjadi tepung, (2) Besi dibiarkan lembap hingga berkarat, (3) Lilin meleleh saat dipanaskan, (4) Singkong difermentasi menjadi tapai. Kelompok perubahan KIMIA ditunjukkan oleh nomor...',
        options: ['(1) dan (2)', '(1) dan (3)', '(2) dan (4)', '(3) dan (4)'],
        correctIndex: 2,
        explanation:
          'Penggilingan beras hanya mengubah ukuran (fisika) dan lilin meleleh hanya mengubah wujud (fisika). Besi berkarat menghasilkan oksida besi dan fermentasi menghasilkan alkohol/zat baru (kimia).',
        conceptTip: 'Tanyakan: "Apakah terbentuk zat baru yang sifat molekulnya berbeda?" Jika ya, itu perubahan kimia.',
        relatedBasic: 'Identifikasi materi',
        relatedAdvanced: 'Reaksi kalor eksoterm & endoterm',
      },
      {
        id: 'vii-f2-3',
        topicId: 'fis-vii-2-zat-perubahannya',
        subject: 'fisika',
        subtopic: 'Menghitung Massa Jenis Balok',
        difficulty: 'menengah',
        question:
          'Sebuah balok logam berukuran $6\\text{ cm} \\times 5\\text{ cm} \\times 2\\text{ cm}$ memiliki massa $480\\text{ gram}$. Massa jenis logam tersebut dalam satuan SI adalah...',
        formula: 'V = p \\cdot l \\cdot t, \\qquad \\rho = \\frac{m}{V}',
        options: ['$4.000\\text{ kg/m}^3$', '$6.000\\text{ kg/m}^3$', '$8.000\\text{ kg/m}^3$', '$9.600\\text{ kg/m}^3$'],
        correctIndex: 2,
        explanation:
          'Volume balok $= 6 \\times 5 \\times 2 = 60\\text{ cm}^3$. Massa jenis $= \\frac{480}{60} = 8\\text{ g/cm}^3 = 8.000\\text{ kg/m}^3$.',
        conceptTip: 'Hitung dalam $\\text{g/cm}^3$ lebih dahulu supaya angkanya kecil, lalu kali $1.000$ untuk satuan SI.',
        relatedBasic: 'Volume balok',
        relatedAdvanced: 'Identifikasi jenis logam murni',
      },
      {
        id: 'vii-f2-4',
        topicId: 'fis-vii-2-zat-perubahannya',
        subject: 'fisika',
        subtopic: 'Posisi Benda dalam Fluida',
        difficulty: 'menengah',
        question:
          'Sebuah balok plastik bermassa jenis $0{,}9\\text{ g/cm}^3$ dimasukkan bergantian ke dalam wadah berisi minyak goreng ($\\rho = 0{,}8\\text{ g/cm}^3$) dan wadah berisi air murni ($\\rho = 1{,}0\\text{ g/cm}^3$). Kondisi balok tersebut adalah...',
        options: [
          'Terapung di minyak goreng dan terapung di air murni',
          'Tenggelam di minyak goreng dan terapung di air murni',
          'Melayang di minyak goreng dan tenggelam di air murni',
          'Tenggelam di kedua zat cair',
        ],
        correctIndex: 1,
        explanation:
          'Karena $0{,}9 > 0{,}8$, balok lebih rapat daripada minyak sehingga tenggelam. Sebaliknya $0{,}9 < 1{,}0$, sehingga balok lebih ringan/renggang daripada air dan akan terapung di air.',
        conceptTip: 'Benda tenggelam jika massa jenisnya lebih besar dari cairan, dan terapung jika lebih kecil.',
        relatedBasic: 'Perbandingan bilangan desimal',
        relatedAdvanced: 'Hukum Archimedes',
      },
      {
        id: 'vii-f2-5',
        topicId: 'fis-vii-2-zat-perubahannya',
        subject: 'fisika',
        subtopic: 'Massa Jenis Campuran',
        difficulty: 'lanjutan',
        isTka: true,
        question:
          '[Soal TKA] Sebanyak $200\\text{ cm}^3$ cairan A bermassa jenis $0{,}8\\text{ g/cm}^3$ dicampur merata dengan $300\\text{ cm}^3$ air ($\\rho = 1{,}0\\text{ g/cm}^3$). Jika tidak ada penyusutan volume, massa jenis campuran adalah...',
        formula: '\\rho_{\\text{camp}} = \\frac{\\rho_A V_A + \\rho_B V_B}{V_A + V_B}',
        options: ['$0{,}88\\text{ g/cm}^3$', '$0{,}90\\text{ g/cm}^3$', '$0{,}92\\text{ g/cm}^3$', '$0{,}95\\text{ g/cm}^3$'],
        correctIndex: 2,
        explanation:
          'Massa cairan A $= 0{,}8 \\times 200 = 160\\text{ g}$. Massa air $= 1{,}0 \\times 300 = 300\\text{ g}$. Total massa $= 460\\text{ g}$, total volume $= 200 + 300 = 500\\text{ cm}^3$. Jadi $\\rho_{\\text{camp}} = \\frac{460}{500} = 0{,}92\\text{ g/cm}^3$.',
        conceptTip: 'Massa jenis campuran TIDAK boleh dirata-rata biasa; hitung massa masing-masing terlebih dahulu!',
        relatedBasic: 'Rata-rata berbobot',
        relatedAdvanced: 'Tekanan fluida campuran',
      },
    ],
  },
  {
    id: 'fis-vii-bumi-tata-surya',
    order: 5,
    grade: 'Kelas VII',
    semester: 'Genap',
    subject: 'fisika',
    title: 'Keterkaitan Gerak/Gaya, Bumi dan Tata Surya',
    gradeRange: 'Kelas VII · Sem Genap',
    estimatedMinutes: 30,
    summary:
      'Menjelaskan akibat rotasi dan revolusi Bumi, peran gaya gravitasi Matahari dalam mempertahankan orbit planet (Hukum Kepler), pasang surut air laut, serta fenomena gerhana.',
    coreConcept:
      'Planet dan satelit tetap mengorbit stabil karena gaya gravitasi bekerja sebagai gaya tarik pusat (sentripetal) yang terus membelokkan gerak lurus inersia benda langit menjadi lintasan elips.',
    quickPoints: [
      'Rotasi Bumi ($24$ jam): siang–malam, gerak semu harian Matahari, pembelokan angin, dan perbedaan waktu tiap $15^\\circ$ bujur $= 1$ jam.',
      'Revolusi Bumi ($365{,}25$ hari) + sumbu miring $23{,}5^\\circ$: pergantian 4 musim, perubahan lama siang–malam, gerak semu tahunan Matahari.',
      'Pasang purnama (tertinggi) terjadi saat Matahari–Bumi–Bulan segaris (Bulan Baru atau Bulan Purnama).',
    ],
    keyFormulas: [
      {
        label: 'Perbedaan Waktu Bujur Bumi',
        expression: '\\Delta t = \\frac{\\Delta \\text{Bujur}}{15^\\circ} \\text{ jam}',
        note: 'Semakin ke timur waktunya semakin cepat (ditambah); ke barat semakin lambat (dikurangi).',
      },
      {
        label: 'Ketergantungan Gaya Gravitasi pada Jarak',
        expression: 'F \\propto \\frac{m_1 \\cdot m_2}{r^2}',
        note: 'Jika jarak antar benda langit diperkecil menjadi setengahnya, gaya tarik gravitasinya naik $4$ kali lipat!',
      },
    ],
    studyTips: [
      'Bedakan Gerhana Matahari (Bulan berada di tengah: Matahari–Bulan–Bumi saat fase Bulan Baru) dan Gerhana Bulan (Bumi di tengah: Matahari–Bumi–Bulan saat Purnama).',
      'Hukum II Kepler: planet bergerak paling cepat ketika berada paling dekat dengan Matahari (perihelion) dan paling lambat saat terjauh (aphelion).',
      'Pada Hukum III Kepler, makin jauh jarak planet dari Matahari, makin lama periode revolusinya mengelilingi Matahari.',
    ],
    basicConcepts: [
      {
        title: 'Gerak & Hukum Newton (Kelas VII)',
        level: 'dasar',
        summary: 'Interaksi inersia gerak lurus benda dengan gaya tarik pusat (gravitasi).',
        linkedTopicId: 'fis-smp-2-gerak-newton',
      },
    ],
    advancedConcepts: [
      {
        title: 'Listrik Statis & Hukum Coulomb (Kelas IX)',
        level: 'lanjutan',
        summary: 'Memiliki bentuk hukum kuadrat terbalik ($\\propto 1/r^2$) yang identik dengan gravitasi Newton.',
        linkedTopicId: 'fis-ix-listrik-statis',
      },
    ],
    simulationId: 'projectile',
    questions: [
      {
        id: 'vii-bts-1',
        topicId: 'fis-vii-bumi-tata-surya',
        subject: 'fisika',
        subtopic: 'Rotasi vs Revolusi Bumi',
        difficulty: 'dasar',
        question:
          'Fenomena alam di bawah ini yang disebabkan oleh REVOLUSI Bumi mengelilingi Matahari dengan sumbu miring $23{,}5^\\circ$ adalah...',
        options: [
          'Terjadinya pergantian siang dan malam setiap hari',
          'Perbedaan waktu antara wilayah WIB, WITA, dan WIT',
          'Pergantian musim di belahan Bumi utara dan selatan',
          'Gerak semu harian Matahari dari timur ke barat',
        ],
        correctIndex: 2,
        explanation:
          'Pergantian siang-malam, perbedaan waktu bujur, dan gerak semu harian merupakan akibat rotasi Bumi pada porosnya. Pergantian musim terjadi karena revolusi Bumi dengan sumbu rotasi miring $23{,}5^\\circ$.',
        conceptTip: 'Semua gejala harian ($24$ jam) akibat ROTASI; semua gejala tahunan (musim, rasi bintang) akibat REVOLUSI.',
        relatedBasic: 'Gerak melingkar/rotasi',
        relatedAdvanced: 'Geografi iklim global',
      },
      {
        id: 'vii-bts-2',
        topicId: 'fis-vii-bumi-tata-surya',
        subject: 'fisika',
        subtopic: 'Perbedaan Waktu Bujur',
        difficulty: 'dasar',
        question:
          'Kota P berada pada garis bujur $105^\\circ\\text{ BT}$ dan menunjukkan pukul $08.00$. Pada saat bersamaan, Kota Q yang berada pada $135^\\circ\\text{ BT}$ menunjukkan pukul...',
        formula: '\\Delta t = \\frac{\\Delta \\text{Bujur}}{15^\\circ} \\text{ jam}',
        options: ['$06.00$', '$09.00$', '$10.00$', '$11.00$'],
        correctIndex: 2,
        explanation:
          'Selisih bujur $= 135^\\circ - 105^\\circ = 30^\\circ$. Selisih waktu $= \\frac{30^\\circ}{15^\\circ} = 2$ jam. Karena $135^\\circ\\text{ BT}$ lebih di timur, waktunya lebih cepat: $08.00 + 2\\text{ jam} = 10.00$.',
        conceptTip: 'Bumi berotasi $360^\\circ$ dalam $24$ jam sehingga setiap $15^\\circ$ ke timur waktu bertambah $1$ jam.',
        relatedBasic: 'Pembagian bilangan bulat',
        relatedAdvanced: 'Kecepatan sudut rotasi',
      },
      {
        id: 'vii-bts-3',
        topicId: 'fis-vii-bumi-tata-surya',
        subject: 'fisika',
        subtopic: 'Gaya Gravitasi & Orbit Planet',
        difficulty: 'menengah',
        question:
          'Mengapa planet tidak jatuh menabrak Matahari meskipun mendapat gaya gravitasi yang sangat besar ke arah Matahari?',
        options: [
          'Karena di ruang angkasa ada gaya dorong angin yang mengimbangi gravitasi',
          'Karena planet bergerak melaju menyamping (inersia) cukup cepat sehingga tarikan gravitasi hanya membelokkan arahnya membentuk orbit tertutup',
          'Karena gaya tolak magnet Matahari persis sama dengan gravitasinya',
          'Karena gravitasi tidak bekerja pada ruang hampa udara',
        ],
        correctIndex: 1,
        explanation:
          'Sesuai Hukum I & II Newton, planet cenderung bergerak lurus akibat kecepatannya (inersia), sementara gaya gravitasi Matahari tegak lurus membelokkan lintasannya sebagai gaya sentripetal membentuk orbit elips.',
        conceptTip: 'Orbit adalah keseimbangan dinamis antara kecenderungan gerak lurus (kecepatan tangensial) dan tarikan pusat (gravitasi).',
        relatedBasic: 'Hukum I Newton (inersia)',
        relatedAdvanced: 'Gerak melingkar & satelit',
      },
      {
        id: 'vii-bts-4',
        topicId: 'fis-vii-bumi-tata-surya',
        subject: 'fisika',
        subtopic: 'Pasang Surut Air Laut',
        difficulty: 'menengah',
        question:
          'Pasang naik air laut maksimum (pasang purnama / spring tide) terjadi apabila...',
        options: [
          'Matahari, Bumi, dan Bulan membentuk sudut siku-siku $90^\\circ$',
          'Matahari, Bumi, dan Bulan berada pada satu garis lurus saat Bulan Baru atau Purnama',
          'Bumi berada pada titik terjauh dari Matahari saja',
          'Hanya terjadi pada belahan Bumi yang mengalami musim dingin',
        ],
        correctIndex: 1,
        explanation:
          'Saat Matahari–Bumi–Bulan segaris (fase Bulan Baru atau Purnama), gaya tarik gravitasi Bulan dan Matahari saling menguatkan sepanjang sumbu yang sama sehingga terjadi pasang tertinggi.',
        conceptTip: 'Jika posisi membentuk sudut $90^\\circ$ (kuartir pertama/ketiga), tarikan keduanya saling melemahkan (pasang perbani/terendah).',
        relatedBasic: 'Resultan gaya searah',
        relatedAdvanced: 'Superposisi medan gravitasi',
      },
      {
        id: 'vii-bts-5',
        topicId: 'fis-vii-bumi-tata-surya',
        subject: 'fisika',
        subtopic: 'Hukum Kuadrat Terbalik Gravitasi',
        difficulty: 'lanjutan',
        isTka: true,
        question:
          '[Soal TKA] Sebuah satelit bermassa tetap mengalami gaya tarik gravitasi sebesar $F$ saat berada pada jarak $2R$ dari pusat sebuah planet. Jika satelit digeser mendekat ke jarak $R$ dari pusat planet, gaya gravitasi yang dialaminya menjadi...',
        formula: 'F \\propto \\frac{1}{r^2}',
        options: ['$\\frac{1}{4}F$', '$2F$', '$4F$', '$8F$'],
        correctIndex: 2,
        explanation:
          'Gaya gravitasi berbanding terbalik dengan kuadrat jarak: $\\frac{F_2}{F_1} = \\left(\\frac{r_1}{r_2}\\right)^2 = \\left(\\frac{2R}{R}\\right)^2 = 2^2 = 4$. Jadi $F_2 = 4F$.',
        conceptTip: 'Saat jarak diperkecil $\\frac{1}{2}$ kali, gaya tarik membesar $\\left(\\frac{1}{1/2}\\right)^2 = 4$ kali!',
        relatedBasic: 'Perbandingan kuadrat terbalik',
        relatedAdvanced: 'Hukum Coulomb elektrostatis',
      },
    ],
  },
  {
    id: 'fis-viii-gerak-sistem-tubuh',
    order: 7,
    grade: 'Kelas VIII',
    semester: 'Ganjil',
    subject: 'fisika',
    title: 'Gerak & Gaya Lanjutan pada Sistem Tubuh dan Benda',
    gradeRange: 'Kelas VIII · Sem Ganjil',
    estimatedMinutes: 30,
    summary:
      'Menerapkan prinsip pesawat sederhana (tuas jenis I, II, III) pada gerak sendi dan otot tubuh manusia, menganalisis gaya gesek statis vs kinetis, serta sistem dua benda saling bersentuhan.',
    coreConcept:
      'Rangka dan otot manusia bekerja sebagai sistem pengungkit biologis yang mematuhi hukum keseimbangan momen gaya ($w \\cdot l_b = F \\cdot l_k$), sedangkan gaya gesek menentukan kapan benda mulai bergeser.',
    quickPoints: [
      'Tuas pada tubuh: Leher menengadah (Jenis I, tumpu di tengah); Berjinjit (Jenis II, beban di tengah); Lengan menekuk membawa beban (Jenis III, kuasa otot bisep di tengah).',
      'Syarat benda mulai bergerak: gaya dorong harus melebihi gaya gesek statis maksimum ($F > f_{s,\\text{maks}}$). Jika $F < f_{s,\\text{maks}}$, besar gaya gesek sama dengan $F$!',
      'Sistem dua benda bersentuhan: cari percepatan sistem total $a = \\frac{\\Sigma F}{m_1 + m_2}$, lalu hitung gaya dorong/kontak tiap benda.',
    ],
    keyFormulas: [
      {
        label: 'Keseimbangan Gaya Otot & Sendi',
        expression: 'F_{\\text{otot}} \\cdot l_{\\text{kuasa}} = w_{\\text{beban}} \\cdot l_{\\text{beban}}',
        note: 'Pada lengan (Tuas III), $l_k < l_b$ sehingga gaya otot jauh lebih besar daripada beban demi menghasilkan kecepatan gerak lebar!',
      },
      {
        label: 'Sistem Dua Benda Bersentuhan',
        expression: 'a = \\frac{F}{m_1 + m_2}, \\qquad F_{\\text{kontak}} = m_2 \\cdot a',
        note: 'Jika gaya $F$ mendorong $m_1$ lalu $m_1$ mendorong $m_2$, gaya kontak yang dialami $m_2$ cukup sebesar $m_2 \\cdot a$.',
      },
    ],
    studyTips: [
      'Untuk mengklasifikasi tuas pada tubuh manusia, temukan lebih dulu letak SENDI (titik tumpu), OTOT yang menarik (kuasa), dan BERAT benda/tubuh (beban).',
      'Jangan terkecoh soal gaya gesek statis: jika benda MASIH DIAM saat didorong gaya $50\\text{ N}$ meski $f_{s,\\text{maks}} = 70\\text{ N}$, maka gaya gesek yang bekerja saat itu adalah $50\\text{ N}$ (bukan $70\\text{ N}$!).',
    ],
    basicConcepts: [
      {
        title: 'Gerak Lurus & Hukum Newton (Kelas VII)',
        level: 'dasar',
        summary: 'Memahami $\\Sigma F = m \\cdot a$ dan gaya aksi-reaksi.',
        linkedTopicId: 'fis-smp-2-gerak-newton',
      },
      {
        title: 'Usaha, Energi & Pesawat Sederhana (Kelas VIII)',
        level: 'dasar',
        summary: 'Prinsip pengungkit jenis I, II, dan III serta keuntungan mekanis.',
        linkedTopicId: 'fis-smp-3-usaha-pesawat',
      },
    ],
    advancedConcepts: [
      {
        title: 'Tekanan Zat (Kelas IX)',
        level: 'lanjutan',
        summary: 'Menghubungkan gaya otot dan luas bidang sentuh kaki/sendi pada tekanan.',
        linkedTopicId: 'fis-ix-tekanan-zat',
      },
    ],
    simulationId: 'projectile',
    questions: [
      {
        id: 'viii-gst-1',
        topicId: 'fis-viii-gerak-sistem-tubuh',
        subject: 'fisika',
        subtopic: 'Prinsip Tuas pada Lengan Manusia',
        difficulty: 'dasar',
        question:
          'Ketika seseorang menekuk lengan bawahnya untuk mengangkat barbel di telapak tangan, sendi siku berfungsi sebagai titik tumpu, tarikan otot bisep sebagai gaya kuasa, dan barbel sebagai beban. Susunan ini bekerja mengikuti prinsip...',
        options: [
          'Tuas jenis I (titik tumpu di tengah)',
          'Tuas jenis II (beban di tengah)',
          'Tuas jenis III (kuasa di tengah)',
          'Katrol bergerak',
        ],
        correctIndex: 2,
        explanation:
          'Urutan posisi pada lengan adalah: sendi siku (titik tumpu) di pangkal, titik lekat otot bisep (kuasa) di bagian tengah lengan atas-bawah, dan barbel (beban) di ujung telapak tangan. Karena kuasa di tengah, ini merupakan tuas jenis III.',
        conceptTip: 'Ingat T-B-K untuk tengahnya: Jenis I = Tumpu, Jenis II = Beban, Jenis III = Kuasa!',
        relatedBasic: 'Jenis-jenis pesawat sederhana',
        relatedAdvanced: 'Biomekanika otot & rangka',
      },
      {
        id: 'viii-gst-2',
        topicId: 'fis-viii-gerak-sistem-tubuh',
        subject: 'fisika',
        subtopic: 'Perhitungan Gaya Otot Bisep',
        difficulty: 'menengah',
        question:
          'Otot bisep melekat pada tulang lengan berjarak $4\\text{ cm}$ dari sendi siku. Jika seseorang memegang beban seberat $20\\text{ N}$ di telapak tangan yang berjarak $36\\text{ cm}$ dari siku secara mendatar, gaya tarik minimal otot bisep adalah...',
        formula: 'F_{\\text{otot}} \\cdot l_k = w \\cdot l_b',
        options: ['$90\\text{ N}$', '$120\\text{ N}$', '$160\\text{ N}$', '$180\\text{ N}$'],
        correctIndex: 3,
        explanation:
          '$F_{\\text{otot}} \\times 4 = 20 \\times 36 \\implies F_{\\text{otot}} = \\frac{720}{4} = 180\\text{ N}$.',
        conceptTip: 'Karena lengan kuasa otot sangat dekat ke siku, otot menghasilkan gaya $9\\times$ lebih besar agar tangan bisa bergerak jauh dan cepat!',
        relatedBasic: 'Keseimbangan tuas',
        relatedAdvanced: 'Momen gaya (torsi)',
      },
      {
        id: 'viii-gst-3',
        topicId: 'fis-viii-gerak-sistem-tubuh',
        subject: 'fisika',
        subtopic: 'Gaya Gesek Statis pada Benda Diam',
        difficulty: 'menengah',
        question:
          'Sebuah peti berat di lantai memiliki gaya gesek statis maksimum sebesar $80\\text{ N}$. Apabila seorang siswa mendorong peti tersebut dengan gaya mendatar $65\\text{ N}$, kondisi peti dan besar gaya gesek yang bekerja saat itu adalah...',
        options: [
          'Peti diam, gaya gesek bekerja sebesar $80\\text{ N}$',
          'Peti diam, gaya gesek bekerja sebesar $65\\text{ N}$',
          'Peti bergerak dipercepat, gaya gesek $15\\text{ N}$',
          'Peti bergerak beraturan, gaya gesek $65\\text{ N}$',
        ],
        correctIndex: 1,
        explanation:
          'Karena gaya dorong ($65\\text{ N}$) belum melampaui ambang gesek statis maksimum ($80\\text{ N}$), peti tetap DIAM. Menurut Hukum I Newton ($\\Sigma F = 0$), gaya gesek statis yang melawan saat itu tepat sama dengan gaya dorong, yaitu $65\\text{ N}$.',
        conceptTip: 'Gaya gesek statis menyesuaikan diri sama dengan gaya dorong hingga mencapai batas maksimumnya ($80\\text{ N}$).',
        relatedBasic: 'Hukum I Newton',
        relatedAdvanced: 'Koefisien gesek statis & kinetis',
      },
      {
        id: 'viii-gst-4',
        topicId: 'fis-viii-gerak-sistem-tubuh',
        subject: 'fisika',
        subtopic: 'Tuas Jenis II Saat Berjinjit',
        difficulty: 'menengah',
        question:
          'Saat kaki berjinjit, ujung jari menjadi titik tumpu, berat tubuh $500\\text{ N}$ menekan pergelangan sejauh $12\\text{ cm}$ dari jari, dan otot betis menarik tumit sejauh $15\\text{ cm}$ dari jari. Besar gaya tarik otot betis adalah...',
        formula: 'F_{\\text{betis}} \\cdot l_k = w \\cdot l_b',
        options: ['$360\\text{ N}$', '$400\\text{ N}$', '$450\\text{ N}$', '$625\\text{ N}$'],
        correctIndex: 1,
        explanation:
          'Karena tumpu di ujung jari dan beban di tengah, ini tuas jenis II: $F_{\\text{betis}} \\times 15 = 500 \\times 12 \\implies F_{\\text{betis}} = \\frac{6.000}{15} = 400\\text{ N}$.',
        conceptTip: 'Karena lengan kuasa ($15\\text{ cm}$) lebih panjang dari lengan beban ($12\\text{ cm}$), berjinjit memberi keuntungan mekanis $> 1$.',
        relatedBasic: 'Perbandingan berbalik nilai',
        relatedAdvanced: 'Keseimbangan benda tegar',
      },
      {
        id: 'viii-gst-5',
        topicId: 'fis-viii-gerak-sistem-tubuh',
        subject: 'fisika',
        subtopic: 'Sistem Dua Benda Bersentuhan',
        difficulty: 'lanjutan',
        isTka: true,
        question:
          '[Soal TKA] Dua balok A ($4\\text{ kg}$) dan B ($6\\text{ kg}$) diletakkan bersentuhan di lantai licin. Jika gaya mendatar $50\\text{ N}$ mendorong balok A ke arah balok B, besar gaya kontak yang mendorong balok B adalah...',
        formula: 'a = \\frac{F}{m_A + m_B}, \\qquad F_{AB} = m_B \\cdot a',
        options: ['$20\\text{ N}$', '$25\\text{ N}$', '$30\\text{ N}$', '$50\\text{ N}$'],
        correctIndex: 2,
        explanation:
          'Cari percepatan sistem bersama: $a = \\frac{50}{4 + 6} = \\frac{50}{10} = 5\\text{ m/s}^2$. Tinjau balok B yang hanya didorong oleh gaya kontak dari A: $F_{AB} = m_B \\cdot a = 6 \\times 5 = 30\\text{ N}$.',
        conceptTip: 'Selalu hitung percepatan total sistem terlebih dahulu ($F/m_{\\text{total}}$), lalu fokus pada benda paling depan yang hanya menerima gaya kontak.',
        relatedBasic: 'Hukum II & III Newton',
        relatedAdvanced: 'Dinamika sistem benda',
      },
    ],
  },
  {
    id: 'fis-ix-tekanan-zat',
    order: 10,
    grade: 'Kelas IX',
    semester: 'Ganjil',
    subject: 'fisika',
    title: 'Tekanan Zat (Padat, Hidrostatis, Pascal, Archimedes & Gas)',
    gradeRange: 'Kelas IX · Sem Ganjil',
    estimatedMinutes: 35,
    summary:
      'Menghitung tekanan pada zat padat, tekanan hidrostatis fluida diam, menerapkan Hukum Pascal pada dongkrak hidrolik, Hukum Archimedes pada benda terapung/tenggelam, serta tekanan gas.',
    coreConcept:
      'Tekanan adalah gaya tekan per satuan luas bidang sentuh ($P = F/A$). Dalam fluida tertutup tekanan diteruskan sama rata ke segala arah (Pascal), sementara setiap benda tercelup mendapat gaya angkat sebesar berat cairan yang dipindahkan (Archimedes).',
    quickPoints: [
      'Tekanan zat padat $P = \\frac{F}{A}$: makin kecil luas sentuh, makin besar tekanannya.',
      'Tekanan hidrostatis $P_h = \\rho \\cdot g \\cdot h$: $h$ selalu diukur dari PERMUKAAN atas zat cair.',
      'Hukum Archimedes: $\\rho_{\\text{benda}} = \\frac{V_{\\text{celup}}}{V_{\\text{total}}} \\times \\rho_{\\text{cair}}$ untuk benda terapung.',
    ],
    keyFormulas: [
      {
        label: 'Tekanan Padat & Hidrostatis',
        expression: 'P = \\frac{F}{A}, \\qquad P_h = \\rho \\cdot g \\cdot h',
        note: 'Pastikan satuan luas $A$ dalam $\\text{m}^2$ dan kedalaman $h$ dalam $\\text{m}$ untuk hasil Pascal ($\\text{N/m}^2$).',
      },
      {
        label: 'Hukum Pascal & Archimedes',
        expression: '\\frac{F_1}{A_1} = \\frac{F_2}{A_2}, \\qquad F_A = \\rho_{\\text{cair}} \\cdot g \\cdot V_{\\text{celup}} = w_{\\text{udara}} - w_{\\text{air}}',
        note: 'Untuk penampang lingkaran berdiameter $d$, perbandingan luasnya adalah $(d_2/d_1)^2$.',
      },
      {
        label: 'Tekanan Udara & Ketinggian Tempat',
        expression: 'h_{\\text{tempat}} = (76 - P_{\\text{cmHg}}) \\times 100\\text{ m}',
        note: 'Setiap naik $100\\text{ m}$ dari permukaan laut, tekanan udara turun rata-rata $1\\text{ cmHg}$.',
      },
    ],
    studyTips: [
      'Pada soal ikan di dalam akuarium, JANGAN langsung masukkan jarak ikan dari dasar—kurangi dulu tinggi air total dengan jarak ikan dari dasar untuk mendapat kedalaman $h$!',
      'Benda seberat $w$ di udara terasa lebih ringan di dalam air karena ditolong oleh gaya apung $F_A$.',
      'Jika piston hidrolik berdiameter $3$ kali lebih lebar, gaya angkatnya meningkat $3^2 = 9$ kali lipat!',
    ],
    basicConcepts: [
      {
        title: 'Massa Jenis Zat (Kelas VII)',
        level: 'dasar',
        summary: 'Nilai massa jenis cairan dan benda padat sebagai dasar tekanan fluida.',
        linkedTopicId: 'fis-vii-2-zat-perubahannya',
      },
    ],
    advancedConcepts: [
      {
        title: 'Listrik Statis & Hukum Coulomb (Kelas IX)',
        level: 'lanjutan',
        summary: 'Melanjutkan pembahasan gaya dan potensial pada kelistrikan kelas IX.',
        linkedTopicId: 'fis-ix-listrik-statis',
      },
    ],
    simulationId: 'ohm',
    questions: [
      {
        id: 'ix-tek-1',
        topicId: 'fis-ix-tekanan-zat',
        subject: 'fisika',
        subtopic: 'Tekanan Zat Padat',
        difficulty: 'dasar',
        question:
          'Sebuah balok bermassa $12\\text{ kg}$ diletakkan di lantai dengan luas alas sentuh berukuran $0{,}3\\text{ m} \\times 0{,}2\\text{ m}$. Jika $g = 10\\text{ m/s}^2$, tekanan balok pada lantai adalah...',
        formula: 'P = \\frac{m \\cdot g}{A}',
        options: ['$600\\text{ Pa}$', '$1.200\\text{ Pa}$', '$2.000\\text{ Pa}$', '$2.400\\text{ Pa}$'],
        correctIndex: 2,
        explanation:
          'Gaya tekan $F = m \\cdot g = 12 \\times 10 = 120\\text{ N}$. Luas alas $A = 0{,}3 \\times 0{,}2 = 0{,}06\\text{ m}^2$. Tekanan $P = \\frac{120}{0{,}06} = 2.000\\text{ Pa}$.',
        conceptTip: 'Agar menghasilkan tekanan terbesar dari sebuah balok, pilih sisi dengan luas alas paling kecil.',
        relatedBasic: 'Luas persegi panjang',
        relatedAdvanced: 'Tekanan pada mesin hidrolik',
      },
      {
        id: 'ix-tek-2',
        topicId: 'fis-ix-tekanan-zat',
        subject: 'fisika',
        subtopic: 'Tekanan Hidrostatis',
        difficulty: 'dasar',
        question:
          'Seekor ikan berenang $20\\text{ cm}$ di atas dasar akuarium yang tinggi permukaan airnya $80\\text{ cm}$. Jika massa jenis air $1.000\\text{ kg/m}^3$ dan $g = 10\\text{ m/s}^2$, tekanan hidrostatis yang dialami ikan adalah...',
        formula: 'P_h = \\rho \\cdot g \\cdot h',
        options: ['$2.000\\text{ Pa}$', '$6.000\\text{ Pa}$', '$8.000\\text{ Pa}$', '$10.000\\text{ Pa}$'],
        correctIndex: 1,
        explanation:
          'Kedalaman $h$ diukur dari permukaan air: $h = 80 - 20 = 60\\text{ cm} = 0{,}6\\text{ m}$. Maka $P_h = 1.000 \\times 10 \\times 0{,}6 = 6.000\\text{ Pa}$.',
        conceptTip: 'Selalu hitung jarak dari PERMUKAAN AIR ke titik objek, bukan dari dasar wadah.',
        relatedBasic: 'Konversi sentimeter ke meter',
        relatedAdvanced: 'Desain bendungan & kapal selam',
      },
      {
        id: 'ix-tek-3',
        topicId: 'fis-ix-tekanan-zat',
        subject: 'fisika',
        subtopic: 'Hukum Pascal',
        difficulty: 'menengah',
        question:
          'Dongkrak hidrolik memiliki luas penampang pengisap kecil $5\\text{ cm}^2$ dan pengisap besar $250\\text{ cm}^2$. Gaya minimal pada pengisap kecil untuk mengangkat mobil seberat $10.000\\text{ N}$ adalah...',
        formula: '\\frac{F_1}{A_1} = \\frac{F_2}{A_2}',
        options: ['$100\\text{ N}$', '$200\\text{ N}$', '$250\\text{ N}$', '$500\\text{ N}$'],
        correctIndex: 1,
        explanation:
          '$F_1 = \\frac{A_1}{A_2} \\times F_2 = \\frac{5}{250} \\times 10.000 = \\frac{1}{50} \\times 10.000 = 200\\text{ N}$.',
        conceptTip: 'Perhatikan bahwa selama $A_1$ dan $A_2$ bersatuan sama ($\\text{cm}^2$), kamu tidak wajib mengubahnya ke $\\text{m}^2$ karena satuannya saling mencoret!',
        relatedBasic: 'Perbandingan senilai',
        relatedAdvanced: 'Sistem rem hidrolik',
      },
      {
        id: 'ix-tek-4',
        topicId: 'fis-ix-tekanan-zat',
        subject: 'fisika',
        subtopic: 'Hukum Archimedes Benda Terapung',
        difficulty: 'menengah',
        question:
          'Sebuah balok kayu terapung di dalam air ($\\rho_{\\text{air}} = 1.000\\text{ kg/m}^3$) dengan $\\frac{3}{4}$ bagian volumenya tercelup di bawah permukaan air. Massa jenis balok kayu tersebut adalah...',
        formula: '\\rho_{\\text{benda}} = \\frac{V_{\\text{celup}}}{V_{\\text{total}}} \\times \\rho_{\\text{cair}}',
        options: ['$250\\text{ kg/m}^3$', '$500\\text{ kg/m}^3$', '$750\\text{ kg/m}^3$', '$800\\text{ kg/m}^3$'],
        correctIndex: 2,
        explanation:
          'Karena terapung setimbang, berat benda sama dengan gaya apung: $\\rho_{\\text{kayu}} = \\frac{3}{4} \\times 1.000 = 750\\text{ kg/m}^3$.',
        conceptTip: 'Perhatikan apakah soal menyebut bagian yang TERCELUP atau yang MUNCUL di atas permukaan air!',
        relatedBasic: 'Pecahan senilai',
        relatedAdvanced: 'Prinsip kapal laut & hidrometer',
      },
      {
        id: 'ix-tek-5',
        topicId: 'fis-ix-tekanan-zat',
        subject: 'fisika',
        subtopic: 'Tekanan Udara & Ketinggian',
        difficulty: 'lanjutan',
        isTka: true,
        question:
          '[Soal TKA] Barometer raksa di sebuah dataran tinggi terbaca $69\\text{ cmHg}$. Jika tekanan udara di permukaan laut $76\\text{ cmHg}$ dan setiap kenaikan ketinggian $100\\text{ m}$ tekanan berkurang $1\\text{ cmHg}$, ketinggian dataran tersebut dari permukaan laut adalah...',
        formula: 'h = (76 - P_{\\text{cmHg}}) \\times 100\\text{ m}',
        options: ['$500\\text{ m}$', '$690\\text{ m}$', '$700\\text{ m}$', '$760\\text{ m}$'],
        correctIndex: 2,
        explanation:
          'Penurunan tekanan $= 76 - 69 = 7\\text{ cmHg}$. Ketinggian tempat $= 7 \\times 100\\text{ m} = 700\\text{ m}$ di atas permukaan laut.',
        conceptTip: 'Setiap turun $1\\text{ cmHg}$ berarti naik $100\\text{ m}$. Kurangkan $76$ dengan angka barometer lalu kali $100$.',
        relatedBasic: 'Operasi pengurangan',
        relatedAdvanced: 'Hukum Boyle tekanan gas',
      },
    ],
  },
  {
    id: 'fis-ix-listrik-statis',
    order: 11,
    grade: 'Kelas IX',
    semester: 'Ganjil',
    subject: 'fisika',
    title: 'Listrik Statis (Muatan, Hukum Coulomb, Medan & Beda Potensial)',
    gradeRange: 'Kelas IX · Sem Ganjil',
    estimatedMinutes: 30,
    summary:
      'Menjelaskan cara benda bermuatan akibat perpindahan elektron, interaksi tarik-menarik dan tolak-menolak, Hukum Coulomb, kuat medan listrik, serta beda potensial listrik.',
    coreConcept:
      'Benda netral menjadi bermuatan listrik bukan karena proton berpindah, melainkan akibat berpindahnya elektron. Gaya elektrostatis antara dua muatan berbanding lurus dengan hasil kali muatan dan berbanding terbalik dengan kuadrat jaraknya.',
    quickPoints: [
      'Kaca digosok kain sutra $\\to$ elektron pindah ke sutra $\\to$ kaca bermuatan POSITIF ($+$).',
      'Plastik/ebonit digosok kain wol $\\to$ elektron pindah ke plastik $\\to$ plastik bermuatan NEGATIF ($-$).',
      'Hukum Coulomb $F = k\\frac{q_1 q_2}{r^2}$; Kuat medan listrik $E = \\frac{F}{q}$; Beda potensial $V = \\frac{W}{q}$.',
    ],
    keyFormulas: [
      {
        label: 'Gaya Elektrostatis (Hukum Coulomb)',
        expression: 'F = k\\frac{q_1 q_2}{r^2}, \\qquad k = 9 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2',
        note: 'Jika jarak diperbesar $n$ kali, gaya melemah menjadi $\\frac{1}{n^2}$ kali semula.',
      },
      {
        label: 'Medan Listrik & Beda Potensial',
        expression: 'E = \\frac{F}{q} = k\\frac{Q}{r^2}, \\qquad V = \\frac{W}{q}',
        note: 'Beda potensial $1\\text{ Volt}$ berarti usaha $1\\text{ Joule}$ diperlukan untuk memindahkan muatan $1\\text{ Coulomb}$.',
      },
    ],
    studyTips: [
      'Ingat jembatan mudah: "KaSu +" (Kaca–Sutra menjadi Positif) dan "PlaWol -" (Plastik–Wol menjadi Negatif).',
      'Pada soal perbandingan gaya Coulomb jika muatan dan jarak diubah, kamu TIDAK perlu memakai nilai $k = 9\\times 10^9$—cukup bandingkan rasionya: $F\' = \\frac{a \\cdot b}{c^2} F$.',
      'Muatan positif memancarkan arah garis medan listrik keluar, sedangkan muatan negatif mengarah masuk.',
    ],
    basicConcepts: [
      {
        title: 'Bilangan Baku & Pangkat Negatif (Kelas VIII)',
        level: 'dasar',
        summary: 'Menghitung notasi ilmiah seperti $10^9$ dan mikro-coulomb ($1\\,\\mu\\text{C} = 10^{-6}\\text{ C}$).',
        linkedTopicId: 'mtk-viii-1-pangkat-akar',
      },
    ],
    advancedConcepts: [
      {
        title: 'Listrik Dinamis & Rangkaian (Kelas IX)',
        level: 'lanjutan',
        summary: 'Muatan yang mengalir kontinu karena beda potensial menghasilkan arus listrik $I = q/t$.',
        linkedTopicId: 'fis-smp-6-listrik',
      },
    ],
    simulationId: 'ohm',
    questions: [
      {
        id: 'ix-ls-1',
        topicId: 'fis-ix-listrik-statis',
        subject: 'fisika',
        subtopic: 'Pemberian Muatan dengan Menggosok',
        difficulty: 'dasar',
        question:
          'Ketika penggaris plastik netral digosok-gosokkan pada kain wol kering, penggaris menjadi bermuatan negatif karena...',
        options: [
          'Proton berpindah dari penggaris plastik ke kain wol',
          'Proton berpindah dari kain wol ke penggaris plastik',
          'Elektron berpindah dari kain wol ke penggaris plastik',
          'Elektron berpindah dari penggaris plastik ke kain wol',
        ],
        correctIndex: 2,
        explanation:
          'Proton terikat kuat di inti atom sehingga tidak berpindah. Ketika digosok, sebagian elektron dari kain wol berpindah ke penggaris plastik sehingga plastik kelebihan elektron (bermuatan negatif).',
        conceptTip: 'Dalam peristiwa penggosokan listrik statis, yang berpindah SELALU elektron—tidak pernah proton.',
        relatedBasic: 'Struktur atom sederhana',
        relatedAdvanced: 'Prinsip elektroskop & penangkal petir',
      },
      {
        id: 'ix-ls-2',
        topicId: 'fis-ix-listrik-statis',
        subject: 'fisika',
        subtopic: 'Interaksi Antar Muatan',
        difficulty: 'dasar',
        question:
          'Empat benda bermuatan $A, B, C,$ dan $D$ berinteraksi: $A$ menolak $B$, $B$ menarik $C$, dan $C$ menolak $D$. Jika benda $A$ diketahui bermuatan positif, jenis muatan benda $B, C,$ dan $D$ berturut-turut adalah...',
        options: [
          'Positif, Negatif, Negatif',
          'Positif, Positif, Negatif',
          'Negatif, Positif, Negatif',
          'Negatif, Negatif, Positif',
        ],
        correctIndex: 0,
        explanation:
          '$A$ ($+$) menolak $B$ $\\implies$ sejenis, maka $B$ ($+$). $B$ ($+$) menarik $C$ $\\implies$ berlawanan, maka $C$ ($-$). $C$ ($-$) menolak $D$ $\\implies$ sejenis, maka $D$ ($-$).',
        conceptTip: 'Tolak-menolak = tanda muatan SAMA; Tarik-menarik = tanda muatan BERLAWANAN.',
        relatedBasic: 'Sifat kutub listrik',
        relatedAdvanced: 'Medan listrik dua muatan',
      },
      {
        id: 'ix-ls-3',
        topicId: 'fis-ix-listrik-statis',
        subject: 'fisika',
        subtopic: 'Hukum Coulomb & Jarak',
        difficulty: 'menengah',
        question:
          'Dua muatan listrik yang terpisah pada jarak $r$ saling tarik-menarik dengan gaya Coulomb sebesar $36\\text{ N}$. Jika kedua muatan dijauhkan hingga berjarak $3r$, besar gaya tarik-menariknya menjadi...',
        formula: 'F \\propto \\frac{1}{r^2}',
        options: ['$4\\text{ N}$', '$6\\text{ N}$', '$12\\text{ N}$', '$108\\text{ N}$'],
        correctIndex: 0,
        explanation:
          'Jarak menjadi $3$ kali semula, sehingga gaya menjadi $\\frac{1}{3^2} = \\frac{1}{9}$ kali gaya awal: $F\' = \\frac{36}{9} = 4\\text{ N}$.',
        conceptTip: 'Jarak makin jauh berarti gaya makin lemah sesuai kuadrat pengalinya.',
        relatedBasic: 'Bilangan pangkat dua',
        relatedAdvanced: 'Kuat medan listrik',
      },
      {
        id: 'ix-ls-4',
        topicId: 'fis-ix-listrik-statis',
        subject: 'fisika',
        subtopic: 'Beda Potensial Listrik',
        difficulty: 'menengah',
        question:
          'Untuk memindahkan muatan listrik sebesar $4\\text{ Coulomb}$ dari titik $P$ ke titik $Q$ diperlukan usaha sebesar $60\\text{ Joule}$. Beda potensial antara titik $P$ dan $Q$ adalah...',
        formula: 'V = \\frac{W}{q}',
        options: ['$12\\text{ V}$', '$15\\text{ V}$', '$64\\text{ V}$', '$240\\text{ V}$'],
        correctIndex: 1,
        explanation:
          'Beda potensial $V = \\frac{W}{q} = \\frac{60\\text{ J}}{4\\text{ C}} = 15\\text{ Volt}$.',
        conceptTip: 'Satuan Volt sama artinya dengan Joule per Coulomb ($1\\text{ V} = 1\\text{ J/C}$).',
        relatedBasic: 'Pembagian bilangan bulat',
        relatedAdvanced: 'Energi listrik $W = V \\cdot q$',
      },
      {
        id: 'ix-ls-5',
        topicId: 'fis-ix-listrik-statis',
        subject: 'fisika',
        subtopic: 'Perbandingan Hukum Coulomb',
        difficulty: 'lanjutan',
        isTka: true,
        question:
          '[Soal TKA] Dua benda bermuatan menghasilkan gaya Coulomb sebesar $20\\text{ N}$. Jika besar muatan pertama dijadikan $2$ kali semula, muatan kedua dijadikan $3$ kali semula, dan jarak keduanya diperpendek menjadi $\\frac{1}{2}$ kali semula, gaya Coulombnya sekarang menjadi...',
        formula: '\\frac{F_2}{F_1} = \\frac{a \\cdot b}{c^2}',
        options: ['$120\\text{ N}$', '$240\\text{ N}$', '$360\\text{ N}$', '$480\\text{ N}$'],
        correctIndex: 3,
        explanation:
          'Faktor pengali gaya $= \\frac{2 \\times 3}{(1/2)^2} = \\frac{6}{1/4} = 6 \\times 4 = 24$ kali. Gaya baru $= 24 \\times 20 = 480\\text{ N}$.',
        conceptTip: 'Pecahan $\\frac{1}{4}$ di penyebut naik menjadi perkalian $4$ di pembilang.',
        relatedBasic: 'Operasi pecahan bertingkat',
        relatedAdvanced: 'Analisis vektor gaya elektrostatis',
      },
    ],
  },
  {
    id: 'fis-ix-kemagnetan',
    order: 13,
    grade: 'Kelas IX',
    semester: 'Genap',
    subject: 'fisika',
    title: 'Kemagnetan, Induksi Elektromagnetik & Energi Alternatif',
    gradeRange: 'Kelas IX · Sem Genap',
    estimatedMinutes: 35,
    summary:
      'Memahami cara membuat magnet dan menentukan kutubnya, menghitung Gaya Lorentz, menerapkan persamaan transformator (step-up & step-down), prinsip induksi elektromagnetik, serta sumber energi alternatif.',
    coreConcept:
      'Arus listrik yang mengalir di sekitar kawat menimbulkan medan magnet (elektromagnetik), dan sebaliknya perubahan medan magnet di dalam kumparan menghasilkan tegangan listrik (induksi Faraday) yang mendasari kerja generator dan transformator.',
    quickPoints: [
      'Membuat magnet gosokan searah: ujung terakhir yang ditinggalkan magnet penggosok berkutub BERLAWANAN dengan kutub penggosok.',
      'Gaya Lorentz: $F = B \\cdot I \\cdot L$ (arah ditentukan kaidah tangan kanan).',
      'Transformator ideal: $\\frac{V_p}{V_s} = \\frac{N_p}{N_s} = \\frac{I_s}{I_p}$ (tegangan sebanding lilitan, berbalik nilai dengan arus!).',
    ],
    keyFormulas: [
      {
        label: 'Gaya Lorentz Kawat Berarus',
        expression: 'F = B \\cdot I \\cdot L',
        note: '$B$ kuat medan magnet (Tesla), $I$ kuat arus (A), dan $L$ panjang kawat efektif (m).',
      },
      {
        label: 'Persamaan Transformator Ideal',
        expression: '\\frac{V_p}{V_s} = \\frac{N_p}{N_s} = \\frac{I_s}{I_p}',
        note: 'Step-up ($N_s > N_p$): menaikkan tegangan. Step-down ($N_s < N_p$): menurunkan tegangan.',
      },
      {
        label: 'Efisiensi Transformator',
        expression: '\\eta = \\frac{P_s}{P_p} \\times 100\\% = \\frac{V_s \\cdot I_s}{V_p \\cdot I_p} \\times 100\\%',
        note: 'Pada trafo ideal tanpa kehilangan energi panas, efisiensinya bernilai $100\\%$.',
      },
    ],
    studyTips: [
      'Ingat perbedaan trafo: Step-UP berarti $V_s > V_p$ dan $N_s > N_p$; Step-DOWN berarti $V_s < V_p$ dan $N_s < N_p$.',
      'Pada transformator ideal, arus selalu BERBALIK NILAI dengan tegangan: sisi bertegangan rendah selalu dilalui arus lebih besar ($V_p I_p = V_s I_s$).',
      'Tiga cara memperbesar GGL induksi generator: tambah lilitan ($N$), perkuat magnet ($B$), dan percepat putaran magnet.',
    ],
    basicConcepts: [
      {
        title: 'Listrik Dinamis & Hukum Ohm (Kelas IX)',
        level: 'dasar',
        summary: 'Hubungan tegangan, kuat arus, hambatan, dan daya listrik $P = V \\cdot I$.',
        linkedTopicId: 'fis-smp-6-listrik',
      },
    ],
    advancedConcepts: [
      {
        title: 'Energi Terbarukan & Transmisi Daya',
        level: 'lanjutan',
        summary: 'Penerapan PLTS, PLTB, dan jaringan transmisi tegangan tinggi di SMA.',
        linkedTopicId: 'fis-smp-6-listrik',
      },
    ],
    simulationId: 'ohm',
    questions: [
      {
        id: 'ix-mag-1',
        topicId: 'fis-ix-kemagnetan',
        subject: 'fisika',
        subtopic: 'Pembuatan Magnet & Penentuan Kutub',
        difficulty: 'dasar',
        question:
          'Sebatang baja PQ digosok searah berulang kali dari ujung P menuju ujung Q menggunakan kutub UTARA sebuah magnet batang. Kutub magnet yang terbentuk pada ujung P dan ujung Q berturut-turut adalah...',
        options: [
          'P menjadi Selatan, Q menjadi Utara',
          'P menjadi Utara, Q menjadi Selatan',
          'P dan Q keduanya menjadi Utara',
          'Baja tidak dapat menjadi magnet permanen',
        ],
        correctIndex: 1,
        explanation:
          'Saat menggosok dari P ke Q dengan kutub Utara, ujung pertama yang disentuh (P) mengikuti kutub penggosok yaitu UTARA, sedangkan ujung terakhir yang ditinggalkan magnet (Q) memiliki kutub berlawanan yaitu SELATAN.',
        conceptTip: 'Ingat aturan ujung terakhir: ujung paling akhir yang ditinggalkan gosokan selalu BERLAWANAN kutub dengan penggosoknya.',
        relatedBasic: 'Sifat tarik-menarik kutub magnet',
        relatedAdvanced: 'Elektromagnet & solenoide',
      },
      {
        id: 'ix-mag-2',
        topicId: 'fis-ix-kemagnetan',
        subject: 'fisika',
        subtopic: 'Gaya Lorentz',
        difficulty: 'dasar',
        question:
          'Sebuah kawat lurus sepanjang $2\\text{ m}$ dialiri arus listrik $3\\text{ A}$ diletakkan tegak lurus di dalam medan magnet serbasama $0{,}5\\text{ Tesla}$. Besar Gaya Lorentz yang dialami kawat adalah...',
        formula: 'F = B \\cdot I \\cdot L',
        options: ['$1{,}5\\text{ N}$', '$3\\text{ N}$', '$6\\text{ N}$', '$12\\text{ N}$'],
        correctIndex: 1,
        explanation:
          'Substitusi ke rumus Gaya Lorentz: $F = 0{,}5 \\times 3 \\times 2 = 3\\text{ Newton}$.',
        conceptTip: 'Pastikan panjang kawat $L$ selalu dalam satuan meter sebelum dikalikan.',
        relatedBasic: 'Perkalian bilangan desimal',
        relatedAdvanced: 'Prinsip kerja motor listrik',
      },
      {
        id: 'ix-mag-3',
        topicId: 'fis-ix-kemagnetan',
        subject: 'fisika',
        subtopic: 'Transformator Step-Down',
        difficulty: 'menengah',
        question:
          'Sebuah transformator ideal memiliki $1.200$ lilitan primer dan $300$ lilitan sekunder. Jika tegangan masuk primer sebesar $220\\text{ V}$, tegangan keluar sekunder dan jenis trafonya adalah...',
        formula: '\\frac{V_p}{V_s} = \\frac{N_p}{N_s}',
        options: [
          '$55\\text{ V}$, trafo step-down',
          '$55\\text{ V}$, trafo step-up',
          '$880\\text{ V}$, trafo step-up',
          '$110\\text{ V}$, trafo step-down',
        ],
        correctIndex: 0,
        explanation:
          '$V_s = \\frac{N_s}{N_p} \\times V_p = \\frac{300}{1.200} \\times 220 = \\frac{1}{4} \\times 220 = 55\\text{ V}$. Karena tegangan turun dari $220\\text{ V}$ menjadi $55\\text{ V}$, trafonya adalah step-down.',
        conceptTip: 'Tegangan selalu sebanding lurus dengan jumlah lilitannya.',
        relatedBasic: 'Perbandingan senilai',
        relatedAdvanced: 'Efisiensi transformator',
      },
      {
        id: 'ix-mag-4',
        topicId: 'fis-ix-kemagnetan',
        subject: 'fisika',
        subtopic: 'Induksi Faraday & Energi Alternatif',
        difficulty: 'menengah',
        question:
          'Pada pembangkit listrik tenaga bayu (PLTB) maupun tenaga air (PLTA), cara yang tepat untuk memperbesar tegangan induksi yang dihasilkan oleh generator tanpa mengganti sumber gerak angin/air adalah...',
        options: [
          'Mengurangi jumlah lilitan kumparan dan memperkecil magnet',
          'Menambah jumlah lilitan kumparan dan menggunakan magnet yang lebih kuat',
          'Menghentikan gerakan magnet di tengah kumparan agar stabil',
          'Mengganti kawat tembaga dengan isolator plastik',
        ],
        correctIndex: 1,
        explanation:
          'Menurut Hukum Faraday, GGL induksi membesar apabila laju perubahan fluks magnet dipercepat, jumlah lilitan kumparan ditambah, atau medan magnet diperkuat.',
        conceptTip: 'Syarat mutlak timbulnya arus induksi adalah adanya PERUBAHAN medan magnet (magnet/kumparan harus bergerak relatif).',
        relatedBasic: 'Konversi energi mekanik',
        relatedAdvanced: 'Sumber energi terbarukan (PLTS/PLTB)',
      },
      {
        id: 'ix-mag-5',
        topicId: 'fis-ix-kemagnetan',
        subject: 'fisika',
        subtopic: 'Transformator & Beban Hukum Ohm',
        difficulty: 'lanjutan',
        isTka: true,
        question:
          '[Soal TKA] Sebuah transformator ideal dihubungkan pada sumber tegangan primer $220\\text{ V}$ dengan $N_p = 1.000$ lilitan dan $N_s = 250$ lilitan. Kumparan sekunder dihubungkan ke sebuah lampu berhambatan $11\\,\\Omega$. Kuat arus listrik yang mengalir pada kumparan PRIMER adalah...',
        formula: 'V_s = \\frac{N_s}{N_p}V_p, \\quad I_s = \\frac{V_s}{R}, \\quad I_p = \\frac{N_s}{N_p}I_s',
        options: ['$1{,}25\\text{ A}$', '$2{,}5\\text{ A}$', '$5\\text{ A}$', '$20\\text{ A}$'],
        correctIndex: 0,
        explanation:
          'Cari tegangan sekunder: $V_s = \\frac{250}{1.000} \\times 220 = 55\\text{ V}$. Arus di sisi sekunder (melalui lampu $11\\,\\Omega$): $I_s = \\frac{55}{11} = 5\\text{ A}$. Pada trafo ideal, $\\frac{I_p}{I_s} = \\frac{N_s}{N_p} \\implies I_p = \\frac{250}{1.000} \\times 5 = \\frac{1}{4} \\times 5 = 1{,}25\\text{ A}$.',
        conceptTip: 'Ingat terbalik: tegangan lebih tinggi ($V_p = 220\\text{ V}$) selalu berpasangan dengan arus yang lebih kecil ($I_p = 1{,}25\\text{ A}$).',
        relatedBasic: 'Hukum Ohm pada rangkaian',
        relatedAdvanced: 'Transmisi listrik tegangan ekstra tinggi',
      },
    ],
  },
  {
    id: 'fis-viii-6-struktur-bumi',
    order: 8,
    grade: 'Kelas VIII',
    semester: 'Genap',
    subject: 'fisika',
    title: 'Struktur Bumi dan Perkembangannya (Lempeng Tektonik & Gempa)',
    gradeRange: 'Kelas VIII · Sem Genap',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 6',
    estimatedMinutes: 28,
    summary:
      'Mengenal lapisan penyusun Bumi (kerak, mantel, inti luar, inti dalam), teori pergerakan lempeng tektonik (konvergen, divergen, transform), mekanisme gempa bumi, gunung berapi, serta perhitungan jarak episentrum gelombang seismik dan mitigasi bencana.',
    coreConcept:
      'Permukaan Bumi tersusun atas lempeng-lempeng litosfer yang bergerak lambat di atas astenosfer akibat arus konveksi mantel. Tumbukan, pemisahan, atau gesekan lempeng menyimpan energi elastis yang saat dilepaskan memicu gempa bumi dan membentuk jalur gunung berapi.',
    quickPoints: [
      'Lapisan Bumi dari luar ke dalam: Kerak Bumi (litosfer) $\\to$ Mantel (astenosfer) $\\to$ Inti Luar (cair besi-nikel) $\\to$ Inti Dalam (padat sangat panas).',
      'Tiga batas lempeng: Konvergen (saling bertumbukan, memicu subduksi & gempa besar), Divergen (saling menjauh, membentuk punggung samudra), Transform (saling berpapasan/bergeser).',
      'Gelombang seismik: Gelombang Primer ($P$) merambat paling cepat (longitudinal), diikuti Gelombang Sekunder ($S$, transversal) yang tidak dapat menembus inti luar cair.',
    ],
    keyFormulas: [
      {
        label: 'Kecepatan & Jarak Rambat Gelombang Seismik',
        expression: 's = v \\times t',
        note: 'Jika gelombang $P$ bergerak dengan laju $v_P$ dan $S$ dengan laju $v_S$ dari sumber yang sama, selisih waktu tiba $\\Delta t = t_S - t_P$ bergantung pada jarak stasiun.',
      },
      {
        label: 'Rumus Laska (Jarak Episentrum Gempa)',
        expression: '\\Delta = \\left((S - P) - 1\'\\right) \\times 1.000\\text{ km}',
        note: 'Gunakan satuan menit untuk selisih waktu tiba $(S - P)$ dan kurangi $1\\text{ menit}$ sebelum dikalikan $1.000\\text{ km}$.',
      },
      {
        label: 'Kenaikan Energi Magnitudo (Skala Richter / Mw)',
        expression: '\\Delta E \\approx 31{,}6^{\\Delta M} \\;\\text{kali} \\quad (\\Delta M = 1 \\Rightarrow \\approx 32\\times \\text{energi})',
        note: 'Setiap kenaikan $1$ skala magnitudo berarti amplitudo gelombang $10\\times$ lebih besar dan energi dilepaskan sekitar $31{,}6\\times$ lebih kuat.',
      },
    ],
    studyTips: [
      'Bedakan hiposentrum (titik pusat gempa di dalam Bumi) dengan episentrum (titik tepat di permukaan Bumi di atas hiposentrum).',
      'Saat terjadi gempa: lakukan langkah Drop, Cover, Hold On (merunduk, lindungi kepala di bawah meja kokoh, berpegangan) dan jauhi kaca serta tiang listrik.',
      'Indonesia berada di pertemuan tiga lempeng besar (Indo-Australia, Eurasia, Pasifik) dan Cincin Api Pasifik sehingga ilmu kebumian sangat penting untuk kesiapsiagaan.',
    ],
    basicConcepts: [
      {
        title: 'Getaran, Gelombang & Cahaya (Kelas VIII)',
        level: 'dasar',
        summary: 'Memahami gelombang longitudinal (P) dan transversal (S) beserta hubungan $s = v \\cdot t$.',
        linkedTopicId: 'fis-smp-4-tekanan-gelombang',
      },
      {
        title: 'Bumi dan Tata Surya (Kelas VII)',
        level: 'dasar',
        summary: 'Mengenal kedudukan Bumi sebagai planet batuan dengan medan magnet dan gravitasi.',
        linkedTopicId: 'fis-vii-bumi-tata-surya',
      },
    ],
    advancedConcepts: [
      {
        title: 'Tekanan Zat & Kedalaman Bumi (Kelas IX)',
        level: 'lanjutan',
        summary: 'Makin dalam lapisan Bumi, tekanan batuan dan suhu meningkat drastis sehingga inti dalam tetap padat.',
        linkedTopicId: 'fis-ix-tekanan-zat',
      },
    ],
    simulationId: 'trigo_wave',
    questions: [
      {
        id: 'viii-f6-1',
        topicId: 'fis-viii-6-struktur-bumi',
        subject: 'fisika',
        subtopic: 'Lapisan Penyusun Bumi',
        difficulty: 'dasar',
        question:
          'Urutan lapisan penyusun struktur Bumi dari bagian paling luar menuju pusat Bumi yang tepat adalah...',
        options: [
          'Kerak bumi – inti luar – mantel – inti dalam',
          'Kerak bumi – mantel – inti luar – inti dalam',
          'Mantel – kerak bumi – inti dalam – inti luar',
          'Inti dalam – inti luar – mantel – kerak bumi',
        ],
        correctIndex: 1,
        explanation:
          'Dari luar ke dalam, Bumi tersusun atas kerak bumi (paling tipis dan padat), mantel bumi (paling tebal dengan arus konveksi), inti luar (berwujud cair kaya besi dan nikel), serta inti dalam (berwujud padat akibat tekanan sangat tinggi).',
        conceptTip:
          'Ingat urutan sederhana: Kerak (kulit), Mantel (daging tebal), Inti Luar (cair), Inti Dalam (padat di pusat).',
        relatedBasic: 'Wujud zat padat dan cair akibat suhu serta tekanan.',
        relatedAdvanced: 'Arus konveksi panas pendorong gerak lempeng.',
      },
      {
        id: 'viii-f6-2',
        topicId: 'fis-viii-6-struktur-bumi',
        subject: 'fisika',
        subtopic: 'Pergerakan Lempeng Tektonik',
        difficulty: 'dasar',
        question:
          'Deretan gunung berapi aktif di selatan Sumatra, Jawa, hingga Nusa Tenggara serta gempa megathrust terjadi akibat interaksi lempeng Indo-Australia yang menunjam ke bawah lempeng Eurasia. Jenis batas lempeng tersebut adalah...',
        options: [
          'Divergen (saling menjauh)',
          'Transform (saling berpapasan sejajar)',
          'Konvergen (saling bertumbukan / subduksi)',
          'Stasioner (tidak bergerak)',
        ],
        correctIndex: 2,
        explanation:
          'Penunjaman (subduksi) lempeng samudra yang lebih rapat ke bawah lempeng benua terjadi pada batas lempeng konvergen (saling bertumbukan). Gesekan kuat memicu gempa tektonik dan pelelehan batuan membentuk magma gunung berapi.',
        conceptTip:
          'Konvergen = bertumbukan (ingat "kon-ver" mendekat/bertemu); Divergen = berpisah ("di-ver" menjauh); Transform = bergeser menyamping.',
        relatedBasic: 'Gaya tekan dan gesek antar benda padat.',
        relatedAdvanced: 'Mitigasi bencana gempa dan tsunami pesisir.',
      },
      {
        id: 'viii-f6-3',
        topicId: 'fis-viii-6-struktur-bumi',
        subject: 'fisika',
        subtopic: 'Gelombang Seismik P & S',
        difficulty: 'menengah',
        question:
          'Perbedaan utama antara gelombang gempa Primer ($P$) dan gelombang Sekunder ($S$) yang terekam pada seismograf adalah...',
        options: [
          'Gelombang $S$ selalu tiba lebih dulu dan merambat melalui inti luar cair',
          'Gelombang $P$ merambat paling cepat (longitudinal), sedangkan gelombang $S$ lebih lambat (transversal) dan tidak dapat menembus zat cair',
          'Gelombang $P$ hanya merambat di permukaan tanah, sedangkan gelombang $S$ menembus pusat Bumi',
          'Keduanya memiliki kecepatan rambat sama persis di setiap lapisan Bumi',
        ],
        correctIndex: 1,
        explanation:
          'Gelombang Primer ($P$) bersifat longitudinal (mampatan–regangan) sehingga merambat paling cepat dan mampu melewati medium padat maupun cair. Gelombang Sekunder ($S$) bersifat transversal, tiba lebih lambat, dan tertahan oleh inti luar Bumi yang cair.',
        conceptTip:
          'Sifat gelombang $S$ yang terhenti di inti luar menjadi bukti ilmiah bahwa inti luar Bumi berwujud cair.',
        relatedBasic: 'Gelombang longitudinal dan transversal.',
        relatedAdvanced: 'Analisis struktur dalam Bumi melalui tomografi seismik.',
      },
      {
        id: 'viii-f6-4',
        topicId: 'fis-viii-6-struktur-bumi',
        subject: 'fisika',
        subtopic: 'TKA: Jarak Episentrum (Rumus Laska)',
        difficulty: 'menengah',
        isTka: true,
        question:
          '[Soal TKA] Sebuah stasiun BMKG mencatat gelombang Primer ($P$) gempa tiba pada pukul $08.14\\text{.}20$ WIB dan gelombang Sekunder ($S$) tiba pada pukul $08.16\\text{.}50$ WIB. Menggunakan rumus Laska, jarak episentrum gempa dari stasiun tersebut adalah...',
        formula: '\\Delta = \\left((S - P) - 1\'\\right) \\times 1.000\\text{ km}',
        options: ['$1.000\\text{ km}$', '$1.500\\text{ km}$', '$2.500\\text{ km}$', '$500\\text{ km}$'],
        correctIndex: 1,
        explanation:
          'Selisih waktu tiba $S - P = 08.16\\text{.}50 - 08.14\\text{.}20 = 2\\text{ menit } 30\\text{ detik} = 2{,}5\\text{ menit}$. Substitusi ke rumus Laska: $\\Delta = (2{,}5 - 1) \\times 1.000\\text{ km} = 1{,}5 \\times 1.000 = 1.500\\text{ km}$.',
        conceptTip:
          'Hati-hati mengonversi detik ke menit: $30\\text{ detik} = 0{,}5\\text{ menit}$, bukan $0{,}3\\text{ menit}$!',
        relatedBasic: 'Konversi satuan waktu menit dan detik.',
        relatedAdvanced: 'Penentuan titik episentrum dengan triangulasi tiga stasiun.',
      },
      {
        id: 'viii-f6-5',
        topicId: 'fis-viii-6-struktur-bumi',
        subject: 'fisika',
        subtopic: 'TKA: Selisih Waktu Tiba & Skala Gempa',
        difficulty: 'lanjutan',
        isTka: true,
        question:
          '[Soal TKA] Sebuah gempa memancarkan gelombang $P$ berkecepatan $6\\text{ km/s}$ dan gelombang $S$ berkecepatan $3\\text{ km/s}$. Jika stasiun pencatat berada pada jarak $180\\text{ km}$ dari sumber gempa, selisih waktu tiba antara gelombang $P$ dan $S$ adalah...',
        formula: '\\Delta t = \\frac{s}{v_S} - \\frac{s}{v_P}',
        options: ['$20\\text{ s}$', '$30\\text{ s}$', '$45\\text{ s}$', '$60\\text{ s}$'],
        correctIndex: 1,
        explanation:
          'Waktu tempuh gelombang $P$: $t_P = \\frac{180}{6} = 30\\text{ s}$. Waktu tempuh gelombang $S$: $t_S = \\frac{180}{3} = 60\\text{ s}$. Jadi selisih waktu tiba $\\Delta t = 60 - 30 = 30\\text{ s}$.',
        conceptTip:
          'Makin jauh jarak sumber gempa, makin besar jeda waktu antara kedatangan gelombang $P$ dan gelombang $S$.',
        relatedBasic: 'Hubungan jarak, kecepatan, dan waktu ($t = s/v$).',
        relatedAdvanced: 'Sistem peringatan dini gempa bumi (Earthquake Early Warning).',
      },
    ],
  },
];
