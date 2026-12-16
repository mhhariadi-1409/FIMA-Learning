import { ChapterLessonPlan } from '../types';
import { EXTRA_CHAPTER_LESSONS } from './chapterLessonsExtra';

export const CHAPTER_LESSONS: Record<string, ChapterLessonPlan> = {
  // ==================== PENGANTAR / PRASYARAT MATEMATIKA SD ====================
  'mtk-sd-0-dasar': {
    topicId: 'mtk-sd-0-dasar',
    learningObjectives: [
      'Menyelesaikan operasi hitung bilangan cacah sesuai urutan prioritas KABATAKU tanpa kesalahan urutan.',
      'Menentukan FPB dan KPK dua atau tiga bilangan dengan pohon faktor prima untuk soal pembagian dan jadwal bersama.',
      'Mengonversi pecahan biasa, desimal, persen, serta menghitung satuan panjang, massa, waktu, dan keliling/luas bangun datar dasar.',
    ],
    prerequisiteSummary:
      'Hafalkan perkalian dasar $1\\text{–}10$ serta penjumlahan dan pengurangan bersusun agar siap melangkah ke Matematika SMP.',
    stages: [
      {
        stageNumber: 1,
        title: 'Bilangan Cacah & Aturan Operasi KABATAKU',
        explanation:
          'Dalam operasi hitung campuran, urutan pengerjaan bersifat mutlak agar setiap orang memperoleh jawaban yang sama: kerjakan operasi di dalam tanda kurung terlebih dahulu, lalu perkalian dan pembagian setara dari kiri ke kanan, baru penjumlahan dan pengurangan dari kiri ke kanan.',
        keyEquation: '\\text{Kurung } (\\dots) \\;\\longrightarrow\\; \\times \\text{ atau } \\div \\;\\longrightarrow\\; + \\text{ atau } -',
        highlightNote:
          'Jangan langsung menjumlahkan dari kiri ke kanan apabila masih ada perkalian atau pembagian di bagian kanan soal!',
      },
      {
        stageNumber: 2,
        title: 'Faktor, Kelipatan, FPB & KPK',
        explanation:
          'Setiap bilangan asli lebih besar dari $1$ dapat diuraikan menjadi perkalian bilangan prima ($2, 3, 5, 7, 11, \\dots$). FPB mengambil faktor prima yang sama saja dengan pangkat terkecil (dipakai membagi paket sama rata), sedangkan KPK mengambil semua faktor prima dengan pangkat terbesar (dipakai jadwal bertemu atau menyamakan penyebut pecahan).',
        keyEquation: '\\text{FPB}(a, b) \\times \\text{KPK}(a, b) = a \\times b',
        highlightNote:
          'Ingat pembeda cepat soal cerita: "dibagi sama banyak" $\\Rightarrow$ FPB; "bertemu/bersamaan setiap ... menit" $\\Rightarrow$ KPK.',
      },
      {
        stageNumber: 3,
        title: 'Pecahan, Desimal & Persentase Dasar',
        explanation:
          'Pecahan $\\frac{a}{b}$ menyatakan $a$ bagian dari $b$ bagian keseluruhan yang sama besar. Penjumlahan pecahan wajib menyamakan penyebut lebih dulu memakai KPK penyebut, sedangkan persentase adalah pecahan berpenyebut $100$ ($25\\% = \\frac{1}{4}$, $50\\% = \\frac{1}{2}$, $75\\% = \\frac{3}{4}$).',
        keyEquation: '\\frac{a}{b} \\pm \\frac{c}{b} = \\frac{a \\pm c}{b}, \\qquad p\\% = \\frac{p}{100}',
        highlightNote:
          'Menghafal pecahan setara seperti $20\\% = \\frac{1}{5}$ dan $12{,}5\\% = \\frac{1}{8}$ membuat hitungan diskon dan sisa bagian selesai dalam hitungan detik.',
      },
      {
        stageNumber: 4,
        title: 'Konversi Satuan Dasar & Bangun Datar Sederhana',
        explanation:
          'Pada tangga satuan panjang (km–hm–dam–m–dm–cm–mm), setiap turun $1$ tangga dikali $10$ dan naik $1$ tangga dibagi $10$. Untuk bangun datar, keliling adalah panjang garis tepi seluruhnya yang dijumlahkan, sedangkan luas adalah ukuran daerah permukaan di dalamnya.',
        keyEquation: 'K_{\\square} = 2(p + l), \\qquad L_{\\square} = p \\times l, \\qquad L_{\\triangle} = \\frac{1}{2} \\cdot a \\cdot t',
        highlightNote:
          'Hati-hati pada soal luas yang satuannya masih berbeda (misal panjang dalam meter dan lebar dalam sentimeter): samakan satuannya lebih dulu!',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Menentukan FPB & Isi Setiap Bingkisan',
      problem:
        'Ibu menyiapkan $36$ kue bolu dan $48$ risol untuk dimasukkan ke dalam kotak camilan dengan isi tiap kotak sama banyak. Berapa jumlah kotak terbanyak yang dapat dibuat dan isi masing-masing kotak?',
      steps: [
        'Uraikan faktorisasi prima masing-masing: $36 = 2^2 \\times 3^2$ dan $48 = 2^4 \\times 3$.',
        'Cari FPB (faktor yang sama dengan pangkat terkecil): $\\text{FPB} = 2^2 \\times 3 = 4 \\times 3 = 12$ kotak.',
        'Hitung isi per kotak: Kue bolu $= 36 \\div 12 = 3$ buah, Risol $= 48 \\div 12 = 4$ buah.',
      ],
      finalAnswer: '$12$ kotak (masing-masing berisi $3$ bolu dan $4$ risol)',
    },
    commonPitfall:
      'Tertukar antara FPB dan KPK, serta mengerjakan penjumlahan lebih dulu daripada pembagian pada soal KABATAKU.',
    mediaGuide:
      'Gunakan modul Pengantar SD ini sebagai pemanasan sebelum masuk Bab 1 Kelas VII, dan tonton seluruh 5 video pembahasan soal untuk menyegarkan ketelitian berhitungmu.',
  },

  // ==================== KELAS VII SEMESTER 1 ====================
  'mtk-vii-1-bilangan-bulat': {
    topicId: 'mtk-vii-1-bilangan-bulat',
    learningObjectives: [
      'A. Memahami Bilangan Bulat: membaca, menuliskan, dan membandingkan bilangan bulat positif, nol, dan negatif pada garis bilangan.',
      'B. Operasi Hitung Bilangan Bulat: menyelesaikan penjumlahan, pengurangan, perkalian, pembagian, dan hitung campuran bertanda.',
      'C. Faktor Bilangan Bulat: menguraikan faktorisasi prima serta menerapkan FPB dan KPK dalam masalah kontekstual.',
    ],
    prerequisiteSummary:
      'Pastikan aturan operasi KABATAKU serta pohon faktor KPK & FPB dari modul Pengantar SD sudah dikuasai dengan baik.',
    stages: [
      {
        stageNumber: 1,
        title: 'A. Memahami Bilangan Bulat & Garis Bilangan',
        explanation:
          'Bilangan bulat mencakup bilangan negatif ($\\dots, -3, -2, -1$), nol ($0$), dan bilangan positif ($1, 2, 3, \\dots$). Pada garis bilangan mendatar, bilangan di sebelah kanan selalu lebih besar daripada bilangan di sebelah kirinya; misalnya $-4 > -15$ meskipun $15 > 4$.',
        keyEquation: '\\dots < -3 < -2 < -1 < 0 < 1 < 2 < 3 < \\dots',
        highlightNote:
          'Dalam konteks nyata, kata "di bawah permukaan laut", "rugi", "mundur", atau "suhu beku di bawah nol" ditulis dengan tanda negatif ($-$).',
      },
      {
        stageNumber: 2,
        title: 'B. Penjumlahan & Pengurangan Bilangan Bulat',
        explanation:
          'Menambah bilangan negatif sama dengan bergerak ke kiri, sedangkan mengurangkan bilangan negatif sama dengan bergerak ke kanan karena dua tanda negatif bertemu berubah menjadi positif: $a - (-b) = a + b$.',
        keyEquation: 'a + (-b) = a - b, \\qquad a - (-b) = a + b',
        highlightNote:
          'Tips tanda cepat saat menjumlahkan dua bilangan berbeda tanda: cari selisih angkanya, lalu ikuti tanda milik angka yang paling besar!',
      },
      {
        stageNumber: 3,
        title: 'B. Perkalian, Pembagian & Operasi Campuran',
        explanation:
          'Pada perkalian dan pembagian bilangan bulat: dua tanda yang SAMA ($+ \\times +$ atau $- \\times -$) menghasilkan positif ($+$), sedangkan dua tanda BERBEDA menghasilkan negatif ($-$). Tetap patuhi urutan KABATAKU saat menggabungkan berbagai operasi.',
        keyEquation: '(-a) \\times (-b) = +ab, \\qquad (-a) \\div (+b) = -\\frac{a}{b}',
        highlightNote:
          'Saat menghitung skor ujian (Benar, Salah, Kosong), kalikan tiap kategori dengan bobotnya masing-masing lalu jumlahkan seluruhnya.',
      },
      {
        stageNumber: 4,
        title: 'C. Faktor Bilangan Bulat (Prima, FPB & KPK)',
        explanation:
          'Suatu bilangan bulat $a$ disebut faktor dari $b$ apabila $b$ habis dibagi $a$ tanpa sisa. Menggunakan faktorisasi prima, FPB dan KPK dua atau tiga bilangan bulat membantu menyederhanakan pecahan, menjadwalkan waktu bertemu, dan memfaktorkan aljabar kelak.',
        keyEquation: '\\text{Bilangan Prima: } 2, 3, 5, 7, 11, 13, 17, 19, \\dots',
        highlightNote:
          'Angka $1$ BUKAN bilangan prima, dan angka $2$ adalah satu-satunya bilangan prima yang bernilai genap.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Asesmen Skor Kompetisi & Faktorisasi',
      problem:
        'Dalam tes berjumlah $30$ soal, jawaban benar mendapat $+4$, salah $-2$, dan kosong $-1$. Jika Andi menjawab $22$ benar dan $5$ salah, berapakah skor total Andi?',
      steps: [
        'Tentukan banyaknya soal tidak dijawab (kosong): $30 - 22 - 5 = 3$ soal.',
        'Hitung masing-masing poin: Benar $= 22 \\times 4 = 88$; Salah $= 5 \\times (-2) = -10$; Kosong $= 3 \\times (-1) = -3$.',
        'Jumlahkan seluruh skor: $88 + (-10) + (-3) = 88 - 13 = 75$.',
      ],
      finalAnswer: 'Skor total Andi adalah $75$',
    },
    commonPitfall:
      'Lupa mengubah $-(-b)$ menjadi $+b$, serta lupa menghitung pengurangan poin untuk soal yang tidak dijawab.',
    mediaGuide:
      'Pelajari Subbab A–C secara urut, lalu putar seluruh 5 video pembahasan (termasuk 2 soal TKA) untuk memantapkan persiapan Asesmen Formatif Bab 1.',
  },

  'mtk-vii-2-bilangan-rasional': {
    topicId: 'mtk-vii-2-bilangan-rasional',
    learningObjectives: [
      'A. Di Antara Dua Bilangan Bulat: mengidentifikasi dan menyisipkan bilangan rasional berbentuk $\\frac{a}{b}$ maupun desimal di antara dua bilangan.',
      'B. Membandingkan Bilangan Rasional: mengurutkan berbagai bentuk pecahan positif/negatif, desimal, dan persen secara tepat.',
      'C. Operasi Hitung Bilangan Rasional: menjumlahkan, mengurangkan, mengalikan, dan membagi bilangan rasional dalam soal kontekstual.',
    ],
    prerequisiteSummary:
      'Kuasai penjumlahan dan pembagian bilangan bulat bertanda (Bab 1) serta kesetaraan pecahan–desimal–persen dari Pengantar SD.',
    stages: [
      {
        stageNumber: 1,
        title: 'A. Di Antara Dua Bilangan Bulat (Mengenal Bilangan Rasional)',
        explanation:
          'Bilangan rasional adalah bilangan yang dapat dinyatakan dalam bentuk pecahan $\\frac{a}{b}$ dengan $a, b$ bilangan bulat dan $b \\neq 0$. Termasuk di dalamnya adalah bilangan bulat ($5 = \\frac{5}{1}$), pecahan negatif ($-\\frac{3}{4}$), desimal berhingga ($0{,}25$), dan desimal berulang ($0{,}333\\dots = \\frac{1}{3}$).',
        keyEquation: '\\mathbb{Q} = \\left\\{\\frac{a}{b} \\;\\middle|\\; a, b \\in \\mathbb{Z},\\; b \\neq 0\\right\\}',
        highlightNote:
          'Di antara dua bilangan rasional apa pun selalu ada tak hingga banyak bilangan rasional lainnya (cukup rata-ratakan $\\frac{p+q}{2}$ atau perbesar penyebutnya).',
      },
      {
        stageNumber: 2,
        title: 'B. Membandingkan & Mengurutkan Bilangan Rasional',
        explanation:
          'Untuk membandingkan pecahan berbeda penyebut, samakan penyebutnya atau lakukan perkalian silang. Bila membandingkan campuran pecahan, desimal, dan persen—termasuk yang bertanda negatif—ubah semuanya ke bentuk desimal dengan jumlah angka di belakang koma yang seragam.',
        keyEquation: '\\frac{a}{b} < \\frac{c}{d} \\iff a\\cdot d < b\\cdot c \\quad (b, d > 0)',
        highlightNote:
          'Hati-hati pada garis bilangan negatif: $-\\frac{1}{4} = -0{,}25$ lebih BESAR daripada $-\\frac{3}{4} = -0{,}75$ karena $-0{,}25$ lebih dekat ke nol!',
      },
      {
        stageNumber: 3,
        title: 'C. Penjumlahan & Pengurangan Bilangan Rasional',
        explanation:
          'Penjumlahan dan pengurangan pecahan maupun pecahan campuran mewajibkan penyebutnya sama. Ubahlah pecahan campuran ke pecahan biasa atau pisahkan bagian bulat dan pecahannya dengan hati-hati bila terdapat tanda negatif.',
        keyEquation: '-\\frac{a}{b} + \\frac{c}{d} = \\frac{-ad + bc}{bd}',
        highlightNote:
          'Untuk desimal, sejajarkan tanda koma ($\\text{,}$ ) tepat lurus ke bawah sebelum menjumlahkan atau mengurangkan bersusun.',
      },
      {
        stageNumber: 4,
        title: 'C. Perkalian, Pembagian & Penerapan Persentase',
        explanation:
          'Perkalian pecahan dilakukan lurus: pembilang kali pembilang, penyebut kali penyebut (coret faktor yang sama lebih dulu agar angka tetap kecil). Pembagian pecahan diubah menjadi perkalian dengan kebalikan pecahan pembaginya.',
        keyEquation: '\\frac{a}{b} \\div \\left(-\\frac{c}{d}\\right) = -\\frac{a \\cdot d}{b \\cdot c}',
        highlightNote:
          'Pada soal diskon bertingkat atau bagian lahan sisa, kalikan secara berurutan terhadap nilai sisa—jangan menjumlahkan persen diskonnya secara mentah!',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Operasi Campuran Bilangan Rasional Bertanda',
      problem:
        'Hitunglah nilai dari $-1{,}5 + \\frac{3}{4} \\div \\left(-\\frac{1}{2}\\right)$.',
      steps: [
        'Ubah $-1{,}5$ menjadi pecahan biasa: $-\\frac{3}{2}$.',
        'Dahulukan pembagian: $\\frac{3}{4} \\div \\left(-\\frac{1}{2}\\right) = \\frac{3}{4} \\times (-2) = -\\frac{6}{4} = -\\frac{3}{2}$.',
        'Jumlahkan kedua suku: $-\\frac{3}{2} + \\left(-\\frac{3}{2}\\right) = -\\frac{6}{2} = -3$.',
      ],
      finalAnswer: '$-3$',
    },
    commonPitfall:
      'Membalik pecahan yang di depan saat pembagian (seharusnya pecahan PEMBAGI di belakang tanda $\\div$ yang dibalik) dan salah mengurutkan pecahan negatif.',
    mediaGuide:
      'Ikuti Tahap 1–4 sesuai urutan Subbab A–C Buku Siswa, lalu simak video pembahasan setiap soal untuk melihat trik mengubah pecahan dengan cepat.',
  },

  'mtk-vii-3-rasio': {
    topicId: 'mtk-vii-3-rasio',
    learningObjectives: [
      'A. Konsep Rasio: menyatakan rasio dua besaran dalam bentuk paling sederhana serta menyelesaikan perbandingan senilai dan berbalik nilai.',
      'B. Skala: menghitung skala, jarak pada peta/denah, dan jarak/ukuran sebenarnya.',
      'C. Laju Perubahan Satuan: menyelesaikan masalah kecepatan, debit aliran, serta membandingkan harga satuan paling ekonomis.',
    ],
    prerequisiteSummary:
      'Kuasai FPB untuk menyederhanakan rasio serta konversi satuan $\\text{km} \\leftrightarrow \\text{cm}$ dan jam $\\leftrightarrow$ menit dari Pengantar SD.',
    stages: [
      {
        stageNumber: 1,
        title: 'A. Konsep Rasio & Penyederhanaan Perbandingan',
        explanation:
          'Rasio membandingkan dua besaran sejenis atau berkaitan, ditulis $a : b$. Syarat utama sebelum menyederhanakan rasio dua besaran sejenis adalah menyamakan satuannya terlebih dahulu (misalnya $500\\text{ g}$ banding $2\\text{ kg}$ menjadi $500 : 2.000 = 1 : 4$).',
        keyEquation: 'a : b = \\frac{a}{\\text{FPB}(a,b)} : \\frac{b}{\\text{FPB}(a,b)}',
        highlightNote:
          'Urutan dalam rasio tidak boleh dibalik: "rasio siswa laki-laki terhadap perempuan $3:4$" berarti laki-laki $3$ bagian dan perempuan $4$ bagian.',
      },
      {
        stageNumber: 2,
        title: 'A. Perbandingan Senilai vs Berbalik Nilai',
        explanation:
          'Perbandingan senilai terjadi bila satu besaran bertambah maka besaran lain ikut bertambah dengan kelipatan sama (jumlah barang vs harga). Perbandingan berbalik nilai terjadi bila satu besaran bertambah maka besaran lain berkurang dengan hasil kali tetap (kecepatan vs waktu tempuh, pekerja vs hari).',
        keyEquation: '\\text{Senilai: } \\frac{a_1}{b_1} = \\frac{a_2}{b_2}, \\qquad \\text{Berbalik: } a_1 \\cdot b_1 = a_2 \\cdot b_2',
        highlightNote:
          'Cek logikanya sebelum mengalikan silang: jika pekerja ditambah, hari selesai harus MAKIN SEDIKIT, bukan makin banyak!',
      },
      {
        stageNumber: 3,
        title: 'B. Skala Peta & Denah',
        explanation:
          'Skala adalah perbandingan jarak pada gambar/peta terhadap jarak sebenarnya dalam satuan $\\text{cm}$. Jika skala tertulis $1 : 250.000$, maka $1\\text{ cm}$ di peta mewakili $250.000\\text{ cm} = 2{,}5\\text{ km}$ jarak di lapangan.',
        keyEquation: '\\text{Skala} = \\frac{J_p}{J_s}, \\qquad J_p = \\text{Skala} \\times J_s',
        highlightNote:
          'Jika soal menanyakan LUAS bangunan sebenarnya dari denah berskala $1 : n$, kalikan luas pada denah dengan $n^2$!',
      },
      {
        stageNumber: 4,
        title: 'C. Laju Perubahan Satuan',
        explanation:
          'Laju perubahan satuan adalah rasio khusus antara dua besaran berbeda satuan dengan penyebut bernilai $1$ unit, seperti kecepatan ($\\text{km/jam}$), debit ($\\text{liter/menit}$), kepadatan penduduk ($\\text{jiwa/km}^2$), atau harga satuan ($\\text{Rp/kg}$).',
        keyEquation: '\\text{Laju Satuan} = \\frac{\\text{Nilai Besaran A}}{\\text{Jumlah Unit Besaran B}}',
        highlightNote:
          'Untuk membandingkan dua kemasan dengan ukuran berbeda ($250\\text{ mL}$ vs $600\\text{ mL}$), hitung harga per $1\\text{ mL}$ atau per $100\\text{ mL}$ agar adil.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Laju Perubahan Satuan & Waktu Tempuh',
      problem:
        'Tangki air berkapasitas $450\\text{ liter}$ diisi memakai selang dengan laju aliran $15\\text{ liter/menit}$. Berapa menit waktu yang dibutuhkan hingga tangki terisi penuh, dan berapa debitnya dalam $\\text{liter/jam}$?',
      steps: [
        'Hitung waktu pengisian: $t = \\frac{\\text{Volume}}{\\text{Laju}} = \\frac{450\\text{ liter}}{15\\text{ liter/menit}} = 30\\text{ menit}$.',
        'Konversi laju ke per jam ($1\\text{ jam} = 60\\text{ menit}$): $15 \\times 60 = 900\\text{ liter/jam}$.',
      ],
      finalAnswer: '$30$ menit dengan debit $900\\text{ liter/jam}$',
    },
    commonPitfall:
      'Lupa menyamakan satuan ($\\text{cm}$ vs $\\text{m}$, menit vs jam) sebelum membuat rasio atau memakai rumus skala.',
    mediaGuide:
      'Perhatikan perbedaan rumus senilai, berbalik nilai, dan laju satuan pada Tahap 2–4, lalu tonton video pembahasan soal TKA Rasio untuk persiapan asesmen formatif.',
  },

  // ==================== KELAS VIII SEMESTER 1 ====================
  'mtk-viii-1-pangkat-akar': {
    topicId: 'mtk-viii-1-pangkat-akar',
    learningObjectives: [
      'A. Bilangan Berpangkat: menyederhanakan operasi perkalian, pembagian, pemangkatan, pangkat nol, dan pangkat negatif.',
      'B. Bilangan Bentuk Akar: menyederhanakan bentuk akar, menjumlahkan/mengalikan akar, serta merasionalkan penyebut pecahan berakar.',
      'C. Penulisan Bentuk Baku: mengonversi bilangan sangat besar dan sangat kecil ke dalam notasi ilmiah $a \\times 10^n$.',
    ],
    prerequisiteSummary:
      'Kuasai faktorisasi prima bilangan bulat serta operasi pecahan dan desimal dari Matematika Kelas VII.',
    stages: [
      {
        stageNumber: 1,
        title: 'A. Sifat-Sifat Bilangan Berpangkat',
        explanation:
          'Perpangkatan $a^n$ berarti $a$ dikalikan sebanyak $n$ faktor. Jika basisnya sama, perkalian menjumlahkan pangkat, pembagian mengurangkan pangkat, dan pangkat dipangkatkan lagi mengalikan pangkatnya. Untuk $a \\neq 0$, pangkat nol selalu bernilai $1$ ($a^0 = 1$), sedangkan pangkat negatif berarti kebalikan ($a^{-n} = \\frac{1}{a^n}$).',
        keyEquation: 'a^m \\cdot a^n = a^{m+n}, \\quad \\frac{a^m}{a^n} = a^{m-n}, \\quad a^{-n} = \\frac{1}{a^n}',
        highlightNote:
          'Perhatikan tanda kurung pada bilangan negatif: $(-3)^2 = (-3)(-3) = +9$, tetapi $-3^2 = -(3\\cdot 3) = -9$!',
      },
      {
        stageNumber: 2,
        title: 'B. Menyederhanakan & Mengoperasikan Bentuk Akar',
        explanation:
          'Bentuk akar seperti $\\sqrt{12}$ belum sederhana karena masih memuat faktor kuadrat sempurna ($4$). Pecahkan $\\sqrt{a \\cdot b} = \\sqrt{a} \\cdot \\sqrt{b}$ sehingga $\\sqrt{12} = \\sqrt{4 \\cdot 3} = 2\\sqrt{3}$. Hanya bentuk akar dengan angka di dalam akar yang sama (sejenis) yang dapat dijumlahkan atau dikurangkan.',
        keyEquation: 'p\\sqrt{c} \\pm q\\sqrt{c} = (p \\pm q)\\sqrt{c}, \\qquad \\sqrt{a} \\times \\sqrt{b} = \\sqrt{ab}',
        highlightNote:
          'Hati-hati: $\\sqrt{9 + 16}$ TIDAK sama dengan $\\sqrt{9} + \\sqrt{16}$! Jumlahkan dulu di dalam akar: $\\sqrt{25} = 5$.',
      },
      {
        stageNumber: 3,
        title: 'B. Merasionalkan Penyebut Bentuk Akar',
        explanation:
          'Penulisan baku pecahan matematika tidak membiarkan bentuk akar berada di penyebut. Untuk $\\frac{k}{\\sqrt{a}}$, kalikan dengan $\\frac{\\sqrt{a}}{\\sqrt{a}}$. Untuk penyebut dua suku $\\sqrt{a} \\pm \\sqrt{b}$, kalikan pembilang dan penyebut dengan sekawannya (tanda di tengah dibalik).',
        keyEquation: '\\frac{k}{\\sqrt{a} + \\sqrt{b}} = \\frac{k(\\sqrt{a} - \\sqrt{b})}{a - b}',
        highlightNote:
          'Perkalian sekawan selalu menghilangkan tanda akar karena memakai selisih kuadrat $(\\sqrt{a})^2 - (\\sqrt{b})^2 = a - b$.',
      },
      {
        stageNumber: 4,
        title: 'C. Penulisan Bentuk Baku (Notasi Ilmiah)',
        explanation:
          'Dalam sains dan teknologi, jarak antar-planet yang sangat besar maupun diameter virus yang amat kecil ditulis ringkas dalam bentuk baku $a \\times 10^n$ dengan syarat ketat $1 \\le a < 10$ dan $n$ bilangan bulat. Pergeseran koma ke kiri menaikkan pangkat $n$ ($+$); geser ke kanan membuat $n$ negatif ($-$).',
        keyEquation: '320.000 = 3{,}2 \\times 10^5, \\qquad 0{,}00045 = 4{,}5 \\times 10^{-4}',
        highlightNote:
          'Pastikan $a$ selalu satu angka bukan nol di depan koma ($1 \\le a < 10$): jika kamu mendapat $25 \\times 10^4$, ubah menjadi $2{,}5 \\times 10^5$.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Menyederhanakan & Merasionalkan Akar',
      problem:
        'Sederhanakan bentuk $\\frac{10}{\\sqrt{7} - \\sqrt{2}} - 2\\sqrt{2}$.',
      steps: [
        'Rasionalkan suku pertama dengan sekawannya $(\\sqrt{7} + \\sqrt{2})$:',
        '$\\frac{10(\\sqrt{7} + \\sqrt{2})}{7 - 2} = \\frac{10(\\sqrt{7} + \\sqrt{2})}{5} = 2(\\sqrt{7} + \\sqrt{2}) = 2\\sqrt{7} + 2\\sqrt{2}$.',
        'Kurangkan dengan $2\\sqrt{2}$: $(2\\sqrt{7} + 2\\sqrt{2}) - 2\\sqrt{2} = 2\\sqrt{7}$.',
      ],
      finalAnswer: '$2\\sqrt{7}$',
    },
    commonPitfall:
      'Menjumlahkan $\\sqrt{2} + \\sqrt{3}$ menjadi $\\sqrt{5}$ (salah!) dan menulis bentuk baku dengan angka depan $\\ge 10$ atau $< 1$.',
    mediaGuide:
      'Kuasai Tahap 1–4 berurutan dari sifat pangkat hingga bentuk baku, lalu putar seluruh 5 video pembahasan soal untuk melihat strategi merasionalkan akar di soal TKA.',
  },

  'mtk-viii-2-pythagoras': {
    topicId: 'mtk-viii-2-pythagoras',
    learningObjectives: [
      'A. Konsep Teorema Pythagoras: membuktikan $c^2 = a^2 + b^2$, mengenal Tripel Pythagoras, serta menentukan jenis segitiga.',
      'B. Perbandingan Sisi-Sisi Segitiga Istimewa: menghitung panjang sisi pada sudut $45^\\circ\\text{–}45^\\circ\\text{–}90^\\circ$ dan $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$.',
      'C & D. Penerapan & Jarak Dua Titik Koordinat Kartesius: menyelesaikan masalah tinggi tangga, lintasan navigasi, serta jarak $AB$ pada bidang koordinat.',
    ],
    prerequisiteSummary:
      'Kuasai bilangan kuadrat sempurna ($1^2$ sampai $25^2$) serta penyederhanaan bentuk akar dari Bab 1 Kelas VIII.',
    stages: [
      {
        stageNumber: 1,
        title: 'A. Konsep Teorema Pythagoras & Jenis Segitiga',
        explanation:
          'Pada segitiga siku-siku dengan sisi penyiku $a, b$ dan sisi terpanjang (hipotenusa) $c$ di hadapan sudut $90^\\circ$, berlaku $c^2 = a^2 + b^2$. Sebaliknya, jika $c^2 < a^2 + b^2$ segitiganya lancip, sedangkan jika $c^2 > a^2 + b^2$ segitiganya tumpul.',
        keyEquation: 'c = \\sqrt{a^2 + b^2}, \\qquad a = \\sqrt{c^2 - b^2}',
        highlightNote:
          'Hafalkan 4 Tripel Pythagoras emas: $(3,4,5)$, $(5,12,13)$, $(7,24,25)$, $(8,15,17)$ beserta seluruh kelipatannya seperti $(6,8,10)$ dan $(10,24,26)$!',
      },
      {
        stageNumber: 2,
        title: 'B. Perbandingan Sisi-Sisi Segitiga Istimewa',
        explanation:
          'Dua segitiga siku-siku memiliki rasio sisi baku tanpa perlu menghitung panjang akar dari awal. Segitiga siku-siku sama kaki ($45^\\circ\\text{–}45^\\circ\\text{–}90^\\circ$) memiliki perbandingan sisi $1 : 1 : \\sqrt{2}$. Segitiga $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$ memiliki perbandingan sisi $1 : \\sqrt{3} : 2$.',
        keyEquation: '\\text{Diagonal persegi } = s\\sqrt{2}, \\qquad \\text{Sisi depan } 30^\\circ = \\frac{1}{2} \\times \\text{Hipotenusa}',
        highlightNote:
          'Jangan pernah tertukar: pada $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$, angka $2$ (terpanjang!) adalah sisi MIRING, bukan $\\sqrt{3}$ ($\\approx 1{,}73$).',
      },
      {
        stageNumber: 3,
        title: 'C. Penerapan Teorema Pythagoras dalam Kehidupan',
        explanation:
          'Teorema Pythagoras digunakan untuk mengukur tinggi tiang dari panjang tali penyangga, posisi ujung tangga di dinding, diagonal layar televisi, hingga jarak kapal yang berbelok tegak lurus $90^\\circ$ mengikuti arah mata angin Utara–Timur–Selatan–Barat.',
        keyEquation: '\\text{Jarak Akhir} = \\sqrt{(\\Delta \\text{Timur–Barat})^2 + (\\Delta \\text{Utara–Selatan})^2}',
        highlightNote:
          'Selalu buat sketsa segitiga siku-sikunya lebih dahulu dan beri tanda sudut $90^\\circ$ agar tidak keliru menentukan mana sisi miring $c$.',
      },
      {
        stageNumber: 4,
        title: 'D. Jarak Antara Dua Titik dalam Koordinat Kartesius',
        explanation:
          'Jarak garis lurus antara titik $A(x_1, y_1)$ dan $B(x_2, y_2)$ pada bidang koordinat Kartesius diperoleh dengan membentuk segitiga siku-siku yang alas mendatarnya $\\Delta x = |x_2 - x_1|$ dan tinggi tegaknya $\\Delta y = |y_2 - y_1|$.',
        keyEquation: 'd_{AB} = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}',
        highlightNote:
          'Karena selisih koordinat selalu dikuadratkan, urutan pengurangan $(x_2 - x_1)$ atau $(x_1 - x_2)$ selalu menghasilkan nilai positif yang sama!',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Segitiga Istimewa & Jarak Koordinat',
      problem:
        'Titik $P(-2, 3)$ dan $Q(4, 11)$ berada pada koordinat Kartesius. Hitunglah jarak lurus antara $P$ dan $Q$!',
      steps: [
        'Hitung selisih absis ($x$): $\\Delta x = 4 - (-2) = 6$.',
        'Hitung selisih ordinat ($y$): $\\Delta y = 11 - 3 = 8$.',
        'Terapkan jarak Pythagoras (atau kenali tripel $(6, 8, 10)$): $PQ = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$ satuan.',
      ],
      finalAnswer: '$10$ satuan',
    },
    commonPitfall:
      'Menjumlahkan kuadrat saat seharusnya mencari sisi siku-siku ($\\sqrt{c^2 - a^2}$), serta tertukar posisi $\\sqrt{3}$ dan $2$ pada segitiga sudut $30^\\circ\\text{–}60^\\circ$.',
    mediaGuide:
      'Pelajari Subbab A–D secara berurutan, lalu tonton video pembahasan soal navigasi dan segitiga istimewa agar makin cepat mengenali pola tripel Pythagoras.',
  },

  'mtk-viii-3-plsv-ptlsv': {
    topicId: 'mtk-viii-3-plsv-ptlsv',
    learningObjectives: [
      'A. Kalimat Tertutup dan Kalimat Terbuka: membedakan pernyataan yang sudah bernilai benar/salah dengan kalimat yang masih memuat peubah.',
      'B. Persamaan Linear Satu Variabel (PLSV): menyelesaikan persamaan dengan aturan kesetaraan kedua ruas.',
      'C. Pertidaksamaan Linear Satu Variabel (PtLSV): menentukan himpunan penyelesaian beserta aturan pembalikan tanda pertidaksamaan.',
      'D. Penerapan PLSV & PtLSV: menyusun model matematika dari masalah sehari-hari.',
    ],
    prerequisiteSummary:
      'Pastikan operasi bilangan bulat negatif, bentuk aljabar dan sifat distributif $a(b + c) = ab + ac$ (Kelas VII), serta keliling bangun datar SD sudah dipahami.',
    stages: [
      {
        stageNumber: 1,
        title: 'A. Kalimat Tertutup dan Kalimat Terbuka',
        explanation:
          'Kalimat tertutup (pernyataan) adalah kalimat matematika yang sudah dapat ditentukan nilai kebenarannya—pasti Benar atau pasti Salah (contoh: "$2 + 5 = 7$" bernilai Benar; "$15$ adalah bilangan genap" bernilai Salah). Sebaliknya, kalimat terbuka masih memuat variabel yang belum diketahui nilainya (contoh: "$3x - 4 = 11$").',
        keyEquation: '\\text{Kalimat Terbuka: } ax + b = c \\quad \\text{(mengandung peubah } x\\text{)}',
        highlightNote:
          'Nilai pengganti variabel $x$ yang membuat kalimat terbuka berubah menjadi pernyataan BENAR disebut penyelesaian.',
      },
      {
        stageNumber: 2,
        title: 'B. Persamaan Linear Satu Variabel (PLSV)',
        explanation:
          'PLSV berbentuk $ax + b = c$ dengan satu variabel berpangkat $1$ dan dihubungkan tanda sama dengan ($=$). Seperti timbangan seimbang, apa pun yang ditambahkan, dikurangkan, dikalikan, atau dibagi pada ruas kiri harus dilakukan sama persis pada ruas kanan hingga diperoleh $x = \\dots$',
        keyEquation: 'ax + b = cx + d \\implies (a - c)x = d - b \\implies x = \\frac{d - b}{a - c}',
        highlightNote:
          'Jika persamaan memuat pecahan, kalikan seluruh ruas dengan KPK penyebut terlebih dahulu agar semua koefisien berubah menjadi bilangan bulat.',
      },
      {
        stageNumber: 3,
        title: 'C. Pertidaksamaan Linear Satu Variabel (PtLSV)',
        explanation:
          'PtLSV menggunakan tanda ketidaksamaan $<, >, \\le, \\ge$. Cara menyelesaikannya hampir sama dengan PLSV, kecuali SATU aturan penting: apabila kedua ruas dikali atau dibagi dengan bilangan NEGATIF, arah tanda pertidaksamaan wajib dibalik ($\\le$ menjadi $\\ge$, $<$ menjadi $>$).',
        keyEquation: '-ax \\le b \\implies x \\ge -\\frac{b}{a} \\qquad (a > 0)',
        highlightNote:
          'Memindahkan suku dengan penjumlahan/pengurangan TIDAK membalik tanda; hanya perkalian atau pembagian dengan bilangan negatif yang membalik tanda!',
      },
      {
        stageNumber: 4,
        title: 'D. Penerapan PLSV & PtLSV dalam Kehidupan Sehari-hari',
        explanation:
          'Langkah menyelesaikan soal cerita: (1) Misalkan besaran dasar dengan $x$, (2) Terjemahkan hubungan kalimat menjadi persamaan atau pertidaksamaan ("tidak lebih dari" $\\rightarrow \\le$, "minimal" $\\rightarrow \\ge$), (3) Selesaikan dan periksa apakah solusi masuk akal secara nyata.',
        keyEquation: 'K = 2(p + l) \\le K_{\\max}',
        highlightNote:
          'Pada soal bilangan berurutan ($x, x+2, x+4$), nilai bilangan tengahnya selalu tepat sama dengan $\\frac{\\text{Jumlah Total}}{3}$!',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: PLSV Berpecahan & Pengawasan Tanda',
      problem:
        'Tentukan himpunan penyelesaian dari persamaan $\\frac{2x - 1}{3} + \\frac{x + 2}{2} = 5$.',
      steps: [
        'Cari KPK penyebut $3$ dan $2$, yaitu $6$, lalu kalikan kedua ruas dengan $6$.',
        '$2(2x - 1) + 3(x + 2) = 30$.',
        'Jabarkan tanda kurung: $4x - 2 + 3x + 6 = 30 \\Rightarrow 7x + 4 = 30$.',
        'Kurangi kedua ruas dengan $4$: $7x = 26 \\Rightarrow x = \\frac{26}{7}$.',
      ],
      finalAnswer: '$x = \\frac{26}{7}$',
    },
    commonPitfall:
      'Lupa membalik tanda pertidaksamaan saat membagi dengan koefisien negatif (misal $-3x \\le 15$), dan salah tanda minus pada $-(2x - 5) = -2x + 5$.',
    mediaGuide:
      'Baca berurutan Subbab A–D, lalu tonton video pembahasan soal keliling kebun dan bilangan berurutan TKA untuk menguji kesiapan Asesmen Formatif Bab 3.',
  },

  // ==================== KELAS IX SEMESTER 1 ====================
  'mtk-ix-1-spldv': {
    topicId: 'mtk-ix-1-spldv',
    learningObjectives: [
      'A. Persamaan Linear Dua Variabel (PLDV): mengenali bentuk $ax + by = c$, menentukan himpunan titik penyelesaiannya, serta menggambarkannya sebagai garis lurus.',
      'B. Penyelesaian SPLDV: menentukan nilai $(x, y)$ dengan metode grafik, metode substitusi, metode eliminasi, dan metode gabungan dalam soal sehari-hari.',
    ],
    prerequisiteSummary:
      'Kuasai PLSV satu variabel (Kelas VII) serta persamaan garis lurus dan sistem koordinat Kartesius $(x, y)$ (Kelas VIII Sem Ganjil).',
    stages: [
      {
        stageNumber: 1,
        title: 'A. Mengenal Persamaan Linear Dua Variabel (PLDV)',
        explanation:
          'PLDV memuat tepat dua variabel berpangkat $1$, umumnya berbentuk $ax + by = c$ (atau $y = mx + c$). Sebuah PLDV tunggal memiliki banyak pasangan penyelesaian $(x, y)$ yang apabila digambar pada bidang Kartesius membentuk satu garis lurus.',
        keyEquation: 'ax + by = c \\iff y = -\\frac{a}{b}x + \\frac{c}{b}',
        highlightNote:
          'Persamaan seperti $x^2 + y = 5$ atau $xy = 12$ BUKAN PLDV karena ada pangkat dua atau perkalian antar-variabel.',
      },
      {
        stageNumber: 2,
        title: 'B. Metode Grafik & Metode Substitusi',
        explanation:
          'Dua persamaan linear yang dicari titik temunya secara bersamaan disebut SPLDV. Pada metode grafik, solusinya adalah koordinat titik potong kedua garis. Pada metode substitusi, kita menyatakan salah satu variabel (misal $y = 2x - 1$) lalu memasukkannya ke persamaan kedua.',
        keyEquation: '\\begin{cases} y = m_1 x + c_1 \\\\ a_2 x + b_2 y = c_2 \\end{cases} \\implies a_2 x + b_2(m_1 x + c_1) = c_2',
        highlightNote:
          'Metode substitusi paling cepat dipakai jika salah satu variabel sudah berkoefisien $1$ atau $-1$.',
      },
      {
        stageNumber: 3,
        title: 'B. Metode Eliminasi & Metode Gabungan (Tercepat)',
        explanation:
          'Metode eliminasi menghilangkan salah satu variabel dengan menyamakan besar koefisiennya terlebih dahulu. Jika tanda kedua suku sama ($+2y$ dan $+2y$), KURANGKAN; jika tandanya berlawanan ($+y$ dan $-y$), JUMLAHKAN. Setelah satu nilai ditemukan, langsung substitusikan untuk mendapat nilai variabel kedua.',
        keyEquation: '\\begin{cases} a_1 x + b_1 y = c_1 \\\\ a_2 x + b_2 y = c_2 \\end{cases}',
        highlightNote:
          'Jangan terburu-buru mengeliminasi jika soal menanyakan $x + y$—cek apakah kedua persamaan langsung dijumlahkan atau dikurangkan sudah menghasilkan $k(x + y)$!',
      },
      {
        stageNumber: 4,
        title: 'B. Aplikasi SPLDV pada Tarif, Parkir & Aritmetika',
        explanation:
          'Soal TKA SPLDV banyak memodelkan jumlah kendaraan & roda, harga paket alat tulis, tarif progresif taksi, hingga perbandingan umur. Selalu cek ulang apa yang ditanyakan pada kalimat terakhir soal agar tidak berhenti hanya di nilai $x$.',
        keyEquation: '\\text{Biaya}(x) = \\text{Tarif Awal} + (\\text{Tarif/km} \\times x)',
        highlightNote:
          'Pada grafik tarif linear, selisih biaya dibagi selisih jarak langsung memberikan tarif per kilometer (gradien garis)!',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Menyelesaikan SPLDV Metode Gabungan',
      problem:
        'Harga $2$ buku tulis dan $3$ pulpen adalah $\\text{Rp}19.000$, sedangkan harga $3$ buku tulis dan $2$ pulpen adalah $\\text{Rp}21.000$. Tentukan harga $1$ buku tulis dan $1$ pulpen!',
      steps: [
        'Misalkan $x =$ harga $1$ buku tulis dan $y =$ harga $1$ pulpen: $2x + 3y = 19.000$ dan $3x + 2y = 21.000$.',
        'Trik cepat: jumlahkan kedua persamaan $\\Rightarrow 5x + 5y = 40.000 \\Rightarrow x + y = 8.000$.',
        '(Jika ingin masing-masing: kalikan $x+y=8.000$ dengan $2 \\to 2x+2y=16.000$, kurangkan dari $2x+3y=19.000 \\Rightarrow y = 3.000$, lalu $x = 5.000$).',
      ],
      finalAnswer: 'Buku $\\text{Rp}5.000$, pulpen $\\text{Rp}3.000$, jumlah keduanya $\\text{Rp}8.000$',
    },
    commonPitfall:
      'Lupa mengalikan konstanta di ruas kanan saat menyamakan koefisien eliminasi, dan salah mengurangi tanda negatif.',
    mediaGuide:
      'Ikuti Subbab A–B dari pengenalan PLDV ke eliminasi-substitusi, lalu tonton video pembahasan soal TKA parkir dan taksi linear.',
  },

  'mtk-ix-2-bangun-ruang': {
    topicId: 'mtk-ix-2-bangun-ruang',
    learningObjectives: [
      'Menghitung luas selimut, luas permukaan lengkap maupun tanpa tutup, serta volume Tabung.',
      'Menentukan garis pelukis $s = \\sqrt{r^2 + t^2}$, luas selimut/permukaan, serta volume Kerucut.',
      'Menghitung luas permukaan bola penuh, setengah bola pejal, volume bola, serta bangun ruang sisi lengkung gabungan.',
    ],
    prerequisiteSummary:
      'Kuasai keliling & luas lingkaran (Kelas VIII Sem Genap) serta Teorema Pythagoras untuk mencari garis pelukis kerucut.',
    stages: [
      {
        stageNumber: 1,
        title: 'Tabung (Silinder): Jaring, Luas & Volume',
        explanation:
          'Selimut tabung apabila dibuka berbentuk persegi panjang dengan panjang sama dengan keliling alas ($2\\pi r$) dan lebar sama dengan tinggi tabung ($t$). Untuk tabung lengkap tertutup ada $2$ lingkaran alas-tutup, sedangkan tabung tanpa tutup (seperti gelas) hanya memiliki $1$ lingkaran alas.',
        keyEquation: 'L_{\\text{tabung}} = 2\\pi r(r + t), \\quad L_{\\text{tanpa tutup}} = \\pi r^2 + 2\\pi r t, \\quad V = \\pi r^2 t',
        highlightNote:
          'Jika jari-jari $r = 7\\text{ cm}$, luas lingkaran alasnya $154\\text{ cm}^2$ dan kelilingnya $44\\text{ cm}$—hafalan ini menghemat waktu hitung!',
      },
      {
        stageNumber: 2,
        title: 'Kerucut & Hubungan Juring Lingkaran',
        explanation:
          'Selimut kerucut berasal dari juring lingkaran yang dilengkungkan. Panjang jari-jari juring menjadi garis pelukis kerucut ($s = \\sqrt{r^2 + t^2}$), sedangkan panjang busur juring menjadi keliling lingkaran alas kerucut ($2\\pi r$).',
        keyEquation: 's = \\sqrt{r^2 + t^2}, \\qquad L_{\\text{selimut}} = \\pi r s, \\qquad V_{\\text{kerucut}} = \\frac{1}{3}\\pi r^2 t',
        highlightNote:
          'Jangan pernah memasukkan tinggi tegak $t$ ke rumus luas selimut kerucut—luas selimut wajib memakai garis pelukis $s$!',
      },
      {
        stageNumber: 3,
        title: 'Bola & Setengah Bola Pejal',
        explanation:
          'Kulit bola utuh memiliki luas permukaan tepat sama dengan $4$ kali luas lingkaran berjari-jari sama ($4\\pi r^2$). Untuk belahan setengah bola berongga luasnya $2\\pi r^2$, namun untuk setengah bola PEJAL/PADAT ditambahkan penampang lingkaran datar di tengahnya menjadi $3\\pi r^2$.',
        keyEquation: 'L_{\\text{bola}} = 4\\pi r^2, \\qquad L_{\\text{1/2 bola pejal}} = 3\\pi r^2, \\qquad V_{\\text{bola}} = \\frac{4}{3}\\pi r^3',
        highlightNote:
          'Perhatikan kata "berongga" ($2\\pi r^2$) vs "pejal/padat" ($3\\pi r^2$) pada soal TKA setengah bola!',
      },
      {
        stageNumber: 4,
        title: 'Bangun Ruang Sisi Lengkung Gabungan',
        explanation:
          'Pada bangun gabungan (seperti kapsul tabung + dua setengah bola, atau bandul kerucut + setengah bola), volume total cukup dijumlahkan biasa. Namun untuk luas permukaan luar, bidang lingkaran yang menempel tersembunyi di dalam TIDAK ikut dihitung.',
        keyEquation: 'V_{\\text{kerucut}} : V_{\\text{bola}} : V_{\\text{tabung}} = 1 : 2 : 3 \\quad (\\text{untuk } t = 2r)',
        highlightNote:
          'Rasio Archimedes $1 : 2 : 3$ sangat sering diujikan untuk mencari sisa air saat bola dimasukkan penuh ke dalam tabung.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Menghitung Garis Pelukis & Luas Kerucut',
      problem:
        'Sebuah topi ulang tahun berbentuk kerucut tanpa alas memiliki diameter $14\\text{ cm}$ dan tinggi $24\\text{ cm}$. Berapa luas karton minimal untuk membuat topi tersebut? ($\\pi = \\frac{22}{7}$)',
      steps: [
        'Tentukan jari-jari: $r = \\frac{14}{2} = 7\\text{ cm}$.',
        'Cari garis pelukis $s$ menggunakan Pythagoras $(7, 24, 25)$: $s = \\sqrt{7^2 + 24^2} = \\sqrt{625} = 25\\text{ cm}$.',
        'Karena topi tidak memakai alas, hitung luas selimut saja: $L_{\\text{selimut}} = \\pi r s = \\frac{22}{7} \\times 7 \\times 25 = 550\\text{ cm}^2$.',
      ],
      finalAnswer: '$550\\text{ cm}^2$',
    },
    commonPitfall:
      'Menggunakan tinggi tegak $t$ alih-alih garis pelukis $s$ pada rumus luas selimut kerucut, serta lupa bahwa tabung tanpa tutup hanya punya 1 lingkaran alas.',
    mediaGuide:
      'Pelajari Subbab A–F berurutan dari sisi datar hingga sisi lengkung, lalu putar seluruh 5 video pembahasan soal untuk menguasai trik soal TKA volume dan luas permukaan.',
  },

  // ==================== PENGAYAAN LANJUTAN SMP ====================
  'mtk-ix-3-fungsi-kuadrat': {
    topicId: 'mtk-ix-3-fungsi-kuadrat',
    learningObjectives: [
      'Menghubungkan perpangkatan eksponen lanjutan dengan pengenalan logaritma dasar ($a^c = b \\iff {}^a\\log b = c$).',
      'Menentukan akar-akar persamaan kuadrat dengan pemfaktoran, rumus ABC, dan menganalisis diskriminan $D$.',
      'Menganalisis titik puncak parabola serta menyelesaikan masalah optimasi tinggi dan luas maksimum.',
    ],
    prerequisiteSummary:
      'Kuasai sifat eksponen dan bentuk akar (Kelas VIII Sem Ganjil) serta koordinat Kartesius $(x, y)$.',
    stages: [
      {
        stageNumber: 1,
        title: 'Eksponen Lanjutan & Pengenalan Logaritma',
        explanation:
          'Logaritma adalah operasi kebalikan (invers) dari perpangkatan untuk mencari nilai pangkatnya: jika $a^c = b$, maka ${}^a\\log b = c$ (dengan syarat $a > 0, a \\neq 1, b > 0$). Perkalian di dalam logaritma berubah menjadi penjumlahan logaritma.',
        keyEquation: 'a^c = b \\iff {}^a\\log b = c, \\qquad {}^a\\log(x \\cdot y) = {}^a\\log x + {}^a\\log y',
        highlightNote:
          'Ingat sifat dasar cepat: ${}^a\\log 1 = 0$ dan ${}^a\\log a = 1$. Contoh: ${}^2\\log 32 = 5$ karena $2^5 = 32$.',
      },
      {
        stageNumber: 2,
        title: 'Pemfaktoran, Rumus ABC & Diskriminan',
        explanation:
          'Persamaan kuadrat $ax^2 + bx + c = 0$ dapat diselesaikan dengan pemfaktoran atau rumus kuadratik (ABC). Nilai di dalam akar, $D = b^2 - 4ac$ (diskriminan), menentukan banyak akar real: $D > 0$ dua akar berbeda, $D = 0$ satu akar kembar, dan $D < 0$ tidak punya akar real.',
        keyEquation: 'x_{1,2} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}, \\qquad D = b^2 - 4ac',
        highlightNote:
          'Selalu uji hasil pemfaktoran dengan mengalikannya kembali agar tanda positif-negatifnya terjamin benar.',
      },
      {
        stageNumber: 3,
        title: 'Grafik Fungsi Kuadrat (Parabola)',
        explanation:
          'Pada $f(x) = ax^2 + bx + c$, koefisien $a > 0$ membuat parabola terbuka ke atas (nilai minimum), sedangkan $a < 0$ terbuka ke bawah (nilai maksimum). Sumbu simetri membagi kurva sama persis di $x_p = -\\frac{b}{2a}$.',
        keyEquation: 'x_p = -\\frac{b}{2a}, \\qquad y_p = f(x_p)',
        highlightNote:
          'Titik potong kurva terhadap sumbu-$Y$ dapat dibaca langsung dari nilai konstanta $c$, yaitu $(0, c)$.',
      },
      {
        stageNumber: 4,
        title: 'Masalah Optimasi Nilai Maksimum/Minimum',
        explanation:
          'Banyak soal TKA meminta tinggi maksimum lemparan roket atau luas maksimum kebun berpagar kawat tetap. Susunlah fungsi kuadrat bervariabel tunggal $f(x) = ax^2 + bx + c$, lalu cari titik puncaknya di $x_p = -\\frac{b}{2a}$.',
        keyEquation: 'f_{\\text{ekstrem}} = f\\left(-\\frac{b}{2a}\\right)',
        highlightNote:
          'Jangan lupa: $x_p = -\\frac{b}{2a}$ baru menghasilkan WAKTU/PANJANG saat puncak; nilai maksimumnya harus disubstitusikan ke $f(x_p)$!',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Tinggi Maksimum Peluru Kuadrat',
      problem:
        'Sebuah roket mainan meluncur mengikuti lintasan $h(t) = 24t - 3t^2$ (dalam meter). Tentukan tinggi maksimum yang dicapai roket!',
      steps: [
        'Identifikasi koefisien: $a = -3$, $b = 24$, $c = 0$ (terbuka ke bawah karena $a < 0$, sehingga memiliki nilai maksimum).',
        'Cari waktu saat puncak: $t_p = -\\frac{b}{2a} = -\\frac{24}{2(-3)} = \\frac{-24}{-6} = 4$ detik.',
        'Substitusi $t = 4$ ke fungsi tinggi: $h(4) = 24(4) - 3(4^2) = 96 - 48 = 48$ meter.',
      ],
      finalAnswer: '$48$ meter',
    },
    commonPitfall:
      'Lupa tanda minus pada rumus sumbu simetri $x_p = -\\frac{b}{2a}$ atau keliru mengkuadratkan koefisien $b$ negatif pada $D = b^2 - 4ac$.',
    mediaGuide:
      'Buka Simulasi Grafik Parabola di tab Simulasi untuk menggeser nilai $a, b, c$ secara visual, lalu tonton semua 5 video pembahasan soal pada bab ini.',
  },

  'mtk-smp-6-statistika-peluang': {
    topicId: 'mtk-smp-6-statistika-peluang',
    learningObjectives: [
      'Membedakan populasi dan sampel serta menentukan teknik pemilihan sampel acak yang representatif (tidak bias).',
      'Menyelesaikan pengayaan statistika: rata-rata gabungan dan perubahan nilai rata-rata jika ada data masuk atau keluar.',
      'Menentukan ruang sampel, peluang teoretik kejadian, komplemen peluang, dan frekuensi harapan.',
    ],
    prerequisiteSummary:
      'Kuasai ukuran pemusatan & penyebaran statistika (Kelas VIII Sem Genap) serta penyederhanaan pecahan.',
    stages: [
      {
        stageNumber: 1,
        title: 'Populasi & Pemilihan Sampel Representatif',
        explanation:
          'Populasi adalah keseluruhan objek penelitian, sedangkan sampel adalah sebagian populasi yang diambil untuk diamati. Sampel yang baik harus diambil secara acak dan representatif (mewakili seluruh lapisan populasi) agar kesimpulan tidak bias.',
        keyEquation: '\\text{Sampel Acak Berstrata} \\implies \\text{Tiap kelompok terwakili proporsional}',
        highlightNote:
          'Menanyakan minat olahraga hanya kepada anggota klub futsal adalah contoh sampel BIAS karena tidak mewakili seluruh siswa.',
      },
      {
        stageNumber: 2,
        title: 'Pengayaan Statistika: Rata-Rata Gabungan',
        explanation:
          'Rata-rata gabungan dua kelompok dihitung dengan membagi total jumlah nilai kedua kelompok dengan total banyak anggotanya. Untuk mencari nilai siswa susulan, hitung selisih jumlah total nilai sesudah dan sebelum susulan.',
        keyEquation: '\\bar{x}_{\\text{gab}} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}',
        highlightNote:
          'Metode timbangan cepat: jika $\\bar{x}_1 = 70$ ($n_1=20$) dan $\\bar{x}_2 = 85$ ($n_2=10$), rasio jumlah siswa $2:1$, maka jarak rata-rata berbanding terbalik $1:2$ ($70 + \\frac{1}{3}(15) = 75$).',
      },
      {
        stageNumber: 3,
        title: 'Ruang Sampel & Peluang Teoretik',
        explanation:
          'Ruang sampel ($S$) adalah himpunan semua hasil yang mungkin dari suatu percobaan (misal 1 dadu $n(S)=6$, 2 dadu $n(S)=36$, $k$ koin $n(S)=2^k$). Peluang kejadian $A$ nilainya selalu di antara $0$ (mustahil) sampai $1$ (pasti).',
        keyEquation: 'P(A) = \\frac{n(A)}{n(S)}, \\qquad P(A^c) = 1 - P(A)',
        highlightNote:
          'Untuk soal "paling sedikit 1 gambar/prima", sering kali jauh lebih cepat menghitung $1 - P(\\text{tidak ada sama sekali})$!',
      },
      {
        stageNumber: 4,
        title: 'Frekuensi Harapan',
        explanation:
          'Apabila suatu percobaan dengan peluang kejadian $P(A)$ diulang sebanyak $N$ kali, perkiraan banyaknya kemunculan kejadian $A$ disebut frekuensi harapan ($F_h$).',
        keyEquation: 'F_h(A) = P(A) \\times N',
        highlightNote:
          'Selalu sederhanakan pecahan peluang lebih dahulu sebelum dikalikan dengan $N$ percobaan.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Peluang Jumlah Mata Dua Dadu',
      problem:
        'Dua buah dadu dilemparkan bersamaan satu kali. Tentukan peluang munculnya mata dadu berjumlah lebih dari $9$!',
      steps: [
        'Tentukan banyak seluruh ruang sampel dua dadu: $n(S) = 6 \\times 6 = 36$.',
        'Daftarkan pasangan $(a, b)$ yang jumlahnya $> 9$ (yaitu jumlah $10, 11,$ atau $12$):',
        'Jumlah $10$: $(4,6), (5,5), (6,4)$ $\\rightarrow 3$ hasil. Jumlah $11$: $(5,6), (6,5)$ $\\rightarrow 2$ hasil. Jumlah $12$: $(6,6)$ $\\rightarrow 1$ hasil.',
        'Total kejadian $n(A) = 3 + 2 + 1 = 6$.',
        'Hitung peluang: $P(A) = \\frac{6}{36} = \\frac{1}{6}$.',
      ],
      finalAnswer: '$\\frac{1}{6}$',
    },
    commonPitfall:
      'Lupa mengurutkan data sebelum mencari median, dan lupa bahwa $(4,6)$ dengan $(6,4)$ adalah dua titik sampel yang berbeda pada pelemparan dua dadu.',
    mediaGuide:
      'Pelajari cara mendaftar pasangan dadu pada Contoh Terbimbing, lalu tonton video pembahasan soal Statistika dan Peluang untuk memperdalam trik rata-rata gabungan.',
  },

  // ==================== IPA SUB FISIKA SMP ====================
  'fis-smp-1-pengukuran-kalor': {
    topicId: 'fis-smp-1-pengukuran-kalor',
    learningObjectives: [
      'Mengonversi skala suhu ($\\text{C}, \\text{R}, \\text{F}, \\text{K}$) serta membuat perbandingan skala termometer buatan.',
      'Menghitung pemuaian panjang, luas, dan volume zat akibat kenaikan suhu beserta aplikasinya (celah rel, bimetal).',
      'Menghitung kalor perubahan suhu ($Q = m c \\Delta T$), kalor laten ($Q = m L$), perpindahan kalor, dan Asas Black.',
    ],
    prerequisiteSummary:
      'Kuasai konsep wujud zat dan massa jenis dari Bab Zat dan Perubahannya serta perbandingan senilai dari Matematika.',
    stages: [
      {
        stageNumber: 1,
        title: 'Suhu & Konversi Skala Termometer',
        explanation:
          'Suhu adalah derajat panas suatu benda yang diukur dengan termometer (satuan SI: Kelvin). Perbandingan rentang skala antara titik beku dan titik didih air pada empat termometer baku adalah $C : R : (F - 32) : (K - 273) = 5 : 4 : 9 : 5$.',
        keyEquation: '\\frac{T_X - T_{X0}}{T_{X100} - T_{X0}} = \\frac{T_C - 0}{100 - 0}, \\qquad K = C + 273',
        highlightNote:
          'Saat mengonversi ke atau dari Fahrenheit, jangan lupa angka penggeser titik beku $32$ ($T_F = \\frac{9}{5}T_C + 32$).',
      },
      {
        stageNumber: 2,
        title: 'Pemuaian Panjang, Luas & Volume Zat',
        explanation:
          'Zat padat, cair, maupun gas umumnya memuai saat dipanaskan karena partikelnya bergerak makin cepat dan merenggang. Pertambahan panjang zat padat sebanding dengan panjang awal $L_0$, koefisien muai $\\alpha$, dan kenaikan suhu $\\Delta T$.',
        keyEquation: '\\Delta L = L_0 \\cdot \\alpha \\cdot \\Delta T, \\qquad \\beta = 2\\alpha, \\quad \\gamma = 3\\alpha',
        highlightNote:
          'Keping bimetal (dua logam dikeling menjadi satu) akan melengkung ke arah logam yang koefisien muainya LEBIH KECIL saat dipanaskan.',
      },
      {
        stageNumber: 3,
        title: 'Kalor Perubahan Suhu & Perubahan Wujud',
        explanation:
          'Kalor digunakan untuk menaikkan suhu ($Q = m c \\Delta T$) ATAU mengubah wujud pada suhu tetap ($Q = m L$, misalnya es mencair pada $0^\\circ\\text{C}$ atau air mendidih pada $100^\\circ\\text{C}$).',
        keyEquation: 'Q = m \\cdot c \\cdot \\Delta T \\quad (\\text{suhu naik}), \\qquad Q = m \\cdot L \\quad (\\text{wujud berubah})',
        highlightNote:
          'Saat menggambar grafik suhu–kalor es menjadi uap, garis miring memakai $mc\\Delta T$, sedangkan garis mendatar (melebur/menguap) memakai $mL$!',
      },
      {
        stageNumber: 4,
        title: 'Asas Black & Perpindahan Kalor',
        explanation:
          'Ketika dua zat bersuhu berbeda dicampur dalam wadah tertutup, kalor yang dilepas zat panas sama dengan kalor yang diterima zat dingin. Di alam, kalor berpindah melalui konduksi (zat padat), konveksi (aliran fluida), dan radiasi (pancaran gelombang elektromagnetik).',
        keyEquation: 'Q_{\\text{lepas}} = Q_{\\text{terima}} \\implies m_1 c_1 (T_1 - T_c) = m_2 c_2 (T_c - T_2)',
        highlightNote:
          'Terjadinya angin darat dan angin laut serta air mendidih merata di panci merupakan contoh perpindahan kalor secara konveksi.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Grafik Kalor Mengubah Wujud Es',
      problem:
        'Es bermassa $500\\text{ g}$ bersuhu $-4^\\circ\\text{C}$ dipanaskan hingga semuanya melebur menjadi air bersuhu $0^\\circ\\text{C}$. Jika $c_{\\text{es}} = 2.100\\text{ J/kg}^\\circ\\text{C}$ dan $L_{\\text{es}} = 336.000\\text{ J/kg}$, berapakah total kalor yang diperlukan?',
      steps: [
        'Ubah massa ke kg: $m = 500\\text{ g} = 0{,}5\\text{ kg}$.',
        'Tahap 1 (menaikkan suhu es dari $-4^\\circ\\text{C}$ ke $0^\\circ\\text{C}$): $Q_1 = m c_{\\text{es}} \\Delta T = 0{,}5 \\times 2.100 \\times (0 - (-4)) = 4.200\\text{ J}$.',
        'Tahap 2 (meleburkan seluruh es pada suhu tetap $0^\\circ\\text{C}$): $Q_2 = m L_{\\text{es}} = 0{,}5 \\times 336.000 = 168.000\\text{ J}$.',
        'Jumlahkan total kalor: $Q_{\\text{total}} = 4.200 + 168.000 = 172.200\\text{ J} = 172{,}2\\text{ kJ}$.',
      ],
      finalAnswer: '$172.200\\text{ J}$ ($172{,}2\\text{ kJ}$)',
    },
    commonPitfall:
      'Sering kali siswa langsung memakai kalor jenis air ($4.200\\text{ J/kg}^\\circ\\text{C}$) padahal zatnya masih berwujud es, atau lupa menyamakan satuan gram ke kilogram.',
    mediaGuide:
      'Perhatikan perbedaan grafik miring dan mendatar pada Tahap 3, lalu putar video pembahasan soal TKA Asas Black & Pemuaian di akhir bab ini.',
  },

  'fis-smp-2-gerak-newton': {
    topicId: 'fis-smp-2-gerak-newton',
    learningObjectives: [
      'Membedakan jarak dengan perpindahan serta kelajuan dengan kecepatan pada Gerak Lurus Beraturan (GLB).',
      'Menganalisis Gerak Lurus Berubah Beraturan (GLBB) dan membaca luas serta kemiringan grafik $v\\text{–}t$.',
      'Menerapkan Hukum I, II ($\\Sigma F = m \\cdot a$), dan III Newton pada sistem benda.',
    ],
    prerequisiteSummary:
      'Kuasai konversi $\\text{km/jam}$ ke $\\text{m/s}$ (bagi dengan $3{,}6$), Teorema Pythagoras untuk perpindahan berbelok, dan gradien grafik garis lurus.',
    stages: [
      {
        stageNumber: 1,
        title: 'Jarak, Perpindahan & GLB',
        explanation:
          'Jarak adalah total panjang lintasan yang ditempuh tanpa melihat arah (skalar), sedangkan perpindahan adalah garis lurus terpendek dari posisi awal ke posisi akhir (vektor). Pada GLB, kecepatan $v$ bernilai konstan sehingga percepatannya nol.',
        keyEquation: 's = v \\cdot t, \\qquad \\bar{v}_{\\text{rata-rata}} = \\frac{\\text{Total Jarak}}{\\text{Total Waktu}}',
        highlightNote:
          'Jika kendaraan berbelok siku-siku $90^\\circ$ ke timur lalu utara, jarak dijumlahkan biasa ($s_1 + s_2$), sedangkan perpindahan dihitung pakai Pythagoras $\\sqrt{s_1^2 + s_2^2}$.',
      },
      {
        stageNumber: 2,
        title: 'GLBB & Membaca Grafik $v\\text{–}t$',
        explanation:
          'Pada GLBB, kecepatan berubah secara teratur dengan percepatan tetap $a$. Grafik $v\\text{–}t$ sangat informatif: kemiringan garis menyatakan percepatan $a$, sementara LUAS daerah di bawah kurva menyatakan jarak tempuh $s$!',
        keyEquation: 'a = \\frac{v_t - v_0}{t}, \\qquad s = v_0 t + \\frac{1}{2}at^2',
        highlightNote:
          'Gunakan $a$ bernilai positif jika dipercepat, dan $a$ bernilai negatif jika diperlambat (direm atau dilempar ke atas).',
      },
      {
        stageNumber: 3,
        title: 'Hukum I & III Newton',
        explanation:
          'Hukum I Newton (Inersia/Kelembaman) menyatakan bahwa jika resultan gaya $\\Sigma F = 0$, benda diam tetap diam dan benda bergerak GLB akan terus bergerak lurus beraturan. Hukum III Newton menjelaskan pasangan gaya Aksi–Reaksi yang sama besar, berlawanan arah, dan bekerja pada DUA benda berbeda.',
        keyEquation: '\\Sigma F = 0 \\text{ (Setimbang)}, \\qquad F_{\\text{aksi}} = -F_{\\text{reaksi}}',
        highlightNote:
          'Penumpang terdorong ke depan saat bus mengerem mendadak adalah bukti Hukum I Newton (kelembaman), bukan gaya dorong baru.',
      },
      {
        stageNumber: 4,
        title: 'Hukum II Newton & Resultan Gaya',
        explanation:
          'Percepatan sebuah benda berbanding lurus dengan resultan gaya total yang bekerja dan berbanding terbalik dengan massanya. Gaya searah dijumlahkan, sedangkan gaya berlawanan arah (termasuk gaya gesek yang selalu melawan arah gerak) dikurangkan.',
        keyEquation: '\\Sigma F = m \\cdot a \\implies a = \\frac{F_{\\text{dorong}} - f_{\\text{gesek}}}{m}',
        highlightNote:
          'Pastikan resultan gaya dihitung terlebih dahulu ($\\Sigma F = F_1 + F_2 - F_3$) sebelum dibagi dengan massa total sistem.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Menghitung Jarak dari Grafik $v\\text{–}t$',
      problem:
        'Sebuah mobil mula-mula melaju dengan kecepatan $10\\text{ m/s}$, lalu dipercepat beraturan selama $6$ detik hingga kecepatannya menjadi $22\\text{ m/s}$. Hitung percepatan dan jarak yang ditempuh selama selang waktu tersebut!',
      steps: [
        'Hitung percepatan: $a = \\frac{v_t - v_0}{t} = \\frac{22 - 10}{6} = \\frac{12}{6} = 2\\text{ m/s}^2$.',
        'Hitung jarak dengan luas trapesium pada grafik $v\\text{–}t$: $s = \\frac{v_0 + v_t}{2} \\times t$.',
        '$s = \\frac{10 + 22}{2} \\times 6 = 16 \\times 6 = 96\\text{ meter}$.',
      ],
      finalAnswer: 'Percepatan $2\\text{ m/s}^2$ dan jarak tempuh $96\\text{ m}$',
    },
    commonPitfall:
      'Menghitung kelajuan rata-rata pulang-pergi dengan $\\frac{v_1 + v_2}{2}$ adalah salah kaprah jika waktunya berbeda! Gunakan selalu $\\frac{\\text{Total Jarak}}{\\text{Total Waktu}}$.',
    mediaGuide:
      'Cobalah Simulasi Gerak Parabola di tab Simulasi untuk mengamati komponen kecepatan mendatar dan vertikal, lalu tonton video pembahasan soal Hukum Newton.',
  },

  'fis-smp-3-usaha-pesawat': {
    topicId: 'fis-smp-3-usaha-pesawat',
    learningObjectives: [
      'Menghitung usaha ($W$) oleh resultan gaya serta daya ($P$) sebagai laju perubahan energi per detik.',
      'Menerapkan rumus energi kinetik, energi potensial gravitasi, dan Hukum Kekekalan Energi Mekanik.',
      'Menentukan gaya kuasa dan Keuntungan Mekanis (KM) pada tuas, katrol, dan bidang miring.',
    ],
    prerequisiteSummary:
      'Kuasai Hukum II Newton dan berat benda $w = m \\cdot g$ serta konsep perbandingan berbalik nilai (panjang lengan tuas vs gaya).',
    stages: [
      {
        stageNumber: 1,
        title: 'Usaha & Daya Fisika',
        explanation:
          'Dalam fisika, usaha terjadi apabila gaya menghasilkan perpindahan searah garis kerjanya. Jika kamu mendorong tembok sekuat tenaga namun tembok tidak bergeser ($s = 0$), usahanya secara fisika bernilai nol! Daya mengukur seberapa cepat usaha dilakukan tiap detik.',
        keyEquation: 'W = \\Sigma F \\cdot s, \\qquad P = \\frac{W}{t}',
        highlightNote:
          'Gaya yang tegak lurus terhadap arah perpindahan (misal gaya berat saat membawa tas berjalan mendatar) melakukan usaha sebesar $0\\text{ J}$.',
      },
      {
        stageNumber: 2,
        title: 'Energi Kinetik, Potensial & Kekekalan Energi',
        explanation:
          'Energi potensial bergantung pada ketinggian $h$, sedangkan energi kinetik bergantung pada kuadrat kecepatan $v^2$. Selama tidak ada gesekan udara, jumlah keduanya (Energi Mekanik) di setiap titik lintasan selalu tetap.',
        keyEquation: 'E_p = mgh, \\quad E_k = \\frac{1}{2}mv^2, \\quad E_{p1} + E_{k1} = E_{p2} + E_{k2}',
        highlightNote:
          'Jika kecepatan benda menjadi $2$ kali lipat, energi kinetiknya melonjak menjadi $2^2 = 4$ kali lipat!',
      },
      {
        stageNumber: 3,
        title: 'Tuas / Pengungkit & Keseimbangan Momen',
        explanation:
          'Tuas bekerja dengan prinsip perbandingan berbalik nilai: makin panjang lengan kuasa ($l_k$), makin kecil gaya kuasa ($F$) yang perlu kita keluarkan untuk mengangkat beban berat ($w$) pada lengan beban ($l_b$).',
        keyEquation: 'w \\cdot l_b = F \\cdot l_k, \\qquad \\text{KM} = \\frac{w}{F} = \\frac{l_k}{l_b}',
        highlightNote:
          'Tuas jenis I (titik tumpu di tengah: gunting), jenis II (beban di tengah: gerobak dorong), jenis III (kuasa di tengah: pinset/sekop).',
      },
      {
        stageNumber: 4,
        title: 'Katrol & Bidang Miring',
        explanation:
          'Katrol tetap memiliki $\\text{KM} = 1$ (hanya mengubah arah gaya). Katrol bergerak memiliki $\\text{KM} = 2$, dan sistem katrol majemuk memiliki $\\text{KM} = n$ (jumlah tali penopang beban). Pada bidang miring sepanjang $s$ dan setinggi $h$, keuntungan mekanisnya adalah $\\frac{s}{h}$.',
        keyEquation: '\\text{KM}_{\\text{bidang miring}} = \\frac{s}{h} = \\frac{w}{F}',
        highlightNote:
          'Pesawat sederhana tidak mengurangi total usaha ($W$ tetap sama!), melainkan meringankan gaya $F$ dengan konsekuensi lintasan tarikan menjadi lebih panjang.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Hukum Kekekalan Energi Mekanik',
      problem:
        'Buah kelapa bermassa $2\\text{ kg}$ jatuh bebas dari ketinggian $20\\text{ m}$ ($g = 10\\text{ m/s}^2$). Berapakah energi kinetik buah kelapa tepat saat berada pada ketinggian $5\\text{ m}$ di atas tanah?',
      steps: [
        'Di titik puncak ($h_1 = 20\\text{ m}$), benda jatuh bebas sehingga $v_1 = 0 \\Rightarrow E_{k1} = 0$.',
        'Hitung Energi Mekanik total di puncak: $E_M = E_{p1} + 0 = m g h_1 = 2 \\times 10 \\times 20 = 400\\text{ J}$.',
        'Pada ketinggian $h_2 = 5\\text{ m}$, hitung $E_{p2} = m g h_2 = 2 \\times 10 \\times 5 = 100\\text{ J}$.',
        'Menurut kekekalan energi: $E_{k2} = E_M - E_{p2} = 400 - 100 = 300\\text{ J}$.',
      ],
      finalAnswer: '$300\\text{ J}$',
    },
    commonPitfall:
      'Saat menggeser titik tumpu tuas mendekati beban, ingat bahwa $l_b$ berkurang sekaligus $l_k$ bertambah sehingga total panjang batang $l_b + l_k$ tetap.',
    mediaGuide:
      'Ikuti langkah pengurangan Energi Mekanik pada Contoh Terbimbing, lalu tonton video pembahasan soal TKA Tuas dan Katrol untuk memantapkan konsepnya.',
  },

  'fis-smp-4-tekanan-gelombang': {
    topicId: 'fis-smp-4-tekanan-gelombang',
    learningObjectives: [
      'Menghitung frekuensi ($f$) dan periode ($T$) getaran pada ayunan bandul serta pegas.',
      'Menentukan panjang gelombang ($\\lambda$) dan cepat rambat gelombang transversal maupun longitudinal.',
      'Membedakan gaung dan gema, batas frekuensi bunyi audiosonik, resonansi kolom udara, serta perhitungan sonar.',
    ],
    prerequisiteSummary:
      'Kuasai konsep usaha & energi mekanik (Sem Ganjil) serta operasi pecahan dan desimal.',
    stages: [
      {
        stageNumber: 1,
        title: 'Getaran Bandul, Frekuensi & Periode',
        explanation:
          'Satu getaran penuh adalah gerak bolak-balik lengkap ($A\\text{–}O\\text{–}B\\text{–}O\\text{–}A$). Periode ($T$) adalah waktu $1$ getaran penuh, sedangkan frekuensi ($f$) adalah banyak getaran setiap detik. Pada bandul sederhana, periode hanya bergantung pada panjang tali, bukan massa bandul.',
        keyEquation: 'f = \\frac{n}{t}, \\qquad T = \\frac{t}{n} = \\frac{1}{f}',
        highlightNote:
          'Jangan lupa: lintasan $A \\to O \\to B$ baru menempuh setengah ($\\frac{1}{2}$) getaran, sedangkan $A \\to O$ adalah seperempat ($\\frac{1}{4}$) getaran.',
      },
      {
        stageNumber: 2,
        title: 'Gelombang Transversal & Longitudinal',
        explanation:
          'Gelombang adalah getaran yang merambat membawa energi. Satu panjang gelombang ($\\lambda$) transversal terdiri dari $1$ bukit dan $1$ lembah, sedangkan $1\\lambda$ longitudinal terdiri dari $1$ rapatan dan $1$ regangan yang berdekatan.',
        keyEquation: 'v = \\lambda \\cdot f = \\frac{\\lambda}{T}',
        highlightNote:
          'Cepat rambat gelombang bisa juga dihitung cepat langsung dari jarak total dibagi waktu total tempuhnya ($v = \\frac{s}{t}$).',
      },
      {
        stageNumber: 3,
        title: 'Bunyi, Gaung, Gema & Frekuensi Audiosonik',
        explanation:
          'Bunyi adalah gelombang longitudinal yang memerlukan medium untuk merambat. Telinga manusia hanya mendengar bunyi audiosonik ($20\\text{–}20.000\\text{ Hz}$). Gaung (bunyi pantul yang mengganggu bunyi asli di gedung) diredam dengan bahan berpori seperti karpet dan busa akustik.',
        keyEquation: '20\\text{ Hz} \\le f_{\\text{audiosonik}} \\le 20.000\\text{ Hz}',
        highlightNote:
          'Gema terdengar sesudah bunyi asli selesai diucapkan (misal berteriak di tebing), sedangkan gaung datang hampir bersamaan dan membuat suara tidak jelas.',
      },
      {
        stageNumber: 4,
        title: 'Resonansi Kolom Udara & Pengukuran Sonar',
        explanation:
          'Resonansi adalah peristiwa ikut bergetarnya suatu benda karena memiliki frekuensi alami yang sama. Pada tabung resonansi, resonansi pertama terjadi ketika tinggi kolom udara $L_1 = \\frac{1}{4}\\lambda$. Untuk sonar kedalaman laut, jarak selalu dibagi $2$ karena bunyi pergi dan pulang.',
        keyEquation: 's = \\frac{v \\cdot t}{2}, \\qquad L_1 = \\frac{1}{4}\\lambda,\\; L_2 = \\frac{3}{4}\\lambda',
        highlightNote:
          'Pastikan panjang gelombang $\\lambda = \\frac{v}{f}$ sudah dikonversi ke sentimeter jika soal menanyakan tinggi kolom udara dalam $\\text{cm}$.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Gelombang Transversal pada Tali',
      problem:
        'Sebuah tali digetarkan hingga membentuk $2{,}5$ gelombang dengan panjang total $10\\text{ m}$ dalam waktu $5$ detik. Hitunglah cepat rambat gelombang tersebut!',
      steps: [
        'Cari panjang 1 gelombang ($\\lambda$): $2{,}5\\lambda = 10\\text{ m} \\Rightarrow \\lambda = \\frac{10}{2{,}5} = 4\\text{ m}$.',
        'Cari frekuensi ($f$): $f = \\frac{n}{t} = \\frac{2{,}5}{5} = 0{,}5\\text{ Hz}$.',
        'Hitung cepat rambat gelombang: $v = \\lambda \\cdot f = 4 \\times 0{,}5 = 2\\text{ m/s}$.',
      ],
      finalAnswer: '$2\\text{ m/s}$',
    },
    commonPitfall:
      'Sering kali siswa menukar rumus $T$ dan $f$, salah menghitung jumlah gelombang penuh dari gambar bukit–lembah, atau lupa membagi dua pada soal sonar.',
    mediaGuide:
      'Buka Simulasi Gelombang & Trigonometri di tab Simulasi untuk mengamati hubungan panjang gelombang dan frekuensi, lalu tonton semua video pembahasan pada bab ini.',
  },

  'fis-smp-5-cahaya-optik': {
    topicId: 'fis-smp-5-cahaya-optik',
    learningObjectives: [
      'Menentukan sifat bayangan pada cermin datar, cermin cekung, dan cermin cembung serta menghitung jarak dan perbesaran bayangan.',
      'Menerapkan persamaan fokus lensa cembung dan cekung beserta aturan tanda positif/negatif.',
      'Menghitung kekuatan lensa kacamata untuk penderita rabun jauh (miopi) dan rabun dekat (hipermetropi), serta prinsip lup.',
    ],
    prerequisiteSummary:
      'Kuasai penjumlahan dan pengurangan pecahan aljabar sederhana ($\\frac{1}{a} - \\frac{1}{b}$) serta perbandingan senilai.',
    stages: [
      {
        stageNumber: 1,
        title: 'Cermin Datar & Hukum Pemantulan',
        explanation:
          'Sudut datang selalu sama dengan sudut pantul terhadap garis normal. Pada cermin datar, bayangan selalu maya, tegak, sama besar, dengan jarak bayangan sama dengan jarak benda. Jika dua cermin datar membentuk sudut $\\alpha$, banyaknya bayangan adalah $\\frac{360^\\circ}{\\alpha} - 1$.',
        keyEquation: 'n = \\frac{360^\\circ}{\\alpha} - 1',
        highlightNote:
          'Agar seseorang setinggi $H$ dapat melihat seluruh bayangannya dari ujung rambut hingga kaki di cermin datar, panjang cermin minimal hanya $\\frac{1}{2}H$!',
      },
      {
        stageNumber: 2,
        title: 'Cermin Lengkung & Lensa (Persamaan Gauss)',
        explanation:
          'Cermin cekung dan lensa cembung bersifat konvergen (mengumpulkan cahaya) sehingga fokusnya bernilai POSITIF ($f > 0$). Sebaliknya cermin cembung dan lensa cekung bersifat divergen (menyebarkan cahaya) sehingga fokusnya NEGATIF ($f < 0$).',
        keyEquation: '\\frac{1}{f} = \\frac{1}{s} + \\frac{1}{s\'}, \\qquad M = \\left|\\frac{s\'}{s}\\right| = \\frac{h\'}{h}',
        highlightNote:
          'Aturan tanda hasil $s\'$: jika $s\' > 0$ bayangan bersifat NYATA dan TERBALIK; jika $s\' < 0$ bayangan bersifat MAYA dan TEGAK.',
      },
      {
        stageNumber: 3,
        title: 'Pembentukan Ruang Bayangan (Aturan Esbach)',
        explanation:
          'Untuk cermin cekung dan lensa cembung, berlaku aturan cepat: Nomor Ruang Benda + Nomor Ruang Bayangan $= 5$. Benda di ruang II ($f < s < 2f$) menghasilkan bayangan di ruang III (nyata, terbalik, diperbesar). Benda di ruang I ($s < f$) menghasilkan bayangan di ruang IV (maya, tegak, diperbesar).',
        keyEquation: 'R_{\\text{benda}} + R_{\\text{bayangan}} = 5',
        highlightNote:
          'Jika nomor ruang bayangan lebih besar daripada ruang benda ($3 > 2$), bayangan pasti DIPERBESAR; jika lebih kecil ($2 < 3$), pasti DIPERKECIL.',
      },
      {
        stageNumber: 4,
        title: 'Mata, Cacat Mata & Kacamata',
        explanation:
          'Pada rabun jauh (miopi), bayangan jatuh di depan retina karena titik jauh mata ($PR$) memendek, sehingga ditolong lensa cekung negatif ($P = -\\frac{100}{PR\\text{ (cm)}}$). Pada rabun dekat (hipermetropi), bayangan jatuh di belakang retina sehingga ditolong lensa cembung positif ($P = \\frac{100}{25} - \\frac{100}{PP\\text{ (cm)}}$).',
        keyEquation: 'P = \\frac{1}{f\\text{ (m)}} = \\frac{100}{f\\text{ (cm)}} \\text{ (dioptri)}',
        highlightNote:
          'Lup (kaca pembesar) menggunakan lensa cembung dengan benda diletakkan di Ruang I ($s < f$) agar menghasilkan bayangan maya, tegak, dan diperbesar ($M = \\frac{25}{f}$ tanpa akomodasi).',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Cermin Cembung (Spion) & Kacamata',
      problem:
        'Sebuah benda setinggi $6\\text{ cm}$ diletakkan $15\\text{ cm}$ di depan lensa cembung berjarak fokus $10\\text{ cm}$. Tentukan jarak bayangan, perbesaran, dan sifat bayangannya!',
      steps: [
        'Lensa cembung memiliki fokus positif: $f = +10\\text{ cm}$, jarak benda $s = 15\\text{ cm}$.',
        'Hitung jarak bayangan: $\\frac{1}{s\'} = \\frac{1}{f} - \\frac{1}{s} = \\frac{1}{10} - \\frac{1}{15} = \\frac{3 - 2}{30} = \\frac{1}{30}$.',
        'Balik pecahannya: $s\' = +30\\text{ cm}$ (karena positif, bayangan bersifat NYATA dan TERBALIK).',
        'Hitung perbesaran: $M = \\left|\\frac{30}{15}\\right| = 2$ kali (diperbesar, tinggi bayangan $h\' = 2 \\times 6 = 12\\text{ cm}$).',
      ],
      finalAnswer: '$s\' = 30\\text{ cm}$, perbesaran $2\\times$, sifat nyata, terbalik, diperbesar',
    },
    commonPitfall:
      'Kesalahan paling sering adalah lupa membalik hasil $\\frac{1}{s\'}$ menjadi $s\'$, serta lupa memberi tanda minus pada fokus cermin cembung atau lensa cekung.',
    mediaGuide:
      'Gunakan Aturan Ruang 5 di Tahap 3 untuk menebak sifat bayangan dalam 3 detik, lalu tonton video pembahasan soal Lensa dan Kacamata.',
  },

  'fis-smp-6-listrik': {
    topicId: 'fis-smp-6-listrik',
    learningObjectives: [
      'Menghitung kuat arus, tegangan, dan hambatan rangkaian listrik dengan Hukum Ohm ($V = I \\cdot R$).',
      'Menganalisis rangkaian seri, paralel, dan campuran serta arus percabangan Hukum I Kirchhoff.',
      'Menghitung energi listrik, daya listrik alat rumah tangga, serta biaya rekening pemakaian kWh per bulan.',
    ],
    prerequisiteSummary:
      'Kuasai konsep muatan & beda potensial dari Listrik Statis (Sem Ganjil) serta operasi pecahan paralel.',
    stages: [
      {
        stageNumber: 1,
        title: 'Arus Listrik, Beda Potensial & Hukum Ohm',
        explanation:
          'Arus listrik searah mengalir dari potensial tinggi ke potensial rendah sebesar $I = \\frac{q}{t}$. Menurut Hukum Ohm, kuat arus pada penghantar sebanding dengan beda potensial $V$ dan berbanding terbalik dengan hambatan $R$.',
        keyEquation: 'I = \\frac{q}{t}, \\qquad V = I \\cdot R \\implies I = \\frac{V}{R}',
        highlightNote:
          'Hambatan kawat konduktor makin besar jika kawat makin panjang, dan makin kecil jika luas penampang kawat makin besar ($R = \\rho\\frac{L}{A}$).',
      },
      {
        stageNumber: 2,
        title: 'Hukum Ohm & Rangkaian Seri–Paralel',
        explanation:
          'Kuat arus $I$ berbanding lurus dengan tegangan $V$ dan berbanding terbalik dengan hambatan $R$. Pada rangkaian SERI, kuat arus di setiap hambatan sama ($I_1 = I_2$), sedangkan tegangan terbagi. Pada rangkaian PARALEL, tegangan di tiap cabang sama ($V_1 = V_2$), sedangkan arus terbagi sesuai Hukum I Kirchhoff ($\\Sigma I_{\\text{masuk}} = \\Sigma I_{\\text{keluar}}$).',
        keyEquation: 'V = I \\cdot R, \\qquad R_s = R_1 + R_2, \\qquad \\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2}',
        highlightNote:
          'Trik cepat dua hambatan paralel sama besar $R$: hambatan penggantinya langsung $R_p = \\frac{R}{2}$; untuk dua hambatan berbeda, gunakan $R_p = \\frac{R_1 \\cdot R_2}{R_1 + R_2}$.',
      },
      {
        stageNumber: 3,
        title: 'Energi & Daya Listrik',
        explanation:
          'Ketika arus mengalir melalui hambatan selama waktu $t$, energi listrik diubah menjadi panas atau cahaya. Apabila sebuah lampu bertuliskan $P_0\\text{ W} / V_0\\text{ V}$ dipasang pada tegangan lebih rendah $V_{\\text{pakai}}$, dayanya turun sesuai kuadrat perbandingan tegangan.',
        keyEquation: 'W = V I t = I^2 R t = \\frac{V^2}{R} t, \\qquad P = V I = \\frac{V^2}{R}',
        highlightNote:
          'Daya pada tegangan tak sesuai spesifikasi: $P_{\\text{nyata}} = \\left(\\frac{V_{\\text{pakai}}}{V_{\\text{tertulis}}}\\right)^2 \\times P_{\\text{tertulis}}$.',
      },
      {
        stageNumber: 4,
        title: 'Menghitung Pemakaian & Rekening Listrik (kWh)',
        explanation:
          'Meteran PLN menghitung energi listrik dalam satuan kilowatt-jam ($\\text{kWh}$). Kalikan daya total (dalam Watt), lama pemakaian (dalam jam/hari), dan jumlah hari dalam sebulan, lalu bagi $1.000$ untuk menjadi $\\text{kWh}$.',
        keyEquation: '\\text{Energi (kWh)} = \\frac{\\sum (n \\cdot P_{\\text{watt}} \\cdot t_{\\text{jam}})}{1.000} \\times \\text{Hari}',
        highlightNote:
          'Satuan $1\\text{ kWh}$ setara dengan $1.000\\text{ W} \\times 3.600\\text{ s} = 3{,}6 \\times 10^6\\text{ Joule}$.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Rangkaian Campuran dengan Hambatan Dalam',
      problem:
        'Dua hambatan $R_1 = 6\\,\\Omega$ dan $R_2 = 3\\,\\Omega$ dirangkai paralel, lalu diserikan dengan $R_3 = 4\\,\\Omega$ dan sumber baterai $12\\text{ V}$. Hitunglah kuat arus total yang mengalir!',
      steps: [
        'Hitung hambatan paralel $R_1$ dan $R_2$: $R_p = \\frac{6 \\times 3}{6 + 3} = \\frac{18}{9} = 2\\,\\Omega$.',
        'Jumlahkan secara seri dengan $R_3$: $R_{\\text{total}} = R_p + R_3 = 2 + 4 = 6\\,\\Omega$.',
        'Terapkan Hukum Ohm untuk arus total: $I = \\frac{V}{R_{\\text{total}}} = \\frac{12}{6} = 2\\text{ A}$.',
      ],
      finalAnswer: '$2\\text{ Ampere}$',
    },
    commonPitfall:
      'Jangan lupa membalik pecahan hasil penjumlahan $\\frac{1}{R_p}$ (banyak siswa berhenti di $\\frac{1}{R_p} = \\frac{1}{2}$ dan menulis $0{,}5\\,\\Omega$ padahal seharusnya $2\\,\\Omega$).',
    mediaGuide:
      'Uji rangkaian seri dan paralel secara interaktif di Simulasi Hukum Ohm pada tab Simulasi, lalu tonton video pembahasan soal Rangkaian & Rekening kWh.',
  },
  ...EXTRA_CHAPTER_LESSONS,
};
