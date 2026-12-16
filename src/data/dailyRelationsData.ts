export type DailyRelationCategory =
  | 'Rumah & Dapur'
  | 'Gerak & Olahraga'
  | 'Alam & Cahaya'
  | 'Belanja & Teknik';

export interface SymbolUsedNote {
  symbol: string;
  meaning: string;
  origin: string;
}

export interface DailyLifeRelationItem {
  id: string;
  category: DailyRelationCategory;
  eventTitle: string;
  everydayContext: string;
  questionHook: string;
  mathTopicId: string;
  mathTopicLabel: string;
  mathConcept: string;
  mathFormula: string;
  mathExplanation: string;
  physicsTopicId: string;
  physicsTopicLabel: string;
  physicsConcept: string;
  physicsFormula: string;
  physicsExplanation: string;
  bridgeSteps: [string, string, string];
  symbolsUsed: SymbolUsedNote[];
  narrationScript: string;
}

export const DAILY_RELATION_CATEGORIES: ('Semua' | DailyRelationCategory)[] = [
  'Semua',
  'Rumah & Dapur',
  'Gerak & Olahraga',
  'Alam & Cahaya',
  'Belanja & Teknik',
];

export const DAILY_LIFE_RELATIONS: DailyLifeRelationItem[] = [
  {
    id: 'rel-memasak-air',
    category: 'Rumah & Dapur',
    eventTitle: 'Memasak Air & Membuat Teh Hangat di Dapur',
    everydayContext: 'Saat kita merebus air di panci lalu mencampur air panas dengan air biasa agar hangatnya pas diminum.',
    questionHook: 'Mengapa 2 gelas air butuh waktu lebih lama untuk mendidih daripada 1 gelas, dan bagaimana menakar campuran air hangat?',
    mathTopicId: 'mtk-vii-3-rasio',
    mathTopicLabel: 'Perbandingan & Rasio',
    mathConcept: 'Perbandingan Senilai & Persamaan Linear',
    mathFormula: '\\Delta T = T_{\\text{akhir}} - T_{\\text{awal}}, \\quad Q_1 : Q_2 = m_1 : m_2',
    mathExplanation:
      'Jika massa air ($m$) digandakan menjadi 2 kali lipat, jumlah energi yang dibutuhkan ikut menjadi 2 kali lipat. Saat mencampur air panas dan dingin, kita memakai operasi selisih bilangan dan perbandingan senilai untuk menakar suhunya.',
    physicsTopicId: 'fis-smp-1-pengukuran-kalor',
    physicsTopicLabel: 'Suhu, Kalor & Pemuaian',
    physicsConcept: 'Kalor Perubahan Suhu & Asas Black',
    physicsFormula: 'Q = m \\cdot c \\cdot \\Delta T',
    physicsExplanation:
      'Energi panas (kalor $Q$) berpindah dari api kompor ke air sehingga suhu air naik sebesar $\\Delta T$. Ketika air mendidih dicampur air dingin, kalor yang dilepas air panas sama dengan kalor yang diterima air dingin ($Q_{\\text{lepas}} = Q_{\\text{terima}}$).',
    bridgeSteps: [
      'Di dunia nyata, ibu menuangkan air lebih banyak ke panci ketika membuat teh untuk satu keluarga dibanding untuk satu orang.',
      'Secara Fisika, kalor pemanasan mengikuti $Q = m \\cdot c \\cdot \\Delta T$; artinya energi panas bergantung langsung pada massa air ($m$) dan kenaikan suhunya ($\\Delta T$).',
      'Secara Matematika, hubungan itu adalah perbandingan senilai: jika $m$ menjadi 2 kali lebih banyak, maka $Q$ dan waktu pemanasan juga menjadi sekitar 2 kali lipat.',
    ],
    symbolsUsed: [
      {
        symbol: 'Q',
        meaning: 'Kalor (Energi Panas)',
        origin: 'Dari bahasa Inggris "Quantity of heat" (kuantitas/jumlah panas yang berpindah).',
      },
      {
        symbol: 'm',
        meaning: 'Massa Air',
        origin: 'Dari kata "mass" (jumlah materi zat di dalam panci).',
      },
      {
        symbol: 'ΔT',
        meaning: 'Perubahan Suhu',
        origin: 'Huruf Yunani Delta (Δ) berarti selisih/perubahan, dan T berasal dari "Temperature".',
      },
    ],
    narrationScript:
      'Perhatikan peristiwa merebus air di dapur. Ketika jumlah air digandakan: energi panas dan waktu memasaknya ikut berlipat dua. Dalam Fisika, proses ini mengikuti rumus kalor Q sama dengan m kali c kali delta T. Sementara dalam Matematika: peristiwa ini menunjukkan perbandingan senilai dan selisih suhu. Karena konsep keduanya berjalan bersama, kita bisa menakar campuran air panas dan air dingin dengan sangat tepat.',
  },
  {
    id: 'rel-mengayuh-sepeda',
    category: 'Gerak & Olahraga',
    eventTitle: 'Mengayuh Sepeda & Jarak Tempuh ke Sekolah',
    everydayContext: 'Saat kamu berangkat ke sekolah dengan sepeda, mempercepat kayuhan di jalan lurus, lalu mengerem di persimpangan.',
    questionHook: 'Bagaimana grafik jarak-waktu di buku Matematika menggambarkan kecepatan dan pengereman sepeda dalam Fisika?',
    mathTopicId: 'mtk-viii-garis-lurus',
    mathTopicLabel: 'Persamaan Garis Lurus',
    mathConcept: 'Gradien Kemiringan Garis Lurus',
    mathFormula: 'm_{\\text{gradien}} = \\frac{\\Delta y}{\\Delta x} = \\frac{y_2 - y_1}{x_2 - x_1}',
    mathExplanation:
      'Pada koordinat Kartesius, kemiringan garis ($m$) dihitung dengan membagi perubahan tinggi vertikal ($\\Delta y$) dengan perubahan mendatar ($\\Delta x$). Semakin besar gradiennya, semakin curam garis tersebut.',
    physicsTopicId: 'fis-smp-2-gerak-newton',
    physicsTopicLabel: 'Gerak Lurus & Hukum Newton',
    physicsConcept: 'Kecepatan & Percepatan Sepeda',
    physicsFormula: 'v = \\frac{\\Delta s}{\\Delta t}, \\quad a = \\frac{\\Delta v}{\\Delta t}',
    physicsExplanation:
      'Jika sumbu vertikal adalah jarak ($s$) dan sumbu mendatar adalah waktu ($t$), maka kemiringan grafik jarak terhadap waktu persis sama dengan kecepatan ($v$) sepeda! Saat mengerem, kecepatan turun sehingga terjadi perlambatan ($a$ bernilai negatif).',
    bridgeSteps: [
      'Bayangkan dua pengendara sepeda: Rani mengayuh santai dan Bima mengayuh lebih cepat menuju sekolah yang jaraknya sama.',
      'Jika jarak ($s$) dan waktu ($t$) dicatat tiap menit lalu digambar menjadi grafik Matematika, grafik Bima lebih curam (gradien lebih besar) daripada grafik Rani.',
      'Dalam Fisika, angka kemiringan (gradien) pada grafik $s$-$t$ itu bukanlah angka biasa, melainkan besar kecepatan ($v$) sepeda dalam meter per detik.',
    ],
    symbolsUsed: [
      {
        symbol: 's',
        meaning: 'Jarak / Perpindahan',
        origin: 'Dari bahasa Latin "spatium" (ruang atau panjang lintasan yang ditempuh).',
      },
      {
        symbol: 't',
        meaning: 'Waktu Tempuh',
        origin: 'Dari bahasa Inggris "time" atau Latin "tempus".',
      },
      {
        symbol: 'v',
        meaning: 'Kecepatan',
        origin: 'Dari kata "velocity" (laju gerak benda disertai arahnya).',
      },
    ],
    narrationScript:
      'Saat kamu mengayuh sepeda ke sekolah, jarak dan waktu berjalan beriringan. Dalam Matematika: grafik jarak terhadap waktu membentuk garis lurus dengan kemiringan yang disebut gradien. Dalam Fisika: nilai kemiringan grafik tersebut ternyata sama persis dengan kecepatan sepeda, yaitu v sama dengan delta s dibagi delta t. Artinya, semakin curam garis di grafik Matematika: semakin kencang laju sepedamu.',
  },
  {
    id: 'rel-bayangan-tiang',
    category: 'Alam & Cahaya',
    eventTitle: 'Mengukur Tinggi Tiang Bendera dari Panjang Bayangannya',
    everydayContext: 'Saat matahari bersinar cerah di halaman sekolah, tiang bendera dan tongkat pramuka membentuk bayangan di tanah.',
    questionHook: 'Bagaimana cara mengetahui tinggi tiang bendera atau pohon kelapa tanpa harus memanjatnya?',
    mathTopicId: 'mtk-ix-kesebangunan',
    mathTopicLabel: 'Kesebangunan Segitiga',
    mathConcept: 'Perbandingan Sisi Segitiga Sebangun',
    mathFormula: '\\frac{h_{\\text{tiang}}}{h_{\\text{tongkat}}} = \\frac{b_{\\text{tiang}}}{b_{\\text{tongkat}}}',
    mathExplanation:
      'Dua segitiga siku-siku yang sudut kemiringannya sama pasti sebangun. Akibatnya, perbandingan tinggi benda dan panjang bayangannya selalu tetap sama.',
    physicsTopicId: 'fis-smp-5-cahaya-optik',
    physicsConcept: 'Perambatan Lurus Cahaya Matahari',
    physicsTopicLabel: 'Cahaya & Optik',
    physicsFormula: '\\text{Sinar Matahari Sejajar } \\Rightarrow \\theta_{\\text{datang sama}}',
    physicsExplanation:
      'Karena Matahari sangat jauh dari Bumi, sinar cahaya merambat lurus dan sejajar menuju halaman sekolah. Sinar lurus inilah yang membentuk sudut bayangan yang sama persis antara tongkat pendek dan tiang tinggi.',
    bridgeSteps: [
      'Fisika menjelaskan bahwa cahaya Matahari merambat lurus dalam berkas sejajar, sehingga tiang bendera dan tongkat pramuka menerima sudut sinar yang identik.',
      'Akibat sinar lurus itu, terbentuk dua segitiga siku-siku yang bentuknya sama persis namun ukurannya berbeda.',
      'Matematika lalu menyelesaikan masalah pengukurannya lewat kesebangunan: cukup ukur tinggi tongkat dan panjang kedua bayangan di tanah untuk menghitung tinggi tiang.',
    ],
    symbolsUsed: [
      {
        symbol: 'h',
        meaning: 'Tinggi Tiang / Benda',
        origin: 'Dari bahasa Inggris "height" (ketinggian vertikal dari permukaan tanah).',
      },
      {
        symbol: 'θ',
        meaning: 'Sudut Datang Sinar',
        origin: 'Huruf Yunani Theta (θ) yang lazim dipakai sebagai simbol sudut dalam geometri dan optika.',
      },
    ],
    narrationScript:
      'Pernahkah kamu ingin mengukur tinggi tiang bendera tanpa memanjatnya? Dalam Fisika: cahaya matahari merambat lurus dan sejajar, sehingga sudut bayangan tiang sama persis dengan sudut bayangan tongkat pendek di sebelahnya. Karena sudutnya sama, Matematika memandangnya sebagai dua segitiga yang sebangun. Sehingga tinggi tiang bisa langsung dihitung dengan perbandingan panjang bayangan saja.',
  },
  {
    id: 'rel-charger-listrik',
    category: 'Belanja & Teknik',
    eventTitle: 'Memakai Charger HP & Membayar Tagihan Listrik Rumah',
    everydayContext: 'Saat kita mengecas ponsel 18 Watt atau menyalakan lampu kamar selama beberapa jam setiap malam.',
    questionHook: 'Mengapa tulisan Watt (W) di charger dan jumlah tagihan rupiah PLN di rumah saling berhubungan erat?',
    mathTopicId: 'mtk-sd-0-dasar',
    mathTopicLabel: 'Operasi Hitung & Desimal',
    mathConcept: 'Perkalian Desimal & Aritmetika Biaya',
    mathFormula: '\\text{Biaya} = \\text{kWh} \\times \\text{Tarif per kWh}',
    mathExplanation:
      'Untuk menghitung tagihan listrik bulanan, kita mengubah satuan Watt ke kilowatt (membagi $1.000$), mengalikannya dengan jumlah jam pemakaian, lalu mengalikan dengan tarif rupiah per kWh.',
    physicsTopicId: 'fis-smp-6-listrik',
    physicsTopicLabel: 'Listrik Dinamis & Energi',
    physicsConcept: 'Tegangan, Arus, Daya & Energi Listrik',
    physicsFormula: 'P = V \\cdot I, \\quad W = P \\cdot t',
    physicsExplanation:
      'Pada adaptor charger tertulis tegangan ($V$ dalam Volt) dan kuat arus ($I$ dalam Ampere). Perkalian keduanya menghasilkan daya listrik ($P$ dalam Watt), dan dikalikan lama waktu pemakaian ($t$) menjadi energi listrik ($W$).',
    bridgeSteps: [
      'Lihat kepala charger HP: tertulis misalnya $5\\text{ V}$ dan $2\\text{ A}$. Fisika menghitung dayanya $P = V \\times I = 10\\text{ Watt}$.',
      'Jika alat listrik menyala selama $t$ jam setiap hari selama 30 hari, energi totalnya dihitung dengan $W = P \\times t$.',
      'Matematika mengonversi hasil energi ke kilowatt-jam (kWh) dengan pembagian $1.000$ lalu mengalikannya dengan tarif PLN agar keluarga bisa menghemat tagihan bulanan.',
    ],
    symbolsUsed: [
      {
        symbol: 'V',
        meaning: 'Tegangan Listrik',
        origin: 'Dari "Voltage" untuk menghormati ilmuwan Italia Alessandro Volta.',
      },
      {
        symbol: 'I',
        meaning: 'Kuat Arus Listrik',
        origin: 'Dari istilah Prancis "Intensité du courant" (intensitas aliran muatan) oleh André-Marie Ampère.',
      },
      {
        symbol: 'P',
        meaning: 'Daya Listrik',
        origin: 'Dari bahasa Inggris "Power" (laju energi per detik).',
      },
    ],
    narrationScript:
      'Setiap kali kita mengisi daya ponsel atau menyalakan lampu kamar, Fisika dan Matematika bekerja bersama. Fisika menjelaskan bahwa daya listrik P adalah tegangan V dikalikan arus I, lalu energi listriknya bergantung pada lama pemakaian t. Selanjutnya Matematika berperan menghitung konversi ke kilowatt jam serta mengalikan biayanya dengan tarif per bulan, sehingga kita bisa mengatur pemakaian listrik dengan hemat.',
  },
  {
    id: 'rel-lemparan-basket',
    category: 'Gerak & Olahraga',
    eventTitle: 'Lemparan Bola Basket & Tendangan Bola Melambung',
    everydayContext: 'Saat pemain basket melempar bola menuju ring atau pemain sepak bola menendang bola melengkung ke atas.',
    questionHook: 'Mengapa lintasan bola yang dilempar di udara selalu berbentuk lengkungan simetris dan bukan garis lurus?',
    mathTopicId: 'mtk-ix-3-fungsi-kuadrat',
    mathTopicLabel: 'Fungsi Kuadrat & Parabola',
    mathConcept: 'Kurva Parabola & Titik Puncak Maksimum',
    mathFormula: 'h(t) = a t^2 + b t + c, \\quad t_{\\text{puncak}} = -\\frac{b}{2a}',
    mathExplanation:
      'Persamaan berderajat dua ($t^2$) dengan koefisien $a$ negatif menghasilkan kurva terbuka ke bawah yang memiliki satu titik puncak tertinggi dan simetris kiri-kanan.',
    physicsTopicId: 'fis-smp-2-gerak-newton',
    physicsTopicLabel: 'Gerak & Gaya Gravitasi',
    physicsConcept: 'Gerak Parabola di Bawah Gravitasi Bumi',
    physicsFormula: 'y(t) = v_{0y} t - \\frac{1}{2} g t^2',
    physicsExplanation:
      'Saat bola dilempar ke atas, kecepatan mendatarnya tetap, sedangkan gerak vertikalnya ditarik terus oleh percepatan gravitasi Bumi ($g \\approx 9{,}8\\text{ m/s}^2$) ke bawah sehingga bola naik, berhenti sesaat di puncak, lalu turun.',
    bridgeSteps: [
      'Dalam olahraga, pemain secara naluri mengatur sudut dan kekuatan lemparan agar bola bisa mencapai tinggi ring basket.',
      'Fisika menunjukkan bahwa tarikan gravitasi Bumi memberi suku $-\\frac{1}{2}gt^2$ pada ketinggian bola tiap detik.',
      'Persamaan Fisika tersebut secara tepat merupakan fungsi kuadrat dalam Matematika, dengan koefisien $a = -\\frac{1}{2}g$ dan tinggi maksimum tepat berada di titik puncak parabola.',
    ],
    symbolsUsed: [
      {
        symbol: 'g',
        meaning: 'Percepatan Gravitasi',
        origin: 'Dari kata "gravity" (tarikan massa Bumi pada setiap benda di dekatnya).',
      },
      {
        symbol: 't',
        meaning: 'Waktu Terbang Bola',
        origin: 'Dari kata "time" (lama waktu sejak bola dilepas dari tangan).',
      },
      {
        symbol: 'a, b, c',
        meaning: 'Koefisien Fungsi Kuadrat',
        origin: 'Urutan huruf awal alfabet yang dipakai dalam aljabar untuk membedakan koefisien kuadrat, linear, dan konstanta.',
      },
    ],
    narrationScript:
      'Ketika kamu melempar bola basket menuju ring, lintasannya selalu melengkung indah ke atas lalu turun. Dalam Fisika: tarikan gravitasi Bumi g membuat ketinggian bola berubah mengikuti pangkat dua dari waktu. Di Matematika: bentuk persamaan berderajat dua seperti itu disebut fungsi kuadrat dengan grafik parabola. Titik tertinggi lemparanmu persis merupakan titik puncak grafik parabola.',
  },
  {
    id: 'rel-botol-hidrolik',
    category: 'Belanja & Teknik',
    eventTitle: 'Sedotan Minum, Botol Lubang & Dongkrak Cuci Mobil',
    everydayContext: 'Air dari lubang paling bawah botol memancar paling jauh, dan dongkrak hidrolik kecil sanggup mengangkat mobil berat.',
    questionHook: 'Mengapa tekanan air makin dalam makin besar, dan bagaimana luas penampang kecil bisa melipatgandakan gaya?',
    mathTopicId: 'mtk-vii-3-rasio',
    mathTopicLabel: 'Perbandingan & Luas Lingkaran',
    mathConcept: 'Perbandingan Senilai & Luas Penampang',
    mathFormula: '\\frac{F_1}{A_1} = \\frac{F_2}{A_2} \\Rightarrow F_2 = F_1 \\cdot \\frac{A_2}{A_1}',
    mathExplanation:
      'Jika luas penampang pipa kedua ($A_2$) dibuat 20 kali lebih besar daripada pipa pertama ($A_1$), maka gaya dorongnya ikut terlipat 20 kali lipat menggunakan prinsip perbandingan senilai.',
    physicsTopicId: 'fis-ix-tekanan-zat',
    physicsTopicLabel: 'Tekanan Zat Padat & Cair',
    physicsConcept: 'Tekanan Hidrostatis & Hukum Pascal',
    physicsFormula: 'P = \\frac{F}{A}, \\quad P_h = \\rho \\cdot g \\cdot h',
    physicsExplanation:
      'Tekanan ($P$) adalah gaya ($F$) dibagi luas permukaan ($A$). Pada zat cair tertutup, tekanan diteruskan sama rata ke segala arah (Hukum Pascal), sedangkan pada wadah terbuka, tekanan bertambah seiring kedalaman ($h$).',
    bridgeSteps: [
      'Amati dua ujung pipa hidrolik di tempat cuci mobil: satu ujung sempit untuk ditekan, ujung lainnya sangat lebar di bawah mobil.',
      'Fisika memastikan tekanan di dalam cairan tertutup diteruskan sama besar ($P_1 = P_2$), sehingga $\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$.',
      'Matematika menghitung pengali gayanya dari perbandingan luas lingkaran ($A = \\pi r^2$): jari-jari 4 kali lebih besar menghasilkan luas $4^2 = 16$ kali lipat!',
    ],
    symbolsUsed: [
      {
        symbol: 'P',
        meaning: 'Tekanan',
        origin: 'Dari bahasa Inggris "Pressure" (dorongan gaya tiap satuan luas).',
      },
      {
        symbol: 'F',
        meaning: 'Gaya Dorong',
        origin: 'Dari bahasa Inggris "Force" (tarikan atau dorongan pada benda).',
      },
      {
        symbol: 'A',
        meaning: 'Luas Penampang',
        origin: 'Dari bahasa Inggris "Area" (luas bidang sentuh yang ditekan).',
      },
      {
        symbol: 'ρ',
        meaning: 'Massa Jenis Cairan',
        origin: 'Huruf Yunani Rho (ρ), dibaca "ro", standar internasional untuk kerapatan zat.',
      },
    ],
    narrationScript:
      'Pernah melihat mobil berat terangkat dengan mudah di tempat cuci mobil? Rahasianya ada pada gabungan Fisika dan Matematika. Hukum Pascal dalam Fisika menyatakan tekanan P sama dengan gaya F dibagi luas area A diteruskan sama besar di dalam cairan. Lalu Matematika menggunakan perbandingan luas lingkaran: ketika jari-jari dongkrak diperbesar 4 kali, luasnya menjadi 16 kali lipat sehingga tenaga kecil sanggup mengangkat mobil.',
  },
  {
    id: 'rel-mengangkat-galon',
    category: 'Rumah & Dapur',
    eventTitle: 'Memindahkan Galon Pakai Gerobak Dorong & Katrol Sumur',
    everydayContext: 'Saat membantu orang tua mengangkat benda berat menggunakan papan miring, gerobak sorong, atau timba katrol.',
    questionHook: 'Mengapa papan miring atau tuas yang lebih panjang terasa jauh lebih ringan saat mengangkat beban yang sama?',
    mathTopicId: 'mtk-viii-2-pythagoras',
    mathTopicLabel: 'Teorema Pythagoras & Persamaan',
    mathConcept: 'Panjang Sisi Miring & Perkalian Titik Setimbang',
    mathFormula: 's = \\sqrt{h^2 + d^2}, \\quad F \\cdot s = w \\cdot h',
    mathExplanation:
      'Panjang papan miring ($s$) sebagai sisi miring segitiga siku-siku selalu lebih panjang daripada tinggi bak truk ($h$). Karena $F \\cdot s = w \\cdot h$, memperbesar $s$ akan memperkecil nilai $F$.',
    physicsTopicId: 'fis-smp-3-usaha-pesawat',
    physicsTopicLabel: 'Usaha, Energi & Pesawat Sederhana',
    physicsConcept: 'Keuntungan Mekanis Bidang Miring & Tuas',
    physicsFormula: 'KM = \\frac{w}{F} = \\frac{s}{h}',
    physicsExplanation:
      'Energi atau usaha ($W$) untuk memindahkan beban ke ketinggian $h$ tetap sama, yaitu $w \\cdot h$. Bidang miring memperpanjang jarak tempuh ($s$) agar gaya dorong ($F$) menjadi jauh lebih ringan.',
    bridgeSteps: [
      'Saat menaikkan barang ke teras setinggi $h$, jika diangkat langsung terasa sangat berat.',
      'Matematika lewat Teorema Pythagoras menghitung panjang papan miring ($s = \\sqrt{h^2 + d^2}$), dan membandingkannya dengan tinggi $h$ menjadi rasio $s/h$.',
      'Fisika menunjukkan rasio panjang papan dibagi tinggi itulah Keuntungan Mekanis ($KM$): jika papan 3 kali lebih panjang dari tinggi teras, beban terasa 3 kali lebih ringan!',
    ],
    symbolsUsed: [
      {
        symbol: 'W',
        meaning: 'Usaha Mekanik',
        origin: 'Dari bahasa Inggris "Work" (energi yang disalurkan oleh gaya sepanjang jarak).',
      },
      {
        symbol: 'w',
        meaning: 'Berat Beban',
        origin: 'Huruf kecil w dari kata "weight" (gaya tarik gravitasi pada benda).',
      },
    ],
    narrationScript:
      'Mengapa papan kayu yang miring membuat menaikkan barang berat terasa jauh lebih enteng? Matematika menjelaskan lewat segitiga siku-siku bahwa sisi miring papan s selalu lebih panjang daripada tinggi teras h. Sedangkan Fisika menjelaskan bahwa usaha W untuk menaikkan benda tetap sama: karena lintasannya lebih panjang, gaya dorong yang dibutuhkan langsung mengecil sebanding dengan rasionya.',
  },
  {
    id: 'rel-kilat-guntur',
    category: 'Alam & Cahaya',
    eventTitle: 'Melihat Kilat Lebih Dulu Lalu Mendengar Suara Guntur',
    everydayContext: 'Ketika hujan badai, cahaya kilat langsung terlihat seketika, tetapi suara geledek menyusul beberapa detik kemudian.',
    questionHook: 'Bisakah kita menghitung jarak awan petir hanya dengan menghitung detik antara kilat dan suara guntur?',
    mathTopicId: 'mtk-viii-3-plsv-ptlsv',
    mathTopicLabel: 'Persamaan Linear Satu Variabel',
    mathConcept: 'Rumus Linear Jarak sebagai Fungsi Selisih Detik',
    mathFormula: 's = 340 \\cdot t \\quad (\\text{meter})',
    mathExplanation:
      'Jarak ($s$) adalah fungsi linear sederhana dari satu variabel waktu ($t$). Setiap tambahan 3 detik jeda antara kilat dan guntur setara dengan jarak sekitar $1\\text{ km}$ ($1.020\\text{ m}$).',
    physicsTopicId: 'fis-smp-4-tekanan-gelombang',
    physicsTopicLabel: 'Getaran, Gelombang & Bunyi',
    physicsConcept: 'Perbedaan Cepat Rambat Cahaya vs Bunyi',
    physicsFormula: 'c_{\\text{cahaya}} \\approx 3 \\times 10^8\\text{ m/s}, \\quad v_{\\text{bunyi}} \\approx 340\\text{ m/s}',
    physicsExplanation:
      'Cahaya kilat merambat 300 juta meter per detik sehingga sampai ke mata hampir instan. Sebaliknya, gelombang bunyi guntur merambat di udara sekitar $340\\text{ m/s}$ sehingga datang terlambat sesuai jarak petir.',
    bridgeSteps: [
      'Saat petir menyambar, kilat dan guntur sebenarnya tercipta pada detik yang sama di langit.',
      'Fisika menjelaskan suara tertinggal karena gelombang bunyi merambat di udara sekitar $340\\text{ meter per detik}$, jauh lebih lambat dari cahaya.',
      'Matematika menyederhanakannya jadi perkalian langsung: cukup hitung jeda detik ($t$) setelah kilat terlihat sampai suara terdengar, lalu kalikan $340$ meter (atau bagi $3$ untuk kilometer)!',
    ],
    symbolsUsed: [
      {
        symbol: 'c',
        meaning: 'Cepat Rambat Cahaya',
        origin: 'Dari bahasa Latin "celeritas" yang berarti kecepatan sangat tinggi.',
      },
      {
        symbol: 'λ',
        meaning: 'Panjang Gelombang',
        origin: 'Huruf Yunani Lambda (λ), padanan huruf "L" yang melambangkan "Length" (panjang satu gelombang penuh).',
      },
    ],
    narrationScript:
      'Saat hujan deras, mengapa kita selalu melihat kilat dulu sebelum mendengar guntur? Dalam Fisika: cahaya kilat merambat hampir seketika ke mata kita, sedangkan gelombang bunyi merambat di udara hanya sekitar 340 meter per detik. Dengan persamaan linear sederhana di Matematika: hitung berapa detik jeda sampai suara terdengar, lalu kalikan 340 meter. Jika jedanya 3 detik, berarti lokasi petir berjarak sekitar 1 kilometer darimu.',
  },
  {
    id: 'rel-diskon-suhu-hemat',
    category: 'Belanja & Teknik',
    eventTitle: 'Membandingkan Kemasan Sabun/Minuman di Toko & Diskon',
    everydayContext: 'Saat memilih di minimarket: botol 600 mL seharga Rp6.000 dibanding botol 1.500 mL seharga Rp12.000, atau melihat diskon 20%.',
    questionHook: 'Bagaimana satuan volume Fisika dan rasio Matematika membantu kita jadi pembeli yang paling cermat?',
    mathTopicId: 'mtk-vii-2-bilangan-rasional',
    mathTopicLabel: 'Pecahan, Desimal & Persen',
    mathConcept: 'Harga Satuan Pecahan & Persentase Diskon',
    mathFormula: '\\text{Harga per 100 mL} = \\frac{\\text{Harga Total}}{\\text{Volume (mL)}} \\times 100',
    mathExplanation:
      'Dengan membagi harga total terhadap satuan volume yang disamakan (misalnya per 100 mL) dan menghitung persen potongan harga, kita langsung tahu mana barang yang benar-benar paling hemat.',
    physicsTopicId: 'fis-vii-1-sains-pengukuran',
    physicsTopicLabel: 'Hakikat Sains & Pengukuran',
    physicsConcept: 'Besaran Volume, Massa & Konversi Satuan Baku',
    physicsFormula: '1\\text{ Liter} = 1\\text{ dm}^3 = 1.000\\text{ mL} = 1.000\\text{ cm}^3',
    physicsExplanation:
      'Pengukuran besaran turunan volume dan massa menggunakan satuan baku ($\\text{mL}$, $\\text{L}$, $\\text{gram}$, $\\text{kg}$) membuat isi produk di mana pun bisa diukur adil tanpa menipu mata lewat bentuk kemasan tinggi atau lebar.',
    bridgeSteps: [
      'Di rak toko, kemasan yang botolnya tinggi ramping sering tampak lebih penuh dibanding kemasan yang melebar.',
      'Fisika mengajarkan untuk selalu membaca angka besaran baku pada label (mililiter atau gram) dan menyamakan satuannya (misal $1\\text{ L} = 1.000\\text{ mL}$).',
      'Matematika membagi harga dengan jumlah satuan baku tersebut: Rp6.000 untuk 600 mL berarti Rp1.000 per 100 mL, sedangkan Rp12.000 untuk 1.500 mL hanya Rp800 per 100 mL!',
    ],
    symbolsUsed: [
      {
        symbol: 'V',
        meaning: 'Volume / Isi Ruang',
        origin: 'Dari kata "Volume" (isi ruang tiga dimensi yang ditempati zat cair atau bangun ruang).',
      },
      {
        symbol: 'mL / L',
        meaning: 'Mililiter & Liter',
        origin: 'Awalan "mili-" berasal dari bahasa Latin "mille" (seribu), artinya seperseribu liter.',
      },
    ],
    narrationScript:
      'Saat berbelanja di warung atau minimarket, jangan terkecoh bentuk botol yang tinggi atau lebar. Ilmu pengukuran dalam Fisika mengingatkan kita untuk selalu menyamakan satuan baku isi kemasan, misalnya 1 liter sama dengan 1000 mililiter. Setelah satuannya sama, Matematika membantu membagi harga dengan volumenya untuk menemukan harga per 100 mililiter, sehingga pilihan kita selalu paling cermat dan hemat.',
  },
  {
    id: 'rel-tabung-air-hujan',
    category: 'Rumah & Dapur',
    eventTitle: 'Menghitung Isi Tandon Air Silinder di Atap Rumah',
    everydayContext: 'Mengetahui berapa liter air bersih di tangki tandon berbentuk tabung dan berapa lama cukup dipakai mandi sekeluarga.',
    questionHook: 'Bagaimana rumus volume lingkaran tabung berubah langsung menjadi ukuran liter air dan waktu pompa mengisi tandon?',
    mathTopicId: 'mtk-ix-2-bangun-ruang',
    mathTopicLabel: 'Bangun Ruang Sisi Lengkung',
    mathConcept: 'Volume Tabung & Konversi Desimeter Kubik',
    mathFormula: 'V_{\\text{tabung}} = \\pi \\cdot r^2 \\cdot t',
    mathExplanation:
      'Luas alas lingkaran ($\\pi r^2$) dikalikan tinggi tabung ($t$) menghasilkan volume bangun ruang. Jika ukuran jari-jari dan tinggi dalam meter, dikalikan $1.000$ menjadi liter.',
    physicsTopicId: 'fis-vii-2-zat-perubahannya',
    physicsTopicLabel: 'Zat, Massa Jenis & Debit Air',
    physicsConcept: 'Hubungan Volume, Massa Air & Debit Aliran',
    physicsFormula: 'm = \\rho \\cdot V, \\quad Q_{\\text{debit}} = \\frac{V}{t_{\\text{isi}}}',
    physicsExplanation:
      'Air memiliki massa jenis $\\rho = 1\\text{ kg/liter}$, sehingga $1.000$ liter air di tandon bermassa tepat $1.000\\text{ kg}$ (1 ton)! Debit pompa ($V/t$) menentukan berapa menit tandon terisi penuh.',
    bridgeSteps: [
      'Sebelum memasang tandon di atas dak rumah, tukang harus memastikan penyangga kuat menahan berat air penuh.',
      'Matematika menghitung volume tandon silinder dengan $V = \\pi r^2 t$, misalnya jari-jari $0{,}5\\text{ m}$ dan tinggi $1{,}4\\text{ m}$ memberi sekitar $1.100\\text{ liter}$.',
      'Fisika langsung menerjemahkan $1.100\\text{ liter}$ itu lewat massa jenis air ($1\\text{ kg/L}$) menjadi beban seberat $1.100\\text{ kg}$ ditambah berat tangki, dan membagi volume dengan debit selang untuk tahu lama pengisian.',
    ],
    symbolsUsed: [
      {
        symbol: 'π',
        meaning: 'Konstanta Pi (≈ 3,14 atau 22/7)',
        origin: 'Huruf Yunani Pi (π), huruf awal dari kata "perimetros" (keliling lingkaran).',
      },
      {
        symbol: 'r',
        meaning: 'Jari-jari Lingkaran',
        origin: 'Dari bahasa Latin "radius" (ruji/sinar dari pusat lingkaran ke tepinya).',
      },
    ],
    narrationScript:
      'Pernah melihat tangki tandon air di atap rumah? Sebelum dipasang, kita perlu tahu isi dan berat airnya. Matematika menghitung ruang di dalamnya dengan rumus volume tabung pi kali r kuadrat kali tinggi. Setelah jumlah liternya ketemu, Fisika memakai massa jenis air sebesar 1 kilogram per liter: artinya tangki berkapasitas 1000 liter memiliki berat air tepat 1 ton, yang penting diperhitungkan agar atap tetap aman.',
  },
];
