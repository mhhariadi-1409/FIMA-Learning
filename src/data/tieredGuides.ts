export interface TieredLevelContent {
  title: string;
  audienceNote: string;
  simpleStory: string;
  steps: [string, string, string];
  villageExample: string;
}

export interface ChapterTieredGuide {
  topicId: string;
  analogiDesa: string;
  kunciLimaDetik: string;
  levels: {
    dasar: TieredLevelContent;
    menengah: TieredLevelContent;
    lanjutan: TieredLevelContent;
  };
}

/**
 * Panduan belajar 3 tingkat (Sangat Mudah -> Sedang -> Tinggi)
 * untuk seluruh 36 bab Matematika & IPA Fisika SMP.
 * Bahasa dibuat sangat sederhana, hangat, dan akrab dengan kehidupan desa/pondok.
 */
export const TIERED_GUIDES: Record<string, ChapterTieredGuide> = {
  // ==================== PENGANTAR SD ====================
  'mtk-sd-0-dasar': {
    topicId: 'mtk-sd-0-dasar',
    analogiDesa:
      'Seperti menghitung telur di kandang dan belanja di warung: ikat dulu yang sama jumlahnya, kalikan yang berkelompok, baru dijumlah sisanya.',
    kunciLimaDetik:
      'Kerjakan Kurung dulu, lalu Kali/Bagi, baru Tambah/Kurang. Samakan satuan sebelum menghitung!',
    levels: {
      dasar: {
        title: 'Mulai dari Nol (Berhitung Pelan & Tenang)',
        audienceNote: 'Untuk yang baru memulai atau masih sering bingung saat berhitung',
        simpleStory:
          'Tidak usah takut dengan soal panjang. Bayangkan semua angka sebagai benda nyata di rumah: buah mangga, buku tulis, atau kelereng. Kerjakan pelan-pelan satu langkah setiap kali.',
        steps: [
          'Cek apakah ada tanda kurung: kerjakan isi kurung duluan.',
          'Jika ada kali (×) atau bagi (÷), kerjakan sebelum tambah (+) atau kurang (−).',
          'Kenali keliling sebagai "pagar di pinggir kebun" dan luas sebagai "tikar yang menutupi lantai".',
        ],
        villageExample:
          'Beli 2 ikat bayam (tiap ikat Rp3.000) ditambah 1 tahu Rp2.000. Hitung dulu bayamnya 2 × 3.000 = 6.000, baru ditambah 2.000 = Rp8.000.',
      },
      menengah: {
        title: 'Langkah Mantap (Pecahan, Satuan & Rata-Rata)',
        audienceNote: 'Untuk yang sudah lancar kali-bagi dasar dan siap soal cerita',
        simpleStory:
          'Sekarang kita hubungkan angka biasa dengan ukuran sehari-hari seperti meter ke kilometer, persen potongan harga, dan membagi barang sama rata.',
        steps: [
          'Bagi barang sama banyak → pakai FPB. Jadwal bertemu bersama → pakai KPK.',
          'Sebelum menambah jarak/berat, samakan dulu satuannya (misal km diubah jadi meter dulu).',
          'Rata-rata = jumlahkan semua angka, lalu bagi dengan banyak harinya.',
        ],
        villageExample:
          'Panen 40 kg mangga, setengahnya dijual (20 kg) dan 25% dari sisanya dibagi ke tetangga (5 kg). Sisa mangga = 40 − 20 − 5 = 15 kg.',
      },
      lanjutan: {
        title: 'Jembatan ke SMP (Siap Masuk Kelas 7)',
        audienceNote: 'Untuk santri yang sudah siap mengenal angka minus, skala, dan huruf x',
        simpleStory:
          'Di SMP nanti ada tiga teman baru yang sebenarnya sangat mudah: angka di bawah nol (suhu dingin), skala peta desa, dan huruf x sebagai "kotak angka misteri".',
        steps: [
          'Dari suhu minus ke positif, selalu mampir sebentar di angka 0 sebagai jembatan.',
          'Pada skala peta, ubah jarak cm ke km dengan mencoret 5 angka nol.',
          'Anggap huruf x sebagai harga 1 benda yang belum ketahuan—lepaskan dulu tambahannya, baru dibagi.',
        ],
        villageExample:
          'Tiga buku sama harga + 1 pena Rp6.000 = Rp21.000. Sisihkan penanya dulu (21.000 − 6.000 = 15.000), bagi 3 → harga 1 buku = Rp5.000.',
      },
    },
  },

  // ==================== MATEMATIKA KELAS 7 ====================
  'mtk-vii-1-bilangan-bulat': {
    topicId: 'mtk-vii-1-bilangan-bulat',
    analogiDesa:
      'Seperti anak tangga di dekat sumur: lantai rumah = 0, naik ke loteng itu positif (+), turun ke dalam sumur itu negatif (−).',
    kunciLimaDetik:
      'Tanda sama jadi positif (+), tanda beda jadi negatif (−). Makin ke kanan makin besar!',
    levels: {
      dasar: {
        title: 'Kenali Angka Positif & Negatif',
        audienceNote: 'Penjelasan paling ringan memakai arah maju dan mundur',
        simpleStory:
          'Angka negatif bukan angka aneh. Itu cuma penanda arah yang berlawanan: kalau uang masuk itu positif, uang keluar itu negatif. Kalau suhu naik itu positif, suhu turun itu negatif.',
        steps: [
          'Buat garis lurus di kertas dengan titik 0 tepat di tengah.',
          'Angka positif makin ke kanan makin besar; angka negatif makin ke kiri makin kecil (jadi −2 lebih besar dari −10).',
          'Tambah = jalan ke kanan; kurang = jalan ke kiri.',
        ],
        villageExample:
          'Air di dalam sumur 3 meter di bawah tanah ditulis −3. Jika air naik 5 meter, posisinya jadi 2 meter di atas permukaan.',
      },
      menengah: {
        title: 'Hitung Campuran & Tanda Kembar',
        audienceNote: 'Belajar rapi saat bertemu tanda kurang bertemu minus',
        simpleStory:
          'Kalau ada dua tanda minus berdekatan seperti 5 − (−3), bayangkan utangmu dihapus sehingga uangmu malah terasa bertambah: 5 + 3 = 8.',
        steps: [
          'Tanda kembar −(−) langsung ubah menjadi tanda +.',
          'Kali atau bagi: tanda sama (sama-sama + atau sama-sama −) hasilnya selalu positif.',
          'Kali atau bagi: tanda beda (+ dengan −) hasilnya selalu negatif.',
        ],
        villageExample:
          'Suhu subuh di kaki gunung −2°C, siang hari naik 9°C → −2 + 9 = 7°C (mampir ke 0 dulu: butuh 2°, sisanya naik 7°).',
      },
      lanjutan: {
        title: 'Skor Lomba & KPK/FPB Tiga Bilangan',
        audienceNote: 'Tantangan cerita panjang dan pemecahan faktor prima',
        simpleStory:
          'Soal ujian sering menggabungkan aturan skor (benar/salah/kosong) atau jadwal lonceng/bus yang berbunyi bareng.',
        steps: [
          'Cek jumlah soal: benar + salah + kosong harus pas sama dengan total soal.',
          'Uraikan tiap bilangan memakai pohon faktor prima (2, 3, 5, 7, ...).',
          'KPK = ambil semua angka faktor pangkat paling besar; FPB = angka yang sama saja pangkat paling kecil.',
        ],
        villageExample:
          'Lampu pos ronda A berkedip tiap 6 detik, B tiap 8 detik, C tiap 12 detik. KPK(6, 8, 12) = 24 detik → ketiganya menyala bareng tiap 24 detik.',
      },
    },
  },

  'mtk-vii-2-bilangan-rasional': {
    topicId: 'mtk-vii-2-bilangan-rasional',
    analogiDesa:
      'Seperti memotong sepiring martabak atau kue bolu untuk teman sekamar: angka bawah menunjukkan jumlah potongan total, angka atas jumlah yang kamu ambil.',
    kunciLimaDetik:
      'Tambah/kurang pecahan wajib samakan penyebut (angka bawah). Kali tinggal atas×atas, bawah×bawah!',
    levels: {
      dasar: {
        title: 'Mengenal Pecahan, Desimal & Persen',
        audienceNote: 'Visual potongan kue sederhana yang mudah dibayangkan',
        simpleStory:
          'Setengah kue (1/2), nol koma lima (0,5), dan lima puluh persen (50%) itu benda yang sama persis—cuma beda cara menulisnya saja.',
        steps: [
          'Hafalkan 3 pasangan emas: 1/2 = 0,5 = 50%, 1/4 = 0,25 = 25%, 3/4 = 0,75 = 75%.',
          'Untuk membandingkan pecahan, lihat bagian kue mana yang lebih besar.',
          'Pecahan bernilai negatif berada di sebelah kiri angka 0.',
        ],
        villageExample:
          'Seorang santri punya 1 roti, dimakan 1/4 bagian → tersisa 3/4 bagian roti atau 75%.',
      },
      menengah: {
        title: 'Menjumlah & Mengalikan Pecahan',
        audienceNote: 'Langkah urut menyamakan penyebut tanpa tertukar',
        simpleStory:
          'Tidak bisa langsung menjumlahkan potongan kue besar dengan potongan kue kecil. Potong dulu sampai ukurannya sama rata (samakan angka bawahnya).',
        steps: [
          'Tambah/kurang: cari KPK angka bawah, sesuaikan angka atas, baru jumlahkan atasnya saja.',
          'Kali: langsung kalikan atas dengan atas, bawah dengan bawah (coret yang bisa disederhanakan dulu).',
          'Bagi: balik pecahan kedua lalu ubah tanda bagi menjadi kali.',
        ],
        villageExample:
          '1/2 + 1/4 → ubah 1/2 menjadi 2/4 dulu, lalu 2/4 + 1/4 = 3/4.',
      },
      lanjutan: {
        title: 'Pecahan Bertingkat & Soal Sisa Beruntun',
        audienceNote: 'Menghindari jebakan kalimat "dari sisanya"',
        simpleStory:
          'Hati-hati pada kata "dari sisanya": selalu kurangkan dulu bagian pertama untuk tahu berapa sisa yang masih ada.',
        steps: [
          'Tuliskan jumlah awal benda atau uang.',
          'Hitung bagian pertama dan langsung kurangkan untuk mendapat "SISA".',
          'Hitung persen/pecahan kedua memakai angka SISA tersebut.',
        ],
        villageExample:
          'Padi 100 kg, dijual 2/5 bagian (40 kg), sisa 60 kg. Lalu 1/3 dari sisa disedekahkan (1/3 × 60 = 20 kg). Sisa akhir = 40 kg.',
      },
    },
  },

  'mtk-vii-3-rasio': {
    topicId: 'mtk-vii-3-rasio',
    analogiDesa:
      'Seperti membuat teh manis di ceret: jika 1 gelas butuh 2 sendok gula, maka 3 gelas butuh 6 sendok gula agar rasanya tetap pas sama.',
    kunciLimaDetik:
      'Makin banyak porsi → perbandingan senilai (dikali). Makin banyak tukang kerja → waktu makin cepat (berbalik nilai)!',
    levels: {
      dasar: {
        title: 'Arti Perbandingan Sederhana',
        audienceNote: 'Dari resep minuman dan pembagian kelereng sehari-hari',
        simpleStory:
          'Rasio itu cuma cara membandingkan dua jumlah dengan tanda titik dua (:). Selalu sederhanakan dengan membagi kedua angka memakai pembagi yang sama.',
        steps: [
          'Pastikan satuan kedua benda sama (misal sama-sama cm atau sama-sama buah).',
          'Bagi kedua angka sampai tidak bisa dibagi lagi.',
          'Gunakan kata "setiap 1 bagian" untuk menghitung jumlah aslinya.',
        ],
        villageExample:
          'Di kolam ada 6 ikan nila dan 9 ikan lele. Rasio nila : lele = 6 : 9, dibagi 3 menjadi 2 : 3.',
      },
      menengah: {
        title: 'Cari Nilai 1 Bagian & Skala Peta',
        audienceNote: 'Cara cepat menghitung harga satuan dan jarak desa',
        simpleStory:
          'Trik paling gampang: cari dulu berapa harga atau panjang untuk 1 bagian, baru kalikan dengan jumlah yang diminta.',
        steps: [
          'Jika diketahui total gabungan, jumlahkan angka rasio lalu bagi totalnya untuk dapat 1 bagian.',
          'Jika diketahui selisih, kurangkan angka rasio lalu bagi selisihnya.',
          'Skala 1 : 100.000 artinya 1 cm di peta = 1 km sebenarnya.',
        ],
        villageExample:
          'Beras 5 kg harganya Rp60.000 → 1 kg = Rp12.000 → 8 kg = 8 × Rp12.000 = Rp96.000.',
      },
      lanjutan: {
        title: 'Perbandingan Berbalik Nilai (Kerja Tukang)',
        audienceNote: 'Kuasai perbedaan soal searah vs berlawanan arah',
        simpleStory:
          'Kalau yang mengecat dinding musholla makin banyak orang, selesainya bukan makin lama tapi makin cepat! Itulah perbandingan berbalik nilai.',
        steps: [
          'Tanya diri sendiri: kalau angka kiri naik, apakah angka kanan ikut naik atau malah turun?',
          'Kalau malah turun, kalikan lurus (pekerja × hari = tetap sama).',
          'Hati-hati bila di tengah pekerjaan ada tukang yang libur atau bertambah.',
        ],
        villageExample:
          '4 tukang selesai membangun pagar dalam 6 hari → total kerja = 4 × 6 = 24 hari-orang. Jika ada 8 tukang → selesai 24 ÷ 8 = 3 hari.',
      },
    },
  },

  'mtk-vii-aljabar': {
    topicId: 'mtk-vii-aljabar',
    analogiDesa:
      'Huruf x itu cuma singkatan untuk "1 karung", sedangkan angka biasa adalah "buah lepas". Karung cuma boleh dijumlahkan dengan karung!',
    kunciLimaDetik:
      'Jumlahkan hanya suku yang hurufnya kembar persis (apel dengan apel, jeruk dengan jeruk).',
    levels: {
      dasar: {
        title: 'Kenalan dengan Huruf x Tanpa Bingung',
        audienceNote: 'Mengganti kata benda panjang jadi satu huruf singkat',
        simpleStory:
          'Daripada capek menulis "2 karung beras + 3 kg beras + 1 karung beras", orang matematika menyingkat karung menjadi huruf x: 2x + 3 + x.',
        steps: [
          'Angka di depan huruf (mis. 3 pada 3x) disebut koefisien = banyaknya karung.',
          'Huruf x disebut variabel = benda yang belum diketahui isinya.',
          'Kalau hanya tertulis x tanpa angka, artinya 1x (satu karung).',
        ],
        villageExample:
          '2x + 3x = 5x (2 karung + 3 karung = 5 karung). Tapi 2x + 3 tidak bisa jadi 5x karena satunya karung, satunya biji lepas.',
      },
      menengah: {
        title: 'Sederhanakan & Buka Tanda Kurung',
        audienceNote: 'Mengelompokkan suku sejenis dan perkalian pelangi',
        simpleStory:
          'Membuka kurung seperti membagikan kue ke semua teman di dalam rumah: angka di luar harus dikalikan ke SETIAP suku di dalam kurung.',
        steps: [
          'Kumpulkan semua suku berhuruf sama berdampingan (bawa serta tanda + atau − di depannya).',
          'Perkalian pelangi: 2(x + 3) = 2×x + 2×3 = 2x + 6.',
          'Hati-hati bila di depan kurung ada tanda minus: −(x − 2) = −x + 2.',
        ],
        villageExample:
          'Sederhanakan 3x + 4 + 2x − 1 → (3x + 2x) + (4 − 1) = 5x + 3.',
      },
      lanjutan: {
        title: 'Substitusi & Pemfaktoran Cepat',
        audienceNote: 'Menyelesaikan model keliling, luas, dan pola bilangan',
        simpleStory:
          'Kalau isi karung (nilai x) sudah diberitahu, tinggal ganti setiap huruf x dengan angka itu memakai tanda kurung.',
        steps: [
          'Selalu bungkus angka negatif dengan kurung saat menggantikan huruf x.',
          'Untuk memfaktorkan, keluarkan pembagi terbesar (FPB) dari semua suku.',
          'Uji jawabanmu dengan mengalikannya kembali ke bentuk awal.',
        ],
        villageExample:
          'Jika panjang kebun (x + 5) meter dan lebar x meter, kelilingnya = 2(x + 5 + x) = 4x + 10.',
      },
    },
  },

  'mtk-ix-kesebangunan': {
    topicId: 'mtk-ix-kesebangunan',
    analogiDesa:
      'Seperti foto rumah di layar HP lalu diperbesar: bentuk atap dan sudutnya persis sama, hanya ukurannya membesar serentak dengan kelipatan sama.',
    kunciLimaDetik:
      'Sebangun = sudut sama persis, sisi-sisi yang bersesuaian kelipatannya sama!',
    levels: {
      dasar: {
        title: 'Beda Bentuk Sama vs Ukuran Sama',
        audienceNote: 'Melihat langsung benda besar dan versi mininya',
        simpleStory:
          'Miniatur masjid dan masjid asli itu SEBANGUN (bentuk mirip, ukuran beda). Dua daun pintu kembar yang persis sama ukuran disebut KONGRUEN.',
        steps: [
          'Lihat sudutnya: sudut yang bersesuaian harus sama besar.',
          'Bandingkan sisi yang seletak (alas dengan alas, tinggi dengan tinggi).',
          'Pastikan seluruh sisi dikali angka pembesaran yang sama.',
        ],
        villageExample:
          'Bingkai foto 4×6 cm diperbesar 2 kali menjadi 8×12 cm → kedua bingkai sebangun.',
      },
      menengah: {
        title: 'Ukur Tinggi Pohon Pakai Bayangan',
        audienceNote: 'Cara seru mengukur tiang bendera atau menara masjid',
        simpleStory:
          'Pada jam yang sama, segitiga bayangan tongkat dan segitiga bayangan tiang bendera pasti sebangun, jadi kita tidak perlu memanjat untuk mengukur tingginya.',
        steps: [
          'Tulis perbandingan rapi: Tinggi Tiang / Tinggi Tongkat = Bayangan Tiang / Bayangan Tongkat.',
          'Pastikan semua ukuran memakai satuan yang sama (misal meter semua).',
          'Kalikan silang lalu bagi untuk mendapatkan tinggi yang dicari.',
        ],
        villageExample:
          'Tongkat 1 m bayangannya 2 m. Tiang bendera bayangannya 10 m → karena 10 itu 5× dari 2, tinggi tiang = 5 × 1 m = 5 m.',
      },
      lanjutan: {
        title: 'Sisi Sejajar & Garis Tengah Trapesium',
        audienceNote: 'Trik cepat soal segitiga bertumpuk di TKA',
        simpleStory:
          'Kalau ada segitiga kecil di dalam segitiga besar, pisahkan gambarnya jadi dua segitiga yang menghadap ke arah sama agar tidak tertukar.',
        steps: [
          'Pisah segitiga kecil dan segitiga besar; jumlahkan panjang sisi totalnya.',
          'Jangan bandingkan sisi miring dengan potongan pendeknya saja—pakai sisi penuh!',
          'Untuk bingkai foto yang menyisakan tepi, kurangkan kiri & kanan serta atas & bawah dengan teliti.',
        ],
        villageExample:
          'Panjang sisi segitiga besar 6+3 = 9 cm (bukan 3 cm!), lalu bandingkan alas kecil / alas besar = 6 / 9 = 2 / 3.',
      },
    },
  },

  'mtk-vii-penyajian-data': {
    topicId: 'mtk-vii-penyajian-data',
    analogiDesa:
      'Seperti daftar hadir dan catatan panen pak RT: angka yang berantakan dirapikan ke dalam tabel, diagram batang, atau lingkaran supaya sekali lihat langsung paham.',
    kunciLimaDetik:
      'Diagram batang cocok untuk membandingkan jumlah; diagram lingkaran untuk melihat bagian dari total (100% atau 360°).',
    levels: {
      dasar: {
        title: 'Membaca Tabel & Diagram Batang',
        audienceNote: 'Langsung paham tanpa perlu menghitung rumit',
        simpleStory:
          'Puncak batang paling tinggi artinya jumlahnya paling banyak; batang paling pendek artinya paling sedikit.',
        steps: [
          'Baca judul diagram dan lihat keterangan sumbu bawah serta samping.',
          'Tarik garis lurus mendatar dari ujung batang ke angka di samping.',
          'Selisih = nilai tertinggi dikurangi nilai terendah.',
        ],
        villageExample:
          'Dari grafik panen padi desa, tahun 2024 paling tinggi (12 ton) dan 2022 terendah (8 ton) → selisihnya 4 ton.',
      },
      menengah: {
        title: 'Menghitung Diagram Lingkaran (Persen & Derajat)',
        audienceNote: 'Ubah sudut/persen jadi jumlah nyata dengan 1 rumus mudah',
        simpleStory:
          'Satu lingkaran penuh itu selalu 100% (atau 360°). Kalau satu bagian ditulis 25%, artinya seperempat dari seluruh data.',
        steps: [
          'Persen: (persen yang ditanya / 100) × total data.',
          'Derajat: (sudut yang ditanya / 360) × total data.',
          'Jika satu bagian bertanda siku-siku, sudutnya pasti 90° (= 25%).',
        ],
        villageExample:
          'Dari 40 santri, 25% suka Matematika → 25/100 × 40 = 10 santri.',
      },
      lanjutan: {
        title: 'Cek Grafik Menyesatkan & Diagram Garis',
        audienceNote: 'Berpikir kritis membaca berita dan statistik',
        simpleStory:
          'Kadang grafik terlihat melonjak tinggi padahal angkanya cuma naik sedikit—cek apakah sumbu bawahnya mulai dari 0 atau tidak.',
        steps: [
          'Periksa selalu angka awal dan jarak antar-garis pada sumbu tegak.',
          'Pada diagram garis, kemiringan paling curam = perubahan paling cepat.',
          'Untuk soal lingkaran yang hanya memberi selisih 2 bagian, pakai perbandingan selisih persennya.',
        ],
        villageExample:
          'Jika selisih penggemar MTK (40%) dan IPA (25%) adalah 6 orang → 15% = 6 orang → 100% = 40 orang.',
      },
    },
  },

  // ==================== MATEMATIKA KELAS 8 ====================
  'mtk-viii-1-pangkat-akar': {
    topicId: 'mtk-viii-1-pangkat-akar',
    analogiDesa:
      'Pangkat adalah cara singkat menulis perkalian kembar berulang—seperti 1 pohon berbuah 2, tiap buah tumbuh lagi 2 biji, lalu 2 lagi.',
    kunciLimaDetik:
      'Kali pangkat = pangkat ditambah. Bagi pangkat = pangkat dikurang. Apa pun pangkat 0 = 1!',
    levels: {
      dasar: {
        title: 'Pangkat Itu Perkalian Berulang',
        audienceNote: 'Jaga agar tidak tertukar dengan perkalian biasa',
        simpleStory:
          '2³ bukan 2×3 = 6! Artinya angka 2 dikalikan dengan dirinya sendiri sebanyak 3 kali: 2×2×2 = 8.',
        steps: [
          'Tulis perkaliannya berjajar sebanyak angka pangkat kecil di atas.',
          'Akar kuadrat (√) adalah kebalikannya: cari angka kembar yang dikalikan jadi hasil itu.',
          'Hafalkan kuadrat 1–12 agar cepat (mis. 7² = 49, jadi √49 = 7).',
        ],
        villageExample:
          'Lantai kamar berbentuk persegi luasnya 16 m² → sisi lantai = √16 = 4 meter.',
      },
      menengah: {
        title: 'Sifat Pangkat & Menyederhanakan Akar',
        audienceNote: 'Hitung cepat tanpa harus mengurai panjang',
        simpleStory:
          'Asal angka pokoknya sama, kita cukup main tambah dan kurang pada pangkat kecil di atasnya saja.',
        steps: [
          'aᵐ × aⁿ = aᵐ⁺ⁿ dan aᵐ ÷ aⁿ = aᵐ⁻ⁿ.',
          'Pangkat negatif artinya dibalik jadi pecahan: 2⁻³ = 1/2³ = 1/8.',
          'Pecah isi akar memakai angka kuadrat (4, 9, 16, 25): √12 = √(4×3) = 2√3.',
        ],
        villageExample:
          '2⁴ × 2² = 2⁶ = 64. Dan √50 = √(25×2) = 5√2.',
      },
      lanjutan: {
        title: 'Notasi Ilmiah & Merasionalkan Penyebut',
        audienceNote: 'Standar penulisan jarak bintang dan ukuran bakteri',
        simpleStory:
          'Angka sangat besar seperti jarak bumi ke matahari disingkat dengan ×10ⁿ agar rapi dan tidak salah hitung nol.',
        steps: [
          'Bentuk baku: satu angka di depan koma (1 sampai <10) dikali 10ⁿ.',
          'Angka besar → pangkat positif; angka desimal kecil (0,00...) → pangkat negatif.',
          'Untuk menghilangkan akar di bawah pecahan, kalikan atas & bawah dengan akar yang sama.',
        ],
        villageExample:
          'Jarak 150.000 km = 1,5 × 10⁵ km. Dan 6/√3 = (6√3)/3 = 2√3.',
      },
    },
  },

  'mtk-viii-2-pythagoras': {
    topicId: 'mtk-viii-2-pythagoras',
    analogiDesa:
      'Seperti menyandarkan tangga bambu ke dinding rumah: sisi miring tangga selalu paling panjang dibanding tinggi dinding dan jarak kakinya di tanah.',
    kunciLimaDetik:
      'Cari sisi miring = kuadrat ditambah. Cari sisi tegak/alas = kuadrat besar dikurang kuadrat kecil!',
    levels: {
      dasar: {
        title: 'Mengenal Sisi Miring Segitiga Siku-Siku',
        audienceNote: 'Hanya berlaku pada segitiga yang punya sudut tegak L (90°)',
        simpleStory:
          'Pythagoras cuma berlaku kalau ada sudut siku-siku (seperti sudut tembok dengan lantai). Sisi tepat di seberang sudut siku-siku itulah sisi paling panjang.',
        steps: [
          'Tandailah sudut siku-siku (kotak kecil) lebih dulu.',
          'Sisi di seberangnya = c (sisi miring / paling panjang).',
          'Dua sisi pendek lainnya bebas disebut a dan b.',
        ],
        villageExample:
          'Hafalan emas tukang bangunan: kalau alas 3 m dan tinggi 4 m, maka miringnya pasti 5 m!',
      },
      menengah: {
        title: 'Tiga Pasangan Emas (Tripel Pythagoras)',
        audienceNote: 'Hitung cepat tanpa harus akar besar',
        simpleStory:
          'Kalau tahu pasangan angka sakti (3,4,5), (5,12,13), (8,15,17), dan (7,24,25), kamu bisa langsung tahu jawabannya dalam 2 detik!',
        steps: [
          'Cek apakah 2 sisi yang diketahui adalah kelipatan dari (3,4,5), misal (6,8,10) atau (9,12,15).',
          'Jika bukan, gunakan rumus a² + b² = c² lalu tarik akarnya.',
          'Selalu cek logika: sisi miring harus lebih besar dari sisi tegak.',
        ],
        villageExample:
          'Tangga bambu panjang 5 m disandarkan sejauh 3 m dari dinding → tinggi dinding = 4 m.',
      },
      lanjutan: {
        title: 'Jalan Pintas Peta & Diagonal Ruang',
        audienceNote: 'Soal arah mata angin dan panjang lidi di dalam kotak',
        simpleStory:
          'Untuk soal jalan ke Utara lalu belok ke Timur, gambar dulu tanda panahnya—nanti langsung terlihat segitiga siku-siku.',
        steps: [
          'Gambar rute: Utara-Selatan tegak lurus dengan Timur-Barat.',
          'Jarak terdekat titik awal ke akhir adalah sisi miring segitiga.',
          'Diagonal ruang balok sepanjang p, l, t dihitung dengan √(p² + l² + t²).',
        ],
        villageExample:
          'Santri jalan ke utara 600 m lalu ke timur 800 m → jarak lurus dari awal = 1.000 m (kelipatan 200 dari 3-4-5).',
      },
    },
  },

  'mtk-viii-3-plsv-ptlsv': {
    topicId: 'mtk-viii-3-plsv-ptlsv',
    analogiDesa:
      'Seperti timbangan pasar tradisional dua piring: supaya tetap seimbang, kalau beban kiri diambil 1 kg, beban kanan juga wajib diambil 1 kg.',
    kunciLimaDetik:
      'Pindah ruas = ganti tanda (+ jadi −, × jadi ÷). Khusus pertidaksamaan: dibagi minus, tanda < > dibalik!',
    levels: {
      dasar: {
        title: 'Menyeimbangkan Timbangan Kiri & Kanan',
        audienceNote: 'Mencari 1 angka rahasia x dengan langkah tenang',
        simpleStory:
          'Tujuan kita cuma satu: membuat huruf x sendirian di satu sisi timbangan agar langsung terlihat berapa nilainya.',
        steps: [
          'Pisahkan suku berhuruf x di kiri, angka biasa di kanan.',
          'Setiap angka yang menyeberang tanda "=" berubah jadi kebalikannya (+ jadi −).',
          'Akhiri dengan membagi angka di kanan memakai koefisien di depan x.',
        ],
        villageExample:
          'x + 4 = 10 → pindahkan +4 jadi −4 → x = 10 − 4 = 6. Cek: 6 + 4 = 10 (seimbang!).',
      },
      menengah: {
        title: 'Mengenal Tanda Kurang Dari (<) & Lebih Dari (>)',
        audienceNote: 'Batas minimal dan maksimal dalam soal cerita',
        simpleStory:
          'Beda dengan persamaan yang jawabannya cuma 1 angka, pertidaksamaan jawabannya berupa rentang (misal "minimal Rp10.000" atau "paling banyak 5 anak").',
        steps: [
          'Ingat: "tidak kurang dari / minimal" = ≥ ; "paling banyak / maksimal" = ≤.',
          'Selesaikan dengan cara timbangan yang sama persis.',
          'Uji satu angka yang berada di daerah jawaban untuk memastikan benar.',
        ],
        villageExample:
          'Umur x paling banyak 15 tahun ditulis x ≤ 15.',
      },
      lanjutan: {
        title: 'Aturan Wajib Balik Tanda Saat Bagi Negatif',
        audienceNote: 'Jebakan paling sering di ujian PLSV/PtLSV',
        simpleStory:
          'Ingat 2 < 5, tapi kalau dikali minus menjadi −2 > −5! Itulah kenapa saat membagi atau mengali angka negatif, mulut tandanya wajib dibalik.',
        steps: [
          'Jika angka di depan x positif, tanda tidak berubah.',
          'Jika angka di depan x negatif dan kamu bagi dengannya, LANGSUNG balik tanda (< jadi >, ≤ jadi ≥).',
          'Terapkan pada batas berat jembatan, anggaran belanja, dan nilai minimal lulus.',
        ],
        villageExample:
          '−2x ≤ 8 → bagi kedua sisi dengan −2, balik tandanya → x ≥ −4.',
      },
    },
  },

  'mtk-viii-relasi-fungsi': {
    topicId: 'mtk-viii-relasi-fungsi',
    analogiDesa:
      'Fungsi seperti mesin penggiling padi: masukkan 1 karung gabah (input x), keluar tepat 1 ukuran beras (output y)—tidak boleh ragu-ragu keluar dua hasil sekaligus!',
    kunciLimaDetik:
      'Fungsi: setiap anggota himpunan kiri wajib punya TEPAT 1 pasangan di kanan (tidak jomblo, tidak bercabang).',
    levels: {
      dasar: {
        title: 'Membedakan Relasi & Fungsi',
        audienceNote: 'Cek cepat pakai aturan "setia satu pasangan"',
        simpleStory:
          'Relasi itu hubungan bebas (misal "suka makanan apa"). Fungsi itu aturan ketat: setiap santri di daftar kiri punya tepat 1 tanggal lahir di kanan.',
        steps: [
          'Lihat anggota sebelah kiri (Domain) saja.',
          'Ada yang tidak punya panah? → BUKAN fungsi.',
          'Ada yang panahnya bercabang dua? → BUKAN fungsi.',
        ],
        villageExample:
          'Jika Budi cuma menunjuk 1 nomor absen dan Ani cuma menunjuk 1 nomor absen → itu Fungsi.',
      },
      menengah: {
        title: 'Mengisi Mesin Rumus f(x)',
        audienceNote: 'Tinggal tukar huruf x dengan angka yang dimasukkan',
        simpleStory:
          'Kalau mesinnya bertuliskan f(x) = 2x + 3 dan ditanya f(4), cukup ganti setiap x dengan angka 4.',
        steps: [
          'Tulis rumus aslinya dengan x diganti tanda kurung kosong: f( ) = 2( ) + 3.',
          'Masukkan angkanya ke dalam kurung.',
          'Hitung memakai urutan KABATAKU (kali dulu, baru tambah).',
        ],
        villageExample:
          'f(4) = 2(4) + 3 = 8 + 3 = 11.',
      },
      lanjutan: {
        title: 'Mencari Rumus Fungsi & Nilai Balik',
        audienceNote: 'Soal tantangan mengetahui f(a) dan f(b)',
        simpleStory:
          'Jika hasil keluarannya diketahui dan ditanya angka masukannya, sama saja seperti menyelesaikan PLSV sederhana.',
        steps: [
          'Jika f(x) = ax + b = angka, selesaikan seperti timbangan untuk mencari x.',
          'Jika diketahui dua nilai f(p) dan f(q), kurangkan untuk menemukan gradien a.',
          'Substitusi a kembali untuk menemukan nilai b.',
        ],
        villageExample:
          'Mesin f(x) = 2x + 1 menghasilkan 9 → 2x + 1 = 9 → 2x = 8 → x = 4.',
      },
    },
  },

  'mtk-viii-garis-lurus': {
    topicId: 'mtk-viii-garis-lurus',
    analogiDesa:
      'Gradien (m) itu kemiringan jalan desa atau tanjakan bukit: makin curam tanjakannya, makin besar angkanya. Jalan datar kemiringannya nol.',
    kunciLimaDetik:
      'y = mx + c → m adalah kemiringan (naik +, turun −), c adalah titik potong di sumbu tegak y.',
    levels: {
      dasar: {
        title: 'Baca Kemiringan Naik atau Turun',
        audienceNote: 'Cukup lihat dari kiri ke kanan seperti membaca tulisan',
        simpleStory:
          'Baca grafik dari kiri ke kanan: kalau jalannya menanjak ke atas, gradien positif (+). Kalau menurun ke bawah, gradien negatif (−).',
        steps: [
          'Tanjakan = + (tegak / mendatar).',
          'Turunan = − (tegak / mendatar).',
          'Titik awal saat x = 0 adalah angka konstanta c.',
        ],
        villageExample:
          'Tangga naik 2 m setiap maju 4 m → kemiringan m = 2/4 = 1/2.',
      },
      menengah: {
        title: 'Gradien dari Dua Titik & Persamaan Garis',
        audienceNote: 'Menghitung gradien pakai rumus selisih tinggi dibagi selisih jarak',
        simpleStory:
          'Cari berapa beda naiknya (y₂ − y₁) lalu bagi dengan beda majunya (x₂ − x₁).',
        steps: [
          'Tandai titik pertama (x₁, y₁) dan titik kedua (x₂, y₂) agar tidak tertukar.',
          'm = (y₂ − y₁) / (x₂ − x₁).',
          'Masukkan m dan satu titik ke y − y₁ = m(x − x₁).',
        ],
        villageExample:
          'Melalui (1, 2) dan (3, 6): m = (6 − 2) / (3 − 1) = 4/2 = 2.',
      },
      lanjutan: {
        title: 'Garis Sejajar, Tegak Lurus & Tarif Linear',
        audienceNote: 'Trik cepat menentukan gradien dan biaya ojek/taksi',
        simpleStory:
          'Dua rel kereta yang sejajar kemiringannya pasti kembar sama. Kalau berpotongan tegak lurus, hasil kali kedua kemiringannya = −1.',
        steps: [
          'Sejajar: m₁ = m₂.',
          'Tegak lurus: balik pecahannya dan ganti tanda (misal 2 menjadi −1/2).',
          'Pada tarif ojek: ongkos buka pintu = c, tarif per km = m.',
        ],
        villageExample:
          'Biaya awal ojek Rp5.000 ditambah Rp2.000/km → y = 2.000x + 5.000.',
      },
    },
  },

  'mtk-viii-statistika': {
    topicId: 'mtk-viii-statistika',
    analogiDesa:
      'Seperti menimbang hasil panen beberapa petak sawah: Mean itu rata-ratanya, Median itu yang paling tengah setelah diurutkan, Modus itu angka yang paling sering muncul.',
    kunciLimaDetik:
      'Mean = rata-rata, Median = tengah (wajib urutkan dulu!), Modus = paling ramai.',
    levels: {
      dasar: {
        title: 'Mean, Median & Modus Data Kecil',
        audienceNote: 'Tiga kata kunci yang mudah diingat dengan trik bahasa',
        simpleStory:
          'Ingat: MOdus = paling MOncol (sering muncul). MEdian = posisi tEngah. Mean = dibagi rata ke semua.',
        steps: [
          'Selalu URUTKAN angka dari paling kecil ke paling besar terlebih dahulu.',
          'Coret ujung kiri dan kanan bergantian untuk menemukan Median.',
          'Jumlahkan semua data lalu bagi banyak data untuk menemukan Mean.',
        ],
        villageExample:
          'Data umur: 12, 13, 13, 14, 15. Modus = 13, Median = 13, Mean = 67 ÷ 5 = 13,4.',
      },
      menengah: {
        title: 'Membaca Tabel Frekuensi & Jangkauan',
        audienceNote: 'Hitung rata-rata dari tabel jumlah santri per nilai',
        simpleStory:
          'Kalau ada 5 santri bernilai 80, jangan cuma tambahkan 80 satu kali—kalikan dulu 80 × 5!',
        steps: [
          'Buat kolom tambahan (nilai × frekuensi), lalu jumlahkan.',
          'Bagi jumlah itu dengan total banyaknya orang (total frekuensi).',
          'Jangkauan = nilai terbesar dikurangi nilai terkecil.',
        ],
        villageExample:
          'Nilai 70 (2 orang) dan 90 (2 orang) → (140 + 180) ÷ 4 = 80.',
      },
      lanjutan: {
        title: 'Kuartil & Rata-Rata Gabungan',
        audienceNote: 'Menentukan nilai siswa susulan tanpa bingung',
        simpleStory:
          'Gunakan "Total Awal = Rata-rata × Jumlah Orang". Selisih total baru dan total lama adalah nilai orang yang baru masuk.',
        steps: [
          'Hitung total nilai lama = mean lama × jumlah awal.',
          'Hitung total nilai baru = mean baru × jumlah baru.',
          'Nilai susulan = total baru − total lama.',
        ],
        villageExample:
          '4 anak rata-rata 70 (total 280). Masuk 1 anak sehingga rata-rata jadi 74 (total 370). Nilai anak baru = 370 − 280 = 90.',
      },
    },
  },

  // ==================== MATEMATIKA KELAS 9 ====================
  'mtk-ix-1-spldv': {
    topicId: 'mtk-ix-1-spldv',
    analogiDesa:
      'Seperti menebak harga 1 buku dan 1 pena dari dua struk belanja warung yang berbeda isinya.',
    kunciLimaDetik:
      'Tanda sama → kurangkan! Tanda beda → jumlahkan! Setelah 1 harga ketemu, langsung masukkan ke struk termudah.',
    levels: {
      dasar: {
        title: 'Tebak Harga Dua Barang dari Struk',
        audienceNote: 'Memahami maksud 2 persamaan tanpa rumus panjang',
        simpleStory:
          'Kalau ada 2 barang tidak tahu harganya, cukup 1 nota belanja belum cukup. Tapi kalau ada 2 nota belanja berbeda, kita bisa bandingkan bedanya!',
        steps: [
          'Beri nama singkat: x untuk barang pertama, y untuk barang kedua.',
          'Tuliskan kedua nota belanja menjadi 2 baris persamaan.',
          'Bandingkan selisih kedua nota untuk melihat harga 1 barang.',
        ],
        villageExample:
          '2 kopi + 1 teh = Rp9.000, sedangkan 1 kopi + 1 teh = Rp6.000 → bedanya 1 kopi = Rp3.000!',
      },
      menengah: {
        title: 'Metode Gabungan (Eliminasi + Substitusi)',
        audienceNote: 'Cara paling cepat dipakai di kelas dan ujian',
        simpleStory:
          'Samakan jumlah salah satu barang di kedua nota, lalu kurangkan agar barang itu hilang sementara—tersisa 1 barang yang langsung ketemu harganya.',
        steps: [
          'Pilih barang yang paling mudah disamakan angkanya.',
          'Samakan koefisiennya, lalu kurangkan (jika tanda sama) atau jumlahkan (jika tanda beda).',
          'Masukkan hasil yang didapat ke persamaan paling pendek untuk cari barang kedua.',
        ],
        villageExample:
          'Setelah 1 kopi = Rp3.000, masukkan ke 1 kopi + 1 teh = Rp6.000 → 1 teh = Rp3.000.',
      },
      lanjutan: {
        title: 'Trik Jumlah Langsung & Soal Parkir/Umur',
        audienceNote: 'Hemat waktu pada soal TKA tanpa mencari satu per satu',
        simpleStory:
          'Kalau soal menanyakan harga 1 paket (x + y), cek dulu apakah menjumlahkan kedua persamaan langsung menghasilkan angka kembar!',
        steps: [
          'Pada soal parkir: mobil beroda 4, motor beroda 2.',
          'Pada soal umur: ingat "5 tahun lalu" kurangi kedua umur dengan 5.',
          'Baca kalimat tanya paling akhir dengan teliti (x, y, atau x + y?).',
        ],
        villageExample:
          '2x + 3y = 19.000 dan 3x + 2y = 21.000. Jumlahkan langsung: 5x + 5y = 40.000 → dibagi 5 → x + y = Rp8.000!',
      },
    },
  },

  'mtk-ix-2-bangun-ruang': {
    topicId: 'mtk-ix-2-bangun-ruang',
    analogiDesa:
      'Tabung seperti kaleng susu/toren air desa, kerucut seperti caping petani atau tumpeng, dan bola seperti bola sepak.',
    kunciLimaDetik:
      'Volume tabung = alas × tinggi. Kerucut = 1/3 tabung. Selimut kerucut pakai garis miring s, bukan tinggi t!',
    levels: {
      dasar: {
        title: 'Kenali Benda Nyata & Ukuran r, t, s',
        audienceNote: 'Membedakan jari-jari, diameter, tinggi, dan sisi miring',
        simpleStory:
          'Kalau diberi diameter (lebar penuh lingkaran), selalu bagi 2 dulu agar dapat jari-jari (r) dari tengah ke tepi.',
        steps: [
          'Pakai π = 22/7 kalau r kelipatan 7 (7, 14, 21). Selain itu pakai 3,14.',
          'Volume = seberapa banyak air bisa muat di dalamnya.',
          'Luas permukaan = seberapa luas cat/kertas untuk membungkus luarnya.',
        ],
        villageExample:
          'Kaleng toren air tanpa tutup hanya punya 1 lingkaran di bawah (bukan 2!).',
      },
      menengah: {
        title: 'Hitung Tabung, Kerucut & Bola',
        audienceNote: 'Hafalan rapi rumus sisi lengkung tanpa bingung',
        simpleStory:
          'Volume 3 caping kerucut sama persis dengan isi 1 tabung yang alas dan tingginya sama. Itulah mengapa kerucut selalu dikali 1/3.',
        steps: [
          'Tabung: V = π r² t ; selimut = 2π r t.',
          'Kerucut: cari dulu s = √(r² + t²) → luas selimut = π r s ; V = 1/3 π r² t.',
          'Bola: L = 4π r² ; V = 4/3 π r³.',
        ],
        villageExample:
          'Caping r = 7 cm, t = 24 cm → Pythagoras (7,24,25) → s = 25 cm → luas = 22/7 × 7 × 25 = 550 cm².',
      },
      lanjutan: {
        title: 'Bangun Gabungan & Setengah Bola Pejal',
        audienceNote: 'Hati-hati bagian sambungan dalam tidak ikut dicat',
        simpleStory:
          'Kalau mangkuk setengah bola padat (seperti belahan semangka), kulit luarnya 2πr² ditambah daging datar atasnya πr² = 3πr².',
        steps: [
          'Volume bangun gabungan cukup dijumlahkan biasa.',
          'Luas permukaan luar: jangan hitung lingkaran sambungan yang tersembunyi di dalam.',
          'Perbandingan isi kerucut : bola : tabung (t = 2r) selalu 1 : 2 : 3.',
        ],
        villageExample:
          'Setengah bola berongga (tempurung kelapa) = 2πr²; setengah bola padat (semangka dibelah) = 3πr².',
      },
    },
  },

  'mtk-ix-transformasi': {
    topicId: 'mtk-ix-transformasi',
    analogiDesa:
      'Empat gerak mudah seperti memindahkan sajadah di musholla: digeser (translasi), dicerminkan (refleksi), diputar (rotasi), atau diperbesar/diperkecil (dilatasi).',
    kunciLimaDetik:
      'Geser = tinggal tambah. Cermin = balik tanda. Putar 90° = tukar x dan y. Dilatasi = kalikan skala!',
    levels: {
      dasar: {
        title: 'Kenali 4 Gerak Benda',
        audienceNote: 'Pahami artinya tanpa perlu hafalan rumus berat',
        simpleStory:
          'Semua gerak itu cuma memindahkan titik ke tempat baru. Geser, cermin, dan putar tidak mengubah ukuran; hanya dilatasi yang mengubah besar-kecil.',
        steps: [
          'Translasi (geser): kanan (+), kiri (−), atas (+), bawah (−).',
          'Refleksi (cermin): jarak benda ke cermin sama dengan jarak bayangan ke cermin.',
          'Dilatasi (skala): jarak dari titik pusat dikali angka skala k.',
        ],
        villageExample:
          'Titik (2, 3) digeser 3 ke kanan dan 1 ke atas → (2+3, 3+1) = (5, 4).',
      },
      menengah: {
        title: 'Aturan Cepat Cermin & Putar',
        audienceNote: 'Hafalan simpel tanpa perlu menggambar ulang panjang',
        simpleStory:
          'Saat bercermin di sumbu-X (lantai mendatar), posisi kanan-kiri tetap, hanya atas-bawah yang terbalik (tanda y berubah).',
        steps: [
          'Cermin sumbu-X: (x, y) → (x, −y). Cermin sumbu-Y: (x, y) → (−x, y).',
          'Putar 180° di pusat (0,0): balik kedua tanda → (−x, −y).',
          'Dilatasi skala k di (0,0): (x, y) → (kx, ky).',
        ],
        villageExample:
          'Titik (4, 5) dicerminkan terhadap sumbu-X → (4, −5).',
      },
      lanjutan: {
        title: 'Transformasi Ganda & Kekongruenan',
        audienceNote: 'Kerjakan urut satu per satu dari langkah pertama ke kedua',
        simpleStory:
          'Jika soal menyebut dua gerak sekaligus (misal digeser lalu dicerminkan), jangan digabung di kepala—tulis hasilnya satu tahap dulu!',
        steps: [
          'Kerjakan gerak pertama dulu, catat titik bayangan sementara (x\', y\').',
          'Pakai titik sementara itu untuk gerak kedua.',
          'Dua segitiga kongruen bila sisinya sama panjang semua (SSS), atau kombinasi sudut-sisi yang sesuai.',
        ],
        villageExample:
          'Cermin sumbu-Y lalu putar 180°: (2, 3) → (−2, 3) → (2, −3).',
      },
    },
  },

  'mtk-smp-6-statistika-peluang': {
    topicId: 'mtk-smp-6-statistika-peluang',
    analogiDesa:
      'Seperti arisan atau undian hadiah jalan sehat: peluang adalah perbandingan banyaknya kupon namamu dibagi seluruh kupon di dalam toples.',
    kunciLimaDetik:
      'Peluang = yang diharapkan / seluruh kemungkinan (selalu antara 0 sampai 1).',
    levels: {
      dasar: {
        title: 'Mengenal Kemungkinan Pasti, Mungkin & Mustahil',
        audienceNote: 'Dasar logika sehari-hari sebelum hitung pecahan',
        simpleStory:
          'Matahari terbit besok pagi itu pasti (peluang 1). Manusia terbang tanpa sayap itu mustahil (peluang 0). Selain itu nilainya pecahan di antara 0 dan 1.',
        steps: [
          'Hitung semua hasil yang mungkin terjadi (misal dadu punya 6 sisi).',
          'Hitung hasil yang diminta soal (misal angka genap ada 3: 2, 4, 6).',
          'Bagi: 3 / 6 = 1/2.',
        ],
        villageExample:
          'Di toples ada 1 permen merah dan 3 permen hijau → peluang terambil merah = 1/4.',
      },
      menengah: {
        title: 'Frekuensi Harapan & Peluang Komplemen',
        audienceNote: 'Memperkirakan berapa kali sesuatu muncul jika dicoba berkali-kali',
        simpleStory:
          'Jika peluang hujan 1/4 dan diamati selama 20 hari, kira-kira akan hujan 1/4 × 20 = 5 hari.',
        steps: [
          'Frekuensi harapan = peluang × banyaknya percobaan.',
          'Peluang TIDAK terjadi = 1 − peluang terjadi.',
          'Dua koin dilempar bersama punya 4 kemungkinan (AA, AG, GA, GG).',
        ],
        villageExample:
          'Peluang lulus ujian 0,85 → peluang tidak lulus = 1 − 0,85 = 0,15.',
      },
      lanjutan: {
        title: 'Pemilihan Sampel Tidak Bias & Dadu Ganda',
        audienceNote: 'Memahami survei jujur dan tabel 36 pasang dadu',
        simpleStory:
          'Kalau ingin tahu makanan favorit satu desa, jangan cuma bertanya di warung bakso—pilih orang secara acak dari semua dusun!',
        steps: [
          'Sampel representatif = diambil acak & mewakili semua kelompok.',
          'Dua dadu dilempar bersama memiliki total 6 × 6 = 36 pasangan.',
          'Peluang jumlah 7 paling besar: ada 6 pasang → 6/36 = 1/6.',
        ],
        villageExample:
          'Menanyakan minat olahraga hanya pada klub bola adalah sampel bias karena mengabaikan warga lain.',
      },
    },
  },

  // ==================== PENGAYAAN MATEMATIKA ====================
  'mtk-vii-garis-sudut-bangun': {
    topicId: 'mtk-vii-garis-sudut-bangun',
    analogiDesa:
      'Sudut siku-siku seperti pojok pintu (90°), sudut lurus seperti jalan rata (180°), dan satu putaran penuh seperti arah jarum jam kembali ke angka 12 (360°).',
    kunciLimaDetik:
      'Berpenyiku = 90°, berpelurus = 180°, total 3 sudut segitiga = 180°!',
    levels: {
      dasar: {
        title: 'Tiga Sudut Utama yang Wajib Dikenal',
        audienceNote: 'Langsung lihat dari sudut pintu dan jam dinding',
        simpleStory:
          'Kurang dari siku-siku = lancip (tajam). Pas pojok tembok = siku-siku (90°). Lebih lebar dari pojok tembok = tumpul.',
        steps: [
          'Dua sudut yang membentuk pojok siku-siku jumlahnya 90°.',
          'Dua sudut di atas garis lurus jumlahnya 180°.',
          'Sudut yang saling bertolak belakang (huruf X) besarnya selalu sama.',
        ],
        villageExample:
          'Jika satu sudut lurus terbagi dua dan sisi kiri 120°, sisi kanan = 180° − 120° = 60°.',
      },
      menengah: {
        title: 'Sudut pada Dua Garis Sejajar & Segitiga',
        audienceNote: 'Trik huruf Z dan F pada garis sejajar',
        simpleStory:
          'Bayangkan jalan raya kembar dipotong satu jalan miring: semua sudut lancip sama besar, semua sudut tumpul sama besar!',
        steps: [
          'Sudut dalam berseberangan (huruf Z) selalu sama besar.',
          'Sudut sehadap (huruf F) selalu sama besar.',
          'Total ketiga sudut di dalam setiap segitiga selalu tepat 180°.',
        ],
        villageExample:
          'Segitiga sama sisi punya 3 sudut kembar: 180° ÷ 3 = 60° masing-masing.',
      },
      lanjutan: {
        title: 'Gabungan Sudut & Aljabar serta Segi Empat',
        audienceNote: 'Menyelesaikan sudut berbentuk huruf x',
        simpleStory:
          'Susun dulu jumlahnya (= 90° atau = 180°), cari x seperti timbangan, baru masukkan x ke sudut yang ditanyakan.',
        steps: [
          'Hati-hati: jangan berhenti saat nilai x ketemu bila soal meminta besar sudut.',
          'Total 4 sudut segi empat selalu 360°.',
          'Luas trapesium = 1/2 × (atas + bawah) × tinggi.',
        ],
        villageExample:
          'Sudut 2x dan 3x berpelurus → 5x = 180° → x = 36° → sudut kecil = 72°.',
      },
    },
  },

  'mtk-viii-pola-barisan': {
    topicId: 'mtk-viii-pola-barisan',
    analogiDesa:
      'Seperti menabung uang saku rutin di celengan bambu: kalau tiap hari bertambah Rp2.000, kita bisa langsung menebak isi celengan di hari ke-30.',
    kunciLimaDetik:
      'Tambah tetap = Aritmetika (Uₙ = a + (n−1)b). Kali tetap = Geometri (Uₙ = a·rⁿ⁻¹).',
    levels: {
      dasar: {
        title: 'Tebak Angka Berikutnya dengan Melompat',
        audienceNote: 'Mencari selisih atau lompatan tiap angka',
        simpleStory:
          'Lihat bedanya dari angka pertama ke angka kedua: apakah ditambah angka sama terus, atau dikali angka sama terus?',
        steps: [
          'Cek lompatan tambah: 2, 5, 8, 11 (+3 terus → berikutnya 14).',
          'Cek lompatan kali: 2, 4, 8, 16 (×2 terus → berikutnya 32).',
          'Coba urutkan beberapa langkah dulu untuk memastikan polanya cocok.',
        ],
        villageExample:
          'Barisan kursi di aula musholla: baris 1 ada 10 kursi, baris 2 ada 12, baris 3 ada 14 → baris 4 ada 16 kursi.',
      },
      menengah: {
        title: 'Langsung Loncat ke Suku ke-20',
        audienceNote: 'Tidak perlu menulis sampai 20 kali',
        simpleStory:
          'Dari suku ke-1 ke suku ke-20, kita cuma melompat sebanyak 19 kali (n − 1), bukan 20 kali!',
        steps: [
          'Catat angka pertama (a) dan besar lompatan (b).',
          'Jumlah lompatan = n − 1.',
          'Uₙ = a + (n − 1) × b.',
        ],
        villageExample:
          'Hari ke-1 baca 5 halaman, tiap hari tambah 2 halaman → hari ke-10 = 5 + 9×2 = 23 halaman.',
      },
      lanjutan: {
        title: 'Jumlah Total Tabungan (Deret Gauss)',
        audienceNote: 'Menjumlahkan puluhan baris dalam 5 detik',
        simpleStory:
          'Pasangkan angka paling depan dengan paling belakang: jumlah tiap pasangan selalu sama persis!',
        steps: [
          'Jumlah aritmetika: Sₙ = (n / 2) × (awal + akhir).',
          'Pada geometri pembelahan sel, cek berapa kali membelah (waktu total ÷ waktu belah).',
          'Uji pada 3 angka pertama untuk memastikan tidak selisih 1 langkah.',
        ],
        villageExample:
          'Jumlah 1+2+3+...+10 = (10/2) × (1+10) = 5 × 11 = 55.',
      },
    },
  },

  'mtk-viii-lingkaran': {
    topicId: 'mtk-viii-lingkaran',
    analogiDesa:
      'Seperti roda sepeda atau bibir sumur: keliling adalah panjang tali untuk memutari pinggirnya, luas adalah tutup papan di atasnya.',
    kunciLimaDetik:
      'K = 2πr, L = πr². Sudut pusat = 2× sudut keliling yang menghadap busur sama!',
    levels: {
      dasar: {
        title: 'Keliling & Luas Lingkaran',
        audienceNote: 'Kenali jari-jari r dan diameter d',
        simpleStory:
          'Diameter itu garis lurus penuh menyeberang bibir sumur; jari-jari cuma separuhnya dari tengah ke pinggir.',
        steps: [
          'Jika r kelipatan 7, pakai π = 22/7 agar angkanya enak dibagi.',
          'Roda berputar 1 kali menempuh jarak tepat sama dengan kelilingnya.',
          'Luas = π × r × r (jangan tertukar dengan 2 × π × r!).',
        ],
        villageExample:
          'Sumur jari-jari 7 dm → keliling bibirnya = 2 × 22/7 × 7 = 44 dm.',
      },
      menengah: {
        title: 'Busur, Juring & Sudut Keliling',
        audienceNote: 'Bagian kue martabak bulat sesuai besar sudut',
        simpleStory:
          'Sudut di tengah (sudut pusat) selalu tepat DUA KALI lebih besar daripada sudut di pinggir lingkaran (sudut keliling).',
        steps: [
          'Panjang busur atau luas juring = (sudut / 360°) × keliling atau luas penuh.',
          'Sudut keliling menghadap diameter selalu 90° (siku-siku).',
          'Cek dulu apakah menghadap busur yang sama persis.',
        ],
        villageExample:
          'Jika sudut keliling 40°, maka sudut pusat yang menghadap busur sama = 80°.',
      },
      lanjutan: {
        title: 'Garis Singgung Dua Roda',
        audienceNote: 'Seperti rantai atau sabuk mesin penggiling padi',
        simpleStory:
          'Rantai yang lurus menyentuh kedua roda selalu membentuk sudut 90° terhadap jari-jarinya sehingga berlaku Pythagoras.',
        steps: [
          'Persekutuan luar: jari-jari dikurangkan (R − r).',
          'Persekutuan dalam: jari-jari dijumlahkan (R + r).',
          'Gunakan d² = p² − (R ± r)².',
        ],
        villageExample:
          'Jarak pusat p = 10 cm, R = 5 cm, r = 1 cm → luar: √(10² − 4²). Untuk (R−r)=6 → d = 8 cm.',
      },
    },
  },

  'mtk-viii-bangun-ruang-datar': {
    topicId: 'mtk-viii-bangun-ruang-datar',
    analogiDesa:
      'Kubus seperti dadu, balok seperti bata/kardus mie instan, prisma seperti tenda kemah segitiga, dan limas seperti atap gazebo atau piramida.',
    kunciLimaDetik:
      'Volume prisma = Luas Alas × Tinggi. Volume limas = 1/3 × Luas Alas × Tinggi!',
    levels: {
      dasar: {
        title: 'Hitung Kubus & Balok Sehari-hari',
        audienceNote: 'Volume = isi air, permukaan = luas kardus luar',
        simpleStory:
          'Kubus punya 6 dinding persegi sama besar dan 12 rusuk sama panjang. Balok tinggal kalikan panjang × lebar × tinggi.',
        steps: [
          'Kubus: V = s³, Luas = 6 × s², Total rusuk = 12 × s.',
          'Balok: V = p × l × t.',
          'Ingat 1 liter = 1.000 cm³ = 1 dm³.',
        ],
        villageExample:
          'Bak mandi 100 cm × 50 cm × 60 cm → V = 300.000 cm³ = 300 liter air.',
      },
      menengah: {
        title: 'Prisma & Limas',
        audienceNote: 'Semua prisma atas-bawah sama; semua limas ujungnya runcing',
        simpleStory:
          'Kalau bangunnya berdiri lurus sampai atas (prisma), volumenya langsung Luas Alas × Tinggi. Kalau ujungnya runcing (limas), kali 1/3!',
        steps: [
          'Cari dulu bentuk alasnya (segitiga, persegi, atau trapesium).',
          'Untuk luas permukaan limas, hitung luas alas + luas semua segitiga sisi tegak.',
          'Tinggi segitiga sisi tegak sering dicari memakai Pythagoras.',
        ],
        villageExample:
          'Limas persegi alas 6 cm, tinggi 10 cm → V = 1/3 × 36 × 10 = 120 cm³.',
      },
      lanjutan: {
        title: 'Kerangka Kawat & Balok Tanpa Tutup',
        audienceNote: 'Menghitung sisa kawat dan biaya cat dinding',
        simpleStory:
          'Untuk membuat kerangka dari kawat, hitung panjang seluruh rusuk (bukan luasnya). Untuk mengecat dinding ruangan, lantai dan atap tidak ikut dihitung!',
        steps: [
          'Kerangka balok = 4(p + l + t).',
          'Sisa kawat = kawat tersedia − kerangka yang dibuat.',
          'Baca teliti apakah wadahnya tertutup rapat atau terbuka tanpa tutup.',
        ],
        villageExample:
          'Kerangka balok 10×5×4 cm butuh 4(10+5+4) = 76 cm kawat.',
      },
    },
  },

  'mtk-ix-3-fungsi-kuadrat': {
    topicId: 'mtk-ix-3-fungsi-kuadrat',
    analogiDesa:
      'Grafik kuadrat berbentuk lengkungan parabola—persis seperti lintasan bola yang ditendang tinggi ke udara atau pancuran air selang.',
    kunciLimaDetik:
      'a > 0 senyum (terbuka ke atas, punya nilai terendah); a < 0 cemberut (terbuka ke bawah, punya puncak tertinggi)!',
    levels: {
      dasar: {
        title: 'Kenali Bentuk Lengkungan Senyum & Cemberut',
        audienceNote: 'Baca arah kurva langsung dari angka depan x²',
        simpleStory:
          'Tidak usah takut melihat x². Lihat saja angka di depannya: kalau positif kurvanya tersenyum (∪), kalau negatif cemberut (∩).',
        steps: [
          'Positif (a > 0) = terbuka ke atas, punya titik paling bawah.',
          'Negatif (a < 0) = terbuka ke bawah, punya puncak paling tinggi.',
          'Angka terakhir (c) menunjukkan tempat kurva memotong garis tegak y.',
        ],
        villageExample:
          'Lemparan bola selalu punya angka depan negatif karena melengkung naik lalu jatuh ke tanah.',
      },
      menengah: {
        title: 'Mencari Akar Pemfaktoran & Titik Puncak',
        audienceNote: 'Dua angka dikali jadi c, ditambah jadi b',
        simpleStory:
          'Untuk memecah x² + 5x + 6 = 0, cari dua angka yang kalau dikali hasilnya 6 dan kalau ditambah hasilnya 5 (yaitu 2 dan 3).',
        steps: [
          'Tulis (x + p)(x + q) = 0 sehingga akarnya x = −p dan x = −q.',
          'Posisi tengah puncak: xₚ = −b / (2a).',
          'Masukkan xₚ kembali ke rumus untuk mendapat tinggi maksimum yₚ.',
        ],
        villageExample:
          'x² + 5x + 6 = 0 → (x + 2)(x + 3) = 0 → x = −2 atau x = −3.',
      },
      lanjutan: {
        title: 'Diskriminan, Optimasi & Logaritma Dasar',
        audienceNote: 'Menentukan tinggi puncak dan kebalikan pangkat',
        simpleStory:
          'Logaritma hanyalah kebalikan pangkat: kalau 2³ = 8, maka ²log 8 = 3 ("2 pangkat berapa yang jadi 8?").',
        steps: [
          'D = b² − 4ac: D > 0 (2 akar), D = 0 (1 akar kembar), D < 0 (tak punya akar real).',
          'Pada soal pagar kawat terluas, susun persamaan luas L(x) lalu cari puncaknya.',
          'Ingat cepat: ᵃlog 1 = 0 dan ᵃlog a = 1.',
        ],
        villageExample:
          'Roket h(t) = 20t − 5t² mencapai puncak saat t = −20/(2×−5) = 2 s → tinggi puncak = 40 − 20 = 20 m.',
      },
    },
  },

  // ==================== IPA FISIKA KELAS 7 ====================
  'fis-vii-1-sains-pengukuran': {
    topicId: 'fis-vii-1-sains-pengukuran',
    analogiDesa:
      'Seperti menimbang beras pakai timbangan baku di warung: kalau diukur pakai jengkal tangan hasilnya beda-beda, maka ilmuwan memakai satuan yang sama di seluruh dunia (meter, kilogram, detik).',
    kunciLimaDetik:
      'Variabel bebas = yang diubah. Variabel terikat = hasil yang diukur. Variabel kontrol = yang dibuat sama!',
    levels: {
      dasar: {
        title: 'Mengenal 7 Satuan Baku (SI)',
        audienceNote: 'Pahami kenapa satuan harus seragam',
        simpleStory:
          'Panjang pakai meter (m), massa pakai kilogram (kg), waktu pakai sekon/detik (s), suhu pakai Kelvin (K). Ini kesepakatan seluruh dunia agar tidak salah ukuran.',
        steps: [
          'Bedakan besaran pokok (dasar, cuma 7) dengan besaran turunan (gabungan seperti luas dan kecepatan).',
          'Saat membaca penggaris, posisi mata harus lurus tegak di atas angka.',
          'Volume batu tak beraturan diukur dari kenaikan tinggi air di gelas ukur.',
        ],
        villageExample:
          'Gelas ukur berisi 40 mL air, dicelupi batu jadi 65 mL → volume batu = 65 − 40 = 25 mL.',
      },
      menengah: {
        title: 'Variabel Percobaan & Jangka Sorong',
        audienceNote: 'Cara menentukan sebab-akibat percobaan sains',
        simpleStory:
          'Kalau menanam kacang hijau di tempat terang dan gelap: cahaya yang dibedakan = variabel bebas; tinggi tumbuh kacang yang diukur = variabel terikat.',
        steps: [
          'Pastikan jenis tanah dan banyak air penyiraman disamakan (variabel kontrol).',
          'Jangka sorong (0,01 cm): baca Skala Utama di kiri angka 0 nonius + (garis berimpit × 0,01).',
          'Mikrometer sekrup (0,01 mm): lebih teliti 10× dari jangka sorong.',
        ],
        villageExample:
          'Skala utama 3,4 cm dan nonius berimpit garis ke-6 → hasil ukur = 3,46 cm.',
      },
      lanjutan: {
        title: 'Ketelitian Alat & Analisis Dimensi Awal',
        audienceNote: 'Memilih alat ukur paling tepat untuk tiap benda',
        simpleStory:
          'Mistar cocok untuk buku, jangka sorong cocok untuk diameter pipa/kelereng, dan mikrometer cocok untuk tebal kertas atau kawat tipis.',
        steps: [
          'Baca batas setengah milimeter (0,5 mm) yang tersembunyi di bawah garis mikrometer.',
          'Ubah semua hasil ukur ke satuan SI sebelum dihitung lebih lanjut.',
          'Ulangi pengukuran agar kesalahan baca bisa diminimalkan.',
        ],
        villageExample:
          'Tebal kawat rambut diukur mikrometer: 2,5 mm + 18 × 0,01 mm = 2,68 mm.',
      },
    },
  },

  'fis-vii-2-zat-perubahannya': {
    topicId: 'fis-vii-2-zat-perubahannya',
    analogiDesa:
      'Padat seperti barisan santri yang rapat rapi di shaf shalat, cair seperti santri yang bergerak santai di halaman, gas seperti santri yang berlari bebas ke seluruh lapangan.',
    kunciLimaDetik:
      'Massa jenis ρ = massa / volume. Lebih berat dari air (ρ > 1 g/cm³) tenggelam; lebih ringan mengapung!',
    levels: {
      dasar: {
        title: 'Wujud Zat & Perubahan Fisika vs Kimia',
        audienceNote: 'Membedakan air membeku vs kayu terbakar',
        simpleStory:
          'Es mencair masih tetap air (perubahan fisika, bisa dibekukan lagi). Kayu terbakar jadi abu tidak bisa kembali jadi kayu (perubahan kimia).',
        steps: [
          'Padat → cair (mencair), cair → gas (menguap), gas → cair (mengembun).',
          'Ciri perubahan kimia: muncul bau baru, warna berubah permanen, gas/asap, atau endapan.',
          'Es batu mengapung di air karena lebih ringan (massa jenis lebih kecil).',
        ],
        villageExample:
          'Besi berkarat dan nasi basi adalah perubahan kimia karena sifat zatnya berubah total.',
      },
      menengah: {
        title: 'Menghitung Massa Jenis (ρ = m / V)',
        audienceNote: 'Trik segitiga m di atas, ρ dan V di bawah',
        simpleStory:
          'Satu liter besi jauh lebih berat daripada satu liter kapas. Kerapatan isi benda itulah yang disebut massa jenis.',
        steps: [
          'Gunakan satuan serasi: g/cm³ atau kg/m³ (1 g/cm³ = 1.000 kg/m³).',
          'Tutup huruf yang dicari di segitiga m–ρ–V.',
          'Bandingkan ρ benda dengan ρ air (1 g/cm³) untuk tebak apung/tenggelam.',
        ],
        villageExample:
          'Batu bermassa 200 g volumenya 100 cm³ → ρ = 200 / 100 = 2 g/cm³ (pasti tenggelam di air).',
      },
      lanjutan: {
        title: 'Konversi ρ & Mengidentifikasi Logam Asli',
        audienceNote: 'Mencari benda campuran dan aplikasi kapal laut',
        simpleStory:
          'Kapal besi tetap mengapung karena lambungnya berongga berisi udara sehingga massa jenis rata-ratanya lebih kecil dari air laut!',
        steps: [
          'Kalikan g/cm³ dengan 1.000 untuk ubah ke kg/m³.',
          'Untuk mencari volume, V = m / ρ.',
          'Makin dalam suhu rendah (air 4°C), kerapatan air paling maksimum.',
        ],
        villageExample:
          'Minyak ρ = 0,8 g/cm³ = 800 kg/m³, jadi minyak selalu mengapung di lapisan atas air.',
      },
    },
  },

  'fis-smp-1-pengukuran-kalor': {
    topicId: 'fis-smp-1-pengukuran-kalor',
    analogiDesa:
      'Suhu itu derajat panasnya (diukur termometer). Kalor itu energi panas yang pindah—seperti panas dari kompor pindah ke air di panci sampai mendidih.',
    kunciLimaDetik:
      'Suhu naik: Q = m·c·ΔT. Wujud berubah (suhu diam!): Q = m·L. Kalor lepas = Kalor terima!',
    levels: {
      dasar: {
        title: 'Bedakan Suhu, Kalor & Pemuaian',
        audienceNote: 'Kenapa rel kereta diberi celah dan kabel listrik kendur',
        simpleStory:
          'Benda dipanaskan akan sedikit membesar (memuai), dan bila didinginkan akan menyusut. Itu alasan kabel tiang listrik dipasang agak kendur agar tidak putus saat malam dingin.',
        steps: [
          'Panas selalu mengalir dari benda panas ke benda dingin.',
          '3 cara pindah panas: konduksi (lewat sendok logam), konveksi (aliran air mendidih), radiasi (hangatnya matahari).',
          'Konversi suhu perbandingan C : R : (F−32) = 5 : 4 : 9.',
        ],
        villageExample:
          'Memegang gagang panci panas = konduksi; berjemur di pagi hari = radiasi.',
      },
      menengah: {
        title: 'Menghitung Kalor Panas (Q = m·c·ΔT)',
        audienceNote: 'Trik "Q MaCeT" yang langsung hafal',
        simpleStory:
          'Untuk memanaskan air lebih banyak atau lebih panas, butuh energi panas (kayu bakar/gas) lebih besar pula.',
        steps: [
          'Hitung selisih suhu ΔT = suhu akhir − suhu awal.',
          'Pastikan satuan massa (kg atau g) cocok dengan satuan kalor jenis c.',
          'Saat es mencair di 0°C, suhunya diam saja sampai semua es jadi air (pakai Q = m·L).',
        ],
        villageExample:
          '1 kg air (c = 4.200) dipanaskan naik 10°C → Q = 1 × 4.200 × 10 = 42.000 J.',
      },
      lanjutan: {
        title: 'Asas Black & Campuran Air Panas–Dingin',
        audienceNote: 'Mencampur air panas termos dengan air dingin ember',
        simpleStory:
          'Kalau air panas dicampur air dingin dalam ember tertutup, panas yang dilepas air panas pas sama dengan panas yang diterima air dingin.',
        steps: [
          'Catat suhu campuran T_c yang selalu di antara suhu dingin dan panas.',
          'Q_lepas = Q_terima → m₁·c₁·(T₁ − T_c) = m₂·c₂·(T_c − T₂).',
          'Jika zat sama-sama air, coret nilai c di kedua sisi agar hitungan super pendek!',
        ],
        villageExample:
          '1 kg air 80°C dicampur 1 kg air 20°C → suhu akhir pas di tengah = 50°C.',
      },
    },
  },

  'fis-smp-2-gerak-newton': {
    topicId: 'fis-smp-2-gerak-newton',
    analogiDesa:
      'Seperti mendorong gerobak di jalan desa: makin ringan gerobak dan makin kuat doronganmu, makin cepat gerobak melaju. Saat direm mendadak, tubuhmu terdorong ke depan (sifat malas gerak).',
    kunciLimaDetik:
      'GLB: s = v × t. Resultan gaya searah dijumlah, berlawanan dikurang. Hukum II Newton: F = m × a!',
    levels: {
      dasar: {
        title: 'Jarak, Kecepatan & Resultan Gaya',
        audienceNote: 'Trik segitiga JKW (s di atas, v dan t di bawah)',
        simpleStory:
          'Dua orang mendorong meja searah kekuatannya dijumlah. Tarik tambang berlawanan arah kekuatannya dikurang—tim yang lebih kuat menang!',
        steps: [
          'Jarak = panjang lintasan total yang dilewati; perpindahan = garis lurus dari awal ke akhir.',
          'Kecepatan v = s / t (1 m/s = 3,6 km/jam).',
          'Hukum I Newton: benda diam tetap diam kalau resultan gaya nol.',
        ],
        villageExample:
          'Sepeda menempuh 100 m dalam 20 detik → kelajuan v = 100 / 20 = 5 m/s.',
      },
      menengah: {
        title: 'Hukum II & III Newton',
        audienceNote: 'Hubungan gaya dorong, massa benda, dan percepatan',
        simpleStory:
          'Mendorong sepeda kosong jauh lebih ringan daripada mendorong motor berat. Semakin besar massa, makin kecil percepatannya.',
        steps: [
          'Cari dulu gaya total ΣF (kanan positif, kiri negatif).',
          'Percepatan a = ΣF / m (satuan m/s²).',
          'Hukum III: aksi = −reaksi (mendayung perahu ke belakang → perahu melaju ke depan).',
        ],
        villageExample:
          'Gaya total 20 N mendorong peti 4 kg → percepatan a = 20 / 4 = 5 m/s².',
      },
      lanjutan: {
        title: 'Grafik Kecepatan & Gaya Gesek',
        audienceNote: 'Membaca luas area grafik GLBB dan hambatan lantai',
        simpleStory:
          'Pada grafik v–t, garis menanjak = dipercepat, garis datar = tetap, garis turun = direm. Jarak totalnya tinggal hitung luas bidang di bawah garis!',
        steps: [
          'Gaya gesek selalu berlawanan arah dengan arah gerak benda.',
          'Berat W = m × g (g ≈ 10 m/s²); berat berubah di Bulan, massa tetap sama.',
          'Total jarak pada grafik v–t = luas trapesium/segitiga/persegi.',
        ],
        villageExample:
          'Peti ditarik 30 N tapi terhambat gesekan 10 N → gaya bersih = 20 N.',
      },
    },
  },

  'fis-vii-bumi-tata-surya': {
    topicId: 'fis-vii-bumi-tata-surya',
    analogiDesa:
      'Rotasi seperti gasing berputar di tempat (bikin siang dan malam). Revolusi seperti berlari mengelilingi lapangan sambil memutari tiang bendera (bikin pergantian tahun dan musim).',
    kunciLimaDetik:
      'Rotasi Bumi = 24 jam (siang–malam). Revolusi Bumi = 365¼ hari (tahun & musim).',
    levels: {
      dasar: {
        title: '8 Planet & Siang–Malam',
        audienceNote: 'Urutan planet dari yang paling dekat Matahari',
        simpleStory:
          'Delapan planet mengitari Matahari karena tarikan gravitasi. Empat planet dalam berbatu (Merkurius–Mars), empat planet luar raksasa gas/es (Yupiter–Neptunus).',
        steps: [
          'Hafalan urutan: Mer-Ve-Bu-Ma (dalam) · Yu-Sa-Ur-Ne (luar).',
          'Rotasi Bumi (24 jam) membuat Matahari tampak terbit di timur dan tenggelam di barat.',
          'Perbedaan waktu tiap 15° bujur = 1 jam (WIB, WITA, WIT).',
        ],
        villageExample:
          'Jika di Lombok/Bali (WITA) pukul 08.00, maka di Jakarta (WIB) pukul 07.00 dan di Papua (WIT) pukul 09.00.',
      },
      menengah: {
        title: 'Bulan, Fase & Gerhana',
        audienceNote: 'Beda gerhana Matahari dan gerhana Bulan dengan mudah',
        simpleStory:
          'Gerhana Matahari (M–B–Bu): Bulan menghalangi cahaya Matahari saat siang. Gerhana Bulan (M–Bu–B): Bumi menghalangi cahaya ke Bulan saat purnama malam.',
        steps: [
          'Pasang surut air laut dipicu terutama oleh tarikan gravitasi Bulan.',
          'Umbra = bayangan inti paling gelap (gerhana total); penumbra = bayangan samar.',
          'Satu siklus fase Bulan (hilal → purnama → hilal) sekitar 29,5 hari (kalender Hijriah).',
        ],
        villageExample:
          'Bulan di tengah (M–Bulan–Bumi) → bayangan Bulan jatuh ke Bumi → Gerhana Matahari.',
      },
      lanjutan: {
        title: 'Kemiringan 23,5°, Satelit & Benda Langit',
        audienceNote: 'Membedakan meteoroid, meteor, dan meteorit',
        simpleStory:
          'Kemiringan poros Bumi 23,5° saat mengelilingi Matahari adalah penyebab terjadinya 4 musim di belahan utara & selatan serta beda lama siang–malam.',
        steps: [
          'Meteoroid (masih di angkasa), Meteor (terbakar berpijar di langit), Meteorit (batu yang jatuh ke tanah).',
          'Ekor komet selalu menjauhi Matahari karena dorongan angin surya.',
          'Tahun kabisat (366 hari) muncul tiap 4 tahun karena sisa ¼ hari per tahun.',
        ],
        villageExample:
          'Bintang jatuh yang bersinar singkat di malam hari sebenarnya adalah meteor yang habis terbakar di atmosfer.',
      },
    },
  },

  // ==================== IPA FISIKA KELAS 8 ====================
  'fis-smp-3-usaha-pesawat': {
    topicId: 'fis-smp-3-usaha-pesawat',
    analogiDesa:
      'Usaha dalam fisika terjadi kalau kamu mendorong dan bendanya pindah tempat. Kalau mendorong tembok masjid sekuat tenaga tapi tembok tidak bergerak, usahanya NOL!',
    kunciLimaDetik:
      'Usaha W = F × s. Energi mekanik tetap: EK + EP. Keuntungan mekanis = Beban / Kuasa!',
    levels: {
      dasar: {
        title: 'Arti Usaha & 4 Pesawat Sederhana',
        audienceNote: 'Alat bantu sehari-hari di rumah dan kebun',
        simpleStory:
          'Pesawat sederhana bukan pesawat terbang—melainkan alat sederhana supaya kerja terasa ringan: tuas (linggis/gunting), katrol (timba sumur), bidang miring (papan naik motor), dan roda berporos.',
        steps: [
          'Usaha W = gaya × perpindahan (kalau tak pindah, W = 0).',
          'Daya P = usaha / waktu (seberapa cepat melakukan kerja).',
          'Energi potensial = energi karena ketinggian; energi kinetik = energi karena gerak.',
        ],
        villageExample:
          'Menaikkan drum ke bak truk pakai papan miring lebih ringan daripada diangkat lurus.',
      },
      menengah: {
        title: 'Hitung Energi & Keuntungan Mekanis',
        audienceNote: 'Tuas, katrol tetap/bergerak, dan bidang miring',
        simpleStory:
          'Katrol tetap di sumur tidak memperkecil berat ember (KM = 1), tapi mengubah arah tarikan ke bawah agar badan kita ikut membantu menarik!',
        steps: [
          'Tuas: W × l_b = F × l_k → KM = l_k / l_b.',
          'Bidang miring: KM = panjang papan (s) / tinggi (h).',
          'Katrol bebas tunggal: KM = 2; sistem katrol majemuk: KM = banyak tali penopang.',
        ],
        villageExample:
          'Papan miring panjang 4 m untuk tinggi 1 m → KM = 4 → beban 400 N cukup didorong gaya 100 N.',
      },
      lanjutan: {
        title: 'Kekekalan Energi Mekanik (EP ↔ EK)',
        audienceNote: 'Buah kelapa jatuh dari pohon menuju tanah',
        simpleStory:
          'Saat kelapa masih diam di atas pohon, seluruh energinya berupa EP. Saat hampir menyentuh tanah, seluruh energinya berubah jadi EK (kecepatan maksimal).',
        steps: [
          'EP = m × g × h ; EK = 1/2 × m × v².',
          'Di titik tertinggi: EP maksimum, EK = 0.',
          'Total energi mekanik selalu tetap: EP₁ + EK₁ = EP₂ + EK₂.',
        ],
        villageExample:
          'Kelapa 2 kg jatuh dari tinggi 5 m (g = 10): EP awal = 100 J → saat tiba di tanah EK = 100 J.',
      },
    },
  },

  'fis-smp-4-tekanan-gelombang': {
    topicId: 'fis-smp-4-tekanan-gelombang',
    analogiDesa:
      'Getaran seperti bandul jam atau dahan pohon bergoyang. Gelombang seperti riak air di kolam saat dilempar batu—riaknya merambat sampai pinggir, airnya tidak ikut pindah.',
    kunciLimaDetik:
      'f = n/t, T = t/n, v = λ × f. Soal sonar pantul kedalaman laut wajib dibagi 2: s = (v × t)/2!',
    levels: {
      dasar: {
        title: 'Getaran, Frekuensi & Periode',
        audienceNote: 'Pahami beda f dan T dengan trik 2 huruf',
        simpleStory:
          '1 getaran penuh itu pergi-pulang sampai kembali ke titik awal (seperti A–O–B–O–A). Kalau cuma setengah jalan, baru 1/2 getaran.',
        steps: [
          'Frekuensi (f) = banyak getaran dalam 1 detik (satuan Hz).',
          'Periode (T) = waktu untuk 1 getaran penuh (satuan detik).',
          'Telinga manusia hanya mendengar bunyi audiosonik (20 Hz – 20.000 Hz).',
        ],
        villageExample:
          'Bandul berayun 10 kali dalam 5 detik → frekuensi f = 10/5 = 2 Hz.',
      },
      menengah: {
        title: 'Menghitung Panjang & Laju Gelombang',
        audienceNote: 'Membedakan 1 gelombang tali dan 1 gelombang bunyi',
        simpleStory:
          'Pada gelombang tali (transversal), 1 bukit + 1 lembah = 1 panjang gelombang (λ). Pada bunyi (longitudinal), 1 rapatan + 1 regangan = 1 λ.',
        steps: [
          'Hitung dulu berapa banyak gelombang penuh (n) di gambar.',
          'λ = panjang tali total / n.',
          'Cepat rambat v = λ × f.',
        ],
        villageExample:
          'Tali 6 m membentuk 2 gelombang penuh → λ = 3 m. Jika f = 2 Hz → v = 6 m/s.',
      },
      lanjutan: {
        title: 'Gema, Gaung & Sonar Kapal',
        audienceNote: 'Hati-hati suara bolak-balik saat memantul',
        simpleStory:
          'Berteriak di dekat tebing terdengar GEMA karena suara pergi ke tebing lalu memantul pulang ke telinga—jarak tempuhnya 2 kali lipat!',
        steps: [
          'Gaung merusak kejelasan bunyi asli (diredam karpet/busa di gedung).',
          'Gema terdengar utuh sesudah bunyi asli selesai.',
          'Kedalaman laut sonar: s = (v × t) / 2.',
        ],
        villageExample:
          'Bunyi sonar (v = 1.500 m/s) kembali dalam 2 detik → kedalaman laut = (1.500 × 2)/2 = 1.500 m.',
      },
    },
  },

  'fis-viii-6-struktur-bumi': {
    topicId: 'fis-viii-6-struktur-bumi',
    analogiDesa:
      'Seperti telur rebus yang kulitnya retak-retak: kulit tipis = kerak Bumi tempat kita tinggal, putih telur = mantel tebal, kuning telur = inti panas Bumi.',
    kunciLimaDetik:
      'Urutan: Kerak → Mantel → Inti Luar (cair) → Inti Dalam (padat). Rumus Laska: Δ = ((S−P) − 1 menit) × 1.000 km!',
    levels: {
      dasar: {
        title: '4 Lapisan Bumi & Asal Gempa',
        audienceNote: 'Cerita sederhana tanpa rumus rumit',
        simpleStory:
          'Kepingan kerak Bumi (lempeng tektonik) mengapung pelan di atas mantel yang panas. Ketika dua kepingan bertumbukan atau bergesekan kuat, tanah bergetar dan terjadilah gempa.',
        steps: [
          'Lapisan Bumi dari luar: Kerak → Mantel → Inti Luar (cair) → Inti Dalam (padat).',
          'Konvergen = bertumbukan (memicu gunung berapi & gempa besar seperti di selatan Jawa/Lombok).',
          'Divergen = saling menjauh; Transform = saling bergeser menyamping.',
        ],
        villageExample:
          'Saat gempa terasa: ingat Merunduk, Berlindung di bawah meja kokoh, dan Berpegangan.',
      },
      menengah: {
        title: 'Gelombang Gempa P dan S',
        audienceNote: 'Memahami alat pencatat gempa BMKG (seismograf)',
        simpleStory:
          'Saat batu patah di dalam Bumi, ada dua jenis getaran: Gelombang P datang duluan (paling cepat), disusul Gelombang S yang lebih lambat dan tidak bisa menembus inti luar yang cair.',
        steps: [
          'Hiposentrum = titik sumber gempa di dalam tanah.',
          'Episentrum = titik tepat di permukaan tanah di atas hiposentrum.',
          'Makin jauh dari sumber gempa, makin lama jeda antara datangnya gelombang P dan S.',
        ],
        villageExample:
          'Jika gelombang P berkecepatan 6 km/s dan jarak 120 km → tiba dalam 20 detik.',
      },
      lanjutan: {
        title: 'Menghitung Jarak Episentrum (Rumus Laska)',
        audienceNote: 'Hati-hati ubah detik ke menit desimal!',
        simpleStory:
          'Ingat 30 detik = 0,5 menit (setengah menit), BUKAN 0,3 menit! Kurangkan 1 menit dulu baru dikalikan 1.000 km.',
        steps: [
          'Hitung selisih waktu tiba S − P dalam menit dan detik.',
          'Ubah detik menjadi pecahan menit (bagi 60).',
          'Masukkan ke rumus Laska: Δ = ((S − P) − 1) × 1.000 km.',
        ],
        villageExample:
          'S − P = 2 menit 30 detik = 2,5 menit → Δ = (2,5 − 1) × 1.000 = 1.500 km.',
      },
    },
  },

  // ==================== IPA FISIKA KELAS 9 ====================
  'fis-ix-tekanan-zat': {
    topicId: 'fis-ix-tekanan-zat',
    analogiDesa:
      'Seperti pisau dapur: pisau yang tajam ujungnya sempit sehingga tekanannya besar (mudah memotong sayur). Kaki bebek berselaput lebar sehingga tekanannya kecil (tidak ambles di lumpur).',
    kunciLimaDetik:
      'Tekanan padat: P = F/A. Tekanan air: P = ρ·g·h. Makin dalam menyelam, makin besar tekanan air!',
    levels: {
      dasar: {
        title: 'Kenapa Ujung Paku Dibuat Runcing?',
        audienceNote: 'Hubungan luas bidang tekan dan rasa sakit',
        simpleStory:
          'Dengan tenaga dorong yang sama, luas bidang yang sempit menghasilkan tekanan jauh lebih besar daripada bidang yang lebar.',
        steps: [
          'Luas kecil → tekanan besar (pisau tajam, paku runcing).',
          'Luas besar → tekanan kecil (ban traktor lebar, kaki bebek).',
          'Tekanan air makin ke dalam makin kuat (itu sebabnya dasar bendungan dibuat paling tebal!).',
        ],
        villageExample:
          'Saat hujan di pematang sawah berlumpur, alas sepatu lebar membuat kita tidak mudah tenggelam.',
      },
      menengah: {
        title: 'Hitung P = F/A, Hidrostatis & Pascal',
        audienceNote: 'Memahami dongkrak hidrolik bengkel',
        simpleStory:
          'Pada dongkrak hidrolik bengkel, tekanan yang kita tekan di lubang kecil diteruskan sama rata ke seluruh minyak sehingga sanggup mengangkat mobil besar!',
        steps: [
          'Tekanan padat: P = F / A (pastikan A dalam m²!).',
          'Tekanan air: P = ρ × g × h (h diukur DARI PERMUKAAN AIR ke bawah).',
          'Hukum Pascal: F₁ / A₁ = F₂ / A₂.',
        ],
        villageExample:
          'Ikan berenang 2 m di bawah permukaan kolam (ρ = 1.000, g = 10) → P = 1.000 × 10 × 2 = 20.000 Pa.',
      },
      lanjutan: {
        title: 'Gaya Apung Archimedes & Atmosfer',
        audienceNote: 'Kenapa batu terasa lebih ringan saat diangkat di dalam air',
        simpleStory:
          'Setiap benda yang dicelupkan ke air mendapat dorongan naik sebesar berat air yang didorongnya keluar—itulah gaya apung!',
        steps: [
          'Fa = ρ_cair × g × V_tercelup (pakai volume bagian yang masuk air saja!).',
          'Tenggelam jika Fa < W ; melayang jika Fa = W ; terapung jika ρ_benda < ρ_air.',
          'Tiap naik 100 m dari pantai ke gunung, tekanan udara turun ≈ 1 cmHg.',
        ],
        villageExample:
          'Berat batu di udara 10 N, di dalam air terasa 7 N → gaya dorong air (Fa) = 3 N.',
      },
    },
  },

  'fis-smp-6-listrik': {
    topicId: 'fis-smp-6-listrik',
    analogiDesa:
      'Bayangkan pipa air: tegangan (V) = dorongan pompa air, arus (I) = banyaknya air yang mengalir, dan hambatan (R) = kerikil penghambat di dalam pipa.',
    kunciLimaDetik:
      'Hukum Ohm: V = I × R. Seri = R ditambah. Paralel = 1/R dijumlah (lampu rumah dipasang paralel!).',
    levels: {
      dasar: {
        title: 'Kenali Tegangan, Arus & Hambatan',
        audienceNote: 'Trik segitiga V-I-R yang super gampang',
        simpleStory:
          'Arus listrik hanya bisa mengalir kalau rangkaiannya tertutup rapat (sakelar ON). Lampu di rumah dipasang paralel agar bila 1 lampu mati, lampu kamar lain tetap menyala.',
        steps: [
          'V = tegangan (Volt), I = arus (Ampere), R = hambatan (Ohm/Ω).',
          'Seri: arus sama, tegangan terbagi; R total tinggal dijumlah.',
          'Paralel: tegangan sama, arus terbagi ke cabang.',
        ],
        villageExample:
          'Lampu teras, ruang tamu, dan kamar dipasang paralel ke listrik PLN.',
      },
      menengah: {
        title: 'Hitung Seri, Paralel & Segitiga VIR',
        audienceNote: 'Cara cepat "kali per tambah" untuk 2 resistor paralel',
        simpleStory:
          'Dua resistor kembar dipasang paralel hasilnya langsung dibagi dua! Misalnya 6 Ω paralel dengan 6 Ω langsung jadi 3 Ω.',
        steps: [
          'Tutup huruf di segitiga V–I–R untuk langsung tahu rumusnya.',
          'Dua resistor paralel beda: R_p = (R₁ × R₂) / (R₁ + R₂).',
          'Arus masuk percabangan selalu sama dengan total arus yang keluar (Kirchhoff).',
        ],
        villageExample:
          'Resistor 4 Ω dan 6 Ω seri pada 20 V → R total 10 Ω → arus I = 20/10 = 2 A.',
      },
      lanjutan: {
        title: 'Daya, Energi & Hitung Tagihan Listrik PLN',
        audienceNote: 'Tahu cara menghemat rekening listrik rumah & pondok',
        simpleStory:
          'Makin besar Watt alat dan makin lama dinyalakan, makin banyak kWh di meteran PLN sehingga tagihan makin tinggi.',
        steps: [
          'Daya P = V × I (Watt).',
          'Energi dalam kWh = (Watt / 1.000) × jam nyala × jumlah hari.',
          'Total biaya = total kWh × tarif per kWh.',
        ],
        villageExample:
          '1 lampu 20 W nyala 10 jam sehari selama 30 hari = (20/1.000)×10×30 = 6 kWh.',
      },
    },
  },

  // ==================== PENGAYAAN FISIKA ====================
  'fis-viii-gerak-sistem-tubuh': {
    topicId: 'fis-viii-gerak-sistem-tubuh',
    analogiDesa:
      'Tulang seperti tiang bambu penyangga tubuh (alat gerak pasif), sedangkan otot seperti tali penarik yang membuatnya bergerak (alat gerak aktif).',
    kunciLimaDetik:
      'Tulang = pasif, Otot = aktif. Antagonis = kerja berlawanan (bisep kontraksi, trisep relaksasi)!',
    levels: {
      dasar: {
        title: 'Tulang, Sendi & Otot Sehari-hari',
        audienceNote: 'Langsung praktik menggerakkan lengan dan lutut sendiri',
        simpleStory:
          'Coba tekuk siku tanganmu: otot depan lengan atas (bisep) mengeras dan memendek, sementara otot belakang (trisep) mengendur.',
        steps: [
          'Sendi engsel (siku & lutut): gerak 1 arah seperti engsel pintu.',
          'Sendi peluru (bahu & panggul): gerak bebas ke segala arah.',
          'Sendi putar (leher): menengok kiri–kanan.',
        ],
        villageExample:
          'Saat berjalan dan menendang bola, sendi lutut bekerja seperti engsel pintu.',
      },
      menengah: {
        title: '3 Jenis Otot & Kerja Tuas pada Tubuh',
        audienceNote: 'Kenali otot rangka, polos, dan jantung',
        simpleStory:
          'Otot rangka menempel di tulang (sadar). Otot polos di usus & lambung (tanpa sadar). Otot jantung terus berdetak seumur hidup tanpa istirahat.',
        steps: [
          'Lengan atas yang mengangkat beban bekerja seperti tuas jenis III.',
          'Leher menengadah bekerja seperti tuas jenis I.',
          'Kaki berjinjit bekerja seperti tuas jenis II.',
        ],
        villageExample:
          'Makan makanan bergizi berkalsium dan rajin bergerak pagi menjaga tulang kuat.',
      },
      lanjutan: {
        title: 'Kelainan Tulang & Gaya Otot Lengan',
        audienceNote: 'Menjaga sikap duduk saat belajar agar tulang lurus',
        simpleStory:
          'Duduk terlalu membungkuk saat membaca buku bisa membentuk kifosis (bungkuk). Biasakan duduk tegak dan pencahayaan cukup.',
        steps: [
          'Skoliosis (melengkung ke samping S), Kifosis (bungkuk), Lordosis (terlalu ke depan).',
          'Rakitis disebabkan kekurangan vitamin D.',
          'Hitung gaya otot dengan prinsip lengan beban × beban = lengan kuasa × gaya otot.',
        ],
        villageExample:
          'Karena lengan beban jauh lebih panjang dari lengan kuasa otot bisep, gaya tarik otot jauh lebih besar dari berat buku.',
      },
    },
  },

  'fis-smp-5-cahaya-optik': {
    topicId: 'fis-smp-5-cahaya-optik',
    analogiDesa:
      'Cermin cekung seperti senter/lampu motor (mengumpulkan cahaya). Cermin cembung seperti kaca spion motor (memperluas pandangan jalan).',
    kunciLimaDetik:
      '1/f = 1/s + 1/s′. Nomor Ruang Benda + Ruang Bayangan = 5! Cekung/Lensa Cembung fokus (+).',
    levels: {
      dasar: {
        title: 'Sifat Cermin Datar, Cekung & Cembung',
        audienceNote: 'Bandingkan langsung kaca kamar dan spion motor',
        simpleStory:
          'Cermin datar bikin bayangan sama besar. Spion motor (cembung) bikin bayangan lebih kecil agar semua mobil di belakang terlihat muat.',
        steps: [
          'Sudut datang selalu sama dengan sudut pantul.',
          'Cermin cekung & lensa cembung = konvergen (mengumpulkan cahaya, f positif).',
          'Cermin cembung & lensa cekung = divergen (menyebarkan cahaya, f negatif).',
        ],
        villageExample:
          'Lampu sorot senter memakai cermin cekung supaya sinar fokus jauh ke depan.',
      },
      menengah: {
        title: 'Trik Ruang 5 & Rumus Gauss',
        audienceNote: 'Tebak sifat bayangan dalam 3 detik',
        simpleStory:
          'Jumlahkan nomor ruang benda dan bayangan: hasilnya selalu 5! Jika ruang bayangan lebih besar dari ruang benda, bayangannya diperbesar.',
        steps: [
          'Ruang benda II + bayangan III = 5 (nyata, terbalik, diperbesar).',
          '1/s′ = 1/f − 1/s → JANGAN LUPA dibalik hasilnya di akhir!',
          'Jika s′ negatif → bayangan maya dan tegak.',
        ],
        villageExample:
          'f = 10 cm, s = 15 cm → 1/s′ = 1/10 − 1/15 = 1/30 → s′ = 30 cm.',
      },
      lanjutan: {
        title: 'Cacat Mata (Miopi & Hipermetropi) & Kacamata',
        audienceNote: 'Menentukan ukuran lensa minus dan plus',
        simpleStory:
          'Rabun jauh (susah lihat papan tulis jauh) ditolong lensa minus cekung. Rabun dekat (susah baca tulisan dekat) ditolong lensa plus cembung.',
        steps: [
          'Miopi: P = −100 / PR (dalam cm).',
          'Hipermetropi: P = 100/25 − 100/PP (dalam cm).',
          'Lup (kaca pembesar) menaruh benda dekat di bawah jarak fokus (Ruang I).',
        ],
        villageExample:
          'Titik jauh mata 200 cm → kacamata minus P = −100 / 200 = −0,5 Dioptri.',
      },
    },
  },

  'fis-ix-listrik-statis': {
    topicId: 'fis-ix-listrik-statis',
    analogiDesa:
      'Seperti menggosok penggaris plastik ke rambut kering lalu bisa menarik sobekan kertas kecil—itu muatan listrik diam (statis)!',
    kunciLimaDetik:
      'Muatan senama tolak-menolak, beda tanda tarik-menarik. Gaya Coulomb F = k·q₁·q₂ / r²!',
    levels: {
      dasar: {
        title: 'Muatan Positif & Negatif',
        audienceNote: 'Dari percobaan penggaris & petir saat hujan',
        simpleStory:
          'Ketika dua benda digosok, elektron (muatan negatif) bisa loncat pindah. Benda yang ketambahan elektron jadi negatif; yang kehilangan jadi positif.',
        steps: [
          'Penggaris plastik digosok wol/rambut → bermuatan negatif.',
          'Kaca digosok sutra → bermuatan positif.',
          'Senama (+ dengan + atau − dengan −) tolak-menolak; beda tanda tarik-menarik.',
        ],
        villageExample:
          'Petir terjadi karena loncatan muatan listrik raksasa dari awan mendung menuju tanah.',
      },
      menengah: {
        title: 'Menghitung Gaya Coulomb (F)',
        audienceNote: 'Hati-hati jarak r selalu dikuadratkan!',
        simpleStory:
          'Makin dekat dua muatan, makin kuat tarik-menariknya. Kalau jaraknya dijauhkan 2× lipat, gayanya mengecil jadi 1/4 kalinya (bukan 1/2!).',
        steps: [
          'Pastikan jarak r dalam meter dan muatan dalam Coulomb.',
          'Gunakan konstanta k = 9 × 10⁹ N·m²/C².',
          'Bandingkan proporsi F ~ 1/r² untuk soal cepat.',
        ],
        villageExample:
          'Jika jarak dua muatan dirapatkan jadi 1/2 kali semula, gayanya menguat 4× lipat!',
      },
      lanjutan: {
        title: 'Medan Listrik & Beda Potensial',
        audienceNote: 'Arah garis medan dan energi pemindahan muatan',
        simpleStory:
          'Garis medan listrik selalu keluar dari muatan positif (+) dan masuk menuju muatan negatif (−).',
        steps: [
          'Kuat medan E = F / q = k·q / r².',
          'Beda potensial V = W / q (Volt).',
          'Penangkal petir dipasang di puncak menara/rumah tinggi agar muatan aman disalurkan ke tanah.',
        ],
        villageExample:
          'Memindahkan 2 C dengan usaha 12 J → beda potensial V = 12/2 = 6 Volt.',
      },
    },
  },

  'fis-ix-kemagnetan': {
    topicId: 'fis-ix-kemagnetan',
    analogiDesa:
      'Listrik dan magnet itu sahabat kembar: paku dililit kawat berarus berubah jadi magnet (elektromagnet), dan magnet yang digerakkan di dalam kumparan malah melahirkan listrik (generator)!',
    kunciLimaDetik:
      'Kutub senama tolak-menolak. Trafo: Vp/Vs = Np/Ns = Is/Ip (arusnya terbalik!).',
    levels: {
      dasar: {
        title: 'Kutub Magnet & Cara Membuat Magnet',
        audienceNote: 'Dari kompas sederhana dan bel listrik',
        simpleStory:
          'Setiap magnet punya kutub Utara (U) dan Selatan (S). Meski dipotong jadi dua, masing-masing potongan tetap punya U dan S baru.',
        steps: [
          'Garis gaya magnet keluar dari kutub Utara menuju Selatan.',
          '3 cara buat magnet: menggosok searah, induksi (didekatkan), dan dialiri listrik.',
          'Besi mudah jadi magnet sementara; baja jadi magnet tetap.',
        ],
        villageExample:
          'Jarum kompas selalu menunjuk arah utara–selatan karena Bumi juga punya medan magnet raksasa.',
      },
      menengah: {
        title: 'Gaya Lorentz & Induksi Generator',
        audienceNote: 'Prinsip kipas angin dan dinamo sepeda',
        simpleStory:
          'Kawat berarus di dalam medan magnet mendapat dorongan gerak (Gaya Lorentz)—inilah yang memutar baling-baling kipas angin.',
        steps: [
          'F = B × I × L (makin besar arus atau magnet, makin kuat dorongannya).',
          'Untuk memperbesar listrik pada generator: tambah lilitan, kuatkan magnet, atau percepat putarannya.',
          'Syarat timbul arus induksi: magnet atau kumparan harus BERGERAK relatif.',
        ],
        villageExample:
          'Lampu sepeda nyala makin terang saat roda dikayuh makin cepat karena perubahan fluks makin cepat.',
      },
      lanjutan: {
        title: 'Transformator (Step-Up / Step-Down) & Efisiensi',
        audienceNote: 'Mengenal charger HP dan gardu PLN',
        simpleStory:
          'Charger HP memakai trafo penurun tegangan (step-down) dari listrik PLN 220 V menjadi sekitar 5 V agar aman untuk baterai HP.',
        steps: [
          'Step-up (menaikkan tegangan): lilitan sekunder lebih banyak (Ns > Np).',
          'Perbandingan ideal: Vp/Vs = Np/Ns = Is/Ip (tegangan tinggi → arus kecil!).',
          'Efisiensi η = (Vs × Is) / (Vp × Ip) × 100%.',
        ],
        villageExample:
          'Trafo 1.000 lilitan primer dan 250 sekunder menurunkan tegangan 220 V → 220 ÷ 4 = 55 V.',
      },
    },
  },
};
