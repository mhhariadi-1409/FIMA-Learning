import { ConceptVisualId } from '../components/ConceptIllustration';

export interface TopicEnrichment {
  illustrationId: ConceptVisualId;
  illustrationTitle: string;
  intuitionSteps: string[];
  historyEra: string;
  historyStory: string;
  scientistName: string;
  scientistTrivia: string;
  dailyApplications: string[];
}

export const TOPIC_ENRICHMENT: Record<string, TopicEnrichment> = {
  'mtk-sd-0-dasar': {
    illustrationId: 'place_value_stairs',
    illustrationTitle: 'Panduan Visual: Nilai Tempat & Tangga Konversi Basis 10',
    intuitionSteps: [
      'Amati setiap posisi digit: ratusan bernilai 10 kali puluhan, dan puluhan bernilai 10 kali satuan.',
      'Pada tangga satuan panjang/massa, setiap turun 1 anak tangga dikali $10$ (menggeser koma 1 langkah ke kanan).',
      'Saat menghitung operasi campuran, kerjakan tanda kurung dahulu, lalu $\\times / \\div$, baru $+ / -$.',
    ],
    historyEra: 'Sekitar Abad ke-6 hingga ke-9 Masehi',
    historyStory:
      'Sistem nilai tempat desimal berbasis 10 lahir di India kuno lalu disempurnakan dan diperkenalkan ke dunia luas oleh ilmuwan Muslim di Baghdad melalui karya aritmetika yang menggantikan angka Romawi yang sulit dihitung.',
    scientistName: 'Al-Khawarizmi & Aryabhata',
    scientistTrivia:
      'Buku Al-Khawarizmi tentang angka Hindu-Arab diterjemahkan ke bahasa Latin hingga namanya melahirkan kata "Algoritma" yang kini dipakai seluruh komputer di dunia!',
    dailyApplications: [
      'Menghitung uang kembalian, total belanja, serta diskon belanja di pasar atau toko.',
      'Mengubah ukuran bahan kue atau panjang kain dari meter ke sentimeter ($1\\text{ m} = 100\\text{ cm}$).',
      'Membaca waktu jadwal pelajaran, durasi perjalanan, dan pembagian porsi makanan secara adil.',
    ],
  },

  'mtk-vii-1-bilangan-bulat': {
    illustrationId: 'number_line',
    illustrationTitle: 'Panduan Visual: Garis Bilangan Positif, Nol & Negatif',
    intuitionSteps: [
      'Bayangkan nol ($0$) sebagai permukaan air laut atau titik netral pada termometer.',
      'Bergerak ke kanan atau naik berarti bertambah positif ($+$), sedangkan bergerak ke kiri atau menyelam ke bawah berarti negatif ($-$).',
      'Selisih dua posisi selalu dihitung dari nilai yang lebih besar dikurangi yang lebih kecil.',
    ],
    historyEra: 'Abad ke-2 SM (Tiongkok) & Abad ke-7 M (India)',
    historyStory:
      'Pedagang di Tiongkok kuno memakai batang merah untuk modal/keuntungan (positif) dan batang hitam untuk utang (negatif). Matematikawan India Brahmagupta pada tahun 628 M adalah tokoh pertama yang merumuskan aturan operasi bilangan nol dan negatif secara lengkap.',
    scientistName: 'Brahmagupta (598–668 M)',
    scientistTrivia:
      'Dulu Brahmagupta menyebut bilangan positif sebagai "harta" dan bilangan negatif sebagai "utang", agar murid-muridnya langsung paham mengapa utang dikurangi harta bisa tetap bersisa utang.',
    dailyApplications: [
      'Membaca suhu lemari pembeku (misal $-18^\\circ\\text{C}$) serta perbedaan suhu antar kota atau musim.',
      'Menghitung kedalaman penyelam di bawah permukaan laut (misal $-15\\text{ m}$) dibanding ketinggian bukit ($+120\\text{ m}$).',
      'Mencatat saldo rekening, pemasukan, pengeluaran, serta selisih skor pertandingan olahraga.',
    ],
  },

  'mtk-vii-2-bilangan-rasional': {
    illustrationId: 'fraction_bar',
    illustrationTitle: 'Panduan Visual: Pita Pecahan Senilai, Desimal & Persen',
    intuitionSteps: [
      'Perhatikan bahwa sepotong pita $1/2$ sama panjang persis dengan $2$ potong $1/4$ atau $50\\%$ dari pita utuh.',
      'Menjumlahkan pecahan dengan penyebut berbeda ibarat menyatukan potongan kue yang ukurannya harus disamakan dulu (KPK penyebut).',
      'Desimal hanyalah pecahan berpenyebut $10, 100, 1000,\\dots$ yang ditulis praktis menggunakan tanda koma.',
    ],
    historyEra: 'Peradaban Mesir Kuno (~1650 SM) & Eropa Abad ke-16',
    historyStory:
      'Bangsa Mesir Kuno sudah memakai pecahan untuk membagi roti dan mengukur ulang lahan pertanian Sungai Nil setelah banjir tahunan. Penulisan tanda koma desimal modern baru dipopulerkan oleh Simon Stevin dan John Napier sekitar abad ke-16.',
    scientistName: 'Simon Stevin (1548–1620)',
    scientistTrivia:
      'Sebelum Simon Stevin menulis buku kecil "De Thiende" (Persepuluhan), pedagang harus menghitung pecahan rumit secara manual; Stevin yakin sistem desimal akan menyelamatkan dunia dagang!',
    dailyApplications: [
      'Menghitung potongan harga (diskon $25\\%$, $50\\%$) dan pajak PPN saat berbelanja.',
      'Menakar resep masakan seperti $\\frac{3}{4}$ gelas gula atau $0{,}5\\text{ kg}$ tepung.',
      'Membagi hasil panen, warisan, atau porsi kue pizza secara presisi sesuai bagian masing-masing.',
    ],
  },

  'mtk-vii-aljabar': {
    illustrationId: 'algebra_tiles',
    illustrationTitle: 'Panduan Visual: Ubin Aljabar untuk Mengenal Variabel & Suku Sejenis',
    intuitionSteps: [
      'Huruf seperti $x$ mewakili "kotak misteri" yang isinya belum diketahui nilainya.',
      'Ubin $x^2$, batang $x$, dan satuan $1$ berbeda bentuk sehingga hanya ubin sejenis yang boleh dijumlahkan.',
      'Sifat distributif $a(b+c) = ab + ac$ sama seperti membagi satu persegi panjang besar menjadi dua bagian.',
    ],
    historyEra: 'Abad ke-9 Masehi (Baghdad)',
    historyStory:
      'Kata "Aljabar" berasal dari bahasa Arab "Al-Jabr" (penyeimbangan/pemulihan), judul kitab monumental karya Muhammad ibn Musa Al-Khawarizmi sekitar tahun 820 M. Sebelum lambang huruf $x$ dipakai oleh Descartes di abad ke-17, masalah aljabar ditulis dengan kalimat panjang.',
    scientistName: 'Muhammad ibn Musa Al-Khawarizmi',
    scientistTrivia:
      'Al-Khawarizmi menulis kitab Al-Jabr bukan untuk soal ujian, melainkan untuk membantu masyarakat menghitung pembagian warisan, batas tanah, dan perdagangan secara adil.',
    dailyApplications: [
      'Membuat rumus biaya total belanja beberapa barang yang harganya belum diketahui atau berubah-ubah.',
      'Menyusun formula otomatis di Excel/Google Sheets untuk menghitung gaji, nilai rapor, atau laba usaha.',
      'Menjadi bahasa dasar seluruh pemrograman komputer, game fisika, dan kecerdasan buatan.',
    ],
  },

  'mtk-viii-3-plsv-ptlsv': {
    illustrationId: 'balance_scale',
    illustrationTitle: 'Panduan Visual: Timbangan Kesetaraan Dua Lengan (PLSV)',
    intuitionSteps: [
      'Tanda sama dengan ($=$) bekerja seperti lengan timbangan yang harus selalu sejajar kiri dan kanan.',
      'Jika kamu mengambil $3$ satuan dari piringan kiri, ambil juga $3$ satuan dari piringan kanan agar tetap seimbang.',
      'Untuk pertidaksamaan ($<, >$), membalik tanda hanya terjadi ketika kedua ruas dikali atau dibagi bilangan negatif.',
    ],
    historyEra: 'Abad ke-16 (1557)',
    historyStory:
      'Konsep menyeimbangkan dua sisi persamaan sudah dikenal sejak zaman Mesir Kuno (Papirus Rhind), tetapi simbol sama dengan ($=$) baru diciptakan oleh Robert Recorde pada tahun 1557 sebagai dua garis sejajar yang panjangnya persis sama.',
    scientistName: 'Robert Recorde (1512–1558)',
    scientistTrivia:
      'Robert Recorde memilih dua garis sejajar sebagai tanda "$=$" karena menurutnya "tidak ada dua benda di dunia ini yang lebih setara daripada dua garis sejajar yang sama panjang".',
    dailyApplications: [
      'Menentukan jumlah barang maksimal yang bisa dibeli agar total biaya tidak melebihi uang saku (PtLSV).',
      'Menghitung berat bersih suatu kemasan atau nilai ujian minimal yang harus diraih agar lulus KKM.',
      'Mengatur batas kecepatan kendaraan dan batas muatan aman pada lift atau jembatan.',
    ],
  },

  'mtk-vii-3-rasio': {
    illustrationId: 'ratio_scale',
    illustrationTitle: 'Panduan Visual: Peta Berskala & Perbandingan Senilai',
    intuitionSteps: [
      'Skala $1 : 500.000$ berarti setiap $1\\text{ cm}$ di gambar mewakili $500.000\\text{ cm}$ ($5\\text{ km}$) sebenarnya.',
      'Pada perbandingan senilai, jika salah satu besaran menjadi $2\\times$ lipat, pasangannya ikut $2\\times$ lipat.',
      'Pada perbandingan berbalik nilai (misal kecepatan vs waktu), semakin cepat laju kendaraan, waktu tempuhnya justru semakin singkat.',
    ],
    historyEra: 'Yunani Kuno (~300 SM) & Kartografi Maritim',
    historyStory:
      'Teori rasio dan proporsi disusun secara sistematis oleh Eudoxus dan Euclid dalam buku *Elements*. Pada era penjelajahan laut, pembuat peta (kartografer) mengandalkan rasio skala akurat agar kapal tidak tersesat di samudra.',
    scientistName: 'Euclid & Eratosthenes',
    scientistTrivia:
      'Dengan bermodal perbandingan bayangan tongkat dan jarak dua kota di Mesir, Eratosthenes berhasil menghitung keliling Bumi pada tahun 240 SM dengan meleset kurang dari 2%!',
    dailyApplications: [
      'Membaca peta digital (Google Maps), denah rumah arsitek, serta miniatur bangunan.',
      'Menyesuaikan takaran resep masakan saat memasak untuk porsi 2 orang menjadi 10 orang.',
      'Memperkirakan waktu selesai proyek berdasarkan jumlah pekerja atau konsumsi BBM per kilometer.',
    ],
  },

  'mtk-vii-garis-sudut-bangun': {
    illustrationId: 'angle_triangle',
    illustrationTitle: 'Panduan Visual: Garis Sejajar & Bukti Jumlah Sudut Segitiga 180°',
    intuitionSteps: [
      'Sudut yang berada di atas garis lurus selalu berpelurus dan jumlahnya tepat $180^\\circ$.',
      'Dua garis sejajar yang dipotong garis miring menghasilkan sudut sehadap dan dalam berseberangan yang sama besar.',
      'Dari sifat garis sejajar itulah terbukti bahwa ketiga sudut dalam segitiga selalu berjumlah $180^\\circ$.',
    ],
    historyEra: 'Yunani Kuno (~600–300 SM)',
    historyStory:
      'Kata "Geometri" berarti "mengukur bumi". Ilmu tentang garis, sudut, dan bangun datar dikumpulkan oleh Euclid dalam mahakarya *The Elements* yang menjadi buku teks matematika paling berpengaruh selama lebih dari 2.000 tahun.',
    scientistName: 'Euclid dari Alexandria (~300 SM)',
    scientistTrivia:
      'Ketika Raja Ptolemy bertanya apakah ada jalan pintas belajar geometri tanpa kerja keras, Euclid menjawab terkenal: "Tidak ada jalan kerajaan menuju geometri!"',
    dailyApplications: [
      'Merancang rangka atap rumah, jembatan rangka baja berbentuk segitiga yang kokoh, dan sudut kemiringan tangga.',
      'Menghitung luas lantai untuk menentukan kebutuhan jumlah ubin/keramik dan cat dinding.',
      'Navigasi kompas kapal laut dan sudut elevasi panel surya agar menangkap sinar matahari optimal.',
    ],
  },

  'mtk-vii-penyajian-data': {
    illustrationId: 'chart_pie',
    illustrationTitle: 'Panduan Visual: Diagram Batang & Diagram Lingkaran 360°',
    intuitionSteps: [
      'Diagram batang memudahkan perbandingan tinggi-rendah jumlah data antar kategori secara cepat.',
      'Diagram garis cocok memantau perubahan data dari waktu ke waktu (misal suhu atau pertumbuhan tinggi badan).',
      'Diagram lingkaran menunjukkan proporsi bagian terhadap keseluruhan: $100\\%$ setara satu putaran penuh $360^\\circ$.',
    ],
    historyEra: 'Akhir Abad ke-18 hingga Abad ke-19',
    historyStory:
      'Grafik statistik modern seperti diagram batang, garis, dan lingkaran (pie chart) diciptakan oleh insinyur dan ekonom Skotlandia William Playfair pada tahun 1786–1801 agar angka tabel yang membosankan dapat langsung dipahami sekilas.',
    scientistName: 'William Playfair & Florence Nightingale',
    scientistTrivia:
      'Perawat legendaris Florence Nightingale menciptakan diagram lingkaran khusus ("Coxcomb") untuk meyakinkan parlemen Inggris bahwa kebersihan rumah sakit menyelamatkan lebih banyak nyawa prajurit!',
    dailyApplications: [
      'Membaca hasil survei pemilu, grafik perkembangan nilai akademik, dan laporan cuaca harian.',
      'Menampilkan pembagian anggaran belanja keluarga atau alokasi waktu belajar mingguan.',
      'Menyajikan laporan penjualan produk dan tren pertumbuhan penduduk secara visual.',
    ],
  },

  'mtk-viii-1-pangkat-akar': {
    illustrationId: 'exponent_tree',
    illustrationTitle: 'Panduan Visual: Pohon Perkalian Berulang (Pangkat) & Notasi Ilmiah',
    intuitionSteps: [
      'Perpangkatan $a^n$ meringkas perkalian berulang sebanyak $n$ kali (misal $2^3 = 2\\times 2\\times 2 = 8$).',
      'Bentuk akar $\\sqrt{x}$ adalah kebalikan pangkat dua: mencari bilangan yang jika dikuadratkan menjadi $x$.',
      'Notasi ilmiah $a \\times 10^n$ meringkas angka astronomis atau ukuran atom super kecil agar mudah dibaca.',
    ],
    historyEra: 'Abad ke-17 (1637)',
    historyStory:
      'Sebelum abad ke-17, orang menulis $x \\cdot x \\cdot x$ sebagai "x kubik". René Descartes dalam bukunya *La Géométrie* (1637) mempopulerkan penulisan angka kecil di kanan atas ($x^3, x^4$) yang langsung diterima di seluruh dunia.',
    scientistName: 'René Descartes (1596–1650)',
    scientistTrivia:
      'Uniknya, meski Descartes sudah menulis $x^3, x^4$, untuk pangkat dua beliau kadang masih menulis $xx$ karena luas huruf cetak $x^2$ dan $xx$ dianggap hampir sama panjang!',
    dailyApplications: [
      'Mengukur kapasitas memori digital komputer dan ponsel (kilobyte, megabyte, gigabyte berbasis $2^{10}$).',
      'Menghitung pertumbuhan bakteri yang membelah diri setiap jam serta bunga majemuk tabungan.',
      'Menulis jarak antarplanet (jutaan km) atau ukuran virus/bakteri ($10^{-7}\\text{ m}$) dalam sains.',
    ],
  },

  'mtk-viii-pola-barisan': {
    illustrationId: 'pattern_dots',
    illustrationTitle: 'Panduan Visual: Pola Titik Mengungkap Rumus Suku ke-n',
    intuitionSteps: [
      'Susun objek menjadi gambar bertahap ($U_1, U_2, U_3$) lalu amati berapa banyak titik baru yang bertambah.',
      'Jika pertambahannya tetap ($+b$), itulah barisan aritmetika; jika dikali rasio tetap ($\\times r$), itulah barisan geometri.',
      'Dari aturan pertambahan tersebut, kita dapat menemukan rumus umum $U_n$ tanpa menggambar satu per satu.',
    ],
    historyEra: 'Abad ke-13 (1202) & Abad ke-18',
    historyStory:
      'Pola bilangan Fibonacci ($1, 1, 2, 3, 5, 8,\\dots$) diperkenalkan ke Eropa oleh Leonardo dari Pisa lewat teka-teki pertumbuhan kelinci. Sementara rumus jumlah deret aritmetika ditemukan cepat oleh Carl Friedrich Gauss saat masih duduk di bangku sekolah dasar!',
    scientistName: 'Carl Friedrich Gauss & Fibonacci',
    scientistTrivia:
      'Ketika guru SD-nya menyuruh menjumlahkan $1 + 2 + \\dots + 100$ agar kelas tenang, Gauss kecil langsung menjawab $5.050$ dalam hitungan detik dengan memasangkan $(1+100), (2+99),\\dots$!',
    dailyApplications: [
      'Menyusun jumlah kursi bioskop atau stadion yang makin ke belakang makin melebar teratur.',
      'Mengamati pola spiral biji bunga matahari, kelopak bunga, dan susunan sisik buah nanas.',
      'Merencanakan target tabungan mingguan yang nominalnya naik secara konsisten setiap pekan.',
    ],
  },

  'mtk-viii-relasi-fungsi': {
    illustrationId: 'function_machine',
    illustrationTitle: 'Panduan Visual: Mesin Fungsi (Input Domain → Output Range)',
    intuitionSteps: [
      'Anggap fungsi $f(x)$ seperti mesin otomatis: masukkan satu bahan ($x$) melalui corong kiri.',
      'Di dalam mesin, bahan diproses sesuai rumus (misal dikali $2$ lalu ditambah $3$).',
      'Syarat mutlak fungsi: satu input tidak boleh memunculkan dua hasil berbeda secara bersamaan.',
    ],
    historyEra: 'Abad ke-17 hingga ke-18 (1673–1734)',
    historyStory:
      'Istilah "fungsi" pertama kali dicetuskan oleh Gottfried Wilhelm Leibniz pada tahun 1673 untuk menggambarkan ketergantungan satu besaran terhadap besaran lain. Notasi populer $f(x)$ yang kita pakai hingga sekarang diciptakan oleh Leonhard Euler.',
    scientistName: 'Leonhard Euler (1707–1783)',
    scientistTrivia:
      'Leonhard Euler adalah matematikawan paling produktif dalam sejarah; bahkan saat penglihatannya hilang di akhir hayatnya, beliau masih mampu menghitung deret panjang di dalam kepalanya!',
    dailyApplications: [
      'Mesin penjual otomatis (vending machine): setiap kode tombol menghasilkan tepat satu jenis minuman.',
      'Tarif ojek online atau taksi yang otomatis menghitung ongkos ($f(x)$) berdasarkan jarak tempuh ($x$).',
      'Sensor suhu digital yang mengubah tegangan listrik menjadi angka suhu di layar termometer.',
    ],
  },

  'mtk-viii-garis-lurus': {
    illustrationId: 'linear_slope',
    illustrationTitle: 'Panduan Visual: Tangga Gradien Kemiringan ($m = \\Delta y / \\Delta x$)',
    intuitionSteps: [
      'Bayangkan garis lurus sebagai tanjakan jalan atau pegangan tangga pada sumbu koordinat.',
      'Setiap bergerak ke kanan sejauh $\\Delta x$, amati berapa langkah garis naik atau turun sejauh $\\Delta y$.',
      'Perbandingan $m = \\frac{\\Delta y}{\\Delta x}$ bernilai positif jika garis menanjak ke kanan, dan negatif jika menurun.',
    ],
    historyEra: 'Abad ke-17 (1637)',
    historyStory:
      'Penggabungan aljabar dan geometri ke dalam bidang koordinat $(x, y)$ ditemukan oleh René Descartes. Berkat koordinat Kartesius, bentuk garis lurus dapat diterjemahkan menjadi persamaan sederhana $y = mx + c$.',
    scientistName: 'René Descartes & Pierre de Fermat',
    scientistTrivia:
      'Konon Descartes mendapat ide koordinat Kartesius saat berbaring memandangi seekor lalat di langit-langit kamarnya—beliau sadar posisi lalat bisa dinyatakan tepat lewat jarak dari dua dinding tegak lurus!',
    dailyApplications: [
      'Menentukan kemiringan aman ramp kursi roda, atap rumah penadah hujan, dan tanjakan jalan pegunungan.',
      'Menganalisis grafik jarak terhadap waktu atau pertumbuhan berat badan balita di posyandu.',
      'Memperkirakan biaya produksi tetap ($c$) plus biaya per barang ($m$) dalam bisnis.',
    ],
  },

  'mtk-ix-1-spldv': {
    illustrationId: 'spldv_intersection',
    illustrationTitle: 'Panduan Visual: Titik Potong Dua Garis Adalah Solusi $(x, y)$',
    intuitionSteps: [
      'Setiap persamaan linear dua variabel membentuk satu garis lurus pada bidang Kartesius.',
      'Titik di mana kedua garis saling berpotongan adalah nilai $(x, y)$ tunggal yang memenuhi kedua syarat sekaligus.',
      'Metode eliminasi dan substitusi menghitung koordinat titik potong itu secara cepat tanpa menggambar grafik.',
    ],
    historyEra: 'Sekitar 200 SM (Tiongkok) & Abad ke-18 (1750)',
    historyStory:
      'Teks Tiongkok kuno *Sembilan Bab tentang Seni Matematika* (*Jiuzhang Suanshu*) telah memecahkan masalah dua dan tiga variabel dengan metode tabel kotak yang mirip sekali dengan metode eliminasi modern.',
    scientistName: 'Liu Hui & Gabriel Cramer',
    scientistTrivia:
      'Pada masa Dinasti Han, ahli matematika menyusun batang bambu warna-warni di papan hitung untuk mengeliminasi variabel harga beras dan kacang—jauh sebelum simbol aljabar modern ada!',
    dailyApplications: [
      'Menentukan harga satuan dua barang berbeda dari dua struk pembelian paket gabungan di kantin.',
      'Menghitung jumlah tiket dewasa dan anak terjual jika diketahui total tiket dan total pendapatan.',
      'Menentukan komposisi campuran pakan ternak atau nutrisi minuman agar tepat takaran kalorinya.',
    ],
  },

  'mtk-viii-2-pythagoras': {
    illustrationId: 'pythagoras_squares',
    illustrationTitle: 'Panduan Visual: Luas Persegi pada Ketiga Sisi Segitiga Siku-Siku',
    intuitionSteps: [
      'Gambar tiga persegi yang menempel tepat pada ketiga sisi sebuah segitiga siku-siku.',
      'Luas dua persegi kecil pada sisi siku-siku ($a^2 + b^2$) jika digabung persis memenuhi persegi terluas pada sisi miring ($c^2$).',
      'Ingat selalu: sisi miring ($c$) adalah sisi terpanjang yang menghadap langsung sudut siku-siku $90^\\circ$.',
    ],
    historyEra: 'Sekitar 1800 SM (Babilonia) & 530 SM (Yunani)',
    historyStory:
      'Tripel bilangan siku-siku seperti $(3,4,5)$ sudah dipakai tukang batu Mesir dan Babilonia sejak ribuan tahun lalu untuk membuat sudut bangunan tegak lurus. Namun, Pythagoras dan murid-muridnya di Yunani yang membuktikan kebenarannya berlaku umum untuk semua segitiga siku-siku.',
    scientistName: 'Pythagoras dari Samos (~570–495 SM)',
    scientistTrivia:
      'Tukang bangunan zaman dulu memakai tali bersimpul 12 ruas (panjang 3, 4, dan 5 satuan) untuk membentuk sudut siku-siku $90^\\circ$ secara cepat di lapangan tanpa busur derajat!',
    dailyApplications: [
      'Memastikan sudut pondasi dinding rumah dan kusen pintu tegak lurus $90^\\circ$ menggunakan prinsip 3-4-5.',
      'Menghitung jarak tempuh terpendek (garis lurus diagonal) atau panjang tangga yang bersandar aman di dinding.',
      'Menentukan ukuran diagonal layar TV/smartphone (inci) serta jarak antar titik di peta GPS.',
    ],
  },

  'mtk-viii-lingkaran': {
    illustrationId: 'circle_sector',
    illustrationTitle: 'Panduan Visual: Unsur Lingkaran, Juring, Busur & Sudut Pusat',
    intuitionSteps: [
      'Lingkaran penuh memiliki sudut pusat $360^\\circ$; satu potongan pizza disebut juring dan kulit tepinya disebut busur.',
      'Besarnya panjang busur atau luas juring sebanding langsung dengan perbandingan sudut pusat terhadap $360^\\circ$.',
      'Sudut pusat selalu tepat $2\\times$ lebih besar daripada sudut keliling yang menghadap busur yang sama.',
    ],
    historyEra: 'Yunani Kuno (~250 SM) & Abad ke-18',
    historyStory:
      'Nilai konstanta $\\pi$ (perbandingan keliling terhadap diameter) sudah didekati oleh Archimedes memakai segi banyak beraturan hingga 96 sisi! Simbol huruf Yunani $\\pi$ baru dipopulerkan oleh William Jones (1706) dan Leonhard Euler.',
    scientistName: 'Archimedes dari Syracuse (~287–212 SM)',
    scientistTrivia:
      'Archimedes begitu mencintai geometri hingga saat tentara Romawi menyerbu kotanya, konon kata-kata terakhirnya saat menggambar lingkaran di pasir adalah: "Jangan ganggu lingkaran-lingkaranku!"',
    dailyApplications: [
      'Menghitung jarak tempuh sepeda atau mobil dari jumlah putaran roda ($\\text{Keliling} \\times n$).',
      'Menentukan panjang sabuk penggerak mesin/rantai gir serta ukuran kue pie per potongan sudut.',
      'Desain jam dinding, arena balap atletik melingkar, serta lengkungan jembatan dan kubah masjid.',
    ],
  },

  'mtk-viii-bangun-ruang-datar': {
    illustrationId: 'prism_net',
    illustrationTitle: 'Panduan Visual: Jaring-Jaring 2D Membentuk Bangun Ruang 3D',
    intuitionSteps: [
      'Jika kardus kubus atau balok dibuka pada rusuknya, terbentuklah jaring-jaring datar yang menyusun seluruh luas permukaan.',
      'Volume bangun tegak (kubus, balok, prisma) sama seperti menumpuk lembaran luas alas setinggi $t$: $V = L_{\\text{alas}} \\times t$.',
      'Limas yang alas dan tingginya sama dengan prisma memiliki volume tepat $\\frac{1}{3}$ dari prisma tersebut.',
    ],
    historyEra: 'Mesir Kuno (~1850 SM) & Yunani Kuno',
    historyStory:
      'Bangsa Mesir Kuno sudah menemukan rumus akurat volume limas terpancung untuk membangun piramida raksasa. Kajian bangun ruang beraturan kemudian dirangkum indah oleh Euclid dalam bagian akhir *Elements*.',
    scientistName: 'Euclid & Liu Hui',
    scientistTrivia:
      'Hanya ada tepat lima jenis bangun ruang beraturan sempurna di alam semesta (disebut Bangun Platonik: tetrahedron, kubus, oktahedron, dodekahedron, ikosahedron)—bahkan kristal garam dapur alami berbentuk kubus!',
    dailyApplications: [
      'Menghitung kebutuhan kertas kado atau karton kemasan paket agar tidak boros bahan (luas permukaan).',
      'Mengukur daya tampung akuarium, bak mandi, kolam renang, dan kontainer logistik.',
      'Merancang atap rumah limas/prisma dan tenda kemah agar kuat serta hemat kain.',
    ],
  },

  'mtk-viii-statistika': {
    illustrationId: 'stat_boxplot',
    illustrationTitle: 'Panduan Visual: Pemusatan (Mean, Median, Modus) & Jangkauan',
    intuitionSteps: [
      'Langkah pertama paling penting: urutkan data dari nilai terkecil hingga terbesar.',
      'Median adalah data yang berada tepat di tengah, Modus adalah nilai yang paling sering muncul, dan Mean adalah rata-rata seimbang.',
      'Jangkauan (Range) dan Kuartil mengukur seberapa menyebar data dari kelompok terendah sampai tertinggi.',
    ],
    historyEra: 'Abad ke-17 hingga Awal Abad ke-20',
    historyStory:
      'Kata "Statistika" berasal dari bahasa Latin *status* (negara) karena awalnya dipakai mencatat sensus penduduk dan pajak kerajaan. Tokoh seperti John Graunt, Francis Galton, dan Karl Pearson mengembangkan ukuran pemusatan serta penyebaran data modern.',
    scientistName: 'John Graunt & Karl Pearson',
    scientistTrivia:
      'Pada tahun 1662, seorang pedagang kancing di London bernama John Graunt meneliti catatan kematian mingguan gereja dan secara tidak sengaja melahirkan ilmu statistika dan demografi modern!',
    dailyApplications: [
      'Menghitung nilai rata-rata rapor (Mean) dan memantau nilai tengah kelas (Median) agar adil melihat sebaran nilai.',
      'Menentukan ukuran sepatu atau seragam yang paling laku diproduksi toko menggunakan Modus.',
      'Mengevaluasi konsistensi performa atlet atau kestabilan suhu cuaca harian.',
    ],
  },

  'mtk-ix-3-fungsi-kuadrat': {
    illustrationId: 'parabola_vertex',
    illustrationTitle: 'Panduan Visual: Kurva Parabola, Akar & Titik Puncak Simetris',
    intuitionSteps: [
      'Jika pangkat tertinggi variabel adalah $x^2$, grafiknya tidak lagi lurus melainkan melengkung simetris membentuk parabola.',
      'Nilai $a > 0$ membuka kurva ke atas (lembah minimum), sedangkan $a < 0$ membuka kurva ke bawah (bukit maksimum).',
      'Sumbu simetri $x_p = -\\frac{b}{2a}$ membelah parabola menjadi dua sisi cerminan yang persis sama.',
    ],
    historyEra: 'Abad ke-9 hingga ke-17',
    historyStory:
      'Persamaan kuadrat sudah diselesaikan secara geometris oleh Al-Khawarizmi ("melengkapkan kuadrat" harfiah di atas gambar persegi!) dan dihubungkan dengan lintasan proyektil melengkung oleh Galileo Galilei pada awal abad ke-17.',
    scientistName: 'Al-Khawarizmi & John Napier (Logaritma)',
    scientistTrivia:
      'Sementara itu, John Napier menciptakan logaritma ($^a\\log b$) agar astronom abad ke-17 bisa mengubah perkalian angka jutaan yang butuh berhari-hari menjadi penjumlahan singkat dalam hitungan menit!',
    dailyApplications: [
      'Menentukan tinggi maksimum lintasan bola yang ditendang atau semburan air mancur.',
      'Merancang antena parabola satelit dan reflektor lampu senter agar sinar fokus ke satu titik.',
      'Menghitung keuntungan maksimum usaha ketika kenaikan harga mulai menurunkan jumlah pembeli.',
    ],
  },

  'mtk-ix-transformasi': {
    illustrationId: 'transform_grid',
    illustrationTitle: 'Panduan Visual: Translasi, Refleksi, Rotasi & Dilatasi Koordinat',
    intuitionSteps: [
      'Translasi hanya menggeser posisi titik sejauh $(a, b)$ tanpa memutar atau mengubah ukuran.',
      'Refleksi mencerminkan objek terhadap garis cermin sehingga jarak objek ke cermin sama dengan jarak bayangannya.',
      'Rotasi memutar bangun mengelilingi titik pusat, sedangkan Dilatasi memperbesar atau memperkecil skala bangun.',
    ],
    historyEra: 'Abad ke-19 (1872 – Program Erlangen)',
    historyStory:
      'Pada tahun 1872, matematikawan Jerman Felix Klein menyatukan berbagai cabang geometri melalui konsep "Grup Transformasi": mempelajari sifat apa saja yang tetap awet saat sebuah bangun digeser, dicerminkan, diputar, atau diperbesar.',
    scientistName: 'Felix Klein (1849–1925)',
    scientistTrivia:
      'Semua efek kamera filter wajah, animasi film 3D Pixar, hingga gerakan karakter di video game modern mengandalkan matriks transformasi geometri jutaan kali setiap detik!',
    dailyApplications: [
      'Membuat motif simetris batik nusantara, tenun ikat, dan ornamen geometris arsitektur.',
      'Mengatur tata letak, memperbesar (zoom/dilatasi), dan memutar foto di aplikasi edit gambar.',
      'Pemrograman grafik game 2D/3D saat karakter melompat, berbalik arah, atau berputar.',
    ],
  },

  'mtk-ix-kesebangunan': {
    illustrationId: 'similar_triangles',
    illustrationTitle: 'Panduan Visual: Dua Bangun Sebangun Bersudut Sama & Sisi Sebanding',
    intuitionSteps: [
      'Dua bangun disebut sebangun (~) bila bentuknya sama persis (sudut-sudut bersesuaian sama besar) walau ukurannya berbeda.',
      'Semua pasang sisi yang bersesuaian memiliki rasio perbandingan yang konstan.',
      'Jika bentuk dan ukurannya sama persis (rasio $1:1$), barulah disebut kongruen ($\\cong$).',
    ],
    historyEra: 'Sekitar 600 SM (Mesir & Yunani Kuno)',
    historyStory:
      'Thales dari Miletus mengejutkan para pendeta Mesir saat ia mengukur tinggi Piramida Agung Khufu tanpa memanjatnya sedikit pun—ia cukup menunggu bayangan tongkatnya sama panjang dengan tinggi tongkat, lalu mengukur bayangan piramida dengan prinsip kesebangunan segitiga!',
    scientistName: 'Thales dari Miletus (~624–546 SM)',
    scientistTrivia:
      'Selain mengukur piramida dengan bayangan, Thales juga memakai kesebangunan segitiga untuk memperkirakan jarak kapal bajak laut yang masih berada jauh di tengah lautan!',
    dailyApplications: [
      'Mengukur tinggi tiang bendera, pohon, atau gedung bertingkat hanya bermodal panjang bayangan di tanah.',
      'Mencetak foto ukuran pasfoto $3\\times 4$ menjadi poster $30\\times 40$ tanpa membuat gambar gepeng.',
      'Membuat maket bangunan berskala yang akurat oleh arsitek dan insinyur sipil.',
    ],
  },

  'mtk-ix-2-bangun-ruang': {
    illustrationId: 'cylinder_cone_sphere',
    illustrationTitle: 'Panduan Visual: Perbandingan Volume Kerucut, Bola & Tabung (1 : 2 : 3)',
    intuitionSteps: [
      'Tabung mirip prisma beralas lingkaran, sehingga volumenya adalah luas alas kali tinggi: $\\pi r^2 t$.',
      'Jika kerucut dan tabung berjari-jari serta bertinggi sama ($t=2r$), isi 1 tabung butuh tepat $3\\times$ tuangan kerucut ($V=\\frac{1}{3}\\pi r^2 t$).',
      'Bola yang pas masuk di dalam tabung tersebut memiliki volume tepat $\\frac{2}{3}$ dari volume tabung ($\\frac{4}{3}\\pi r^3$).',
    ],
    historyEra: 'Sekitar 225 SM (Yunani Kuno)',
    historyStory:
      'Penemuan bahwa perbandingan volume kerucut : bola : tabung berjari-jari sama adalah $1 : 2 : 3$ merupakan pencapaian paling dibanggakan oleh Archimedes. Sesuai wasiatnya, gambar bola di dalam tabung diukir langsung di atas batu nisannya!',
    scientistName: 'Archimedes dari Syracuse',
    scientistTrivia:
      'Berabad-abad setelah kematian Archimedes, negarawan Romawi Cicero berhasil menemukan kembali makam Archimedes yang tertutup semak belukar berkat ukiran bola di dalam silinder pada batu nisannya.',
    dailyApplications: [
      'Menghitung volume tandon/tangki air silinder, kaleng minuman, serta kebutuhan pelat logam pembuat drum.',
      'Menghitung luas bahan pembuat topi ulang tahun/nasi tumpeng (kerucut) serta ukuran bola olahraga.',
      'Merancang kubah setengah bola dan menara tangki penampungan bahan bakar.',
    ],
  },

  'mtk-smp-6-statistika-peluang': {
    illustrationId: 'dice_sample',
    illustrationTitle: 'Panduan Visual: Ruang Sampel & Peluang Teoretis Kejadian',
    intuitionSteps: [
      'Daftarkan seluruh hasil yang mungkin terjadi pada satu percobaan sebagai Ruang Sampel $S$.',
      'Hitung berapa banyak hasil yang diinginkan sebagai $n(A)$, lalu bagi dengan total kemungkinan $n(S)$.',
      'Jika suatu peristiwa memiliki peluang $P(A)$, peluang peristiwa itu tidak terjadi adalah $1 - P(A)$.',
    ],
    historyEra: 'Pertengahan Abad ke-17 (1654)',
    historyStory:
      'Teori peluang modern lahir dari surat-menyurat antara Blaise Pascal dan Pierre de Fermat pada tahun 1654. Mereka memecahkan teka-teki seorang bangsawan Prancis tentang cara membagi taruhan secara adil bila permainan dadu harus dihentikan di tengah jalan.',
    scientistName: 'Blaise Pascal & Pierre de Fermat',
    scientistTrivia:
      'Dari korespondensi singkat soal dadu tersebut, lahirlah ilmu peluang yang kini menjadi tulang punggung ramalan cuaca, asuransi, genetika kedokteran, hingga kecerdasan buatan!',
    dailyApplications: [
      'Menilai peluang prakiraan hujan BMKG (misal peluang hujan $70\\%$) sebelum merencanakan acara luar ruang.',
      'Menghitung harapan menang pada undian, permainan papan (board game), dan strategi olahraga.',
      'Memilih sampel acak yang mewakili populasi saat melakukan survei kualitas produk atau penelitian sekolah.',
    ],
  },

  'fis-vii-1-sains-pengukuran': {
    illustrationId: 'caliper_measurement',
    illustrationTitle: 'Panduan Visual: Skala Utama & Skala Nonius Jangka Sorong',
    intuitionSteps: [
      'Pengukuran sains selalu membandingkan besaran benda dengan satuan baku SI ($\\text{m, kg, s, K, A, mol, cd}$).',
      'Pada jangka sorong: baca Skala Utama tepat di sebelah kiri angka $0$ skala nonius.',
      'Cari satu garis Skala Nonius yang paling lurus berimpit dengan garis atasnya, kalikan $0{,}01\\text{ cm}$, lalu jumlahkan.',
    ],
    historyEra: 'Abad ke-17 (1631) & Sistem Metrik Prancis (1795)',
    historyStory:
      'Dulu setiap negara memakai jengkal atau kaki raja sebagai satuan panjang sehingga perdagangan kacau. Setelah Revolusi Prancis (1795), lahirlah Sistem Metrik yang seragam hingga ditetapkan sebagai Satuan Internasional (SI). Sementara skala presisi nonius/vernier ditemukan oleh Pierre Vernier tahun 1631.',
    scientistName: 'Pierre Vernier & Galileo Galilei',
    scientistTrivia:
      'Galileo sering disebut "Bapak Metode Ilmiah Modern" karena beliau menegaskan bahwa teori alam harus diuji melalui eksperimen dan pengukuran angka nyata, bukan sekadar dugaan.',
    dailyApplications: [
      'Mengukur ketebalan koin, diameter dalam pipa, atau mur-baut bengkel secara presisi.',
      'Menakar dosis obat medis, massa bahan pangan di timbangan digital, dan catatan waktu lomba lari.',
      'Menghindari kesalahan baca (paralaks) saat menakar volume cairan di laboratorium atau dapur.',
    ],
  },

  'fis-vii-2-zat-perubahannya': {
    illustrationId: 'density_float',
    illustrationTitle: 'Panduan Visual: Kerapatan Partikel (Massa Jenis) & Mengapung/Tenggelam',
    intuitionSteps: [
      'Zat padat memiliki partikel rapat dan teratur; cair agak renggang dapat mengalir; gas sangat renggang bebas bergerak.',
      'Massa jenis ($\\rho = m/V$) mengukur seberapa padat massa terkumpul di tiap satuan volume.',
      'Benda akan mengapung jika $\\rho_{\\text{benda}} < \\rho_{\\text{cairan}}$ dan tenggelam jika $\\rho_{\\text{benda}} > \\rho_{\\text{cairan}}$.',
    ],
    historyEra: 'Sekitar 250 SM (Yunani Kuno)',
    historyStory:
      'Konsep massa jenis ditemukan oleh Archimedes ketika Raja Hiero II memintanya memeriksa apakah mahkota emasnya murni atau dicampur perak tanpa merusak mahkota tersebut. Saat masuk ke bak mandi yang penuh air, Archimedes melihat air meluap sebanding volume tubuhnya!',
    scientistName: 'Archimedes (~287–212 SM)',
    scientistTrivia:
      'Begitu menemukan cara membuktikan kemurnian emas lewat massa jenis, Archimedes konon langsung melompat keluar dari bak mandi dan berlari berseru "Eureka! Eureka!" (Aku menemukannya!).',
    dailyApplications: [
      'Memahami mengapa es batu mengapung di atas air minum ($\\rho_{\\text{es}} \\approx 0{,}92 < 1\\text{ g/cm}^3$).',
      'Membedakan perubahan fisika (es mencair, kayu dipotong) dan perubahan kimia (besi berkarat, kayu terbakar).',
      'Prinsip kapal laut baja besar yang mengapung karena lambung kapal berongga udara sehingga rata-rata massa jenisnya lebih kecil dari air.',
    ],
  },

  'fis-smp-1-pengukuran-kalor': {
    illustrationId: 'thermometer_expansion',
    illustrationTitle: 'Panduan Visual: 4 Skala Termometer & Grafik Kalor Perubahan Suhu/Wujud',
    intuitionSteps: [
      'Suhu adalah derajat panas benda, sedangkan Kalor ($Q$) adalah energi panas yang berpindah dari benda bersuhu tinggi ke rendah.',
      'Keempat skala termometer hanya berbeda angka patokan titik beku dan titik didih air dengan rasio rentang $C : R : (F-32) = 5 : 4 : 9$.',
      'Selama es mencair atau air mendidih, kalor dipakai memutus ikatan partikel ($Q = mL$) sehingga suhu tetap konstan sementara.',
    ],
    historyEra: 'Abad ke-18 (1714–1742) & Abad ke-19 (1845)',
    historyStory:
      'Skala suhu dikembangkan oleh Daniel Fahrenheit (1714), René Réaumur (1730), Anders Celsius (1742), dan Lord Kelvin (1848). Pada abad ke-19, James Prescott Joule membuktikan melalui percobaan kincir air bahwa panas (kalor) adalah bentuk energi mekanik yang setara dengan usaha!',
    scientistName: 'Anders Celsius, Lord Kelvin & James Joule',
    scientistTrivia:
      'Uniknya, saat pertama kali diciptakan tahun 1742, Anders Celsius justru menetapkan $0^\\circ$ untuk titik didih air dan $100^\\circ$ untuk titik beku es—baru setelah beliau wafat skalanya dibalik seperti sekarang!',
    dailyApplications: [
      'Memasang celah renggang pada sambungan rel kereta api dan jembatan besi agar tidak melengkung saat memuai siang hari.',
      'Cara kerja setrika otomatis (bimetal), termos penahan panas (konduksi-konveksi-radiasi), dan pendingin kulkas.',
      'Memahami angin darat dan angin laut di pesisir pantai akibat perpindahan kalor secara konveksi.',
    ],
  },

  'fis-smp-2-gerak-newton': {
    illustrationId: 'newton_forces',
    illustrationTitle: 'Panduan Visual: Resultan Gaya ($\\Sigma F$) & Hukum II Newton',
    intuitionSteps: [
      'Gerak selalu bersifat relatif terhadap titik acuan; jarak menjumlahkan seluruh lintasan, sedangkan perpindahan hanya melihat posisi awal ke akhir.',
      'Gaya searah saling menguatkan ($+$), gaya berlawanan saling mengurangi ($-$).',
      'Jika $\\Sigma F = 0$, benda diam tetap diam dan benda bergerak lurus beraturan (GLB); jika $\\Sigma F \\ne 0$, timbul percepatan $a = \\Sigma F / m$.',
    ],
    historyEra: 'Abad ke-17 (1687 – Principia Mathematica)',
    historyStory:
      'Selama hampir 2.000 tahun orang mengira benda bergerak harus terus didorong agar tidak berhenti. Galileo dan Isaac Newton meruntuhkan anggapan itu lewat tiga Hukum Gerak Newton dalam buku *Principia* (1687), menunjukkan bahwa benda berhenti karena adanya gaya gesek.',
    scientistName: 'Sir Isaac Newton (1643–1727)',
    scientistTrivia:
      'Ketika wabah penyakit melanda Inggris dan Universitas Cambridge ditutup tahun 1665, Newton muda pulang ke kebun apel keluarganya dan di sanalah muncul gagasan brilian tentang hukum gerak dan gravitasi!',
    dailyApplications: [
      'Mengapa penumpang terdorong ke depan saat bus mengerem mendadak (Hukum I Newton / Inersia) dan pentingnya sabuk pengaman.',
      'Mendorong troli belanja yang kosong terasa jauh lebih ringan percepatannya dibanding troli penuh barang (Hukum II Newton).',
      'Prinsip roket meluncur ke atas atau pendayung mendorong air ke belakang agar perahu melaju ke depan (Hukum III Newton).',
    ],
  },

  'fis-vii-bumi-tata-surya': {
    illustrationId: 'solar_orbit',
    illustrationTitle: 'Panduan Visual: Gaya Gravitasi Penjaga Orbit Planet & Gerak Bumi',
    intuitionSteps: [
      'Gaya tarik gravitasi Matahari menarik planet ke pusat orbit sambil gerak maju planet menahannya agar terus melingkar/elips tanpa jatuh ke Matahari.',
      'Rotasi Bumi pada porosnya (24 jam) menimbulkan pergantian siang-malam serta gerak semu harian Matahari.',
      'Revolusi Bumi mengelilingi Matahari (365,25 hari) dengan kemiringan sumbu $23{,}5^\\circ$ memicu pergantian musim.',
    ],
    historyEra: 'Abad ke-16 hingga ke-17 (1543–1687)',
    historyStory:
      'Nicolaus Copernicus mengusulkan model heliosentris (Matahari sebagai pusat tata surya), lalu Johannes Kepler menemukan bahwa orbit planet berbentuk elips. Isaac Newton kemudian membuktikan hukum gravitasi semesta yang menjelaskan gerak jatuh buah apel dan orbit Bulan sekaligus!',
    scientistName: 'Johannes Kepler, Copernicus & Isaac Newton',
    scientistTrivia:
      'Sebelum Galileo mengarahkan teleskop ke Jupiter tahun 1610 dan menemukan bulan-bulan mengorbit Jupiter, hampir seluruh dunia mengira Bumi adalah pusat segala benda langit.',
    dailyApplications: [
      'Menentukan perbedaan zona waktu dunia (WIB, WITA, WIT) akibat rotasi Bumi tiap $15^\\circ$ bujur per jam.',
      'Memahami pasang surut air laut bagi pelaut dan nelayan akibat gaya tarik gravitasi Bulan dan Matahari.',
      'Memprediksi fenomena gerhana Matahari, gerhana Bulan, serta penentuan kalender Masehi dan Hijriah.',
    ],
  },

  'fis-smp-3-usaha-pesawat': {
    illustrationId: 'lever_inclined',
    illustrationTitle: 'Panduan Visual: Tuas Pengungkit & Keuntungan Mekanis ($KM$)',
    intuitionSteps: [
      'Dalam fisika, Usaha ($W = F \\cdot s$) baru terjadi jika gaya benar-benar menghasilkan perpindahan searah gaya.',
      'Pesawat sederhana tidak mengurangi total usaha, melainkan memperkecil gaya yang perlu dikerahkan dengan memperpanjang jarak atau lengan kuasa.',
      'Semakin panjang lengan kuasa ($l_k$) dibanding lengan beban ($l_b$), semakin besar keuntungan mekanisnya.',
    ],
    historyEra: 'Zaman Kuno (~250 SM) & Era Revolusi Industri',
    historyStory:
      'Prinsip pengungkit, katrol, dan bidang miring sudah dimanfaatkan untuk mengangkat batu-batu raksasa monumen kuno dan merancang mesin uap. Hukum matematis kesetimbangan tuas dirumuskan secara tepat oleh Archimedes.',
    scientistName: 'Archimedes & James Watt',
    scientistTrivia:
      'Archimedes sangat yakin dengan kekuatan pengungkit hingga pernah berkata: "Beri aku tempat berpijak yang kokoh dan tuas yang cukup panjang, maka aku akan menggerakkan Bumi!"',
    dailyApplications: [
      'Menggunakan gunting, pembuka tutup botol, gerobak dorong satu roda, dan pinset sebagai berbagai jenis tuas.',
      'Jalan berkelok-kelok di pegunungan dan papan miring menaikkan barang ke bak truk sebagai penerapan bidang miring.',
      'Mengerek bendera di tiang sekolah atau menimba air sumur memakai sistem katrol.',
    ],
  },

  'fis-viii-gerak-sistem-tubuh': {
    illustrationId: 'human_joint_lever',
    illustrationTitle: 'Panduan Visual: Biomekanika Sendi & Otot Sebagai Tuas Tubuh',
    intuitionSteps: [
      'Tulang bertindak sebagai batang pengungkit yang kaku, sendi sebagai titik tumpu, dan kontraksi otot memberi gaya kuasa.',
      'Saat mengangkat buku dengan telapak tangan, siku adalah titik tumpu dan otot bisep menarik lengan di tengah (Tuas Jenis III).',
      'Saat berjalan, kaki menekan lantai ke belakang dan lantai memberi gaya reaksi ke depan mendorong tubuh melangkah.',
    ],
    historyEra: 'Abad ke-15 (Leonardo da Vinci) & Abad ke-17 (1680)',
    historyStory:
      'Leonardo da Vinci mulai membedah anatomi untuk meniru mekanika otot burung dan manusia. Ilmu biomekanika modern resmi lahir lewat buku *De Motu Animalium* karya Giovanni Alfonso Borelli pada tahun 1680 yang menganalisis otot seperti sistem tuas fisika.',
    scientistName: 'Giovanni Alfonso Borelli (1608–1679)',
    scientistTrivia:
      'Borelli menghitung bahwa karena otot bisep menempel sangat dekat dengan sendi siku, otot harus menarik dengan gaya berkali-kali lebih besar daripada berat benda yang kamu pegang di tangan!',
    dailyApplications: [
      'Menjaga postur punggung tegak saat mengangkat tas atau kardus berat agar tulang belakang tidak mengalami momen gaya berlebih.',
      'Merancang sepatu olahraga bertraksi tinggi serta kursi belajar ergonomis yang menyehatkan sendi.',
      'Teknologi tangan/kaki prostetik (buatan) yang meniru kerja tuas sendi alami manusia.',
    ],
  },

  'fis-smp-4-tekanan-gelombang': {
    illustrationId: 'transverse_wave',
    illustrationTitle: 'Panduan Visual: Amplitudo ($A$), Panjang Gelombang ($\\lambda$) & Frekuensi ($f$)',
    intuitionSteps: [
      'Getaran adalah gerak bolak-balik di sekitar titik seimbang; satu getaran penuh kembali ke posisi dan arah gerak semula.',
      'Gelombang merambatkan energi getaran tanpa memindahkan mediumnya secara permanen.',
      'Pada gelombang transversal, $1$ panjang gelombang ($\\lambda$) mencakup tepat $1$ bukit dan $1$ lembah; cepat rambat $v = \\lambda \\cdot f$.',
    ],
    historyEra: 'Abad ke-17 (Christiaan Huygens) & Abad ke-19 (Heinrich Hertz)',
    historyStory:
      'Galileo meneliti ayunan bandul lampu gantung di Katedral Pisa dengan menghitung detak nadinya sendiri! Studi gelombang dilanjutkan Christiaan Huygens, lalu Heinrich Hertz membuktikan keberadaan gelombang elektromagnetik yang melahirkan satuan frekuensi Hertz (Hz).',
    scientistName: 'Heinrich Hertz & Christian Doppler',
    scientistTrivia:
      'Ketika ditanya guna gelombang radio yang baru ditemukannya tahun 1887, Hertz menjawab rendah hati: "Tidak ada gunanya, ini hanya eksperimen pembuktian teori!"—padahal kini Wi-Fi, HP, dan TV bergantung penuh padanya!',
    dailyApplications: [
      'Mengukur kedalaman dasar laut dan mencari kawanan ikan dengan teknik pemantulan sonar (gema ultrasonik).',
      'Pemeriksaan USG janin dan pemecahan batu ginjal menggunakan gelombang bunyi berfrekuensi tinggi.',
      'Menyetem senar gitar atau alat musik dengan mengatur panjang dan tegangan dawai untuk mengubah frekuensi nada.',
    ],
  },

  'fis-smp-5-cahaya-optik': {
    illustrationId: 'optics_ray',
    illustrationTitle: 'Panduan Visual: Pembiasan Sinar pada Lensa Cembung & Pembentukan Bayangan',
    intuitionSteps: [
      'Cahaya merambat lurus dan dapat dipantulkan oleh cermin maupun dibelokkan (dibiaskan) saat melewati lensa kaca atau air.',
      'Sinar datang sejajar sumbu utama pada lensa cembung (+) akan dibiaskan menuju titik fokus $F$.',
      'Perpotongan sinar-sinar bias menentukan apakah bayangan bersifat nyata (dapat ditangkap layar) atau maya (hanya terlihat di balik kaca).',
    ],
    historyEra: 'Abad ke-11 (Kitab al-Manazir, 1021) & Abad ke-17',
    historyStory:
      'Dulu orang Yunani mengira mata memancarkan sinar ke benda sehingga kita bisa melihat. Ilmuwan besar Ibnu al-Haitham (Alhazen) membuktikan lewat percobaan *kamera obskura* bahwa justru cahaya dari bendalah yang memantul masuk ke dalam mata kita!',
    scientistName: 'Ibnu al-Haitham (965–1040 M) & Willebrord Snell',
    scientistTrivia:
      'Ibnu al-Haitham merancang ruang gelap tertutup dengan lubang kecil (kamera lubang jarum) dan menemukan bahwa gambar di dinding terbalik—prinsip dasar seluruh kamera foto di dunia!',
    dailyApplications: [
      'Kacamata berlensa cekung ($-$) untuk membantu penderita rabun jauh (miopi) dan lensa cembung ($+$) untuk rabun dekat.',
      'Kaca spion cembung kendaraan yang memperluas sudut pandang lalu lintas secara aman.',
      'Alat optik seperti mikroskop laboratorium, teropong bintang, lup tukang arloji, dan serat optik internet.',
    ],
  },

  'fis-ix-tekanan-zat': {
    illustrationId: 'hydraulic_pascal',
    illustrationTitle: 'Panduan Visual: Tekanan Merata Fluida pada Dongkrak Hukum Pascal',
    intuitionSteps: [
      'Pada zat padat, tekanan ($P = F/A$) makin besar jika luas bidang tekannya semakin kecil dan tajam (seperti ujung paku atau pisau).',
      'Di dalam zat cair diam, tekanan hidrostatis ($P_h = \\rho g h$) bergantung pada kedalaman $h$ dari permukaan.',
      'Pada ruang tertutup (Hukum Pascal), tekanan kecil pada luas sempit $A_1$ menghasilkan gaya angkat besar pada luas lebar $A_2$.',
    ],
    historyEra: 'Abad ke-17 (1643–1653)',
    historyStory:
      'Evangelista Torricelli menciptakan barometer air raksa untuk membuktikan bahwa udara punya berat dan menekan kita dari segala arah. Tak lama kemudian, Blaise Pascal merumuskan hukum tekanan fluida yang menjadi dasar sistem hidrolik modern.',
    scientistName: 'Blaise Pascal & Evangelista Torricelli',
    scientistTrivia:
      'Pada umur 19 tahun Blaise Pascal sudah membuat kalkulator mekanik untuk membantu ayahnya menghitung pajak, dan di usia 24 tahun melakukan eksperimen menakjubkan meledakkan tong kayu hanya dengan segelas air di pipa tinggi!',
    dailyApplications: [
      'Dongkrak hidrolik di bengkel cuci mobil yang sanggup mengangkat mobil ber-ton-ton dengan sekali pompa ringan.',
      'Rem hidrolik cakram sepeda motor dan mobil serta alat berat ekskavator konstruksi.',
      'Desain dinding bendungan air yang makin ke dasar dibuat semakin tebal untuk menahan tekanan hidrostatis.',
    ],
  },

  'fis-ix-listrik-statis': {
    illustrationId: 'coulomb_charges',
    illustrationTitle: 'Panduan Visual: Tarik-Menarik & Tolak-Menolak Muatan (Hukum Coulomb)',
    intuitionSteps: [
      'Atom terdiri dari inti bermuatan positif (proton) dan elektron bermuatan negatif yang bisa berpindah saat benda digosok.',
      'Muatan sejenis saling tolak-menolak; muatan berlawanan saling tarik-menarik.',
      'Semakin jauh jarak $r$ antar dua muatan, gaya listriknya turun drastis sebanding kuadrat jarak ($1/r^2$).',
    ],
    historyEra: 'Yunani Kuno (600 SM) & Abad ke-18 (1785)',
    historyStory:
      'Kata "listrik" (electricity) berasal dari kata Yunani *elektron* yang berarti batu ambar (getah fosil), karena Thales melihat ambar yang digosok mampu menarik bulu ringan. Pada tahun 1785, Charles-Augustin de Coulomb mengukur gaya listrik tepat memakai neraca puntir super sensitif.',
    scientistName: 'Charles-Augustin de Coulomb & Benjamin Franklin',
    scientistTrivia:
      'Benjamin Franklin berani menerbangkan layang-layang saat badai petir (sangat berbahaya!) pada 1752 untuk membuktikan bahwa kilat petir di langit tidak lain adalah loncatan listrik statis raksasa!',
    dailyApplications: [
      'Penangkal petir di atap gedung bertingkat yang mengalirkan loncatan muatan awan aman ke dalam tanah.',
      'Mesin fotokopi dan printer laser yang memanfaatkan tarikan muatan statis untuk menempelkan serbuk toner.',
      'Pengecatan bodi mobil di pabrik agar partikel cat bermuatan menempel rata ke seluruh permukaan logam.',
    ],
  },

  'fis-smp-6-listrik': {
    illustrationId: 'ohm_circuit',
    illustrationTitle: 'Panduan Visual: Tegangan ($V$), Arus ($I$) & Hambatan ($R$) Hukum Ohm',
    intuitionSteps: [
      'Tegangan ($V$) ibarat pompa pendorong elektron, Arus ($I$) adalah derasnya aliran muatan per detik, dan Hambatan ($R$) adalah penyempitan jalur.',
      'Makin besar tegangan baterai, makin kuat arus yang mengalir ($I = V/R$).',
      'Rangkaian seri membagi tegangan dengan arus sama; rangkaian paralel membagi arus namun menjaga tegangan tiap cabang tetap penuh.',
    ],
    historyEra: 'Awal Abad ke-19 (1800–1827)',
    historyStory:
      'Alessandro Volta menemukan baterai pertama (tumpukan Volta) pada tahun 1800 sehingga ilmuwan bisa meneliti arus listrik mengalir terus-menerus. Pada 1827, guru fisika Jerman Georg Simon Ohm menemukan hubungan emas $V = I \\cdot R$.',
    scientistName: 'Georg Simon Ohm, Alessandro Volta & André-Marie Ampère',
    scientistTrivia:
      'Saat Georg Ohm pertama kali menerbitkan temuannya $V = I \\cdot R$, banyak ilmuwan mengkritik dan meremehkannya hingga dia mengundurkan diri dari pekerjaannya—baru 14 tahun kemudian dunia mengakui jasanya!',
    dailyApplications: [
      'Instalasi lampu rumah dipasang paralel agar bila satu lampu putus, lampu ruangan lain tetap menyala terang.',
      'Membaca rekening listrik PLN (kWh) serta memilih sekering/MCB pengaman agar kabel tidak terbakar saat korsleting.',
      'Mengisi daya baterai ponsel (powerbank/adaptor) dan menghemat pemakaian alat elektronik berdaya watt tinggi.',
    ],
  },

  'fis-ix-kemagnetan': {
    illustrationId: 'magnet_transformer',
    illustrationTitle: 'Panduan Visual: Induksi Elektromagnetik & Transformator Step-Up/Down',
    intuitionSteps: [
      'Arus listrik yang mengalir pada kawat menimbulkan medan magnet di sekitarnya (elektromagnet).',
      'Sebaliknya, perubahan garis gaya medan magnet yang memotong kumparan kawat menghasilkan tegangan listrik induksi.',
      'Pada transformator, perbandingan tegangan primer dan sekunder sebanding langsung dengan jumlah lilitan kumparannya ($V_p/V_s = N_p/N_s$).',
    ],
    historyEra: 'Abad ke-19 (1820–1831)',
    historyStory:
      'Pada tahun 1820 di tengah kuliahnya, Hans Christian Oersted tak sengaja melihat jarum kompas menyimpang saat kabel listrik di dekatnya dialiri arus! Sebelas tahun kemudian (1831), Michael Faraday berhasil membalik proses itu: menghasilkan listrik dari gerakan magnet—kelahiran generator listrik modern.',
    scientistName: 'Michael Faraday & Hans Christian Oersted',
    scientistTrivia:
      'Michael Faraday berasal dari keluarga miskin dan hanya sempat belajar otodidak saat bekerja sebagai tukang jilid buku—ia membaca buku-buku sains yang sedang dijilidnya hingga menjadi salah satu fisikawan eksperimental terhebat sepanjang masa!',
    dailyApplications: [
      'Generator pembangkit listrik tenaga air/angin/surya yang memasok listrik ke seluruh kota.',
      'Adaptor pengisi daya laptop & ponsel (transformator step-down) yang menurunkan tegangan PLN $220\\text{ V}$ menjadi $5\\text{–}20\\text{ V}$.',
      'Kompas navigasi, bel listrik, motor kipas angin, kereta cepat maglev, dan pemindai MRI rumah sakit.',
    ],
  },
};
