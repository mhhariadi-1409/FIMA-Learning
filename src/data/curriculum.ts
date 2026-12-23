import { BadgeDefinition, LearningTopic, QuestionItem } from '../types';
import { MATH_EXTRA_TOPICS } from './curriculumMathExtra';
import { EXTRA_MATH_QUESTIONS } from './extraQuestionsMath';
import { EXTRA_PHYSICS_QUESTIONS } from './extraQuestionsPhysics';
import { PHYSICS_EXTRA_TOPICS } from './curriculumPhysicsExtra';

const BASE_TOPICS: LearningTopic[] = [
  // ==================== PENGANTAR / PRASYARAT MATEMATIKA SD ====================
  {
    id: 'mtk-sd-0-dasar',
    order: 0,
    grade: 'Pengantar SD',
    semester: 'Prasyarat',
    subject: 'matematika',
    title: 'Konsep Dasar Matematika SD (Jembatan ke SMP)',
    gradeRange: 'Pengantar SD · Prasyarat SMP',
    curriculumTrack: 'sd_prasyarat',
    chapterLabel: 'Pengantar',
    estimatedMinutes: 25,
    summary:
      'Fondasi mandiri dari jenjang SD menuju Matematika SMP Kurikulum Merdeka: KABATAKU, nilai tempat, KPK & FPB, pecahan–desimal–persen, satuan, rata-rata, keliling/luas bangun datar, hingga jembatan suhu negatif, skala, dan pra-aljabar (15 soal bertingkat: Sangat Mudah → Sedang → Jembatan SMP).',
    coreConcept:
      'Matematika SMP dibangun langsung di atas 4 pilar berhitung SD: urutan operasi yang benar (KABATAKU), pemecahan faktor bilangan (FPB & KPK), kesetaraan pecahan–desimal–persen, serta ketelitian satuan panjang, massa, waktu, dan bangun datar.',
    quickPoints: [
      'Urutan hitung KABATAKU: kerjakan Tanda Kurung lebih dulu, lalu Kali/Bagi (dari kiri ke kanan), baru Tambah/Kurang.',
      'FPB dipakai saat membagi barang ke beberapa paket sama banyak; KPK dipakai saat menentukan waktu bertemu atau menyamakan penyebut.',
      'Latihan bertingkat 15 soal: mulai dari Level 1 Sangat Mudah (6 soal), Level 2 Sedang (5 soal), hingga Level 3 Jembatan ke SMP (4 soal) sebagai pemanasan sebelum Bab 1 Kelas 7.',
    ],
    keyFormulas: [
      {
        label: 'Kesetaraan Pecahan, Desimal & Persen',
        expression: '\\frac{1}{2} = 0{,}5 = 50\\%, \\qquad \\frac{1}{4} = 0{,}25 = 25\\%, \\qquad \\frac{3}{4} = 0{,}75 = 75\\%',
        note: 'Hafalkan nilai dasar ini agar berhitung persen dan pecahan di SMP terasa ringan.',
      },
      {
        label: 'Hubungan FPB & KPK Dua Bilangan',
        expression: 'a \\times b = \\text{FPB}(a, b) \\times \\text{KPK}(a, b)',
        note: 'Gunakan pohon faktor prima untuk menemukan FPB (faktor sekutu pangkat terkecil) dan KPK (semua faktor pangkat terbesar).',
      },
      {
        label: 'Bangun Datar Dasar',
        expression: 'L_{\\square} = p \\times l, \\qquad L_{\\triangle} = \\frac{1}{2} \\times a \\times t',
        note: 'Pastikan satuan panjang dan lebar sudah sama sebelum dikalikan.',
      },
    ],
    studyTips: [
      'Pastikan perkalian dasar $1 \\times 1$ hingga $10 \\times 10$ lancar tanpa ragu—ini mempercepat faktorisasi, pecahan, dan aljabar SMP hingga dua kali lipat.',
      'Untuk soal cerita, biasakan menulis "Diketahui", "Ditanya", dan satuannya agar tidak keliru antara keliling ($\\text{m}$) dan luas ($\\text{m}^2$).',
    ],
    basicConcepts: [
      {
        title: 'Nilai Tempat & Bilangan Cacah',
        level: 'dasar',
        summary: 'Membaca satuan, puluhan, ratusan, ribuan, dan jutaan dengan benar pada penjumlahan bersusun.',
      },
      {
        title: 'Tangga Konversi Satuan Dasar',
        level: 'dasar',
        summary: '$1\\text{ km} = 1.000\\text{ m}$, $1\\text{ m} = 100\\text{ cm}$, $1\\text{ kg} = 1.000\\text{ g}$, $1\\text{ jam} = 60\\text{ menit}$.',
      },
    ],
    advancedConcepts: [
      {
        title: 'Bilangan Bulat & Negatif (Kelas VII)',
        level: 'lanjutan',
        summary: 'Memperluas bilangan cacah ke bilangan bulat negatif dan faktorisasi prima SMP.',
        linkedTopicId: 'mtk-vii-1-bilangan-bulat',
      },
      {
        title: 'Bilangan Rasional & Pecahan Negatif (Kelas VII)',
        level: 'lanjutan',
        summary: 'Mengoperasikan pecahan positif maupun negatif di antara dua bilangan bulat.',
        linkedTopicId: 'mtk-vii-2-bilangan-rasional',
      },
    ],
    simulationId: 'parabola',
    questions: [
      {
        id: 'sd-m0-1',
        topicId: 'mtk-sd-0-dasar',
        subject: 'matematika',
        subtopic: 'Urutan Operasi (KABATAKU)',
        difficulty: 'dasar',
        isTka: false,
        question: 'Hasil dari $120 - 48 \\div 6 + 5 \\times 4$ adalah...',
        formula: '\\text{Kurung} \\to \\text{Kali / Bagi} \\to \\text{Tambah / Kurang}',
        options: ['$112$', '$132$', '$52$', '$148$'],
        correctIndex: 1,
        explanation:
          'Kerjakan pembagian dan perkalian lebih dahulu: $48 \\div 6 = 8$ dan $5 \\times 4 = 20$. Lalu hitung dari kiri: $120 - 8 + 20 = 112 + 20 = 132$.',
        conceptTip:
          'Jangan kerjakan $120 - 48$ terlebih dahulu! Selalu tandai operasi $\\times$ dan $\\div$ sebelum menjumlahkan atau mengurangkan.',
        relatedBasic: 'Perkalian dan pembagian dasar.',
        relatedAdvanced: 'Operasi hitung campuran bilangan bulat positif dan negatif.',
      },
      {
        id: 'sd-m0-2',
        topicId: 'mtk-sd-0-dasar',
        subject: 'matematika',
        subtopic: 'KPK dalam Jadwal Bersama',
        difficulty: 'dasar',
        isTka: false,
        question: 'Bus kota rute A berangkat setiap $12\\text{ menit}$, sedangkan bus rute B berangkat setiap $18\\text{ menit}$. Jika kedua bus berangkat bersama pada pukul $07.15$, pada pukul berapa keduanya berangkat bersama lagi?',
        formula: '\\text{KPK}(12, 18) = 2^2 \\times 3^2',
        options: ['$07.45$', '$07.48$', '$07.51$', '$08.01$'],
        correctIndex: 2,
        explanation:
          'Faktorisasi prima: $12 = 2^2 \\times 3$ dan $18 = 2 \\times 3^2$. KPK $= 2^2 \\times 3^2 = 36\\text{ menit}$. Waktu bertemu lagi $= 07.15 + 36\\text{ menit} = 07.51$.',
        conceptTip:
          'Soal bertema jadwal bersama ("setiap ... menit sekali") selalu diselesaikan menggunakan KPK.',
        relatedBasic: 'Pohon faktor bilangan prima.',
        relatedAdvanced: 'Faktor bilangan bulat dan penyebut aljabar.',
      },
      {
        id: 'sd-m0-3',
        topicId: 'mtk-sd-0-dasar',
        subject: 'matematika',
        subtopic: 'Pecahan & Persentase Dasar',
        difficulty: 'dasar',
        isTka: false,
        question: 'Pak Budi memanen $40\\text{ kg}$ mangga. Sebanyak $\\frac{3}{8}$ bagian dijual ke pasar dan $20\\%$ dari sisanya dibagikan kepada tetangga. Sisa mangga Pak Budi sekarang adalah...',
        formula: '\\text{Sisa} = \\text{Awal} - \\text{Dijual} - \\text{Dibagi}',
        options: ['$20\\text{ kg}$', '$15\\text{ kg}$', '$25\\text{ kg}$', '$17\\text{ kg}$'],
        correctIndex: 0,
        explanation:
          'Dijual ke pasar $= \\frac{3}{8} \\times 40 = 15\\text{ kg}$, sehingga sisanya $40 - 15 = 25\\text{ kg}$. Dibagikan ke tetangga $= 20\\% \\times 25 = \\frac{1}{5} \\times 25 = 5\\text{ kg}$. Sisa akhir $= 25 - 5 = 20\\text{ kg}$.',
        conceptTip:
          'Perhatikan kata "$20\\%$ DARI SISANYA" — kalikan $20\\%$ dengan $25\\text{ kg}$, bukan dengan $40\\text{ kg}$.',
        relatedBasic: 'Mengubah persen ke pecahan sederhana ($20\\% = \\frac{1}{5}$).',
        relatedAdvanced: 'Bilangan rasional dan aritmetika sosial.',
      },
      {
        id: 'sd-m0-4',
        topicId: 'mtk-sd-0-dasar',
        subject: 'matematika',
        subtopic: 'TKA Prasyarat: FPB Pembagian Paket',
        difficulty: 'menengah',
        isTka: true,
        question: '[Soal TKA] Panitia bakti sosial memiliki $48$ buku tulis dan $72$ pensil yang akan dikemas ke dalam paket bingkisan dengan jumlah isi masing-masing sama banyak. Jumlah paket terbanyak yang dapat dibuat adalah...',
        formula: '\\text{FPB}(48, 72)',
        options: ['$12\\text{ bingkisan}$', '$24\\text{ bingkisan}$', '$16\\text{ bingkisan}$', '$8\\text{ bingkisan}$'],
        correctIndex: 1,
        explanation:
          '$48 = 2^4 \\times 3$ dan $72 = 2^3 \\times 3^2$. FPB mengambil faktor yang sama dengan pangkat terkecil: $2^3 \\times 3 = 8 \\times 3 = 24\\text{ bingkisan}$ (masing-masing berisi $2$ buku dan $3$ pensil).',
        conceptTip:
          'Kata kunci "dibagi sama banyak" dan "paling banyak / terbanyak" menandakan soal FPB.',
        relatedBasic: 'Pembagian habis tanpa sisa.',
        relatedAdvanced: 'Pemfaktoran suku aljabar dengan FPB koefisien.',
      },
      {
        id: 'sd-m0-5',
        topicId: 'mtk-sd-0-dasar',
        subject: 'matematika',
        subtopic: 'TKA Prasyarat: Keliling & Luas Bangun Datar',
        difficulty: 'menengah',
        isTka: true,
        question: '[Soal TKA] Sebuah kebun berbentuk persegi panjang berukuran panjang $18\\text{ m}$ dan lebar $12\\text{ m}$ akan dipasangi pagar kawat di sekelilingnya, dengan menyisakan satu pintu masuk selebar $2\\text{ m}$. Panjang kawat pagar yang diperlukan adalah...',
        formula: 'K_{\\text{pagar}} = 2(p + l) - \\text{Lebar Pintu}',
        options: ['$60\\text{ m}$', '$56\\text{ m}$', '$214\\text{ m}$', '$58\\text{ m}$'],
        correctIndex: 3,
        explanation:
          'Keliling kebun $= 2(18 + 12) = 2 \\times 30 = 60\\text{ m}$. Karena terdapat pintu selebar $2\\text{ m}$ yang tidak dipagari, panjang kawat yang dibutuhkan $= 60 - 2 = 58\\text{ m}$.',
        conceptTip:
          'Pagar selalu berada di tepi (Keliling), bukan menutupi permukaan (Luas). Jangan lupa mengurangkan lebar pintu.',
        relatedBasic: 'Keliling persegi panjang.',
        relatedAdvanced: 'Pemodelan keliling bangun dengan aljabar (PLSV) & bangun ruang.',
      },
      {
        id: 'sd-m0-6',
        topicId: 'mtk-sd-0-dasar',
        subject: 'matematika',
        subtopic: 'Mudah: Nilai Tempat & Pembulatan',
        difficulty: 'dasar',
        isTka: false,
        question:
          'Pada bilangan $74.825$, selisih antara nilai angka $4$ dan nilai angka $8$ adalah...',
        formula: '\\text{Nilai angka} = \\text{digit} \\times \\text{nilai tempat}',
        options: ['$3.200$', '$4.800$', '$3.920$', '$4$'],
        correctIndex: 0,
        explanation:
          'Angka $4$ menempati posisi ribuan sehingga nilainya $4.000$. Angka $8$ menempati posisi ratusan sehingga nilainya $800$. Selisihnya adalah $4.000 - 800 = 3.200$.',
        conceptTip:
          'Bedakan "angka" (mis. $4$ dan $8$) dengan "nilai angka" (mis. $4.000$ dan $800$).',
        relatedBasic: 'Nilai tempat satuan, puluhan, ratusan, dan ribuan.',
        relatedAdvanced: 'Notasi ilmiah dan bilangan berpangkat di Kelas VIII.',
      },
      {
        id: 'sd-m0-7',
        topicId: 'mtk-sd-0-dasar',
        subject: 'matematika',
        subtopic: 'Mudah: Luas Segitiga Siku-Siku',
        difficulty: 'dasar',
        isTka: false,
        question:
          'Sebuah taman berbentuk segitiga memiliki panjang alas $14\\text{ m}$ dan tinggi $8\\text{ m}$. Luas taman tersebut adalah...',
        formula: 'L_{\\triangle} = \\frac{1}{2} \\times a \\times t',
        options: ['$112\\text{ m}^2$', '$56\\text{ m}^2$', '$44\\text{ m}^2$', '$22\\text{ m}^2$'],
        correctIndex: 1,
        explanation:
          'Luas segitiga $= \\frac{1}{2} \\times 14 \\times 8 = 7 \\times 8 = 56\\text{ m}^2$.',
        conceptTip:
          'Jangan lupa faktor $\\frac{1}{2}$ pada luas segitiga—bagi dulu bilangan genap dengan $2$ agar perkalian lebih ringan.',
        relatedBasic: 'Perkalian bilangan genap dan luas persegi panjang.',
        relatedAdvanced: 'Luas permukaan prisma, limas, dan Teorema Pythagoras SMP.',
      },
      {
        id: 'sd-m0-8',
        topicId: 'mtk-sd-0-dasar',
        subject: 'matematika',
        subtopic: 'Menengah: Konversi Satuan Panjang & Waktu',
        difficulty: 'menengah',
        isTka: false,
        question:
          'Santri mengikuti jalan sehat liburan sejauh $2{,}4\\text{ km}$. Pada pos istirahat pertama ia sudah menempuh $850\\text{ m}$, lalu berjalan lagi $650\\text{ m}$. Sisa jarak menuju garis finis adalah...',
        formula: '1\\text{ km} = 1.000\\text{ m}',
        options: ['$800\\text{ m}$', '$900\\text{ m}$', '$1.000\\text{ m}$', '$1.500\\text{ m}$'],
        correctIndex: 1,
        explanation:
          'Ubah dulu ke meter: $2{,}4\\text{ km} = 2.400\\text{ m}$. Jarak yang sudah ditempuh $= 850 + 650 = 1.500\\text{ m}$. Sisa jarak $= 2.400 - 1.500 = 900\\text{ m}$.',
        conceptTip:
          'Selalu samakan satuan ke satuan yang ditanyakan sebelum menjumlahkan atau mengurangkan.',
        relatedBasic: 'Tangga satuan panjang (km, hm, dam, m, dm, cm, mm).',
        relatedAdvanced: 'Pengukuran satuan SI dan kelajuan di IPA Fisika Kelas VII.',
      },
      {
        id: 'sd-m0-9',
        topicId: 'mtk-sd-0-dasar',
        subject: 'matematika',
        subtopic: 'Menengah: Rata-Rata Data Sederhana',
        difficulty: 'menengah',
        isTka: false,
        question:
          'Catatan jumlah halaman buku yang dibaca Fatimah selama $5$ hari liburan adalah $12, 18, 15, 20,$ dan $10$ halaman. Rata-rata halaman yang dibaca per hari adalah...',
        formula: '\\bar{x} = \\frac{\\text{Jumlah seluruh data}}{\\text{Banyak data}}',
        options: ['$14$ halaman', '$15$ halaman', '$16$ halaman', '$17$ halaman'],
        correctIndex: 1,
        explanation:
          'Jumlah halaman $= 12 + 18 + 15 + 20 + 10 = 75$ halaman. Banyak hari $= 5$. Rata-rata $= 75 \\div 5 = 15$ halaman per hari.',
        conceptTip:
          'Pasangkan angka yang mudah membentuk puluhan ($12 + 18 = 30$ dan $20 + 10 = 30$) agar menjumlah cepat tanpa salah.',
        relatedBasic: 'Penjumlahan dan pembagian bilangan cacah.',
        relatedAdvanced: 'Bab 6 Data dan Diagram (Kelas VII) serta Statistika (Kelas VIII).',
      },
      {
        id: 'sd-m0-10',
        topicId: 'mtk-sd-0-dasar',
        subject: 'matematika',
        subtopic: 'Jembatan SMP: Bilangan Negatif & Suhu',
        difficulty: 'lanjutan',
        isTka: false,
        question:
          '[Jembatan ke SMP] Suhu di dalam ruang pendingin buah mula-mula $-4^\\circ\\text{C}$. Setelah listrik padam selama $2$ jam, suhunya naik $9^\\circ\\text{C}$. Suhu ruang pendingin sekarang adalah...',
        formula: 'T_{\\text{akhir}} = T_{\\text{awal}} + \\Delta T',
        options: ['$-13^\\circ\\text{C}$', '$5^\\circ\\text{C}$', '$-5^\\circ\\text{C}$', '$13^\\circ\\text{C}$'],
        correctIndex: 1,
        explanation:
          'Bayangkan garis bilangan suhu: dari $-4$, naik $4$ langkah sampai di titik $0^\\circ\\text{C}$. Sisa kenaikan $= 9 - 4 = 5$ langkah di atas nol, sehingga suhu akhir $= 5^\\circ\\text{C}$.',
        conceptTip:
          'Ini adalah gerbang utama menuju Kelas 7 Bab 1 (Bilangan Bulat): selalu gunakan titik $0$ sebagai batu loncatan.',
        relatedBasic: 'Membaca termometer dan garis bilangan.',
        relatedAdvanced: 'Operasi bilangan bulat negatif (Kelas VII Bab 1).',
      },
      {
        id: 'sd-m0-11',
        topicId: 'mtk-sd-0-dasar',
        subject: 'matematika',
        subtopic: 'Jembatan SMP: Rasio & Skala Peta',
        difficulty: 'lanjutan',
        isTka: true,
        question:
          '[Jembatan ke SMP · TKA] Jarak dua kota pada peta adalah $6\\text{ cm}$. Jika peta menggunakan skala $1 : 250.000$, jarak sebenarnya kedua kota tersebut adalah...',
        formula: 'J_s = J_p \\times \\text{Penyebut Skala}',
        options: ['$1{,}5\\text{ km}$', '$15\\text{ km}$', '$150\\text{ km}$', '$25\\text{ km}$'],
        correctIndex: 1,
        explanation:
          'Jarak sebenarnya $= 6 \\times 250.000\\text{ cm} = 1.500.000\\text{ cm}$. Karena $1\\text{ km} = 100.000\\text{ cm}$, maka $1.500.000 \\div 100.000 = 15\\text{ km}$.',
        conceptTip:
          'Cara cepat mengubah cm ke km: coret $5$ angka nol di belakangnya ($1.500.000\\text{ cm} \\to 15\\text{ km}$).',
        relatedBasic: 'Perkalian bilangan ribuan dan konversi cm ke km.',
        relatedAdvanced: 'Rasio (Perbandingan) Kelas VII Bab 3 dan Kesebangunan Bab 5.',
      },
      {
        id: 'sd-m0-12',
        topicId: 'mtk-sd-0-dasar',
        subject: 'matematika',
        subtopic: 'Jembatan SMP: Bilangan Misteri (Pra-Aljabar)',
        difficulty: 'lanjutan',
        isTka: true,
        question:
          '[Jembatan ke SMP · TKA] Tiga buah buku tulis yang harganya sama ditambah sebuah pena seharga $\\text{Rp }6.000$ memiliki harga total $\\text{Rp }21.000$. Jika harga satu buku ditulis sebagai $x$, berapakah nilai $x$?',
        formula: '3x + 6.000 = 21.000',
        options: ['$\\text{Rp }4.000$', '$\\text{Rp }5.000$', '$\\text{Rp }7.000$', '$\\text{Rp }9.000$'],
        correctIndex: 1,
        explanation:
          'Kurangkan dulu harga pena dari total: harga $3$ buku $= 21.000 - 6.000 = 15.000$. Maka harga $1$ buku ($x$) $= 15.000 \\div 3 = \\text{Rp }5.000$.',
        conceptTip:
          'Huruf $x$ hanyalah kotak misteri pengganti angka yang belum diketahui—inilah kunci agar Bentuk Aljabar (Kelas 7 Bab 4) terasa mudah!',
        relatedBasic: 'Hubungan kebalikan tambah–kurang dan kali–bagi.',
        relatedAdvanced: 'Bentuk Aljabar (Kelas VII Bab 4) dan PLSV (Kelas VIII Bab 3).',
      },
    ],
  },

  // ==================== MATEMATIKA SMP: KELAS VII SEMESTER GANJIL ====================
  {
    id: 'mtk-vii-1-bilangan-bulat',
    order: 1,
    grade: 'Kelas VII',
    semester: 'Ganjil',
    subject: 'matematika',
    title: 'Bilangan Bulat',
    gradeRange: 'Kelas VII · Sem Ganjil',
    estimatedMinutes: 13,
    summary:
      'Memahami bilangan bulat positif, nol, dan negatif pada garis bilangan, menyelesaikan operasi hitung bilangan bulat, serta menentukan faktor dan kelipatan bilangan bulat.',
    coreConcept:
      'Bilangan bulat memperluas bilangan cacah SD dengan menambahkan bilangan negatif untuk menyatakan posisi di bawah nol (suhu beku, kedalaman laut, atau rugi). Setiap bilangan bulat juga dapat diuraikan menjadi faktor-faktor primanya.',
    quickPoints: [
      'A. Memahami Bilangan Bulat: makin ke kanan di garis bilangan nilainya makin besar ($-3 > -10$).',
      'B. Operasi Hitung: perkalian/pembagian tanda sama menghasilkan positif ($+$); tanda berbeda menghasilkan negatif ($-$).',
      'C. Faktor Bilangan Bulat: bilangan $a$ adalah faktor dari $b$ jika $b$ habis dibagi $a$; KPK & FPB ditentukan lewat faktorisasi prima.',
    ],
    keyFormulas: [
      {
        label: 'Aturan Tanda Perkalian & Pembagian',
        expression: '(+) \\times (+) = +, \\quad (-) \\times (-) = +, \\quad (-) \\times (+) = -',
        note: 'Aturan yang sama persis berlaku untuk operasi pembagian.',
      },
      {
        label: 'Pengurangan dengan Bilangan Negatif',
        expression: 'a - (-b) = a + b',
        note: 'Mengurangkan bilangan negatif setara dengan menambah lawannya.',
      },
      {
        label: 'Faktorisasi Prima, FPB & KPK',
        expression: '\\text{FPB} = \\text{faktor sama pangkat terkecil}, \\quad \\text{KPK} = \\text{semua faktor pangkat terbesar}',
        note: 'Pastikan bilangan prima mulai dari $2, 3, 5, 7, 11, \\dots$ ($1$ bukan prima).',
      },
    ],
    studyTips: [
      'Bayangkan garis bilangan seperti lift gedung: bilangan positif naik ke lantai atas, nol adalah lobi dasar, dan negatif turun ke lantai basemen.',
      'Untuk soal skor olimpiade (benar/salah/kosong), cek selalu apakah jumlah soal benar + salah + kosong tepat sama dengan total soal.',
    ],
    basicConcepts: [
      {
        title: 'KABATAKU, KPK & FPB (Matematika SD)',
        level: 'dasar',
        summary: 'Memastikan urutan operasi hitung dan pemfaktoran dasar sudah mantap.',
        linkedTopicId: 'mtk-sd-0-dasar',
      },
    ],
    advancedConcepts: [
      {
        title: 'Bilangan Rasional (Bab 2)',
        level: 'lanjutan',
        summary: 'Memperluas garis bilangan bulat untuk memuat pecahan dan desimal di antaranya.',
        linkedTopicId: 'mtk-vii-2-bilangan-rasional',
      },
    ],
    simulationId: 'parabola',
    questions: [
      {
        id: 'vii-m1-1',
        topicId: 'mtk-vii-1-bilangan-bulat',
        subject: 'matematika',
        subtopic: 'Memahami Bilangan Bulat',
        difficulty: 'dasar',
        isTka: false,
        question: 'Sebuah kapal selam berada pada kedalaman $120\\text{ m}$ di bawah permukaan laut. Kapal tersebut kemudian naik $45\\text{ m}$, lalu menyelam lagi sejauh $30\\text{ m}$. Posisi kapal selam sekarang adalah...',
        formula: 'P = -120 + 45 - 30',
        options: [
          '$135\\text{ m}$ di bawah permukaan laut',
          '$105\\text{ m}$ di bawah permukaan laut',
          '$45\\text{ m}$ di bawah permukaan laut',
          '$75\\text{ m}$ di bawah permukaan laut',
        ],
        correctIndex: 1,
        explanation:
          'Posisi awal $= -120$. Naik berarti $+45 \\Rightarrow -120 + 45 = -75$. Menyelam lagi berarti $-30 \\Rightarrow -75 - 30 = -105$, yaitu $105\\text{ m}$ di bawah permukaan laut.',
        conceptTip:
          'Tetapkan permukaan laut sebagai titik $0$: arah ke atas positif ($+$) dan ke bawah negatif ($-$).',
        relatedBasic: 'Garis bilangan positif dan negatif.',
        relatedAdvanced: 'Tekanan hidrostatis pada kedalaman laut (IPA Fisika).',
      },
      {
        id: 'vii-m1-2',
        topicId: 'mtk-vii-1-bilangan-bulat',
        subject: 'matematika',
        subtopic: 'Operasi Hitung Bilangan Bulat',
        difficulty: 'dasar',
        isTka: false,
        question: 'Hasil dari $(-36) \\div 4 - (-7) \\times 3$ adalah...',
        formula: 'a \\div b - c \\times d',
        options: ['$-30$', '$-12$', '$12$', '$30$'],
        correctIndex: 2,
        explanation:
          'Kerjakan pembagian dan perkalian lebih dulu: $(-36) \\div 4 = -9$, dan $(-7) \\times 3 = -21$. Maka $-9 - (-21) = -9 + 21 = 12$.',
        conceptTip:
          'Berhati-hati saat mengurangkan hasil negatif: $-(-21)$ berubah menjadi $+21$.',
        relatedBasic: 'Aturan KABATAKU dari jenjang SD.',
        relatedAdvanced: 'Substitusi koefisien negatif dalam bentuk aljabar.',
      },
      {
        id: 'vii-m1-3',
        topicId: 'mtk-vii-1-bilangan-bulat',
        subject: 'matematika',
        subtopic: 'Faktor Bilangan Bulat',
        difficulty: 'dasar',
        isTka: false,
        question: 'Bentuk faktorisasi prima dari bilangan $180$ adalah...',
        formula: '180 = 2^a \\times 3^b \\times 5^c',
        options: ['$2^2 \\times 3^2 \\times 5$', '$2 \\times 3^2 \\times 5$', '$2^2 \\times 3 \\times 5^2$', '$2^3 \\times 3 \\times 5$'],
        correctIndex: 0,
        explanation:
          'Uraikan dengan pohon faktor: $180 = 18 \\times 10 = (2 \\times 3^2) \\times (2 \\times 5) = 2^2 \\times 3^2 \\times 5$.',
        conceptTip:
          'Cara cepat cek jawaban faktorisasi prima: $4 \\times 9 \\times 5 = 20 \\times 9 = 180$.',
        relatedBasic: 'Mengenal bilangan prima ($2, 3, 5, 7, 11$).',
        relatedAdvanced: 'Sifat perpangkatan pada kelas VIII.',
      },
      {
        id: 'vii-m1-4',
        topicId: 'mtk-vii-1-bilangan-bulat',
        subject: 'matematika',
        subtopic: 'TKA: Aturan Skor Bilangan Bulat',
        difficulty: 'menengah',
        isTka: true,
        question: '[Soal TKA] Pada kompetisi Matematika SMP yang terdiri atas $40$ soal, jawaban benar diberi skor $4$, jawaban salah diberi skor $-2$, dan tidak dijawab diberi skor $-1$. Rina menjawab $34$ soal benar dan $4$ soal salah. Total skor yang diperoleh Rina adalah...',
        formula: '\\text{Skor} = 4B - 2S - 1K',
        options: ['$128$', '$126$', '$136$', '$124$'],
        correctIndex: 1,
        explanation:
          'Banyak soal tidak dijawab $= 40 - 34 - 4 = 2$ soal. Total skor $= 34(4) + 4(-2) + 2(-1) = 136 - 8 - 2 = 126$.',
        conceptTip:
          'Jangan lupa menghitung soal yang TIDAK DIJAWAB jika skornya bukan nol ($-1$)!',
        relatedBasic: 'Operasi hitung campuran bilangan bulat.',
        relatedAdvanced: 'Pemodelan aljabar PLSV untuk mencari jumlah jawaban benar.',
      },
      {
        id: 'vii-m1-5',
        topicId: 'mtk-vii-1-bilangan-bulat',
        subject: 'matematika',
        subtopic: 'TKA: Faktor & KPK Tiga Bilangan',
        difficulty: 'lanjutan',
        isTka: true,
        question: '[Soal TKA] Dari sebuah terminal, bus rute I berangkat tiap $15\\text{ menit}$, bus rute II tiap $20\\text{ menit}$, dan bus rute III tiap $30\\text{ menit}$. Jika ketiganya berangkat bersama pertama kali pukul $06.00$, pukul berapa ketiganya berangkat bersama kembali?',
        formula: '\\text{KPK}(15, 20, 30)',
        options: ['$06.45$', '$07.30$', '$07.00$', '$08.00$'],
        correctIndex: 2,
        explanation:
          '$15 = 3 \\times 5$, $20 = 2^2 \\times 5$, dan $30 = 2 \\times 3 \\times 5$. Maka $\\text{KPK} = 2^2 \\times 3 \\times 5 = 60\\text{ menit} = 1\\text{ jam}$. Jadi berangkat bersama lagi pukul $06.00 + 1\\text{ jam} = 07.00$.',
        conceptTip:
          'Cek kelipatan bilangan terbesar ($30, 60, 90, \\dots$): angka $60$ langsung habis dibagi $15$ dan $20$, jadi KPK-nya $60$!',
        relatedBasic: 'Kelipatan persekutuan dari jenjang SD.',
        relatedAdvanced: 'Periode gerak berulang dan frekuensi gelombang.',
      },
    ],
  },

  {
    id: 'mtk-vii-2-bilangan-rasional',
    order: 2,
    grade: 'Kelas VII',
    semester: 'Ganjil',
    subject: 'matematika',
    title: 'Bilangan Rasional',
    gradeRange: 'Kelas VII · Sem Ganjil',
    estimatedMinutes: 14,
    summary:
      'Mengenal bilangan rasional di antara dua bilangan bulat ($\\frac{a}{b}$ dengan $b \\neq 0$), membandingkan pecahan dan desimal bertanda, serta melakukan operasi hitung bilangan rasional.',
    coreConcept:
      'Bilangan rasional adalah setiap bilangan yang dapat dinyatakan sebagai pecahan $\\frac{a}{b}$ dengan $a, b$ bilangan bulat dan $b \\neq 0$, mencakup bilangan bulat, pecahan positif/negatif, desimal berhingga, dan desimal berulang.',
    quickPoints: [
      'A. Di Antara Dua Bilangan Bulat: di antara dua bilangan bulat selalu terdapat tak hingga banyak bilangan rasional ($\\frac{a}{b}$ maupun desimal).',
      'B. Membandingkan Bilangan Rasional: samakan penyebut atau ubah ke bentuk desimal. Untuk bilangan negatif, nilai yang lebih besar justru lebih dekat ke $0$ ($-0{,}4 > -0{,}75$).',
      'C. Operasi Hitung: samakan penyebut untuk $+$ dan $-$; pada pembagian kalikan dengan kebalikannya ($\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$).',
    ],
    keyFormulas: [
      {
        label: 'Titik Tengah Dua Bilangan Rasional',
        expression: 'm = \\frac{p + q}{2}',
        note: 'Selalu menghasilkan bilangan rasional tepat di tengah antara $p$ dan $q$.',
      },
      {
        label: 'Penjumlahan & Pengurangan Pecahan',
        expression: '\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{ad \\pm bc}{bd}',
        note: 'Gunakan KPK penyebut agar angka tetap kecil.',
      },
      {
        label: 'Perkalian & Pembagian Rasional',
        expression: '\\frac{a}{b} \\times \\frac{c}{d} = \\frac{ac}{bd}, \\qquad \\frac{a}{b} \\div \\frac{c}{d} = \\frac{ad}{bc}',
        note: 'Ubah pecahan campuran ke pecahan biasa sebelum mengalikan atau membagi.',
      },
    ],
    studyTips: [
      'Untuk mengurutkan campuran pecahan, persen, dan desimal dengan cepat, ubah semuanya menjadi desimal dua atau tiga angka di belakang koma.',
      'Jika soal meminta menghitung "sisa bagian", ingat bahwa $1$ keseluruhan utuh dapat ditulis sesuai penyebutnya (misal $\\frac{15}{15}$).',
    ],
    basicConcepts: [
      {
        title: 'Pecahan, Desimal & Persentase Dasar (SD)',
        level: 'dasar',
        summary: 'Mengubah pecahan biasa ke pecahan campuran dan persen sederhana.',
        linkedTopicId: 'mtk-sd-0-dasar',
      },
      {
        title: 'Operasi Tanda Bilangan Bulat',
        level: 'dasar',
        summary: 'Aturan tanda positif dan negatif pada perkalian dan pengurangan.',
        linkedTopicId: 'mtk-vii-1-bilangan-bulat',
      },
    ],
    advancedConcepts: [
      {
        title: 'Bentuk Aljabar & Operasi Aljabar (Kelas VII)',
        level: 'lanjutan',
        summary: 'Memperluas operasi bilangan rasional dengan huruf peubah (variabel) dan koefisien.',
        linkedTopicId: 'mtk-vii-aljabar',
      },
      {
        title: 'Rasio (Perbandingan) & Skala (Bab 3)',
        level: 'lanjutan',
        summary: 'Menggunakan pecahan dan perbandingan untuk menyelesaikan skala dan debit.',
        linkedTopicId: 'mtk-vii-3-rasio',
      },
    ],
    simulationId: 'parabola',
    questions: [
      {
        id: 'vii-m2-1',
        topicId: 'mtk-vii-2-bilangan-rasional',
        subject: 'matematika',
        subtopic: 'Di Antara Dua Bilangan Bulat',
        difficulty: 'dasar',
        isTka: false,
        question: 'Bilangan rasional yang terletak tepat di tengah antara $\\frac{1}{4}$ dan $\\frac{1}{2}$ adalah...',
        formula: 'x_{\\text{tengah}} = \\frac{\\frac{1}{4} + \\frac{1}{2}}{2}',
        options: ['$\\frac{3}{8}$', '$\\frac{1}{3}$', '$\\frac{2}{6}$', '$\\frac{5}{8}$'],
        correctIndex: 0,
        explanation:
          'Samakan penyebut: $\\frac{1}{4} = \\frac{2}{8}$ dan $\\frac{1}{2} = \\frac{4}{8}$. Bilangan tepat di antara keduanya adalah $\\frac{3}{8}$.',
        conceptTip:
          'Perbesar penyebut dengan mengalikan $2$ apabila belum terlihat angka bulat di antara kedua pembilang!',
        relatedBasic: 'Pecahan senilai dari jenjang SD.',
        relatedAdvanced: 'Kepadatan himpunan bilangan real pada garis bilangan.',
      },
      {
        id: 'vii-m2-2',
        topicId: 'mtk-vii-2-bilangan-rasional',
        subject: 'matematika',
        subtopic: 'Membandingkan Bilangan Rasional',
        difficulty: 'dasar',
        isTka: false,
        question: 'Urutan bilangan rasional berikut dari yang terkecil hingga terbesar adalah: $-\\frac{3}{4},\\; 0{,}65,\\; \\frac{5}{8},\\; -\\frac{2}{5}$.',
        formula: '-\\frac{3}{4} = -0{,}75 \\quad \\text{vs} \\quad -\\frac{2}{5} = -0{,}40',
        options: [
          '$-\\frac{2}{5},\\; -\\frac{3}{4},\\; \\frac{5}{8},\\; 0{,}65$',
          '$-\\frac{3}{4},\\; -\\frac{2}{5},\\; 0{,}65,\\; \\frac{5}{8}$',
          '$-\\frac{3}{4},\\; -\\frac{2}{5},\\; \\frac{5}{8},\\; 0{,}65$',
          '$\\frac{5}{8},\\; 0{,}65,\\; -\\frac{2}{5},\\; -\\frac{3}{4}$',
        ],
        correctIndex: 2,
        explanation:
          'Ubah ke desimal: $-\\frac{3}{4} = -0{,}75$, $-\\frac{2}{5} = -0{,}40$, $\\frac{5}{8} = 0{,}625$, dan $0{,}65 = 0{,}650$. Karena $-0{,}75 < -0{,}40 < 0{,}625 < 0{,}650$, urutan terkecil ke terbesar adalah $-\\frac{3}{4}, -\\frac{2}{5}, \\frac{5}{8}, 0{,}65$.',
        conceptTip:
          'Ingat: pada bilangan negatif, angka yang tampak lebih besar justru nilainya lebih KECIL ($-0{,}75 < -0{,}40$).',
        relatedBasic: 'Membandingkan nilai tempat desimal.',
        relatedAdvanced: 'Pertidaksamaan linear satu variabel.',
      },
      {
        id: 'vii-m2-3',
        topicId: 'mtk-vii-2-bilangan-rasional',
        subject: 'matematika',
        subtopic: 'Operasi Hitung Bilangan Rasional',
        difficulty: 'menengah',
        isTka: false,
        question: 'Hasil dari $2\\frac{1}{3} - \\frac{3}{4} \\div \\frac{1}{2}$ adalah...',
        formula: '\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}',
        options: ['$1\\frac{5}{6}$', '$\\frac{5}{6}$', '$\\frac{19}{6}$', '$\\frac{7}{12}$'],
        correctIndex: 1,
        explanation:
          'Ubah $2\\frac{1}{3} = \\frac{7}{3}$. Kerjakan pembagian dahulu: $\\frac{3}{4} \\div \\frac{1}{2} = \\frac{3}{4} \\times 2 = \\frac{3}{2}$. Kemudian kurangkan: $\\frac{7}{3} - \\frac{3}{2} = \\frac{14 - 9}{6} = \\frac{5}{6}$.',
        conceptTip:
          'Wajib dahulukan pembagian sebelum pengurangan, dan selalu ubah pecahan campuran ke pecahan biasa.',
        relatedBasic: 'KPK penyebut untuk mengurangkan pecahan.',
        relatedAdvanced: 'Operasi pecahan bentuk aljabar.',
      },
      {
        id: 'vii-m2-4',
        topicId: 'mtk-vii-2-bilangan-rasional',
        subject: 'matematika',
        subtopic: 'TKA: Pemecahan Masalah Bagian Pecahan',
        difficulty: 'menengah',
        isTka: true,
        question: '[Soal TKA] Pak Andi memiliki sebidang kebun. Sebanyak $\\frac{2}{5}$ bagian ditanami cabai, $\\frac{1}{3}$ bagian ditanami tomat, dan sisanya seluas $200\\text{ m}^2$ ditanami bayam. Luas kebun Pak Andi seluruhnya adalah...',
        formula: '\\text{Bagian Sisa} = 1 - \\frac{2}{5} - \\frac{1}{3}',
        options: ['$600\\text{ m}^2$', '$800\\text{ m}^2$', '$500\\text{ m}^2$', '$750\\text{ m}^2$'],
        correctIndex: 3,
        explanation:
          'Bagian yang ditanami bayam $= 1 - \\frac{2}{5} - \\frac{1}{3} = \\frac{15 - 6 - 5}{15} = \\frac{4}{15}$. Karena $\\frac{4}{15} \\times L = 200$, maka luas total $L = 200 \\times \\frac{15}{4} = 50 \\times 15 = 750\\text{ m}^2$.',
        conceptTip:
          'Untuk mencari nilai keseluruhan ($100\\%$ atau $1$) dari sisa bagian $\\frac{p}{q}$, cukup kalikan nilai sisa tersebut dengan kebalikannya ($\\frac{q}{p}$)!',
        relatedBasic: 'Penjumlahan pecahan dengan KPK $5$ dan $3$.',
        relatedAdvanced: 'Persamaan linear satu variabel berkoefisien pecahan.',
      },
      {
        id: 'vii-m2-5',
        topicId: 'mtk-vii-2-bilangan-rasional',
        subject: 'matematika',
        subtopic: 'TKA: Penalaran Persentase & Diskon Bertingkat',
        difficulty: 'lanjutan',
        isTka: true,
        question: '[Soal TKA] Toko A memberi diskon tunggal $30\\%$ untuk sebuah tas seharga $\\text{Rp}200.000$. Toko B memberi diskon bertingkat $20\\% + 10\\%$ untuk harga awal yang sama. Selisih harga akhir kedua toko adalah...',
        formula: '\\text{Harga} = \\text{Harga Awal} \\times (1 - d_1)(1 - d_2)',
        options: ['$\\text{Rp}4.000$ lebih murah Toko A', '$\\text{Rp}0$ (sama murah)', '$\\text{Rp}4.000$ lebih murah Toko B', '$\\text{Rp}10.000$ lebih murah Toko A'],
        correctIndex: 0,
        explanation:
          'Di Toko A, harga bayar $= 70\\% \\times 200.000 = \\text{Rp}140.000$. Di Toko B, setelah diskon $20\\%$ harganya menjadi $80\\% \\times 200.000 = \\text{Rp}160.000$; lalu didiskon lagi $10\\%$ menjadi $90\\% \\times 160.000 = \\text{Rp}144.000$. Jadi selisihnya $\\text{Rp}4.000$, dengan Toko A lebih murah.',
        conceptTip:
          'Diskon bertingkat $20\\% + 10\\%$ BUKAN $30\\%$, karena diskon kedua dihitung dari harga yang sudah mengecil!',
        relatedBasic: 'Perkalian bilangan desimal.',
        relatedAdvanced: 'Bunga majemuk dan peluruhan eksponensial.',
      },
    ],
  },

  {
    id: 'mtk-vii-3-rasio',
    order: 5,
    grade: 'Kelas VII',
    semester: 'Genap',
    subject: 'matematika',
    title: 'Perbandingan, Skala & Laju Perubahan Satuan',
    gradeRange: 'Kelas VII · Sem Genap',
    estimatedMinutes: 14,
    summary:
      'Memahami konsep rasio paling sederhana dan perbandingan senilai/berbalik nilai, menghitung skala peta atau denah, serta membandingkan laju perubahan satuan (debit, kecepatan, harga satuan).',
    coreConcept:
      'Rasio $a : b$ membandingkan dua besaran secara proporsional. Konsep ini diterapkan langsung pada Skala ($\\text{Jarak Peta} : \\text{Jarak Sebenarnya}$) dan Laju Perubahan Satuan seperti $\\text{km/jam}$, $\\text{liter/menit}$, maupun harga per $\\text{100 gram}$.',
    quickPoints: [
      'A. Konsep Rasio: selalu samakan satuan kedua besaran dan bagi keduanya dengan FPB agar menjadi rasio paling sederhana.',
      'B. Skala: $\\text{Skala} = \\frac{\\text{Jarak Peta}}{\\text{Jarak Sebenarnya}}$ dalam satuan sentimeter ($1\\text{ km} = 100.000\\text{ cm}$).',
      'C. Laju Perubahan Satuan: ubah kedua pilihan ke unit satuan yang sama (misal per $1\\text{ menit}$ atau per $100\\text{ mL}$) untuk membandingkan mana yang lebih cepat atau lebih hemat.',
    ],
    keyFormulas: [
      {
        label: 'Perbandingan Senilai & Berbalik Nilai',
        expression: '\\text{Senilai: } \\frac{a_1}{b_1} = \\frac{a_2}{b_2}, \\qquad \\text{Berbalik: } a_1 \\cdot b_1 = a_2 \\cdot b_2',
        note: 'Senilai: jumlah barang vs harga; Berbalik nilai: jumlah pekerja vs waktu kerja.',
      },
      {
        label: 'Skala Peta / Denah',
        expression: '\\text{Skala} = \\frac{J_p}{J_s} \\implies J_s = J_p \\times \\text{Penyebut Skala}',
        note: 'Trik cepat: ubah $\\text{cm}$ ke $\\text{km}$ dengan mencoret $5$ angka nol.',
      },
      {
        label: 'Laju Perubahan Satuan',
        expression: '\\text{Laju} = \\frac{\\text{Perubahan Besaran}}{\\text{Satuan Waktu / Unit}}',
        note: 'Contoh: Debit $= \\frac{\\text{Volume}}{\\text{Waktu}}$ atau Harga Satuan $= \\frac{\\text{Harga}}{\\text{Berat}}$.',
      },
    ],
    studyTips: [
      'Pada soal rasio dengan jumlah atau selisih diketahui ($A : B = p : q$), gunakan $\\text{Bagian Ditanya} = \\frac{\\text{rasio ditanya}}{\\text{rasio diketahui}} \\times \\text{nilai diketahui}$.',
      'Untuk soal laju perubahan satuan (misal memilih kemasan lebih murah), ubah keduanya ke $1\\text{ unit}$ atau kelipatan bulat yang sama seperti $100\\text{ mL}$.',
    ],
    basicConcepts: [
      {
        title: 'Konversi Satuan & FPB (Matematika SD)',
        level: 'dasar',
        summary: 'Menyederhanakan perbandingan memakai FPB dan mengonversi $\\text{cm} \\leftrightarrow \\text{km}$, menit $\\leftrightarrow$ jam.',
        linkedTopicId: 'mtk-sd-0-dasar',
      },
      {
        title: 'Bilangan Rasional (Bab 2)',
        level: 'dasar',
        summary: 'Rasio $a : b$ setara dengan pecahan $\\frac{a}{b}$.',
        linkedTopicId: 'mtk-vii-2-bilangan-rasional',
      },
    ],
    advancedConcepts: [
      {
        title: 'Pengukuran, Massa Jenis & Laju Kalor (IPA Fisika)',
        level: 'lanjutan',
        summary: 'Rasio $\\rho = \\frac{m}{V}$ dan konversi skala suhu termometer menggunakan perbandingan senilai.',
        linkedTopicId: 'fis-smp-1-pengukuran-kalor',
      },
      {
        title: 'Perbandingan Sisi Segitiga Istimewa (Kelas VIII)',
        level: 'lanjutan',
        summary: 'Menerapkan rasio $1 : 1 : \\sqrt{2}$ dan $1 : \\sqrt{3} : 2$ pada Teorema Pythagoras.',
        linkedTopicId: 'mtk-viii-2-pythagoras',
      },
    ],
    simulationId: 'parabola',
    questions: [
      {
        id: 'vii-m3-1',
        topicId: 'mtk-vii-3-rasio',
        subject: 'matematika',
        subtopic: 'Konsep Rasio',
        difficulty: 'dasar',
        isTka: false,
        question: 'Perbandingan banyak kelereng Budi dan Dika adalah $3 : 5$. Jika selisih kelereng mereka adalah $16$ butir, jumlah kelereng keduanya adalah...',
        formula: '\\text{Jumlah} = \\frac{3 + 5}{5 - 3} \\times \\text{Selisih}',
        options: ['$40\\text{ butir}$', '$64\\text{ butir}$', '$48\\text{ butir}$', '$80\\text{ butir}$'],
        correctIndex: 1,
        explanation:
          'Selisih angka rasio $= 5 - 3 = 2$ bagian yang bernilai $16$ butir ($1$ bagian $= 8$ butir). Jumlah rasio $= 3 + 5 = 8$ bagian, sehingga jumlah kelereng $= 8 \\times 8 = 64\\text{ butir}$.',
        conceptTip:
          'Jika yang diketahui SELISIH, penyebutnya adalah selisih rasio; jika yang diketahui JUMLAH, penyebutnya adalah jumlah rasio!',
        relatedBasic: 'Pembagian dan perkalian senilai.',
        relatedAdvanced: 'Kesebangunan bangun datar dengan rasio sisi tetap.',
      },
      {
        id: 'vii-m3-2',
        topicId: 'mtk-vii-3-rasio',
        subject: 'matematika',
        subtopic: 'Skala Peta',
        difficulty: 'dasar',
        isTka: false,
        question: 'Jarak kota $P$ dan $Q$ pada peta berskala $1 : 600.000$ adalah $8\\text{ cm}$. Jarak sebenarnya kedua kota tersebut adalah...',
        formula: 'J_s = J_p \\times \\text{Penyebut Skala}',
        options: ['$48\\text{ km}$', '$4{,}8\\text{ km}$', '$480\\text{ km}$', '$75\\text{ km}$'],
        correctIndex: 0,
        explanation:
          'Jarak sebenarnya $= 8\\text{ cm} \\times 600.000 = 4.800.000\\text{ cm}$. Karena $1\\text{ km} = 100.000\\text{ cm}$, bagi dengan $100.000 \\Rightarrow 48\\text{ km}$.',
        conceptTip:
          'Trik cepat ubah $\\text{cm}$ ke $\\text{km}$: coret $5$ angka nol di belakangnya!',
        relatedBasic: 'Tangga satuan panjang dari jenjang SD.',
        relatedAdvanced: 'Penerapan jarak koordinat dan navigasi.',
      },
      {
        id: 'vii-m3-3',
        topicId: 'mtk-vii-3-rasio',
        subject: 'matematika',
        subtopic: 'Laju Perubahan Satuan',
        difficulty: 'menengah',
        isTka: false,
        question: 'Sebuah keran air dapat mengisi penuh bak berkapasitas $180\\text{ liter}$ dalam waktu $12\\text{ menit}$. Debit aliran air keran tersebut dalam satuan $\\text{liter/jam}$ adalah...',
        formula: 'D = \\frac{V}{t}',
        options: ['$15\\text{ liter/jam}$', '$360\\text{ liter/jam}$', '$900\\text{ liter/jam}$', '$1.080\\text{ liter/jam}$'],
        correctIndex: 2,
        explanation:
          'Laju dalam menit $= \\frac{180\\text{ liter}}{12\\text{ menit}} = 15\\text{ liter/menit}$. Karena $1\\text{ jam} = 60\\text{ menit}$, maka dalam $1\\text{ jam}$ terisi $15 \\times 60 = 900\\text{ liter/jam}$.',
        conceptTip:
          'Baca satuan tujuan dengan cermat: soal meminta per JAM, bukan per menit.',
        relatedBasic: 'Konversi $1\\text{ jam} = 60\\text{ menit}$.',
        relatedAdvanced: 'Gradien sebagai laju perubahan tetap pada fungsi linear.',
      },
      {
        id: 'vii-m3-4',
        topicId: 'mtk-vii-3-rasio',
        subject: 'matematika',
        subtopic: 'TKA: Perbandingan Berbalik Nilai Proyek',
        difficulty: 'menengah',
        isTka: true,
        question: '[Soal TKA] Sebuah proyek perbaikan sekolah direncanakan selesai dalam $24\\text{ hari}$ oleh $15\\text{ pekerja}$. Setelah bekerja $8\\text{ hari}$, pekerjaan dihentikan selama $4\\text{ hari}$ karena hujan deras. Agar selesai tepat waktu, banyak pekerja tambahan yang dibutuhkan adalah...',
        formula: 'p_1 \\cdot h_{\\text{rencana}} = p_2 \\cdot h_{\\text{sisa}}',
        options: ['$5\\text{ orang}$', '$20\\text{ orang}$', '$4\\text{ orang}$', '$6\\text{ orang}$'],
        correctIndex: 0,
        explanation:
          'Sisa hari rencana setelah bekerja $8\\text{ hari}$ adalah $24 - 8 = 16\\text{ hari}$ (dengan $15$ pekerja). Karena libur $4\\text{ hari}$, sisa waktu efektif tinggal $16 - 4 = 12\\text{ hari}$. Perbandingan berbalik nilai: $15 \\times 16 = p_{\\text{baru}} \\times 12 \\Rightarrow p_{\\text{baru}} = \\frac{240}{12} = 20\\text{ pekerja}$. Tambahan pekerja $= 20 - 15 = 5\\text{ orang}$.',
        conceptTip:
          'Selalu kurangkan hari yang sudah berjalan dulu sebelum menghitung perbandingan berbalik nilai, lalu kurangkan jumlah pekerja awal.',
        relatedBasic: 'Perbandingan berbalik nilai.',
        relatedAdvanced: 'Pemodelan laju kerja gabungan.',
      },
      {
        id: 'vii-m3-5',
        topicId: 'mtk-vii-3-rasio',
        subject: 'matematika',
        subtopic: 'TKA: Perbandingan Harga Satuan',
        difficulty: 'lanjutan',
        isTka: true,
        question: '[Soal TKA] Sebuah toko menjual madu dalam dua kemasan: Kemasan A isi $250\\text{ mL}$ seharga $\\text{Rp}6.000$ dan Kemasan B isi $600\\text{ mL}$ seharga $\\text{Rp}13.200$. Pernyataan yang tepat mengenai laju harga kedua kemasan per $100\\text{ mL}$ adalah...',
        formula: '\\text{Harga per }100\\text{ mL} = \\frac{\\text{Harga}}{\\text{Volume}} \\times 100',
        options: [
          'Kemasan A lebih hemat $\\text{Rp}200$ per $100\\text{ mL}$',
          'Kemasan B lebih hemat $\\text{Rp}200$ per $100\\text{ mL}$',
          'Kemasan B lebih hemat $\\text{Rp}400$ per $100\\text{ mL}$',
          'Kedua kemasan memiliki harga satuan yang sama',
        ],
        correctIndex: 1,
        explanation:
          'Kemasan A: $\\frac{6.000}{250} \\times 100 = 24 \\times 100 = \\text{Rp}2.400$ per $100\\text{ mL}$. Kemasan B: $\\frac{13.200}{600} \\times 100 = 22 \\times 100 = \\text{Rp}2.200$ per $100\\text{ mL}$. Jadi Kemasan B lebih hemat $\\text{Rp}200$ per $100\\text{ mL}$.',
        conceptTip:
          'Menyamakan ukuran pembanding (misal per $100\\text{ mL}$ atau per $1\\text{ liter}$) adalah kunci jitu soal TKA efisiensi belanja.',
        relatedBasic: 'Pembagian bilangan ratusan dan ribuan.',
        relatedAdvanced: 'Optimasi biaya dan fungsi linear.',
      },
    ],
  },

  // ==================== MATEMATIKA SMP: KELAS VIII SEMESTER GANJIL ====================
  {
    id: 'mtk-viii-1-pangkat-akar',
    order: 8,
    grade: 'Kelas VIII',
    semester: 'Ganjil',
    subject: 'matematika',
    title: 'Bilangan Berpangkat, Bentuk Akar & Notasi Ilmiah',
    gradeRange: 'Kelas VIII · Sem Ganjil',
    estimatedMinutes: 15,
    summary:
      'Menguasai sifat operasi bilangan berpangkat bulat positif, nol, dan negatif, menyederhanakan serta merasionalkan bilangan bentuk akar, hingga menuliskan bilangan dalam bentuk baku (notasi ilmiah).',
    coreConcept:
      'Perpangkatan $a^n$ menyatakan perkalian berulang $a$ sebanyak $n$ kali, sedangkan bentuk akar $\\sqrt{a}$ adalah kebalikannya. Penulisan bentuk baku $a \\times 10^n$ ($1 \\le a < 10$) meringkas bilangan raksasa astronomi maupun ukuran mikroskopis sel dan atom.',
    quickPoints: [
      'A. Bilangan Berpangkat: perkalian basis sama pangkatnya DIJUMLAH ($a^m \\cdot a^n = a^{m+n}$), pembagian pangkatnya DIKURANG ($a^{m-n}$), dan pangkat negatif $a^{-n} = \\frac{1}{a^n}$.',
      'B. Bilangan Bentuk Akar: pecah akar menjadi hasil kali bilangan kuadrat sempurna ($\\sqrt{75} = \\sqrt{25 \\cdot 3} = 5\\sqrt{3}$); penjumlahan hanya boleh untuk akar sejenis.',
      'C. Penulisan Bentuk Baku: $a \\times 10^n$ dengan syarat mutlak $1 \\le a < 10$ ($n > 0$ untuk bilangan besar, $n < 0$ untuk bilangan desimal $0{,}00\\dots$).',
    ],
    keyFormulas: [
      {
        label: 'Sifat Eksponen Utama',
        expression: 'a^m \\cdot a^n = a^{m+n}, \\quad \\frac{a^m}{a^n} = a^{m-n}, \\quad (a^m)^n = a^{mn}',
        note: 'Untuk $a \\neq 0$, berlaku $a^0 = 1$ dan $a^{-n} = \\frac{1}{a^n}$.',
      },
      {
        label: 'Rasionalisasi Bentuk Akar',
        expression: '\\frac{k}{\\sqrt{a} - \\sqrt{b}} = \\frac{k(\\sqrt{a} + \\sqrt{b})}{a - b}',
        note: 'Kalikan pembilang dan penyebut dengan akar sekawan penyebut.',
      },
      {
        label: 'Notasi Ilmiah (Bentuk Baku)',
        expression: 'a \\times 10^n, \\qquad 1 \\le a < 10',
        note: 'Geser koma ke kiri $\\Rightarrow$ pangkat $+$; geser koma ke kanan $\\Rightarrow$ pangkat $-$.',
      },
    ],
    studyTips: [
      'Hafalkan bilangan kuadrat sempurna: $4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144$ agar menyederhanakan bentuk akar seperti $\\sqrt{72} = 6\\sqrt{2}$ terasa otomatis.',
      'Pada penulisan bentuk baku, pastikan angka di depan $\\times 10^n$ berada antara $1$ sampai kurang dari $10$ (jadi $45 \\times 10^{-6}$ harus diubah menjadi $4{,}5 \\times 10^{-5}$).',
    ],
    basicConcepts: [
      {
        title: 'Faktorisasi Prima Bilangan Bulat (Kelas VII)',
        level: 'dasar',
        summary: 'Mengubah bilangan seperti $16, 27, 125$ menjadi basis pangkat prima $2^4, 3^3, 5^3$.',
        linkedTopicId: 'mtk-vii-1-bilangan-bulat',
      },
      {
        title: 'Bilangan Rasional & Desimal (Kelas VII)',
        level: 'dasar',
        summary: 'Memahami pangkat negatif sebagai pecahan dan pergeseran koma desimal.',
        linkedTopicId: 'mtk-vii-2-bilangan-rasional',
      },
    ],
    advancedConcepts: [
      {
        title: 'Teorema Pythagoras (Bab 2)',
        level: 'lanjutan',
        summary: 'Menghitung panjang sisi miring yang sering menghasilkan bentuk akar seperti $8\\sqrt{3}$ atau $2\\sqrt{130}$.',
        linkedTopicId: 'mtk-viii-2-pythagoras',
      },
      {
        title: 'Persamaan & Fungsi Kuadrat (Kelas IX)',
        level: 'lanjutan',
        summary: 'Menggunakan akar kuadrat dalam rumus kuadratik dan diskriminan.',
        linkedTopicId: 'mtk-ix-3-fungsi-kuadrat',
      },
    ],
    simulationId: 'parabola',
    questions: [
      {
        id: 'viii-m1-1',
        topicId: 'mtk-viii-1-pangkat-akar',
        subject: 'matematika',
        subtopic: 'Bilangan Berpangkat',
        difficulty: 'dasar',
        isTka: false,
        question: 'Nilai dari $\\frac{2^5 \\times 2^{-2}}{2^2}$ adalah...',
        formula: '\\frac{a^m \\cdot a^n}{a^p} = a^{m + n - p}',
        options: ['$4$', '$2$', '$8$', '$1$'],
        correctIndex: 1,
        explanation:
          'Gabungkan pangkat dengan basis yang sama: $2^{5 + (-2) - 2} = 2^{3 - 2} = 2^1 = 2$.',
        conceptTip:
          'Selama bilangan pokok (basis) sama, cukup jumlahkan pangkat pada perkalian dan kurangkan pangkat pada pembagian.',
        relatedBasic: 'Penjumlahan dan pengurangan bilangan negatif.',
        relatedAdvanced: 'Fungsi eksponen dan logaritma.',
      },
      {
        id: 'viii-m1-2',
        topicId: 'mtk-viii-1-pangkat-akar',
        subject: 'matematika',
        subtopic: 'Bilangan Bentuk Akar',
        difficulty: 'dasar',
        isTka: false,
        question: 'Bentuk paling sederhana dari $3\\sqrt{12} + \\sqrt{75} - 2\\sqrt{27}$ adalah...',
        formula: '\\sqrt{a \\cdot b} = \\sqrt{a}\\cdot\\sqrt{b}',
        options: ['$11\\sqrt{3}$', '$3\\sqrt{3}$', '$5\\sqrt{3}$', '$7\\sqrt{3}$'],
        correctIndex: 2,
        explanation:
          'Sederhanakan tiap akar ke kelipatan $\\sqrt{3}$: $3\\sqrt{4\\cdot 3} + \\sqrt{25\\cdot 3} - 2\\sqrt{9\\cdot 3} = 3(2\\sqrt{3}) + 5\\sqrt{3} - 2(3\\sqrt{3}) = 6\\sqrt{3} + 5\\sqrt{3} - 6\\sqrt{3} = 5\\sqrt{3}$.',
        conceptTip:
          'Cari faktor bilangan kuadrat ($4, 9, 16, 25, \\dots$) di dalam tanda akar agar akarnya sama dan bisa dijumlahkan!',
        relatedBasic: 'Bilangan kuadrat sempurna.',
        relatedAdvanced: 'Operasi panjang sisi pada segitiga istimewa Pythagoras.',
      },
      {
        id: 'viii-m1-3',
        topicId: 'mtk-viii-1-pangkat-akar',
        subject: 'matematika',
        subtopic: 'Penulisan Bentuk Baku',
        difficulty: 'dasar',
        isTka: false,
        question: 'Penulisan bentuk baku (notasi ilmiah) dari bilangan $0{,}000045$ adalah...',
        formula: 'a \\times 10^n \\quad (1 \\le a < 10)',
        options: ['$4{,}5 \\times 10^{-5}$', '$45 \\times 10^{-6}$', '$4{,}5 \\times 10^{-4}$', '$0{,}45 \\times 10^{-4}$'],
        correctIndex: 0,
        explanation:
          'Geser tanda koma ke kanan melewati angka bukan nol pertama ($4$) sebanyak $5$ langkah hingga menjadi $4{,}5$. Karena digeser ke kanan (bilangan $< 1$), pangkatnya negatif: $4{,}5 \\times 10^{-5}$.',
        conceptTip:
          'Pilihan $45 \\times 10^{-6}$ nilainya sama, tetapi BUKAN bentuk baku karena $45$ lebih dari $10$!',
        relatedBasic: 'Nilai tempat pecahan desimal.',
        relatedAdvanced: 'Orde besaran panjang gelombang dan muatan elektron di Fisika.',
      },
      {
        id: 'viii-m1-4',
        topicId: 'mtk-viii-1-pangkat-akar',
        subject: 'matematika',
        subtopic: 'TKA: Merasionalkan Penyebut Bentuk Akar',
        difficulty: 'menengah',
        isTka: true,
        question: '[Soal TKA] Jika bentuk rasional dari $\\frac{6}{\\sqrt{5} - \\sqrt{2}}$ adalah $a(\\sqrt{5} + \\sqrt{2})$, maka nilai $a$ adalah...',
        formula: '(\\sqrt{5} - \\sqrt{2})(\\sqrt{5} + \\sqrt{2}) = 5 - 2',
        options: ['$6$', '$3$', '$4$', '$2$'],
        correctIndex: 3,
        explanation:
          'Kalikan pembilang dan penyebut dengan sekawannya $(\\sqrt{5} + \\sqrt{2})$: $\\frac{6(\\sqrt{5} + \\sqrt{2})}{5 - 2} = \\frac{6(\\sqrt{5} + \\sqrt{2})}{3} = 2(\\sqrt{5} + \\sqrt{2})$. Maka $a = 2$.',
        conceptTip:
          'Penyebut $(\\sqrt{p} - \\sqrt{q})(\\sqrt{p} + \\sqrt{q})$ langsung menjadi $p - q$ tanpa akar lagi!',
        relatedBasic: 'Identitas selisih dua kuadrat.',
        relatedAdvanced: 'Limit bentuk akar di jenjang SMA.',
      },
      {
        id: 'viii-m1-5',
        topicId: 'mtk-viii-1-pangkat-akar',
        subject: 'matematika',
        subtopic: 'TKA: Pertumbuhan Eksponensial & Bentuk Baku',
        difficulty: 'lanjutan',
        isTka: true,
        question: '[Soal TKA] Suatu jenis bakteri membelah diri menjadi $2$ setiap $30\\text{ menit}$. Jika mula-mula terdapat $500$ bakteri, banyak bakteri setelah $3\\text{ jam}$ dalam bentuk baku adalah...',
        formula: 'N = N_0 \\times 2^{t / 30}',
        options: ['$3{,}2 \\times 10^3$', '$3{,}2 \\times 10^4$', '$6{,}4 \\times 10^4$', '$1{,}6 \\times 10^4$'],
        correctIndex: 1,
        explanation:
          'Dalam $3\\text{ jam} = 180\\text{ menit}$, terjadi pembelahan sebanyak $\\frac{180}{30} = 6$ kali. Total bakteri $= 500 \\times 2^6 = 500 \\times 64 = 32.000 = 3{,}2 \\times 10^4$.',
        conceptTip:
          'Cek berapa kali pembelahan terjadi terlebih dahulu ($\\frac{\\text{total waktu}}{\\text{periode}}$), lalu hitung $N_0 \\cdot r^n$.',
        relatedBasic: 'Perpangkatan $2^1$ sampai $2^{10}$.',
        relatedAdvanced: 'Deret geometri dan pertumbuhan eksponensial.',
      },
    ],
  },

  {
    id: 'mtk-viii-2-pythagoras',
    order: 13,
    grade: 'Kelas VIII',
    semester: 'Genap',
    subject: 'matematika',
    title: 'Teorema Pythagoras',
    gradeRange: 'Kelas VIII · Sem Genap',
    estimatedMinutes: 15,
    summary:
      'Memahami konsep Teorema Pythagoras dan kebalikannya, perbandingan sisi-sisi segitiga siku-siku sudut istimewa, penerapan dalam kehidupan sehari-hari, serta jarak dua titik pada koordinat Kartesius.',
    coreConcept:
      'Pada setiap segitiga siku-siku, kuadrat panjang sisi miring (hipotenusa, tepat di depan sudut $90^\\circ$) sama dengan jumlah kuadrat kedua sisi penyikunya: $c^2 = a^2 + b^2$.',
    quickPoints: [
      'A. Konsep Pythagoras: cari sisi miring $c$ dengan MENJUMLAHKAN kuadrat ($\\sqrt{a^2+b^2}$); cari sisi penyiku dengan MENGURANGKAN ($\\sqrt{c^2-a^2}$).',
      'B. Segitiga Istimewa: sudut $45^\\circ\\text{–}45^\\circ\\text{–}90^\\circ$ berbanding $1 : 1 : \\sqrt{2}$; sudut $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$ berbanding $1 : \\sqrt{3} : 2$.',
      'C & D. Penerapan & Jarak Koordinat: $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$ digunakan untuk jarak dua titik pada peta Kartesius maupun navigasi.',
    ],
    keyFormulas: [
      {
        label: 'Teorema Pythagoras & Tripel',
        expression: 'c^2 = a^2 + b^2 \\implies c = \\sqrt{a^2 + b^2}',
        note: 'Tripel dasar: $(3,4,5)$, $(5,12,13)$, $(7,24,25)$, $(8,15,17)$ dan kelipatannya.',
      },
      {
        label: 'Rasio Segitiga Istimewa',
        expression: '45^\\circ: 1 : 1 : \\sqrt{2}, \\qquad 30^\\circ\\text{–}60^\\circ: 1 : \\sqrt{3} : 2',
        note: 'Pada $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$, sisi di depan $30^\\circ$ selalu $\\frac{1}{2}$ sisi miring.',
      },
      {
        label: 'Jarak Dua Titik Koordinat Kartesius',
        expression: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}',
        note: 'Membentuk segitiga siku-siku dengan alas $\\Delta x$ dan tinggi $\\Delta y$.',
      },
    ],
    studyTips: [
      'Cek dulu apakah dua sisi yang diketahui merupakan kelipatan tripel $(3, 4, 5)$ atau $(5, 12, 13)$—sering kali jawabannya langsung ketemu dalam 3 detik!',
      'Pada segitiga sudut $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$, pasangannya selalu: terpendek ($1$, depan $30^\\circ$), sedang ($\\sqrt{3}$, depan $60^\\circ$), terpanjang ($2$, depan $90^\\circ$).',
    ],
    basicConcepts: [
      {
        title: 'Perpangkatan & Bentuk Akar (Bab 1)',
        level: 'dasar',
        summary: 'Menghitung kuadrat dan menyederhanakan hasil akar tak bulat seperti $\\sqrt{520} = 2\\sqrt{130}$.',
        linkedTopicId: 'mtk-viii-1-pangkat-akar',
      },
    ],
    advancedConcepts: [
      {
        title: 'Bangun Ruang & Garis Pelukis Kerucut (Kelas IX)',
        level: 'lanjutan',
        summary: 'Menghitung diagonal ruang kubus/balok serta garis pelukis kerucut $s = \\sqrt{r^2 + t^2}$.',
        linkedTopicId: 'mtk-ix-2-bangun-ruang',
      },
      {
        title: 'Perpindahan Vektor Dua Dimensi (IPA Fisika)',
        level: 'lanjutan',
        summary: 'Menghitung resultan perpindahan gerak yang berbelok tegak lurus $90^\\circ$.',
        linkedTopicId: 'fis-smp-2-gerak-newton',
      },
    ],
    simulationId: 'trigo_wave',
    questions: [
      {
        id: 'viii-m2-1',
        topicId: 'mtk-viii-2-pythagoras',
        subject: 'matematika',
        subtopic: 'Konsep Teorema Pythagoras',
        difficulty: 'dasar',
        isTka: false,
        question: 'Sebuah tangga sepanjang $13\\text{ m}$ disandarkan ke dinding vertikal. Jika jarak ujung bawah tangga ke dinding adalah $5\\text{ m}$, tinggi dinding yang dicapai ujung atas tangga adalah...',
        formula: 't = \\sqrt{c^2 - a^2}',
        options: ['$12\\text{ m}$', '$8\\text{ m}$', '$14\\text{ m}$', '$10\\text{ m}$'],
        correctIndex: 0,
        explanation:
          'Tangga sebagai sisi miring $c = 13\\text{ m}$ dan jarak mendatar $a = 5\\text{ m}$. Tinggi dinding $t = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\text{ m}$ (Tripel $5, 12, 13$).',
        conceptTip:
          'Panjang tangga yang bersandar selalu merupakan sisi miring ($c$) segitiga siku-siku.',
        relatedBasic: 'Bilangan kuadrat dan akar.',
        relatedAdvanced: 'Sudut elevasi trigonometri.',
      },
      {
        id: 'viii-m2-2',
        topicId: 'mtk-viii-2-pythagoras',
        subject: 'matematika',
        subtopic: 'Segitiga Istimewa 30°-60°-90°',
        difficulty: 'menengah',
        isTka: false,
        question: 'Pada segitiga $ABC$ siku-siku di $B$, diketahui besar $\\angle A = 30^\\circ$ dan panjang sisi miring $AC = 16\\text{ cm}$. Panjang sisi $BC$ dan $AB$ berturut-turut adalah...',
        formula: 'BC : AB : AC = 1 : \\sqrt{3} : 2',
        options: [
          '$8\\sqrt{3}\\text{ cm}$ dan $8\\text{ cm}$',
          '$8\\text{ cm}$ dan $8\\sqrt{3}\\text{ cm}$',
          '$8\\text{ cm}$ dan $8\\sqrt{2}\\text{ cm}$',
          '$4\\text{ cm}$ dan $12\\text{ cm}$',
        ],
        correctIndex: 1,
        explanation:
          'Sisi $BC$ berada di depan $\\angle A = 30^\\circ$, sehingga $BC = \\frac{1}{2} \\times AC = \\frac{1}{2} \\times 16 = 8\\text{ cm}$. Sisi $AB$ di depan $60^\\circ$ bernilai $8\\sqrt{3}\\text{ cm}$.',
        conceptTip:
          'Di depan sudut $30^\\circ$ selalu setengahnya sisi miring; sisi siku-siku satunya tinggal dikalikan $\\sqrt{3}$!',
        relatedBasic: 'Perkalian bilangan bentuk akar.',
        relatedAdvanced: 'Nilai sinus dan kosinus sudut $30^\\circ$ dan $60^\\circ$.',
      },
      {
        id: 'viii-m2-3',
        topicId: 'mtk-viii-2-pythagoras',
        subject: 'matematika',
        subtopic: 'Jarak Dua Titik Koordinat Kartesius',
        difficulty: 'menengah',
        isTka: false,
        question: 'Jarak antara titik $A(2, 1)$ dan titik $B(8, 9)$ pada bidang koordinat Kartesius adalah...',
        formula: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}',
        options: ['$10\\text{ satuan}$', '$14\\text{ satuan}$', '$8\\text{ satuan}$', '$12\\text{ satuan}$'],
        correctIndex: 0,
        explanation:
          'Selisih $x$: $\\Delta x = 8 - 2 = 6$. Selisih $y$: $\\Delta y = 9 - 1 = 8$. Jarak $AB = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ satuan}$.',
        conceptTip:
          '$(6, 8, 10)$ adalah kelipatan $2$ dari tripel dasar $(3, 4, 5)$!',
        relatedBasic: 'Membaca koordinat $(x, y)$.',
        relatedAdvanced: 'Persamaan lingkaran pada geometri analitik.',
      },
      {
        id: 'viii-m2-4',
        topicId: 'mtk-viii-2-pythagoras',
        subject: 'matematika',
        subtopic: 'TKA: Penerapan Pythagoras pada Navigasi',
        difficulty: 'menengah',
        isTka: true,
        question: '[Soal TKA] Sebuah kapal berlayar dari pelabuhan $P$ ke arah Utara sejauh $24\\text{ km}$, lalu berbelok ke Timur sejauh $18\\text{ km}$, kemudian berbelok ke Selatan sejauh $10\\text{ km}$ hingga berhenti di titik $Q$. Jarak terpendek pelabuhan $P$ ke titik $Q$ adalah...',
        formula: 'PQ = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}',
        options: ['$2\\sqrt{130}\\text{ km}$', '$52\\text{ km}$', '$22\\text{ km}$', '$30\\text{ km}$'],
        correctIndex: 0,
        explanation:
          'Perpindahan arah Utara–Selatan: $24 - 10 = 14\\text{ km}$ ke Utara, sedangkan Timur–Barat $= 18\\text{ km}$ ke Timur. Jarak terpendek $PQ = \\sqrt{14^2 + 18^2} = \\sqrt{196 + 324} = \\sqrt{520} = \\sqrt{4 \\times 130} = 2\\sqrt{130}\\text{ km}$.',
        conceptTip:
          'Gabungkan dulu perpindahan yang berlawanan arah (Utara–Selatan) sebelum memakai rumus Pythagoras.',
        relatedBasic: 'Menyederhanakan bentuk akar.',
        relatedAdvanced: 'Resultan perpindahan vektor pada IPA Fisika.',
      },
      {
        id: 'viii-m2-5',
        topicId: 'mtk-viii-2-pythagoras',
        subject: 'matematika',
        subtopic: 'TKA: Segitiga Istimewa 45° & Luas Persegi',
        difficulty: 'lanjutan',
        isTka: true,
        question: '[Soal TKA] Sebuah taman berbentuk persegi memiliki jalan setapak diagonal sepanjang $10\\sqrt{2}\\text{ meter}$. Luas taman persegi tersebut adalah...',
        formula: '\\text{Diagonal persegi} = s\\sqrt{2}',
        options: ['$200\\text{ m}^2$', '$50\\text{ m}^2$', '$100\\text{ m}^2$', '$141{,}4\\text{ m}^2$'],
        correctIndex: 2,
        explanation:
          'Diagonal persegi membagi persegi menjadi dua segitiga siku-siku $45^\\circ\\text{–}45^\\circ\\text{–}90^\\circ$ dengan perbandingan sisi $1 : 1 : \\sqrt{2}$. Karena diagonal $s\\sqrt{2} = 10\\sqrt{2}$, maka sisi $s = 10\\text{ m}$. Luas persegi $= 10 \\times 10 = 100\\text{ m}^2$.',
        conceptTip:
          'Jangan terkecoh mengkuadratkan $10\\sqrt{2}$ langsung tanpa membaginya $2$: luas persegi dari diagonal $d$ adalah $L = \\frac{d^2}{2} = \\frac{200}{2} = 100\\text{ m}^2$!',
        relatedBasic: 'Luas persegi dari jenjang SD.',
        relatedAdvanced: 'Diagonal bidang dan diagonal ruang kubus di Kelas IX.',
      },
    ],
  },

  {
    id: 'mtk-viii-3-plsv-ptlsv',
    order: 4,
    grade: 'Kelas VII',
    semester: 'Ganjil',
    subject: 'matematika',
    title: 'Persamaan & Pertidaksamaan Linear Satu Variabel',
    gradeRange: 'Kelas VII · Sem Ganjil',
    estimatedMinutes: 14,
    summary:
      'Membedakan kalimat tertutup dan kalimat terbuka, menyelesaikan Persamaan Linear Satu Variabel (PLSV) dan Pertidaksamaan Linear Satu Variabel (PtLSV), serta menerapkannya pada soal cerita sehari-hari.',
    coreConcept:
      'Kalimat terbuka memuat variabel yang nilai kebenarannya belum pasti. PLSV menjaga kesetaraan dua ruas dengan tanda $=$, sedangkan PtLSV menggunakan tanda $<, >, \\le, \\ge$ dengan satu aturan kritis: tanda pertidaksamaan berbalik saat dikali atau dibagi bilangan negatif.',
    quickPoints: [
      'A. Kalimat Tertutup vs Terbuka: kalimat tertutup sudah jelas Benar/Salah-nya (tanpa peubah); kalimat terbuka masih memuat variabel ($x, y$).',
      'B. PLSV: kumpulkan suku bervariabel di satu ruas dan konstanta di ruas lain ($ax + b = c \\implies x = \\frac{c-b}{a}$).',
      'C & D. PtLSV & Penerapan: terjemahkan frasa "tidak lebih dari" ($\\le$) dan "minimal/paling sedikit" ($\\ge$); balik tanda jika dibagi negatif!',
    ],
    keyFormulas: [
      {
        label: 'Penyelesaian PLSV',
        expression: 'ax + b = cx + d \\implies (a - c)x = d - b',
        note: 'Pastikan sifat distributif $k(px + q) = kpx + kq$ diterapkan teliti sebelum memindahkan suku.',
      },
      {
        label: 'Aturan Balik Tanda PtLSV',
        expression: '-ax \\le b \\implies x \\ge -\\frac{b}{a} \\quad (a > 0)',
        note: 'Hanya membagi/mengali bilangan NEGATIF yang membalik arah tanda pertidaksamaan.',
      },
      {
        label: 'Kata Kunci Pemodelan Soal Cerita',
        expression: '\\text{"maksimal / tidak lebih"} \\to \\le, \\qquad \\text{"minimal / sekurang-kurangnya"} \\to \\ge',
        note: 'Uji solusi kembali ke kondisi nyata (panjang sisi harus positif).',
      },
    ],
    studyTips: [
      'Saat memindahkan suku melintasi tanda $=$, ubah tandanya ($+$ menjadi $-$, $-$ menjadi $+$).',
      'Selalu baca ulang pertanyaan akhir soal PLSV: sering kali soal menanyakan $x + 3$, $2x$, atau selisih bilangan terbesar dan terkecil.',
    ],
    basicConcepts: [
      {
        title: 'Bentuk Aljabar & Operasi Aljabar',
        level: 'dasar',
        summary: 'Pengelompokan suku sejenis dan sifat distributif sangat menentukan ketelitian PLSV.',
        linkedTopicId: 'mtk-vii-aljabar',
      },
      {
        title: 'Keliling & Luas Bangun Datar (SD)',
        level: 'dasar',
        summary: 'Dipakai saat sisi persegi panjang dinyatakan sebagai $(3x+2)$ dan $(2x-1)$.',
        linkedTopicId: 'mtk-sd-0-dasar',
      },
    ],
    advancedConcepts: [
      {
        title: 'Sistem Persamaan Linear Dua Variabel (Kelas VIII)',
        level: 'lanjutan',
        summary: 'Menggabungkan dua persamaan bervariabel $x$ dan $y$ sekaligus.',
        linkedTopicId: 'mtk-ix-1-spldv',
      },
    ],
    simulationId: 'parabola',
    questions: [
      {
        id: 'viii-m3-1',
        topicId: 'mtk-viii-3-plsv-ptlsv',
        subject: 'matematika',
        subtopic: 'Kalimat Tertutup dan Terbuka',
        difficulty: 'dasar',
        isTka: false,
        question: 'Dari pernyataan-pernyataan berikut, manakah yang merupakan kalimat terbuka?',
        formula: '\\text{Kalimat terbuka memuat variabel yang belum diketahui nilainya}',
        options: [
          '$3 + 7 = 10$',
          '$2x + 5 = 17$',
          'Bilangan prima genap hanya angka $2$',
          'Jumlah sudut dalam segitiga adalah $180^\\circ$',
        ],
        correctIndex: 1,
        explanation:
          'Kalimat "$2x + 5 = 17$" masih memuat variabel $x$ sehingga belum dapat dipastikan benar atau salah sebelum nilai $x$ ditentukan. Tiga pilihan lainnya adalah kalimat tertutup karena nilai kebenarannya sudah pasti benar.',
        conceptTip:
          'Kalimat tertutup $=$ sudah pasti benar atau pasti salah; kalimat terbuka $=$ masih ada huruf/variabel yang belum diisi.',
        relatedBasic: 'Mengenal lambang ketidaksamaan dan persamaan.',
        relatedAdvanced: 'Logika matematika dan himpunan penyelesaian.',
      },
      {
        id: 'viii-m3-2',
        topicId: 'mtk-viii-3-plsv-ptlsv',
        subject: 'matematika',
        subtopic: 'Persamaan Linear Satu Variabel',
        difficulty: 'dasar',
        isTka: false,
        question: 'Jika $5x - 7 = 2x + 11$, nilai dari $x + 3$ adalah...',
        formula: 'ax + b = cx + d',
        options: ['$9$', '$6$', '$12$', '$3$'],
        correctIndex: 0,
        explanation:
          'Pindahkan $2x$ ke kiri dan $-7$ ke kanan: $5x - 2x = 11 + 7 \\Rightarrow 3x = 18 \\Rightarrow x = 6$. Yang ditanyakan adalah $x + 3 = 6 + 3 = 9$.',
        conceptTip:
          'Selalu baca pertanyaan akhir setelah menemukan nilai $x$!',
        relatedBasic: 'Aturan pindah ruas persamaan.',
        relatedAdvanced: 'Metode substitusi pada SPLDV.',
      },
      {
        id: 'viii-m3-3',
        topicId: 'mtk-viii-3-plsv-ptlsv',
        subject: 'matematika',
        subtopic: 'Pertidaksamaan Linear Satu Variabel',
        difficulty: 'menengah',
        isTka: false,
        question: 'Penyelesaian dari pertidaksamaan $4 - 3x \\le 19$ adalah...',
        formula: '-ax \\le b \\implies x \\ge -\\frac{b}{a}',
        options: ['$x \\ge -5$', '$x \\le -5$', '$x \\ge 5$', '$x \\le 5$'],
        correctIndex: 0,
        explanation:
          'Kurangi kedua ruas dengan $4$: $-3x \\le 19 - 4 \\Rightarrow -3x \\le 15$. Bagi kedua ruas dengan $-3$ (karena dibagi negatif, tanda $\\le$ dibalik menjadi $\\ge$): $x \\ge -5$.',
        conceptTip:
          'Tanda pertidaksamaan HANYA dibalik jika dikali atau dibagi bilangan negatif.',
        relatedBasic: 'Garis bilangan bulat.',
        relatedAdvanced: 'Pertidaksamaan kuadrat di jenjang SMA.',
      },
      {
        id: 'viii-m3-4',
        topicId: 'mtk-viii-3-plsv-ptlsv',
        subject: 'matematika',
        subtopic: 'TKA: Penerapan PtLSV pada Keliling',
        difficulty: 'menengah',
        isTka: true,
        question: '[Soal TKA] Sebuah kebun berbentuk persegi panjang memiliki panjang $(3x + 2)\\text{ m}$ dan lebar $(2x - 1)\\text{ m}$. Jika keliling kebun tidak lebih dari $52\\text{ m}$, batas nilai $x$ yang memenuhi adalah...',
        formula: 'K = 2(p + l) \\le 52',
        options: ['$x \\le 5$', '$x \\le 10$', '$x \\le 4$', '$x \\le 6$'],
        correctIndex: 0,
        explanation:
          'Keliling $= 2((3x + 2) + (2x - 1)) = 2(5x + 1) = 10x + 2$. Frasa "tidak lebih dari $52$" berarti $\\le 52$: $10x + 2 \\le 52 \\Rightarrow 10x \\le 50 \\Rightarrow x \\le 5$. (Catatan ketelitian: panjang sisi kebun juga harus bernilai positif, yaitu $2x - 1 > 0 \\Rightarrow x > \\frac{1}{2}$, sehingga batas atas yang tepat adalah $x \\le 5$ dengan interval lengkap $\\frac{1}{2} < x \\le 5$.)',
        conceptTip:
          'Terjemahkan kalimat TKA dengan tepat: "tidak lebih dari" $= \\le$, "paling sedikit" $= \\ge$.',
        relatedBasic: 'Keliling persegi panjang dari jenjang SD.',
        relatedAdvanced: 'Program linear dua variabel.',
      },
      {
        id: 'viii-m3-5',
        topicId: 'mtk-viii-3-plsv-ptlsv',
        subject: 'matematika',
        subtopic: 'TKA: Penerapan PLSV Bilangan Berurutan',
        difficulty: 'lanjutan',
        isTka: true,
        question: '[Soal TKA] Jumlah tiga bilangan genap berurutan adalah $96$. Selisih antara bilangan terbesar dan terkecilnya adalah...',
        formula: 'x + (x + 2) + (x + 4) = 96',
        options: ['$4$', '$6$', '$2$', '$30$'],
        correctIndex: 0,
        explanation:
          'Tiga bilangan genap berurutan berselisih $2$: misalkan $x, x+2, x+4$. Maka $3x + 6 = 96 \\Rightarrow 3x = 90 \\Rightarrow x = 30$. Ketiga bilangan adalah $30, 32, 34$. Selisih terbesar dan terkecil $= 34 - 30 = 4$.',
        conceptTip:
          'Untuk tiga bilangan berurutan berjarak sama, bilangan tengahnya selalu $\\frac{\\text{Jumlah}}{3} = \\frac{96}{3} = 32$!',
        relatedBasic: 'Pola bilangan genap dan ganjil.',
        relatedAdvanced: 'Barisan dan deret aritmetika.',
      },
    ],
  },

  // ==================== MATEMATIKA SMP: KELAS VIII SEMESTER GANJIL (LANJUTAN) ====================
  {
    id: 'mtk-ix-1-spldv',
    order: 12,
    grade: 'Kelas VIII',
    semester: 'Ganjil',
    subject: 'matematika',
    title: 'Sistem Persamaan Linear Dua Variabel (SPLDV)',
    gradeRange: 'Kelas VIII · Sem Ganjil',
    estimatedMinutes: 16,
    summary:
      'Memahami Persamaan Linear Dua Variabel (PLDV) serta menyelesaikan Sistem Persamaan Linear Dua Variabel (SPLDV) menggunakan metode grafik, substitusi, dan eliminasi pada berbagai masalah kontekstual.',
    coreConcept:
      'Sebuah PLDV $ax + by = c$ memiliki tak hingga banyak pasangan solusi $(x, y)$ yang membentuk garis lurus. Ketika dua PLDV digabung menjadi SPLDV, penyelesaiannya adalah titik potong $(x, y)$ yang memenuhi kedua persamaan sekaligus.',
    quickPoints: [
      'A. Persamaan Linear Dua Variabel: berbentuk $ax + by = c$ dengan $a, b \\neq 0$ dan kedua variabel berpangkat $1$.',
      'B. Penyelesaian SPLDV: pilih eliminasi (samakan koefisien lalu kurangkan/jumlahkan) atau substitusi (ganti satu variabel ke persamaan lain), atau periksa titik potong grafiknya.',
      'Jika koefisien sudah sama namun berlawanan tanda ($+y$ dan $-y$), langsung JUMLAHKAN kedua persamaan.',
    ],
    keyFormulas: [
      {
        label: 'Bentuk Umum SPLDV',
        expression: '\\begin{cases} a_1 x + b_1 y = c_1 \\\\ a_2 x + b_2 y = c_2 \\end{cases}',
        note: 'Solusi $(x, y)$ merupakan titik potong kedua garis pada bidang Kartesius.',
      },
      {
        label: 'Gradien & Persamaan Garis',
        expression: 'm = \\frac{y_2 - y_1}{x_2 - x_1}, \\qquad y = mx + c',
        note: 'Dua garis sejajar ($m_1 = m_2$) tidak memiliki titik potong; dua garis berpotongan tepat $1$ solusi.',
      },
      {
        label: 'Strategi Gabungan (Eliminasi + Substitusi)',
        expression: '\\text{Eliminasi } y \\to \\text{Dapat } x \\to \\text{Substitusi } x \\to \\text{Dapat } y',
        note: 'Metode tercepat dan paling minim kesalahan hitung untuk soal TKA.',
      },
    ],
    studyTips: [
      'Tulis definisi variabel dengan jelas sebelum menyusun persamaan dari soal cerita, misalnya $x =$ harga 1 buku, $y =$ harga 1 pensil.',
      'Untuk soal tarif parkir/kepala-kaki atau harga kombinasi, periksa apakah jumlah atau selisih kedua persamaan langsung menjawab yang ditanyakan tanpa harus mencari $x$ dan $y$ terpisah.',
    ],
    basicConcepts: [
      {
        title: 'Persamaan Garis Lurus & Gradien',
        level: 'dasar',
        summary: 'Titik potong dua garis lurus pada metode grafik adalah penyelesaian SPLDV.',
        linkedTopicId: 'mtk-viii-garis-lurus',
      },
      {
        title: 'Persamaan Linear Satu Variabel (Kelas VII)',
        level: 'dasar',
        summary: 'Tahap substitusi SPLDV kembali menjadi penyelesaian PLSV.',
        linkedTopicId: 'mtk-viii-3-plsv-ptlsv',
      },
    ],
    advancedConcepts: [
      {
        title: 'Persamaan & Fungsi Kuadrat',
        level: 'lanjutan',
        summary: 'Mencari titik potong garis linear dengan kurva parabola kuadrat.',
        linkedTopicId: 'mtk-ix-3-fungsi-kuadrat',
      },
      {
        title: 'Grafik Gerak Lurus di IPA Fisika',
        level: 'lanjutan',
        summary: 'Memakai perpotongan dua fungsi linear untuk menentukan waktu dan lokasi dua benda berpapasan.',
        linkedTopicId: 'fis-smp-2-gerak-newton',
      },
    ],
    simulationId: 'parabola',
    questions: [
      {
        id: 'ix-m1-1',
        topicId: 'mtk-ix-1-spldv',
        subject: 'matematika',
        subtopic: 'Persamaan Linear Dua Variabel',
        difficulty: 'dasar',
        isTka: false,
        question: 'Pasangan $(x, y)$ yang merupakan salah satu penyelesaian dari persamaan linear dua variabel $2x + 3y = 18$ adalah...',
        formula: '2x + 3y = 18',
        options: ['$(3, 6)$', '$(3, 4)$', '$(4, 3)$', '$(6, 3)$'],
        correctIndex: 1,
        explanation:
          'Uji $(3, 4)$: $2(3) + 3(4) = 6 + 12 = 18$ (Benar). Untuk pilihan lain: $2(3)+3(6)=24$, $2(4)+3(3)=17$, $2(6)+3(3)=21$.',
        conceptTip:
          'Substitusikan pasangan $(x, y)$ ke persamaan; pasangan yang membuat ruas kiri sama dengan ruas kanan adalah penyelesaiannya.',
        relatedBasic: 'Substitusi nilai bilangan bulat.',
        relatedAdvanced: 'Himpunan titik pada garis lurus.',
      },
      {
        id: 'ix-m1-2',
        topicId: 'mtk-ix-1-spldv',
        subject: 'matematika',
        subtopic: 'Penyelesaian SPLDV (Eliminasi & Substitusi)',
        difficulty: 'dasar',
        isTka: false,
        question: 'Diketahui sistem persamaan $2x + y = 11$ dan $x - y = 1$. Nilai dari $x + 2y$ adalah...',
        formula: '(2x + y) + (x - y) = 11 + 1',
        options: ['$10$', '$7$', '$8$', '$11$'],
        correctIndex: 0,
        explanation:
          'Jumlahkan kedua persamaan untuk mengeliminasi $y$: $3x = 12 \\Rightarrow x = 4$. Substitusi ke $x - y = 1$: $4 - y = 1 \\Rightarrow y = 3$. Jadi $x + 2y = 4 + 2(3) = 10$.',
        conceptTip:
          'Karena koefisiennya $+y$ dan $-y$ (berlawanan tanda), langsung JUMLAHKAN kedua persamaan!',
        relatedBasic: 'PLSV satu variabel.',
        relatedAdvanced: 'Sistem persamaan linear tiga variabel di SMA.',
      },
      {
        id: 'ix-m1-3',
        topicId: 'mtk-ix-1-spldv',
        subject: 'matematika',
        subtopic: 'Penyelesaian SPLDV (Metode Grafik)',
        difficulty: 'menengah',
        isTka: false,
        question: 'Koordinat titik potong antara grafik garis $y = 2x - 1$ dan $x + y = 8$ pada bidang Kartesius adalah...',
        formula: 'x + (2x - 1) = 8',
        options: ['$(2, 3)$', '$(4, 4)$', '$(3, 5)$', '$(5, 3)$'],
        correctIndex: 2,
        explanation:
          'Substitusi $y = 2x - 1$ ke $x + y = 8$: $x + 2x - 1 = 8 \\Rightarrow 3x = 9 \\Rightarrow x = 3$. Lalu $y = 2(3) - 1 = 5$. Titik potongnya $(3, 5)$.',
        conceptTip:
          'Jika salah satu persamaan sudah berbentuk $y = \\dots$, metode substitusi jauh lebih cepat daripada menggambar tabel!',
        relatedBasic: 'Membaca koordinat titik $(x, y)$.',
        relatedAdvanced: 'Titik potong garis dan parabola.',
      },
      {
        id: 'ix-m1-4',
        topicId: 'mtk-ix-1-spldv',
        subject: 'matematika',
        subtopic: 'TKA: Aplikasi SPLDV Parkir',
        difficulty: 'menengah',
        isTka: true,
        question: '[Soal TKA] Di sebuah tempat parkir terdapat $40$ kendaraan yang terdiri atas sepeda motor (roda $2$) dan mobil (roda $4$). Jika jumlah seluruh roda kendaraan ada $110$ buah, banyaknya mobil yang terparkir adalah...',
        formula: '\\begin{cases} m + b = 40 \\\\ 2m + 4b = 110 \\end{cases}',
        options: ['$15\\text{ mobil}$', '$25\\text{ mobil}$', '$20\\text{ mobil}$', '$12\\text{ mobil}$'],
        correctIndex: 0,
        explanation:
          'Misalkan motor $= m$ dan mobil $= b$. Dari $m + b = 40 \\Rightarrow 2m + 2b = 80$. Kurangkan dari $2m + 4b = 110$: $2b = 30 \\Rightarrow b = 15\\text{ mobil}$.',
        conceptTip:
          'Trik cepat soal jumlah roda: banyak mobil $= \\frac{\\text{Total roda} - 2(\\text{Total kendaraan})}{2} = \\frac{110 - 80}{2} = 15$.',
        relatedBasic: 'Menyusun model matematika dari cerita.',
        relatedAdvanced: 'Optimasi keuntungan dengan program linear.',
      },
      {
        id: 'ix-m1-5',
        topicId: 'mtk-ix-1-spldv',
        subject: 'matematika',
        subtopic: 'TKA: Tarif Linear SPLDV',
        difficulty: 'lanjutan',
        isTka: true,
        question: '[Soal TKA] Sebuah perusahaan taksi menerapkan tarif awal tetap ditambah biaya per kilometer secara linear. Untuk jarak $4\\text{ km}$ biayanya $\\text{Rp}26.000$, dan untuk jarak $9\\text{ km}$ biayanya $\\text{Rp}46.000$. Biaya untuk perjalanan sejauh $15\\text{ km}$ adalah...',
        formula: 'f(x) = a + bx',
        options: ['$\\text{Rp}70.000$', '$\\text{Rp}66.000$', '$\\text{Rp}74.000$', '$\\text{Rp}64.000$'],
        correctIndex: 0,
        explanation:
          'Tarif per km $= \\frac{46.000 - 26.000}{9 - 4} = \\frac{20.000}{5} = \\text{Rp}4.000/\\text{km}$. Untuk $15\\text{ km}$ ($+6\\text{ km}$ dari $9\\text{ km}$): biaya $= 46.000 + 6 \\times 4.000 = \\text{Rp}70.000$.',
        conceptTip:
          'Selisih biaya dibagi selisih jarak langsung memberi tarif per km, tidak wajib menghitung tarif awalnya lebih dulu!',
        relatedBasic: 'Eliminasi antar dua persamaan linear.',
        relatedAdvanced: 'Persamaan garis lurus & gradien laju.',
      },
    ],
  },

  {
    id: 'mtk-ix-2-bangun-ruang',
    order: 20,
    grade: 'Kelas IX',
    semester: 'Genap',
    subject: 'matematika',
    title: 'Bangun Ruang Sisi Lengkung (Tabung, Kerucut & Bola)',
    gradeRange: 'Kelas IX · Sem Genap',
    estimatedMinutes: 18,
    summary:
      'Menghitung luas selimut, luas permukaan lengkap (termasuk tabung tanpa tutup dan setengah bola pejal), serta volume tabung, kerucut, bola, dan bangun ruang sisi lengkung gabungan.',
    coreConcept:
      'Bangun ruang sisi lengkung dibangun dari lingkaran sebagai alasnya: volume tabung $= \\pi r^2 t$, kerucut tepat sepertiganya ($\\frac{1}{3}\\pi r^2 t$) dengan garis pelukis $s = \\sqrt{r^2 + t^2}$, serta bola bervolume $\\frac{4}{3}\\pi r^3$ dan luas $4\\pi r^2$.',
    quickPoints: [
      'Tabung: $L_{\\text{selimut}} = 2\\pi r t$, $L_{\\text{lengkap}} = 2\\pi r(r + t)$, dan tabung tanpa tutup $L = \\pi r^2 + 2\\pi r t$.',
      'Kerucut: garis pelukis $s = \\sqrt{r^2 + t^2}$, $L_{\\text{selimut}} = \\pi r s$, dan $V = \\frac{1}{3}\\pi r^2 t$.',
      'Bola: $L_{\\text{bola}} = 4\\pi r^2$, setengah bola pejal $L = 3\\pi r^2$, dan perbandingan volume Kerucut : Bola : Tabung ($t=2r$) adalah $1 : 2 : 3$.',
    ],
    keyFormulas: [
      {
        label: 'Tabung (Silinder)',
        expression: 'L_{\\text{lengkap}} = 2\\pi r(r + t), \\qquad V_{\\text{tabung}} = \\pi r^2 t',
        note: 'Untuk tabung tanpa tutup (seperti gelas/ember), luas permukaannya hanya $1$ alas lingkaran: $\\pi r^2 + 2\\pi r t$.',
      },
      {
        label: 'Kerucut & Garis Pelukis',
        expression: 's = \\sqrt{r^2 + t^2}, \\qquad L_{\\text{kerucut}} = \\pi r(r + s), \\qquad V_{\\text{kerucut}} = \\frac{1}{3}\\pi r^2 t',
        note: 'Pakai $\\pi = \\frac{22}{7}$ bila $r$ atau $t$ kelipatan $7$.',
      },
      {
        label: 'Bola & Setengah Bola Pejal',
        expression: 'L_{\\text{bola}} = 4\\pi r^2, \\qquad L_{\\text{1/2 bola pejal}} = 3\\pi r^2, \\qquad V_{\\text{bola}} = \\frac{4}{3}\\pi r^3',
        note: 'Rasio volume Kerucut : Bola : Tabung ($t = 2r$) selalu tepat $1 : 2 : 3$.',
      },
    ],
    studyTips: [
      'Saat menghitung luas permukaan bangun ruang gabungan (misalnya tabung + kerucut atau tabung + setengah bola), bidang alas yang menempel di bagian dalam TIDAK dihitung sebagai permukaan luar.',
      'Jangan terburu-buru mengganti $\\pi$ dengan angka desimal jika pilihan jawaban memakai $\\pi$ atau jari-jari bisa disederhanakan lebih dulu.',
    ],
    basicConcepts: [
      {
        title: 'Lingkaran, Busur & Luas Juring (Kelas VIII)',
        level: 'dasar',
        summary: 'Alas tabung dan kerucut berbentuk lingkaran, dan selimut kerucut berasal dari juring lingkaran.',
        linkedTopicId: 'mtk-viii-lingkaran',
      },
      {
        title: 'Bangun Ruang Sisi Datar (Kelas VIII)',
        level: 'dasar',
        summary: 'Pola umum volume prisma ($L_{\\text{alas}} \\times t$) dan limas ($\\frac{1}{3}L_{\\text{alas}} \\times t$) berlanjut ke tabung dan kerucut.',
        linkedTopicId: 'mtk-viii-bangun-ruang-datar',
      },
    ],
    advancedConcepts: [
      {
        title: 'Tekanan Hidrostatis & Hukum Archimedes (IPA Fisika)',
        level: 'lanjutan',
        summary: 'Volume tabung dan bola dipakai menghitung volume fluida yang dipindahkan benda.',
        linkedTopicId: 'fis-ix-tekanan-zat',
      },
    ],
    simulationId: 'trigo_wave',
    questions: [
      {
        id: 'ix-m2-1',
        topicId: 'mtk-ix-2-bangun-ruang',
        subject: 'matematika',
        subtopic: 'Volume Tabung',
        difficulty: 'dasar',
        isTka: false,
        question: 'Sebuah drum berbentuk tabung memiliki jari-jari alas $7\\text{ cm}$ dan tinggi $20\\text{ cm}$. Volume drum tersebut adalah... ($\\pi = \\frac{22}{7}$)',
        formula: 'V_{\\text{tabung}} = \\pi r^2 t',
        options: ['$880\\text{ cm}^3$', '$3.080\\text{ cm}^3$', '$1.540\\text{ cm}^3$', '$6.160\\text{ cm}^3$'],
        correctIndex: 1,
        explanation:
          '$V = \\pi r^2 t = \\frac{22}{7} \\times 7 \\times 7 \\times 20 = 154 \\times 20 = 3.080\\text{ cm}^3$.',
        conceptTip:
          'Luas lingkaran jari-jari $7$ adalah $154$—hafalkan nilai $154$ agar menghitung tabung dan kerucut jadi sangat cepat!',
        relatedBasic: 'Luas lingkaran $L = \\pi r^2$.',
        relatedAdvanced: 'Debit dan waktu pengisian tangki silinder.',
      },
      {
        id: 'ix-m2-2',
        topicId: 'mtk-ix-2-bangun-ruang',
        subject: 'matematika',
        subtopic: 'Luas Tabung Tanpa Tutup',
        difficulty: 'menengah',
        isTka: false,
        question: 'Sebuah gelas silinder tanpa tutup berjari-jari $7\\text{ cm}$ dan tinggi $10\\text{ cm}$. Luas permukaan luar gelas tersebut adalah... ($\\pi = \\frac{22}{7}$)',
        formula: 'L_{\\text{tanpa tutup}} = \\pi r^2 + 2\\pi r t',
        options: ['$594\\text{ cm}^2$', '$748\\text{ cm}^2$', '$440\\text{ cm}^2$', '$308\\text{ cm}^2$'],
        correctIndex: 0,
        explanation:
          'Karena tanpa tutup, hanya ada $1$ lingkaran alas ($\\pi r^2 = \\frac{22}{7}\\times 7^2 = 154\\text{ cm}^2$) dan selimut tabung ($2\\pi r t = 2 \\times \\frac{22}{7} \\times 7 \\times 10 = 440\\text{ cm}^2$). Total $= 154 + 440 = 594\\text{ cm}^2$.',
        conceptTip:
          'Baca baik-baik kata kunci "tanpa tutup"—jangan memakai $2\\pi r^2$!',
        relatedBasic: 'Keliling dan luas lingkaran.',
        relatedAdvanced: 'Optimasi bahan kemasan silinder.',
      },
      {
        id: 'ix-m2-3',
        topicId: 'mtk-ix-2-bangun-ruang',
        subject: 'matematika',
        subtopic: 'Luas Permukaan Setengah Bola Pejal',
        difficulty: 'menengah',
        isTka: false,
        question: 'Sebuah belahan bola padat (setengah bola pejal) memiliki jari-jari $10\\text{ cm}$. Luas seluruh permukaan benda padat tersebut dalam $\\pi$ adalah...',
        formula: 'L_{\\text{1/2 bola pejal}} = 2\\pi r^2 + \\pi r^2 = 3\\pi r^2',
        options: ['$300\\pi\\text{ cm}^2$', '$200\\pi\\text{ cm}^2$', '$400\\pi\\text{ cm}^2$', '$100\\pi\\text{ cm}^2$'],
        correctIndex: 0,
        explanation:
          'Kulit lengkung setengah bola luasnya $\\frac{1}{2}(4\\pi r^2) = 2\\pi r^2$, ditambah penampang lingkaran datar di bagian potongannya sebesar $\\pi r^2$. Total $= 3\\pi r^2 = 3\\pi(10^2) = 300\\pi\\text{ cm}^2$.',
        conceptTip:
          'Bedakan setengah bola BERONGGA ($2\\pi r^2$) dengan setengah bola PEJAL/PADAT ($3\\pi r^2$)!',
        relatedBasic: 'Luas lingkaran dan kulit bola.',
        relatedAdvanced: 'Luas permukaan bangun gabungan tabung dan setengah bola.',
      },
      {
        id: 'ix-m2-4',
        topicId: 'mtk-ix-2-bangun-ruang',
        subject: 'matematika',
        subtopic: 'TKA: Luas Permukaan Sisi Lengkung (Kerucut)',
        difficulty: 'menengah',
        isTka: true,
        question: '[Soal TKA] Sebuah kerucut padat memiliki jari-jari alas $6\\text{ cm}$ dan tinggi $8\\text{ cm}$. Luas seluruh permukaan kerucut tersebut dalam $\\pi$ adalah...',
        formula: 's = \\sqrt{r^2 + t^2}, \\quad L = \\pi r (r + s)',
        options: ['$60\\pi\\text{ cm}^2$', '$96\\pi\\text{ cm}^2$', '$48\\pi\\text{ cm}^2$', '$132\\pi\\text{ cm}^2$'],
        correctIndex: 1,
        explanation:
          'Garis pelukis $s = \\sqrt{6^2 + 8^2} = 10\\text{ cm}$. Luas permukaan lengkap $= \\text{Luas alas} + \\text{Luas selimut} = \\pi r^2 + \\pi r s = \\pi(6)(6 + 10) = 96\\pi\\text{ cm}^2$.',
        conceptTip:
          'Bedakan "luas selimut" ($\\pi r s = 60\\pi$) dengan "luas seluruh permukaan" ($\\pi r^2 + \\pi r s = 96\\pi$)!',
        relatedBasic: 'Tripel Pythagoras $(6, 8, 10)$.',
        relatedAdvanced: 'Luas permukaan bangun gabungan tabung dan kerucut.',
      },
      {
        id: 'ix-m2-5',
        topicId: 'mtk-ix-2-bangun-ruang',
        subject: 'matematika',
        subtopic: 'TKA: Volume Sisi Lengkung (Tabung & Bola)',
        difficulty: 'lanjutan',
        isTka: true,
        question: '[Soal TKA] Sebuah wadah tabung berjari-jari $r$ dan tinggi $2r$ terisi penuh air. Jika dimasukkan sebuah bola pejal berjari-jari $r$ ke dalam tabung hingga menyentuh dasar, sisa volume air yang tertinggal di dalam tabung adalah...',
        formula: 'V_{\\text{sisa}} = V_{\\text{tabung}} - V_{\\text{bola}}',
        options: ['$\\frac{2}{3}\\pi r^3$', '$\\frac{4}{3}\\pi r^3$', '$\\frac{1}{3}\\pi r^3$', '$\\pi r^3$'],
        correctIndex: 0,
        explanation:
          'Volume tabung ber-tinggi $t = 2r$ adalah $V_{\\text{tabung}} = \\pi r^2(2r) = 2\\pi r^3$. Volume bola adalah $V_{\\text{bola}} = \\frac{4}{3}\\pi r^3$. Air yang tertinggal $= 2\\pi r^3 - \\frac{4}{3}\\pi r^3 = \\frac{2}{3}\\pi r^3$.',
        conceptTip:
          'Rasio terkenal Archimedes untuk tinggi $2r$: Kerucut : Bola : Tabung $= 1 : 2 : 3$!',
        relatedBasic: 'Pengurangan pecahan sejenis.',
        relatedAdvanced: 'Hukum Archimedes tentang volume fluida yang dipindahkan.',
      },
    ],
  },

  // ==================== MATEMATIKA SMP: KELAS IX SEMESTER GANJIL ====================
  {
    id: 'mtk-ix-3-fungsi-kuadrat',
    order: 17,
    grade: 'Kelas IX',
    semester: 'Ganjil',
    subject: 'matematika',
    title: 'Eksponen Lanjutan, Pengenalan Logaritma & Fungsi Kuadrat',
    gradeRange: 'Kelas IX · Sem Ganjil',
    estimatedMinutes: 16,
    summary:
      'Memahami hubungan eksponen dan logaritma dasar ($a^c = b \\iff {}^a\\log b = c$), menentukan akar persamaan kuadrat dan diskriminan $D$, serta mengoptimalkan titik puncak grafik parabola fungsi kuadrat.',
    coreConcept:
      'Logaritma adalah kebalikan dari eksponen untuk mencari nilai pangkatnya, sedangkan fungsi kuadrat $f(x) = ax^2 + bx + c$ menghasilkan grafik parabola dengan sumbu simetri $x_p = -\\frac{b}{2a}$ dan satu titik puncak ekstrem.',
    quickPoints: [
      'Pengenalan Logaritma: $a^c = b \\iff {}^a\\log b = c$ ($a > 0, a \\neq 1, b > 0$), serta ${}^a\\log(x\\cdot y) = {}^a\\log x + {}^a\\log y$.',
      'Akar persamaan $x^2 + bx + c = 0$ dicari dengan pemfaktoran atau rumus ABC, dengan diskriminan $D = b^2 - 4ac$.',
      'Untuk soal tinggi atau luas maksimum, hitung waktu/posisi puncak $x_p = -\\frac{b}{2a}$, lalu substitusi ke $f(x_p)$.',
    ],
    keyFormulas: [
      {
        label: 'Definisi & Sifat Dasar Logaritma',
        expression: 'a^c = b \\iff {}^a\\log b = c, \\qquad {}^a\\log(xy) = {}^a\\log x + {}^a\\log y',
        note: 'Nilai ${}^a\\log 1 = 0$ dan ${}^a\\log a = 1$.',
      },
      {
        label: 'Rumus Kuadratik (ABC) & Diskriminan',
        expression: 'x_{1,2} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}, \\qquad D = b^2 - 4ac',
        note: 'Jumlah akar $x_1 + x_2 = -\\frac{b}{a}$ dan hasil kali $x_1 x_2 = \\frac{c}{a}$.',
      },
      {
        label: 'Sumbu Simetri & Titik Puncak Parabola',
        expression: 'x_p = -\\frac{b}{2a}, \\qquad y_p = f(x_p)',
        note: 'Kurva terbuka ke atas jika $a > 0$, terbuka ke bawah jika $a < 0$.',
      },
    ],
    studyTips: [
      'Coba geser koefisien $a, b, c$ di tab Simulasi (Grafik Parabola) untuk melihat pengaruh langsungnya terhadap bentuk dan posisi puncak parabola.',
      'Pada soal optimasi luas tanah dengan keliling pagar tetap, persegi selalu memberikan luas lebih besar daripada persegi panjang lainnya!',
    ],
    basicConcepts: [
      {
        title: 'Perpangkatan & Bentuk Akar (Kelas VIII)',
        level: 'dasar',
        summary: 'Dipakai saat menghitung $\\sqrt{D}$ pada rumus kuadratik.',
        linkedTopicId: 'mtk-viii-1-pangkat-akar',
      },
    ],
    advancedConcepts: [
      {
        title: 'Gerak Parabola & Kinematika (IPA Fisika)',
        level: 'lanjutan',
        summary: 'Lintasan benda yang dilempar membentuk kurva kuadrat terbuka ke bawah.',
        linkedTopicId: 'fis-smp-2-gerak-newton',
      },
    ],
    simulationId: 'parabola',
    questions: [
      {
        id: 'ix-m3-1',
        topicId: 'mtk-ix-3-fungsi-kuadrat',
        subject: 'matematika',
        subtopic: 'Pemfaktoran Persamaan Kuadrat',
        difficulty: 'dasar',
        isTka: false,
        question: 'Akar-akar penyelesaian dari persamaan kuadrat $x^2 - 7x + 12 = 0$ adalah...',
        formula: '(x - p)(x - q) = 0',
        options: ['$-3$ dan $-4$', '$3$ dan $4$', '$2$ dan $6$', '$-2$ dan $-6$'],
        correctIndex: 1,
        explanation:
          'Cari dua bilangan yang dikalikan $+12$ dan dijumlahkan $-7$, yaitu $-3$ dan $-4$. Maka $(x - 3)(x - 4) = 0 \\Rightarrow x = 3$ atau $x = 4$.',
        conceptTip:
          'Jangan lupa membalik tanda dari faktor $(x - 3) = 0$ menjadi $x = +3$!',
        relatedBasic: 'Perkalian suku dua aljabar.',
        relatedAdvanced: 'Titik potong parabola dengan sumbu-$X$.',
      },
      {
        id: 'ix-m3-2',
        topicId: 'mtk-ix-3-fungsi-kuadrat',
        subject: 'matematika',
        subtopic: 'Titik Puncak Fungsi Kuadrat',
        difficulty: 'dasar',
        isTka: false,
        question: 'Koordinat titik puncak grafik fungsi kuadrat $f(x) = x^2 - 6x + 5$ adalah...',
        formula: 'x_p = -\\frac{b}{2a}',
        options: ['$(3, -4)$', '$(-3, 32)$', '$(3, 4)$', '$(6, 5)$'],
        correctIndex: 0,
        explanation:
          '$a = 1, b = -6, c = 5$. Sumbu simetri $x_p = -\\frac{-6}{2(1)} = 3$. Nilai $y_p = f(3) = 3^2 - 6(3) + 5 = 9 - 18 + 5 = -4$. Jadi titik puncak $(3, -4)$.',
        conceptTip:
          'Substitusi balik nilai $x_p$ ke persamaan $f(x)$ adalah cara paling aman mencari $y_p$.',
        relatedBasic: 'Substitusi aljabar.',
        relatedAdvanced: 'Optimasi turunan $f\'(x) = 0$.',
      },
      {
        id: 'ix-m3-3',
        topicId: 'mtk-ix-3-fungsi-kuadrat',
        subject: 'matematika',
        subtopic: 'Pengenalan Logaritma Dasar',
        difficulty: 'menengah',
        isTka: false,
        question: 'Nilai dari ${}^2\\log 32 + {}^3\\log 27 - {}^5\\log 25$ adalah...',
        formula: 'a^c = b \\iff {}^a\\log b = c',
        options: ['$8$', '$10$', '$6$', '$4$'],
        correctIndex: 2,
        explanation:
          'Ubah menjadi bentuk pangkat: $2^5 = 32 \\Rightarrow {}^2\\log 32 = 5$, $3^3 = 27 \\Rightarrow {}^3\\log 27 = 3$, dan $5^2 = 25 \\Rightarrow {}^5\\log 25 = 2$. Jadi $5 + 3 - 2 = 6$.',
        conceptTip:
          'Membaca ${}^a\\log b$ artinya cukup tanya: "$a$ pangkat berapa yang hasilnya $b$?"',
        relatedBasic: 'Bilangan berpangkat bulat positif.',
        relatedAdvanced: 'Persamaan logaritma dan skala pH/desibel di SMA.',
      },
      {
        id: 'ix-m3-4',
        topicId: 'mtk-ix-3-fungsi-kuadrat',
        subject: 'matematika',
        subtopic: 'TKA: Tinggi Maksimum Lintasan Kuadrat',
        difficulty: 'menengah',
        isTka: true,
        question: '[Soal TKA] Tinggi sebuah roket mainan pada detik ke-$t$ dinyatakan oleh fungsi $h(t) = 24t - 4t^2$ (dalam meter). Tinggi maksimum yang dapat dicapai roket tersebut adalah...',
        formula: 't_{\\text{maks}} = -\\frac{b}{2a}',
        options: ['$36\\text{ meter}$', '$24\\text{ meter}$', '$48\\text{ meter}$', '$18\\text{ meter}$'],
        correctIndex: 0,
        explanation:
          'Dari $h(t) = -4t^2 + 24t$, diperoleh $a = -4$ dan $b = 24$. Waktu puncak $t = -\\frac{24}{2(-4)} = 3\\text{ detik}$. Substitusi $t = 3$: $h(3) = 24(3) - 4(3^2) = 72 - 36 = 36\\text{ meter}$.',
        conceptTip:
          'Cari dulu waktu $t$ saat puncak memakai $-\\frac{b}{2a}$, baru hitung tingginya.',
        relatedBasic: 'Titik ekstrem fungsi kuadrat.',
        relatedAdvanced: 'Kinematika gerak vertikal Fisika.',
      },
      {
        id: 'ix-m3-5',
        topicId: 'mtk-ix-3-fungsi-kuadrat',
        subject: 'matematika',
        subtopic: 'TKA: Optimasi Luas Maksimum Kebun',
        difficulty: 'lanjutan',
        isTka: true,
        question: '[Soal TKA] Pak Jaya memiliki pagar kawat sepanjang $40\\text{ m}$ untuk memagari sebuah kebun berbentuk persegi panjang di halaman terbuka. Luas maksimum kebun yang dapat dipagari adalah...',
        formula: 'L(x) = x(20 - x) = 20x - x^2',
        options: ['$80\\text{ m}^2$', '$100\\text{ m}^2$', '$120\\text{ m}^2$', '$96\\text{ m}^2$'],
        correctIndex: 1,
        explanation:
          'Keliling $2(p + l) = 40 \\Rightarrow p + l = 20$. Misalkan panjang $= x$, maka lebar $= 20 - x$. Luas $L(x) = 20x - x^2$ mencapai puncak pada $x_p = -\\frac{20}{2(-1)} = 10\\text{ m}$, sehingga luas maksimum $= 10 \\times 10 = 100\\text{ m}^2$.',
        conceptTip:
          'Untuk keliling persegi panjang tetap, luas terbesar selalu dicapai saat bentuknya bujur sangkar/persegi ($p = l$)!',
        relatedBasic: 'Keliling dan luas persegi panjang (SD).',
        relatedAdvanced: 'Aplikasi turunan fungsi optimasi di SMA.',
      },
    ],
  },

  {
    id: 'mtk-smp-6-statistika-peluang',
    order: 21,
    grade: 'Kelas IX',
    semester: 'Genap',
    subject: 'matematika',
    title: 'Peluang, Pemilihan Sampel & Pengayaan Statistika',
    gradeRange: 'Kelas IX · Sem Genap',
    estimatedMinutes: 15,
    summary:
      'Memahami konsep populasi dan teknik pemilihan sampel yang representatif, menghitung peluang teoretik dan frekuensi harapan, serta pengayaan rata-rata gabungan statistika.',
    coreConcept:
      'Survei yang baik memilih sampel acak dan representatif untuk mewakili seluruh populasi. Sementara itu, peluang teoretik mengukur kemungkinan suatu kejadian terjadi: $P(A) = \\frac{n(A)}{n(S)}$ dengan nilai $0 \\le P(A) \\le 1$.',
    quickPoints: [
      'Pemilihan Sampel: sampel acak (random) memberi kesempatan yang sama bagi seluruh anggota populasi sehingga hasilnya tidak bias.',
      'Peluang Teoretik: $P(A) = \\frac{n(A)}{n(S)}$ dan komplemen $P(A^c) = 1 - P(A)$; frekuensi harapan $F_h = P(A) \\times N$.',
      'Pengayaan Statistika: rata-rata gabungan $\\bar{x}_{\\text{gab}} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}$.',
    ],
    keyFormulas: [
      {
        label: 'Rata-rata Gabungan (Pengayaan)',
        expression: '\\bar{x}_{\\text{gab}} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}',
        note: 'Berguna untuk menghitung pengaruh siswa susulan atau penambahan anggota kelompok.',
      },
      {
        label: 'Peluang Teoretik & Komplemen',
        expression: 'P(A) = \\frac{n(A)}{n(S)}, \\qquad P(\\text{bukan } A) = 1 - P(A)',
        note: '$n(A)$ banyak hasil yang diharapkan, $n(S)$ total seluruh kemungkinan.',
      },
      {
        label: 'Frekuensi Harapan',
        expression: 'F_h(A) = P(A) \\times N',
        note: 'Perkiraan berapa kali kejadian $A$ muncul dalam $N$ kali percobaan.',
      },
    ],
    studyTips: [
      'Hindari sampel bias saat membaca soal survei: menanyakan hobi olahraga hanya kepada anggota klub futsal tidak mewakili seluruh siswa sekolah.',
      'Untuk soal nilai susulan yang mengubah rata-rata, langsung kalikan (Banyak data $\\times$ Rata-rata) untuk mendapatkan Jumlah Nilai sebelum dan sesudah.',
    ],
    basicConcepts: [
      {
        title: 'Statistika Pemusatan & Penyebaran (Kelas VIII)',
        level: 'dasar',
        summary: 'Mean, median, modus, jangkauan, serta kuartil data.',
        linkedTopicId: 'mtk-viii-statistika',
      },
      {
        title: 'Bilangan Rasional & Perbandingan (Kelas VII)',
        level: 'dasar',
        summary: 'Peluang selalu ditulis dalam bentuk pecahan paling sederhana atau desimal antara $0$ dan $1$.',
        linkedTopicId: 'mtk-vii-2-bilangan-rasional',
      },
    ],
    advancedConcepts: [
      {
        title: 'Kombinatorika (Permutasi & Kombinasi)',
        level: 'lanjutan',
        summary: 'Menghitung $n(A)$ dan $n(S)$ pada himpunan yang lebih besar di jenjang SMA.',
      },
    ],
    simulationId: 'trigo_wave',
    questions: [
      {
        id: 'smp-m6-1',
        topicId: 'mtk-smp-6-statistika-peluang',
        subject: 'matematika',
        subtopic: 'Pemilihan Sampel Representatif',
        difficulty: 'dasar',
        isTka: false,
        question: 'OSIS SMP Merdeka ingin mengetahui minat ekstrakurikuler seluruh siswa kelas VII, VIII, dan IX. Cara pemilihan sampel yang paling representatif (tidak bias) adalah...',
        formula: '\\text{Sampel representatif} \\implies \\text{mewakili tiap jenjang secara acak}',
        options: [
          'Memilih secara acak $20$ siswa dari setiap jenjang kelas VII, VIII, dan IX',
          'Mewawancarai hanya anggota tim basket sekolah di lapangan',
          'Mengambil responden khusus dari pengurus inti OSIS saja',
          'Bertanya hanya kepada siswa yang duduk di barisan depan satu kelas',
        ],
        correctIndex: 0,
        explanation:
          'Mengambil sampel secara acak berstrata dari ketiga jenjang (kelas VII, VIII, dan IX) memberi peluang yang adil dan mewakili keragaman seluruh populasi siswa di sekolah.',
        conceptTip:
          'Sampel dikatakan baik jika diambil acak dan tidak hanya berfokus pada kelompok minat tertentu.',
        relatedBasic: 'Pengenalan populasi dan penyajian data.',
        relatedAdvanced: 'Statistika inferensial dan margin of error.',
      },
      {
        id: 'smp-m6-2',
        topicId: 'mtk-smp-6-statistika-peluang',
        subject: 'matematika',
        subtopic: 'Peluang Dadu & Frekuensi Harapan',
        difficulty: 'dasar',
        isTka: false,
        question: 'Sebuah dadu bersisi $6$ dilempar sebanyak $120\\text{ kali}$. Frekuensi harapan munculnya mata dadu bilangan prima adalah...',
        formula: 'F_h = P(A) \\times N',
        options: ['$60\\text{ kali}$', '$40\\text{ kali}$', '$20\\text{ kali}$', '$80\\text{ kali}$'],
        correctIndex: 0,
        explanation:
          'Mata dadu prima adalah $\\{2, 3, 5\\}$ ($3$ angka dari $6$ sisi), jadi $P(\\text{prima}) = \\frac{3}{6} = \\frac{1}{2}$. Frekuensi harapan $= \\frac{1}{2} \\times 120 = 60\\text{ kali}$.',
        conceptTip:
          'Ingat: angka $1$ bukan bilangan prima! Bilangan prima pada dadu hanya $2, 3,$ dan $5$.',
        relatedBasic: 'Mengenal bilangan prima.',
        relatedAdvanced: 'Nilai harapan distribusi binomial.',
      },
      {
        id: 'smp-m6-3',
        topicId: 'mtk-smp-6-statistika-peluang',
        subject: 'matematika',
        subtopic: 'Peluang Pengambilan Bola',
        difficulty: 'menengah',
        isTka: false,
        question: 'Dalam sebuah kantong terdapat $5$ kelereng merah, $3$ kuning, dan $4$ biru. Jika diambil $1$ kelereng secara acak, peluang terambil kelereng berwarna kuning atau biru adalah...',
        formula: 'P(K \\cup B) = \\frac{n(K) + n(B)}{n(S)}',
        options: ['$\\frac{7}{12}$', '$\\frac{1}{4}$', '$\\frac{1}{3}$', '$\\frac{5}{12}$'],
        correctIndex: 0,
        explanation:
          'Total kelereng $n(S) = 5 + 3 + 4 = 12$. Banyak kuning atau biru $= 3 + 4 = 7$. Jadi peluangnya $= \\frac{7}{12}$.',
        conceptTip:
          'Kata hubung "atau" pada dua warna berbeda berarti peluangnya dijumlahkan.',
        relatedBasic: 'Penjumlahan pecahan berpenyebut sama.',
        relatedAdvanced: 'Peluang kejadian saling lepas dan tidak saling lepas.',
      },
      {
        id: 'smp-m6-4',
        topicId: 'mtk-smp-6-statistika-peluang',
        subject: 'matematika',
        subtopic: 'TKA: Rata-rata Gabungan & Susulan',
        difficulty: 'menengah',
        isTka: true,
        question: '[Soal TKA] Nilai rata-rata ulangan Matematika $18$ siswa adalah $75$. Setelah $2$ siswa mengikuti ulangan susulan dan nilainya digabungkan, rata-rata kelas naik menjadi $76$. Rata-rata nilai kedua siswa susulan tersebut adalah...',
        formula: 'n_{\\text{total}}\\bar{x}_{\\text{baru}} = n_1\\bar{x}_1 + n_2\\bar{x}_2',
        options: ['$85$', '$80$', '$82$', '$90$'],
        correctIndex: 0,
        explanation:
          'Jumlah nilai awal ($18$ siswa) $= 18 \\times 75 = 1.350$. Jumlah nilai baru ($20$ siswa) $= 20 \\times 76 = 1.520$. Selisihnya adalah jumlah nilai $2$ siswa susulan $= 1.520 - 1.350 = 170$. Rata-rata keduanya $= \\frac{170}{2} = 85$.',
        conceptTip:
          'Pada soal rata-rata susulan di TKA, selalu kalikan jumlah siswa dengan rata-rata untuk memperoleh "total poin kelas" sebelum dan sesudah.',
        relatedBasic: 'Konsep jumlah nilai $= n \\times \\bar{x}$.',
        relatedAdvanced: 'Rata-rata tertimbang.',
      },
      {
        id: 'smp-m6-5',
        topicId: 'mtk-smp-6-statistika-peluang',
        subject: 'matematika',
        subtopic: 'TKA: Peluang Dua Dadu',
        difficulty: 'lanjutan',
        isTka: true,
        question: '[Soal TKA] Dua buah dadu dilempar bersamaan satu kali. Peluang munculnya mata dadu berjumlah lebih dari $9$ adalah...',
        formula: 'P(A) = \\frac{n(A)}{36}',
        options: ['$\\frac{1}{6}$', '$\\frac{1}{9}$', '$\\frac{5}{36}$', '$\\frac{1}{12}$'],
        correctIndex: 0,
        explanation:
          'Jumlah lebih dari $9$ artinya jumlah $10, 11,$ atau $12$. Pasangannya: jumlah $10$ $\\to (4,6),(5,5),(6,4)$; jumlah $11$ $\\to (5,6),(6,5)$; jumlah $12$ $\\to (6,6)$. Total ada $6$ pasangan dari $36$ ruang sampel $\\Rightarrow P = \\frac{6}{36} = \\frac{1}{6}$.',
        conceptTip:
          'Perhatikan kata "lebih dari $9$": angka $9$ tidak ikut, jadi yang dihitung mulai dari jumlah $10, 11,$ dan $12$!',
        relatedBasic: 'Pasangan terurut ruang sampel dua dadu.',
        relatedAdvanced: 'Distribusi peluang diskrit.',
      },
    ],
  },

  // ==================== IPA SUB FISIKA SMP (KURIKULUM MERDEKA KELAS VII - IX) ====================
  {
    id: 'fis-smp-1-pengukuran-kalor',
    order: 3,
    grade: 'Kelas VII',
    semester: 'Ganjil',
    subject: 'fisika',
    title: 'Suhu, Kalor, dan Pemuaian',
    gradeRange: 'Kelas VII · Sem Ganjil',
    estimatedMinutes: 15,
    summary:
      'Mengonversi skala termometer (Celsius, Reamur, Fahrenheit, Kelvin), menghitung pemuaian panjang dan luas zat akibat perubahan suhu, serta menerapkan kalor dan Asas Black.',
    coreConcept:
      'Suhu menunjukkan derajat panas benda yang diukur termometer. Ketika benda dipanaskan, partikel bergetar lebih kuat sehingga mengalami pemuaian ($\\Delta L = L_0 \\alpha \\Delta T$) dan peningkatan energi panas (kalor) yang mengalir dari suhu tinggi ke suhu rendah.',
    quickPoints: [
      'Perbandingan skala termometer: $C : R : (F - 32) = 5 : 4 : 9$, dan Kelvin $K = C + 273$.',
      'Pemuaian panjang zat padat $\\Delta L = L_0 \\cdot \\alpha \\cdot \\Delta T$; bimetal melengkung ke arah logam berkoefisien muai $\\alpha$ lebih KECIL.',
      'Kalor menaikkan suhu memakai $Q = m \\cdot c \\cdot \\Delta T$, saat melebur/mendidih memakai $Q = m \\cdot L$, serta Asas Black $Q_{\\text{lepas}} = Q_{\\text{terima}}$.',
    ],
    keyFormulas: [
      {
        label: 'Konversi Skala Suhu',
        expression: '\\frac{C}{5} = \\frac{R}{4} = \\frac{F - 32}{9}, \\qquad K = C + 273',
        note: 'Skala SI untuk suhu adalah Kelvin ($\\text{K}$).',
      },
      {
        label: 'Pemuaian Panjang Zat Padat',
        expression: '\\Delta L = L_0 \\cdot \\alpha \\cdot \\Delta T, \\qquad L_t = L_0(1 + \\alpha \\Delta T)',
        note: 'Koefisien muai luas $\\beta = 2\\alpha$ dan koefisien muai ruang $\\gamma = 3\\alpha$.',
      },
      {
        label: 'Kalor & Asas Black',
        expression: 'Q = m \\cdot c \\cdot \\Delta T, \\qquad Q_{\\text{lepas}} = Q_{\\text{terima}}',
        note: 'Perpindahan kalor berlangsung melalui konduksi (zat padat), konveksi (aliran fluida), dan radiasi (tanpa medium).',
      },
    ],
    studyTips: [
      'Ingat pemasangan celah sambungan rel kereta api dan kabel listrik kendor: keduanya dirancang memberi ruang aman saat pemuaian di siang terik.',
      'Pada grafik pemanasan es menjadi air, bagian grafik miring berarti suhu naik ($m c \\Delta T$), sedangkan bagian grafik datar berarti sedang berubah wujud ($m L$).',
    ],
    basicConcepts: [
      {
        title: 'Zat, Wujud & Perubahannya (Kelas VII)',
        level: 'dasar',
        summary: 'Memahami partikel zat padat, cair, gas serta perubahan wujud melebur dan menguap.',
        linkedTopicId: 'fis-vii-2-zat-perubahannya',
      },
      {
        title: 'Perbandingan & Skala (Matematika VII)',
        level: 'dasar',
        summary: 'Konversi termometer menggunakan rasio perbandingan senilai $5 : 4 : 9$.',
        linkedTopicId: 'mtk-vii-3-rasio',
      },
    ],
    advancedConcepts: [
      {
        title: 'Gerak dan Gaya (Bab 4)',
        level: 'lanjutan',
        summary: 'Melanjutkan konsep energi termal ke kajian kinematika gerak dan gaya.',
        linkedTopicId: 'fis-smp-2-gerak-newton',
      },
    ],
    simulationId: 'ohm',
    questions: [
      {
        id: 'smp-f1-1',
        topicId: 'fis-smp-1-pengukuran-kalor',
        subject: 'fisika',
        subtopic: 'Pemuaian Panjang Zat Padat',
        difficulty: 'dasar',
        isTka: false,
        question: 'Sebatang rel baja memiliki panjang $10\\text{ m}$ pada suhu $20^\\circ\\text{C}$. Jika koefisien muai panjang baja $\\alpha = 1{,}2 \\times 10^{-5}/^\\circ\\text{C}$, pertambahan panjang rel tersebut saat suhu naik menjadi $70^\\circ\\text{C}$ adalah...',
        formula: '\\Delta L = L_0 \\cdot \\alpha \\cdot \\Delta T',
        options: ['$6\\text{ mm}$', '$0{,}6\\text{ mm}$', '$6\\text{ cm}$', '$1{,}2\\text{ mm}$'],
        correctIndex: 0,
        explanation:
          'Kenaikan suhu $\\Delta T = 70 - 20 = 50^\\circ\\text{C}$. Maka $\\Delta L = 10 \\times (1{,}2 \\times 10^{-5}) \\times 50 = 500 \\times 1{,}2 \\times 10^{-5} = 600 \\times 10^{-5} = 0{,}006\\text{ m} = 6\\text{ mm}$.',
        conceptTip:
          'Konversi penting: $1\\text{ m} = 1.000\\text{ mm}$, jadi $0{,}006\\text{ m} = 6\\text{ mm}$.',
        relatedBasic: 'Perkalian notasi ilmiah $10^{-5}$.',
        relatedAdvanced: 'Tegangan termal pada jembatan baja.',
      },
      {
        id: 'smp-f1-2',
        topicId: 'fis-smp-1-pengukuran-kalor',
        subject: 'fisika',
        subtopic: 'Konversi Skala Termometer',
        difficulty: 'dasar',
        isTka: false,
        question: 'Suhu udara di sebuah ruangan terukur $25^\\circ\\text{C}$. Jika dinyatakan dalam skala Fahrenheit, suhu tersebut adalah...',
        formula: 'T_F = \\frac{9}{5}T_C + 32',
        options: ['$77^\\circ\\text{F}$', '$45^\\circ\\text{F}$', '$57^\\circ\\text{F}$', '$20^\\circ\\text{F}$'],
        correctIndex: 0,
        explanation:
          '$T_F = \\frac{9}{5}(25) + 32 = 45 + 32 = 77^\\circ\\text{F}$.',
        conceptTip:
          'Dari Celcius ke Fahrenheit: kalikan $\\frac{9}{5}$ dulu, BARU tambah $32$. Dari Fahrenheit ke Celcius: kurangi $32$ dulu, BARU kali $\\frac{5}{9}$.',
        relatedBasic: 'Operasi pecahan dan urutan hitung.',
        relatedAdvanced: 'Skala mutlak Kelvin $K = C + 273$.',
      },
      {
        id: 'smp-f1-3',
        topicId: 'fis-smp-1-pengukuran-kalor',
        subject: 'fisika',
        subtopic: 'Kalor Menaikkan Suhu',
        difficulty: 'dasar',
        isTka: false,
        question: 'Air bermassa $2\\text{ kg}$ dipanaskan dari suhu $30^\\circ\\text{C}$ hingga $80^\\circ\\text{C}$. Jika kalor jenis air $4.200\\text{ J/(kg}\\cdot^\\circ\\text{C)}$, kalor yang dibutuhkan adalah...',
        formula: 'Q = m \\cdot c \\cdot \\Delta T',
        options: ['$420\\text{ kJ}$', '$84\\text{ kJ}$', '$210\\text{ kJ}$', '$672\\text{ kJ}$'],
        correctIndex: 0,
        explanation:
          '$\\Delta T = 80 - 30 = 50^\\circ\\text{C}$. Maka $Q = 2 \\times 4.200 \\times 50 = 420.000\\text{ J} = 420\\text{ kJ}$.',
        conceptTip:
          'Ubah $1.000\\text{ Joule} = 1\\text{ kJ}$ jika pilihan jawaban menggunakan kilojoule.',
        relatedBasic: 'Perkalian bilangan dan konversi $\\text{J}$ ke $\\text{kJ}$.',
        relatedAdvanced: 'Asas Black pada pencampuran dua zat bersuhu beda.',
      },
      {
        id: 'smp-f1-4',
        topicId: 'fis-smp-1-pengukuran-kalor',
        subject: 'fisika',
        subtopic: 'TKA: Kalor Perubahan Wujud (Grafik Es ke Air)',
        difficulty: 'menengah',
        isTka: true,
        question: '[Soal TKA] Es bermassa $500\\text{ gram}$ bersuhu $-4^\\circ\\text{C}$ dipanaskan hingga semuanya melebur menjadi air bersuhu $0^\\circ\\text{C}$. Jika $c_{\\text{es}} = 2.100\\text{ J/(kg}\\cdot^\\circ\\text{C)}$ dan kalor lebur es $L = 336.000\\text{ J/kg}$, total kalor yang diperlukan adalah...',
        formula: 'Q_{\\text{total}} = m c_{\\text{es}} \\Delta T + m L',
        options: ['$172{,}2\\text{ kJ}$', '$168\\text{ kJ}$', '$176{,}4\\text{ kJ}$', '$42\\text{ kJ}$'],
        correctIndex: 0,
        explanation:
          'Ubah massa ke kg: $m = 0{,}5\\text{ kg}$. Tahap naik suhu es $-4^\\circ\\text{C} \\to 0^\\circ\\text{C}$: $Q_1 = 0{,}5 \\times 2.100 \\times 4 = 4.200\\text{ J}$. Tahap melebur di $0^\\circ\\text{C}$: $Q_2 = 0{,}5 \\times 336.000 = 168.000\\text{ J}$. Total $Q = 4.200 + 168.000 = 172.200\\text{ J} = 172{,}2\\text{ kJ}$.',
        conceptTip:
          'Jangan lupa: saat wujud masih es di bawah $0^\\circ\\text{C}$, pakai $c_{\\text{es}}$ ($2.100$), bukan $c_{\\text{air}}$ ($4.200$)!',
        relatedBasic: 'Konversi gram ke kilogram.',
        relatedAdvanced: 'Diagram fase dan Asas Black campuran es–air.',
      },
      {
        id: 'smp-f1-5',
        topicId: 'fis-smp-1-pengukuran-kalor',
        subject: 'fisika',
        subtopic: 'TKA: Asas Black Pencampuran Air',
        difficulty: 'lanjutan',
        isTka: true,
        question: '[Soal TKA] Air panas bermassa $2\\text{ kg}$ bersuhu $80^\\circ\\text{C}$ dicampur dengan $3\\text{ kg}$ air dingin bersuhu $30^\\circ\\text{C}$ dalam wadah terisolasi. Suhu akhir campuran tersebut adalah...',
        formula: 'Q_{\\text{lepas}} = Q_{\\text{terima}} \\implies m_1(T_1 - T_c) = m_2(T_c - T_2)',
        options: ['$50^\\circ\\text{C}$', '$55^\\circ\\text{C}$', '$45^\\circ\\text{C}$', '$60^\\circ\\text{C}$'],
        correctIndex: 0,
        explanation:
          'Karena kedua zat sama-sama air ($c$ sama sehingga saling meniadakan): $2(80 - T_c) = 3(T_c - 30) \\Rightarrow 160 - 2T_c = 3T_c - 90 \\Rightarrow 250 = 5T_c \\Rightarrow T_c = 50^\\circ\\text{C}$.',
        conceptTip:
          'Jika mencampurkan zat yang sama (misal air dengan air), kalor jenis $c$ tidak perlu dimasukkan karena langsung tercoret di kedua ruas!',
        relatedBasic: 'Persamaan linear satu variabel.',
        relatedAdvanced: 'Kalor lebur es dalam campuran es dan air.',
      },
    ],
  },

  {
    id: 'fis-smp-2-gerak-newton',
    order: 4,
    grade: 'Kelas VII',
    semester: 'Genap',
    subject: 'fisika',
    title: 'Gerak Lurus & Hukum Newton',
    gradeRange: 'Kelas VII · Sem Genap',
    estimatedMinutes: 15,
    summary:
      'Membedakan jarak dan perpindahan, kelajuan rata-rata, gerak lurus beraturan (GLB), percepatan (GLBB), serta Hukum I, II, dan III Newton.',
    coreConcept:
      'Benda dikatakan bergerak jika posisinya berubah terhadap titik acuan. Gaya yang bekerja pada benda dapat mengubah kecepatan maupun arah geraknya sesuai Hukum II Newton: $a = \\frac{\\sum F}{m}$.',
    quickPoints: [
      'Jarak adalah total lintasan yang ditempuh (selalu dijumlahkan), sedangkan Perpindahan adalah jarak lurus dari posisi awal ke akhir.',
      'Hukum I Newton (Inersia): jika $\\sum F = 0$, benda diam tetap diam dan benda bergerak terus melaju konstan.',
      'Hukum II Newton: makin besar gaya $\\sum F$, makin besar percepatan; makin besar massa $m$, makin kecil percepatan.',
    ],
    keyFormulas: [
      {
        label: 'Kelajuan & Percepatan',
        expression: 'v = \\frac{s}{t}, \\qquad a = \\frac{v_t - v_0}{t}',
        note: 'Konversi cepat: $36\\text{ km/jam} = 10\\text{ m/s}$.',
      },
      {
        label: 'Hukum II Newton',
        expression: '\\sum F = m \\cdot a \\implies a = \\frac{\\sum F}{m}',
        note: 'Gaya searah dijumlahkan, gaya berlawanan arah dikurangkan.',
      },
      {
        label: 'Gaya Berat',
        expression: 'w = m \\cdot g',
        note: 'Di permukaan Bumi umumnya $g = 10\\text{ m/s}^2$.',
      },
    ],
    studyTips: [
      'Gunakan faktor $3{,}6$ untuk mengubah kelajuan: dari $\\text{km/jam}$ ke $\\text{m/s}$ dibagi $3{,}6$ (misal $72\\text{ km/jam} = 20\\text{ m/s}$).',
      'Untuk soal gaya lebih dari dua arah, jumlahkan dulu seluruh gaya ke kanan lalu kurangi dengan seluruh gaya ke kiri untuk memperoleh $\\sum F$.',
    ],
    basicConcepts: [
      {
        title: 'Gradien Garis & Pythagoras',
        level: 'dasar',
        summary: 'Perpindahan berbelok $90^\\circ$ dihitung memakai Pythagoras.',
        linkedTopicId: 'mtk-viii-2-pythagoras',
      },
    ],
    advancedConcepts: [
      {
        title: 'Usaha, Energi & Pesawat Sederhana',
        level: 'lanjutan',
        summary: 'Gaya yang memindahkan benda sejauh $s$ melakukan usaha $W = F \\cdot s$.',
        linkedTopicId: 'fis-smp-3-usaha-pesawat',
      },
    ],
    simulationId: 'projectile',
    questions: [
      {
        id: 'smp-f2-1',
        topicId: 'fis-smp-2-gerak-newton',
        subject: 'fisika',
        subtopic: 'Jarak vs Perpindahan',
        difficulty: 'dasar',
        isTka: false,
        question: 'Seorang siswa berjalan ke Timur sejauh $8\\text{ m}$, lalu berbelok ke Utara sejauh $6\\text{ m}$. Jarak dan perpindahan yang ditempuh siswa berturut-turut adalah...',
        formula: '\\text{Perpindahan} = \\sqrt{x^2 + y^2}',
        options: ['$14\\text{ m}$ dan $10\\text{ m}$', '$10\\text{ m}$ dan $14\\text{ m}$', '$14\\text{ m}$ dan $2\\text{ m}$', '$14\\text{ m}$ dan $14\\text{ m}$'],
        correctIndex: 0,
        explanation:
          'Jarak $=$ total lintasan $= 8 + 6 = 14\\text{ m}$. Perpindahan $=$ garis lurus awal ke akhir $= \\sqrt{8^2 + 6^2} = \\sqrt{64 + 36} = 10\\text{ m}$.',
        conceptTip:
          'Jarak tidak peduli arah (selalu dijumlah); perpindahan hanya peduli posisi awal dan posisi akhir.',
        relatedBasic: 'Tripel Pythagoras $(6, 8, 10)$.',
        relatedAdvanced: 'Vektor posisi dua dimensi.',
      },
      {
        id: 'smp-f2-2',
        topicId: 'fis-smp-2-gerak-newton',
        subject: 'fisika',
        subtopic: 'GLB & Konversi Kecepatan',
        difficulty: 'dasar',
        isTka: false,
        question: 'Sebuah sepeda motor melaju dengan kecepatan tetap $72\\text{ km/jam}$. Jarak yang ditempuh motor tersebut dalam waktu $25\\text{ detik}$ adalah...',
        formula: 's = v \\cdot t',
        options: ['$500\\text{ m}$', '$1.800\\text{ m}$', '$250\\text{ m}$', '$400\\text{ m}$'],
        correctIndex: 0,
        explanation:
          'Ubah kecepatan ke $\\text{m/s}$: $v = \\frac{72}{3{,}6} = 20\\text{ m/s}$. Maka jarak $s = v \\cdot t = 20 \\times 25 = 500\\text{ m}$.',
        conceptTip:
          'Patokan hafalan cepat: $36\\text{ km/jam} = 10\\text{ m/s}$, $72\\text{ km/jam} = 20\\text{ m/s}$, $108\\text{ km/jam} = 30\\text{ m/s}$.',
        relatedBasic: 'Perbandingan senilai.',
        relatedAdvanced: 'Gerak lurus berubah beraturan (GLBB).',
      },
      {
        id: 'smp-f2-3',
        topicId: 'fis-smp-2-gerak-newton',
        subject: 'fisika',
        subtopic: 'Hukum II Newton',
        difficulty: 'dasar',
        isTka: false,
        question: 'Sebuah peti bermassa $10\\text{ kg}$ ditarik ke kanan dengan dua gaya masing-masing $35\\text{ N}$ dan $15\\text{ N}$, sementara gaya gesek ke kiri sebesar $20\\text{ N}$. Percepatan gerak peti adalah...',
        formula: 'a = \\frac{\\sum F}{m}',
        options: ['$3\\text{ m/s}^2$ ke kanan', '$5\\text{ m/s}^2$ ke kanan', '$7\\text{ m/s}^2$ ke kanan', '$2\\text{ m/s}^2$ ke kiri'],
        correctIndex: 0,
        explanation:
          'Resultan gaya $\\sum F = (35 + 15) - 20 = 30\\text{ N}$ ke kanan. Maka $a = \\frac{30}{10} = 3\\text{ m/s}^2$ ke kanan.',
        conceptTip:
          'Gaya yang searah dijumlahkan terlebih dahulu sebelum dikurangi gaya yang berlawanan.',
        relatedBasic: 'Operasi hitung bilangan.',
        relatedAdvanced: 'Dinamika benda pada bidang miring.',
      },
      {
        id: 'smp-f2-4',
        topicId: 'fis-smp-2-gerak-newton',
        subject: 'fisika',
        subtopic: 'TKA: Kelajuan Rata-Rata Dua Tahap',
        difficulty: 'menengah',
        isTka: true,
        question: '[Soal TKA] Budi bersepeda menempuh $300\\text{ m}$ pertama dalam waktu $40\\text{ detik}$, lalu beristirahat $10\\text{ detik}$, kemudian melanjutkan perjalanan sejauh $450\\text{ m}$ dalam waktu $50\\text{ detik}$. Kelajuan rata-rata perjalanan Budi seluruhnya adalah...',
        formula: '\\bar{v} = \\frac{s_{\\text{total}}}{t_{\\text{total}}}',
        options: ['$7{,}5\\text{ m/s}$', '$8{,}3\\text{ m/s}$', '$9{,}0\\text{ m/s}$', '$15\\text{ m/s}$'],
        correctIndex: 0,
        explanation:
          'Total jarak $= 300 + 450 = 750\\text{ m}$. Total waktu termasuk waktu istirahat $= 40 + 10 + 50 = 100\\text{ detik}$. Maka kelajuan rata-rata $= \\frac{750}{100} = 7{,}5\\text{ m/s}$.',
        conceptTip:
          'Jebakan khas soal TKA: waktu istirahat tetap dihitung dalam total waktu perjalanan!',
        relatedBasic: 'Rata-rata perbandingan jarak dan waktu.',
        relatedAdvanced: 'Kecepatan sesaat pada kurva turunan.',
      },
      {
        id: 'smp-f2-5',
        topicId: 'fis-smp-2-gerak-newton',
        subject: 'fisika',
        subtopic: 'TKA: Analisis Gaya & Massa',
        difficulty: 'lanjutan',
        isTka: true,
        question: '[Soal TKA] Sebuah troli bermassa $4\\text{ kg}$ didorong gaya konstan $F$ sehingga bergerak dengan percepatan $3\\text{ m/s}^2$. Jika di atas troli diletakkan beban tambahan $2\\text{ kg}$ dan gaya dorong tetap sama, percepatan troli sekarang menjadi...',
        formula: 'F = m_1 a_1 = m_2 a_2',
        options: ['$2\\text{ m/s}^2$', '$1{,}5\\text{ m/s}^2$', '$4{,}5\\text{ m/s}^2$', '$6\\text{ m/s}^2$'],
        correctIndex: 0,
        explanation:
          'Gaya dorong tetap: $F = m_1 a_1 = 4 \\times 3 = 12\\text{ N}$. Massa total baru $m_2 = 4 + 2 = 6\\text{ kg}$. Maka percepatan baru $a_2 = \\frac{F}{m_2} = \\frac{12}{6} = 2\\text{ m/s}^2$.',
        conceptTip:
          'Karena gaya $F$ tetap, massa dan percepatan berbanding terbalik ($m_1 a_1 = m_2 a_2$).',
        relatedBasic: 'Perbandingan berbalik nilai.',
        relatedAdvanced: 'Hukum II Newton pada sistem katrol.',
      },
    ],
  },

  {
    id: 'fis-smp-3-usaha-pesawat',
    order: 6,
    grade: 'Kelas VIII',
    semester: 'Ganjil',
    subject: 'fisika',
    title: 'Usaha, Energi & Pesawat Sederhana',
    gradeRange: 'Kelas VIII · Sem Ganjil',
    estimatedMinutes: 15,
    summary:
      'Menghitung usaha, daya, energi potensial dan kinetik, serta memahami keuntungan mekanis pada tuas, katrol, dan bidang miring.',
    coreConcept:
      'Usaha terjadi apabila gaya berhasil menggerakkan benda sejauh $s$ ($W = F \\cdot s$). Pesawat sederhana seperti tuas, katrol, dan bidang miring tidak mengurangi total usaha, tetapi memperkecil gaya kuasa yang perlu kita keluarkan.',
    quickPoints: [
      'Jika benda tidak berpindah ($s = 0$), usaha Fisika bernilai NOL walaupun kita mendorong sangat keras.',
      'Pada Tuas (Pengungkit): makin panjang lengan kuasa $l_k$, makin ringan gaya $F$ yang dibutuhkan ($w \\cdot l_b = F \\cdot l_k$).',
      'Keuntungan Mekanis Katrol Tetap $= 1$, Katrol Bebas $= 2$, dan Katrol Majemuk $=$ jumlah tali penahan beban.',
    ],
    keyFormulas: [
      {
        label: 'Usaha & Daya',
        expression: 'W = F \\cdot s, \\qquad P = \\frac{W}{t}',
        note: 'Satuan Usaha adalah Joule ($\\text{J}$) dan Daya adalah Watt ($\\text{W}$).',
      },
      {
        label: 'Energi Potensial & Kinetik',
        expression: 'E_p = m g h, \\qquad E_k = \\frac{1}{2}m v^2',
        note: 'Energi Mekanik $E_m = E_p + E_k$ bersifat kekal tanpa gesekan.',
      },
      {
        label: 'Tuas & Bidang Miring',
        expression: 'w \\cdot l_b = F \\cdot l_k, \\qquad KM_{\\text{bidang miring}} = \\frac{s}{h} = \\frac{w}{F}',
        note: '$s$ adalah panjang lintasan miring dan $h$ adalah tinggi bidang miring.',
      },
    ],
    studyTips: [
      'Untuk menggeser titik tumpu pada tuas agar lebih ringan: selalu dekatkan titik tumpu ke arah BEBAN (agar $l_b$ pendek dan $l_k$ panjang).',
      'Ingat kesamaan struktur rumus bidang miring dan tuas: $\\frac{w}{F} = \\frac{s}{h} = KM$.',
    ],
    basicConcepts: [
      {
        title: 'Gaya Berat & Hukum Newton',
        level: 'dasar',
        summary: 'Beban benda dinyatakan dalam gaya berat $w = m \\cdot g$ (Newton).',
        linkedTopicId: 'fis-smp-2-gerak-newton',
      },
    ],
    advancedConcepts: [
      {
        title: 'Efisiensi Mesin & Kekekalan Energi',
        level: 'lanjutan',
        summary: 'Menganalisis perubahan energi pada pembangkit listrik maupun gerak jatuh.',
      },
    ],
    simulationId: 'projectile',
    questions: [
      {
        id: 'smp-f3-1',
        topicId: 'fis-smp-3-usaha-pesawat',
        subject: 'fisika',
        subtopic: 'Usaha & Resultan Gaya',
        difficulty: 'dasar',
        isTka: false,
        question: 'Sebuah meja didorong oleh dua anak dengan gaya masing-masing $40\\text{ N}$ dan $20\\text{ N}$ searah, sehingga meja berpindah sejauh $5\\text{ meter}$. Besar usaha total yang dilakukan adalah...',
        formula: 'W = \\sum F \\cdot s',
        options: ['$300\\text{ J}$', '$100\\text{ J}$', '$200\\text{ J}$', '$60\\text{ J}$'],
        correctIndex: 0,
        explanation:
          'Resultan gaya $\\sum F = 40 + 20 = 60\\text{ N}$. Usaha $W = 60 \\times 5 = 300\\text{ Joule}$.',
        conceptTip:
          'Jika lebih dari satu gaya bekerja pada benda yang berpindah, cari resultan gayanya dulu baru kalikan dengan perpindahan $s$.',
        relatedBasic: 'Penjumlahan gaya segaris.',
        relatedAdvanced: 'Teorema Usaha–Energi $W = \\Delta E_k$.',
      },
      {
        id: 'smp-f3-2',
        topicId: 'fis-smp-3-usaha-pesawat',
        subject: 'fisika',
        subtopic: 'Keseimbangan Tuas',
        difficulty: 'dasar',
        isTka: false,
        question: 'Sebuah batu seberat $600\\text{ N}$ akan diangkat dengan linggis. Jika panjang lengan beban $0{,}5\\text{ m}$ dan panjang lengan kuasa $1{,}5\\text{ m}$, gaya kuasa minimal yang diperlukan adalah...',
        formula: 'F = \\frac{w \\cdot l_b}{l_k}',
        options: ['$200\\text{ N}$', '$300\\text{ N}$', '$150\\text{ N}$', '$400\\text{ N}$'],
        correctIndex: 0,
        explanation:
          'Dari $F \\cdot l_k = w \\cdot l_b \\Rightarrow F \\times 1{,}5 = 600 \\times 0{,}5 \\Rightarrow 1{,}5 F = 300 \\Rightarrow F = 200\\text{ N}$.',
        conceptTip:
          'Lengan kuasa $3$ kali lebih panjang dari lengan beban, maka gaya yang diperlukan hanya $\\frac{1}{3}$ dari berat beban!',
        relatedBasic: 'Perbandingan berbalik nilai.',
        relatedAdvanced: 'Momen gaya (torsi) $\\tau = F \\cdot r$.',
      },
      {
        id: 'smp-f3-3',
        topicId: 'fis-smp-3-usaha-pesawat',
        subject: 'fisika',
        subtopic: 'Bidang Miring',
        difficulty: 'menengah',
        isTka: false,
        question: 'Peti bermassa $40\\text{ kg}$ dinaikkan ke atas bak truk setinggi $1{,}5\\text{ m}$ menggunakan papan miring sepanjang $6\\text{ m}$ ($g = 10\\text{ m/s}^2$). Gaya dorong yang diperlukan adalah...',
        formula: 'F = \\frac{w \\cdot h}{s}',
        options: ['$100\\text{ N}$', '$200\\text{ N}$', '$400\\text{ N}$', '$150\\text{ N}$'],
        correctIndex: 0,
        explanation:
          'Berat peti $w = m \\cdot g = 40 \\times 10 = 400\\text{ N}$. Keuntungan mekanis $KM = \\frac{s}{h} = \\frac{6}{1{,}5} = 4$. Maka gaya dorong $F = \\frac{400}{4} = 100\\text{ N}$.',
        conceptTip:
          'Jangan lupa mengubah massa ($\\text{kg}$) menjadi berat ($w = m \\cdot g$) dalam Newton sebelum memakai rumus pesawat sederhana.',
        relatedBasic: 'Rumus berat $w = mg$.',
        relatedAdvanced: 'Bidang miring dengan gaya gesek.',
      },
      {
        id: 'smp-f3-4',
        topicId: 'fis-smp-3-usaha-pesawat',
        subject: 'fisika',
        subtopic: 'TKA: Penggeseran Titik Tumpu Tuas',
        difficulty: 'menengah',
        isTka: true,
        question: '[Soal TKA] Sebuah tuas sepanjang $2\\text{ m}$ seimbang saat beban $300\\text{ N}$ berada $0{,}5\\text{ m}$ dari titik tumpu dengan gaya kuasa $100\\text{ N}$ di ujung lainnya. Jika beban diganti menjadi $450\\text{ N}$ dan gaya kuasa tetap $100\\text{ N}$, agar tuas kembali seimbang titik tumpu harus digeser...',
        formula: 'w_{\\text{baru}} \\cdot l_b = F \\cdot (L - l_b)',
        options: [
          '$13{,}6\\text{ cm}$ mendekati beban ($l_b \\approx 36{,}4\\text{ cm}$)',
          '$20\\text{ cm}$ menjauhi beban',
          '$15\\text{ cm}$ mendekati kuasa',
          '$10\\text{ cm}$ menjauhi beban',
        ],
        correctIndex: 0,
        explanation:
          'Panjang total tuas $L = 200\\text{ cm}$. Agar $450 \\cdot l_b = 100 \\cdot (200 - l_b) \\Rightarrow 450 l_b = 20.000 - 100 l_b \\Rightarrow 550 l_b = 20.000 \\Rightarrow l_b \\approx 36{,}36\\text{ cm}$. Awalnya $l_b = 50\\text{ cm}$, sehingga titik tumpu digeser $50 - 36{,}4 = 13{,}6\\text{ cm}$ mendekati beban.',
        conceptTip:
          'Jika beban diperbesar tetapi tenaga kuasa tetap, titik tumpu HARUS digeser mendekati beban agar lengan kuasa bertambah panjang.',
        relatedBasic: 'Persamaan linear satu variabel.',
        relatedAdvanced: 'Pusat massa sistem dua benda.',
      },
      {
        id: 'smp-f3-5',
        topicId: 'fis-smp-3-usaha-pesawat',
        subject: 'fisika',
        subtopic: 'TKA: Kekekalan Energi Mekanik',
        difficulty: 'lanjutan',
        isTka: true,
        question: '[Soal TKA] Buah kelapa bermassa $2\\text{ kg}$ jatuh bebas dari pohon setinggi $10\\text{ m}$ ($g = 10\\text{ m/s}^2$). Besar energi kinetik kelapa saat berada pada ketinggian $3\\text{ m}$ di atas tanah adalah...',
        formula: 'E_{k2} = E_{p1} - E_{p2} = mg(h_1 - h_2)',
        options: ['$140\\text{ J}$', '$60\\text{ J}$', '$200\\text{ J}$', '$100\\text{ J}$'],
        correctIndex: 0,
        explanation:
          'Energi potensial berkurang diubah seluruhnya menjadi energi kinetik: $E_{k2} = mg(h_1 - h_2) = 2 \\times 10 \\times (10 - 3) = 20 \\times 7 = 140\\text{ Joule}$.',
        conceptTip:
          'Untuk mencari $E_k$ benda jatuh di ketinggian $h_2$, tidak perlu mencari kecepatannya dulu—cukup hitung $mg(h_{\\text{awal}} - h_2)$!',
        relatedBasic: 'Pengurangan energi potensial.',
        relatedAdvanced: 'Hukum kekekalan energi pada lintasan roller coaster.',
      },
    ],
  },

  {
    id: 'fis-smp-4-tekanan-gelombang',
    order: 8,
    grade: 'Kelas VIII',
    semester: 'Genap',
    subject: 'fisika',
    title: 'Getaran, Gelombang, dan Bunyi',
    gradeRange: 'Kelas VIII · Sem Genap',
    estimatedMinutes: 16,
    summary:
      'Menghitung frekuensi dan periode getaran bandul, menganalisis gelombang transversal dan longitudinal beserta cepat rambatnya, serta memahami pemantulan bunyi (gaung, gema, dan sonar).',
    coreConcept:
      'Getaran adalah gerak bolak-balik di sekitar titik seimbang dengan frekuensi $f = \\frac{n}{t}$ dan periode $T = \\frac{1}{f}$. Ketika energi getaran merambat, terbentuk gelombang dengan cepat rambat $v = \\lambda \\cdot f$.',
    quickPoints: [
      'Satu getaran penuh bandul adalah lintasan lengkap $A \\to O \\to B \\to O \\to A$; periode $T$ dan frekuensi $f$ saling berkebalikan ($T = \\frac{1}{f}$).',
      'Satu gelombang transversal $= 1$ bukit $+ 1$ lembah; satu gelombang longitudinal $= 1$ rapatan $+ 1$ regangan.',
      'Bunyi audiosonik berfrekuensi $20\\text{–}20.000\\text{ Hz}$; sonar kedalaman laut memakai $d = \\frac{v \\cdot t}{2}$ karena menempuh lintasan bolak-balik.',
    ],
    keyFormulas: [
      {
        label: 'Frekuensi & Periode Getaran',
        expression: 'f = \\frac{n}{t}, \\qquad T = \\frac{t}{n} = \\frac{1}{f}',
        note: 'Pada ayunan bandul sederhana, periode hanya bergantung pada panjang tali $L$, bukan massa bandul.',
      },
      {
        label: 'Cepat Rambat Gelombang',
        expression: 'v = \\lambda \\cdot f = \\frac{\\lambda}{T}',
        note: '$\\lambda$ adalah panjang $1$ gelombang penuh dalam satuan meter.',
      },
      {
        label: 'Pemantulan Bunyi (Sonar / Gema)',
        expression: 's = \\frac{v \\cdot t}{2}',
        note: 'Dibagi $2$ karena gelombang bunyi merambat pergi dan pulang.',
      },
    ],
    studyTips: [
      'Ingat trik cepat: F untuk Frekuensi $= \\frac{n}{t}$ ("n di atas"), sedangkan T untuk Periode $= \\frac{t}{n}$ ("t di atas").',
      'Pada gelombang tali, selalu hitung dulu banyaknya gelombang penuh $n$ ($1$ bukit $+ 1$ lembah $= 1\\lambda$) sebelum membagi panjang lintasan.',
    ],
    basicConcepts: [
      {
        title: 'Usaha, Energi & Pesawat Sederhana (Kelas VIII)',
        level: 'dasar',
        summary: 'Gelombang memindahkan energi getaran tanpa memindahkan partikel mediumnya secara permanen.',
        linkedTopicId: 'fis-smp-3-usaha-pesawat',
      },
    ],
    advancedConcepts: [
      {
        title: 'Cahaya & Alat Optik (Pengayaan)',
        level: 'lanjutan',
        summary: 'Cahaya merupakan gelombang elektromagnetik yang mengalami pemantulan dan pembiasan.',
        linkedTopicId: 'fis-smp-5-cahaya-optik',
      },
    ],
    simulationId: 'trigo_wave',
    questions: [
      {
        id: 'smp-f4-1',
        topicId: 'fis-smp-4-tekanan-gelombang',
        subject: 'fisika',
        subtopic: 'Frekuensi & Periode Ayunan Bandul',
        difficulty: 'dasar',
        isTka: false,
        question: 'Sebuah bandul berayun melakukan $30$ getaran penuh dalam waktu $15\\text{ detik}$. Frekuensi dan periode getaran bandul tersebut berturut-turut adalah...',
        formula: 'f = \\frac{n}{t}, \\quad T = \\frac{1}{f}',
        options: ['$2\\text{ Hz}$ dan $0{,}5\\text{ s}$', '$0{,}5\\text{ Hz}$ dan $2\\text{ s}$', '$450\\text{ Hz}$ dan $0{,}5\\text{ s}$', '$2\\text{ Hz}$ dan $2\\text{ s}$'],
        correctIndex: 0,
        explanation:
          'Frekuensi $f = \\frac{n}{t} = \\frac{30}{15} = 2\\text{ Hz}$. Periode $T = \\frac{1}{f} = \\frac{1}{2} = 0{,}5\\text{ detik}$.',
        conceptTip:
          'Hasil kali $f \\times T$ harus selalu tepat sama dengan $1$ ($2 \\times 0{,}5 = 1$).',
        relatedBasic: 'Pembagian pecahan dan desimal.',
        relatedAdvanced: 'Resonansi bandul dan gelombang harmonik.',
      },
      {
        id: 'smp-f4-2',
        topicId: 'fis-smp-4-tekanan-gelombang',
        subject: 'fisika',
        subtopic: 'Bunyi, Gaung, Gema & Audiosonik',
        difficulty: 'dasar',
        isTka: false,
        question: 'Rentang frekuensi bunyi yang dapat didengar oleh telinga manusia normal (audiosonik), serta cara meredam gaung di dalam gedung bioskop adalah...',
        formula: '20\\text{ Hz} \\le f_{\\text{audiosonik}} \\le 20.000\\text{ Hz}',
        options: [
          '$20\\text{–}20.000\\text{ Hz}$; melapisi dinding dengan bahan lunak berpori seperti karpet dan busa akustik',
          'Di atas $20.000\\text{ Hz}$; melapisi dinding dengan keramik licin dan kaca tebal',
          'Di bawah $20\\text{ Hz}$; memperbesar volume pengeras suara di sudut ruangan',
          '$20\\text{–}20.000\\text{ Hz}$; menggunakan dinding beton polos tanpa tirai',
        ],
        correctIndex: 0,
        explanation:
          'Telinga manusia normal mendengar frekuensi audiosonik $20\\text{–}20.000\\text{ Hz}$. Gaung (bunyi pantul yang datang hampir bersamaan dengan bunyi asli sehingga suara terdengar tidak jelas) diredam memakai bahan penyerap bunyi seperti karpet, wol, atau busa akustik.',
        conceptTip:
          'Infrasonik ($< 20\\text{ Hz}$), Audiosonik ($20\\text{–}20.000\\text{ Hz}$), Ultrasonik ($> 20.000\\text{ Hz}$).',
        relatedBasic: 'Pemantulan dan penyerapan gelombang bunyi.',
        relatedAdvanced: 'Pemanfaatan ultrasonografi (USG) dan sonar.',
      },
      {
        id: 'smp-f4-3',
        topicId: 'fis-smp-4-tekanan-gelombang',
        subject: 'fisika',
        subtopic: 'Frekuensi & Cepat Rambat Gelombang',
        difficulty: 'menengah',
        isTka: false,
        question: 'Pada permukaan air terbentuk $4$ bukit dan $4$ lembah gelombang dalam waktu $2\\text{ detik}$ dengan panjang lintasan total $8\\text{ m}$. Cepat rambat gelombang tersebut adalah...',
        formula: 'v = \\lambda \\cdot f',
        options: ['$4\\text{ m/s}$', '$2\\text{ m/s}$', '$8\\text{ m/s}$', '$16\\text{ m/s}$'],
        correctIndex: 0,
        explanation:
          'Jumlah gelombang $n = 4$. Panjang gelombang $\\lambda = \\frac{8}{4} = 2\\text{ m}$. Frekuensi $f = \\frac{4}{2} = 2\\text{ Hz}$. Cepat rambat $v = \\lambda \\cdot f = 2 \\times 2 = 4\\text{ m/s}$.',
        conceptTip:
          'Sebenarnya $v$ juga bisa langsung dihitung dengan $v = \\frac{\\text{jarak total}}{\\text{waktu total}} = \\frac{8}{2} = 4\\text{ m/s}$!',
        relatedBasic: 'Definisi frekuensi dan panjang gelombang.',
        relatedAdvanced: 'Persamaan gelombang berjalan.',
      },
      {
        id: 'smp-f4-4',
        topicId: 'fis-smp-4-tekanan-gelombang',
        subject: 'fisika',
        subtopic: 'TKA: Pengukuran Kedalaman Laut (Sonar)',
        difficulty: 'menengah',
        isTka: true,
        question: '[Soal TKA] Kapal survei memancarkan gelombang bunyi ke dasar laut dengan cepat rambat $1.500\\text{ m/s}$. Jika bunyi pantul diterima kembali di titik $P$ setelah $2{,}4\\text{ detik}$ dan di titik $Q$ setelah $1{,}6\\text{ detik}$, selisih kedalaman laut antara titik $P$ dan $Q$ adalah...',
        formula: 'd = \\frac{v \\cdot t}{2}',
        options: ['$600\\text{ m}$', '$1.200\\text{ m}$', '$1.800\\text{ m}$', '$300\\text{ m}$'],
        correctIndex: 0,
        explanation:
          'Kedalaman di $P$: $d_P = \\frac{1.500 \\times 2{,}4}{2} = 1.800\\text{ m}$. Kedalaman di $Q$: $d_Q = \\frac{1.500 \\times 1{,}6}{2} = 1.200\\text{ m}$. Selisih kedalaman $= 1.800 - 1.200 = 600\\text{ m}$.',
        conceptTip:
          'Cara lebih singkat: $\\Delta d = \\frac{v \\cdot (t_P - t_Q)}{2} = \\frac{1.500 \\times 0{,}8}{2} = 600\\text{ m}$.',
        relatedBasic: 'Operasi desimal.',
        relatedAdvanced: 'Pemetaan kontur dasar laut multibeam.',
      },
      {
        id: 'smp-f4-5',
        topicId: 'fis-smp-4-tekanan-gelombang',
        subject: 'fisika',
        subtopic: 'TKA: Resonansi Kolom Udara & Gelombang',
        difficulty: 'lanjutan',
        isTka: true,
        question: '[Soal TKA] Sebuah garpu tala berfrekuensi $425\\text{ Hz}$ digetarkan di atas tabung resonansi berisi air. Jika cepat rambat bunyi di udara $340\\text{ m/s}$, tinggi kolom udara saat terjadi resonansi PERTAMA adalah...',
        formula: '\\lambda = \\frac{v}{f}, \\quad L_1 = \\frac{1}{4}\\lambda',
        options: ['$20\\text{ cm}$', '$40\\text{ cm}$', '$60\\text{ cm}$', '$80\\text{ cm}$'],
        correctIndex: 0,
        explanation:
          'Hitung panjang gelombang bunyi: $\\lambda = \\frac{v}{f} = \\frac{340}{425} = 0{,}8\\text{ m} = 80\\text{ cm}$. Resonansi pertama pada tabung tertutup terjadi saat panjang kolom udara $L_1 = \\frac{1}{4}\\lambda = \\frac{1}{4} \\times 80 = 20\\text{ cm}$.',
        conceptTip:
          'Resonansi berturut-turut pada kolom udara selalu memenuhi kelipatan ganjil: $L_1 = \\frac{1}{4}\\lambda$, $L_2 = \\frac{3}{4}\\lambda$, $L_3 = \\frac{5}{4}\\lambda$.',
        relatedBasic: 'Hubungan $\\lambda = v / f$.',
        relatedAdvanced: 'Gelombang stasioner pada pipa organa tertutup.',
      },
    ],
  },

  {
    id: 'fis-smp-5-cahaya-optik',
    order: 9,
    grade: 'Kelas VIII',
    semester: 'Genap',
    subject: 'fisika',
    title: 'Cahaya, Cermin, Lensa & Alat Optik',
    gradeRange: 'Kelas VIII · Sem Genap',
    estimatedMinutes: 15,
    summary:
      'Memahami sifat pemantulan dan pembiasan cahaya, menentukan jarak & sifat bayangan pada cermin dan lensa, serta cacat mata, lup, kamera, dan mikroskop.',
    coreConcept:
      'Cermin memantulkan cahaya, sedangkan lensa membiaskan cahaya untuk membentuk bayangan. Cermin cekung dan lensa cembung bersifat mengumpulkan sinar ($f > 0$), sedangkan cermin cembung dan lensa cekung menyebarkan sinar ($f < 0$).',
    quickPoints: [
      'Jika $s\'$ bernilai POSITIF ($+$): bayangan Nyata & Terbalik. Jika $s\'$ NEGATIF ($-$): bayangan Maya & Tegak.',
      'Miopi (rabun jauh) ditolong lensa cekung (negatif); Hipermetropi (rabun dekat) ditolong lensa cembung (positif).',
      'Kekuatan lensa $P = \\frac{100}{f\\text{ (cm)}}$ dengan satuan Dioptri ($\\text{D}$).',
    ],
    keyFormulas: [
      {
        label: 'Persamaan Cermin & Lensa',
        expression: '\\frac{1}{f} = \\frac{1}{s} + \\frac{1}{s\'}',
        note: 'Jarak fokus $f = \\frac{R}{2}$ ($R =$ jari-jari kelengkungan cermin).',
      },
      {
        label: 'Perbesaran Bayangan',
        expression: 'M = \\left|\\frac{s\'}{s}\\right| = \\left|\\frac{h\'}{h}\\right|',
        note: 'Jika $M > 1$ bayangan diperbesar; $M < 1$ diperkecil.',
      },
      {
        label: 'Kekuatan Lensa Kacamata',
        expression: 'P = \\frac{100}{f\\text{ (cm)}} \\quad (\\text{Dioptri})',
        note: 'Untuk rabun jauh ($PR$), gunakan $P = -\\frac{100}{PR\\text{ (cm)}}$.',
      },
    ],
    studyTips: [
      'Aturan Ruangan (Cermin Cekung / Lensa Cembung): $\\text{Ruang Benda} + \\text{Ruang Bayangan} = 5$. Jika benda di Ruang II (antara $f$ dan $2f$), bayangan pasti di Ruang III (Nyata, Terbalik, Diperbesar)!',
      'Jangan lupa tanda minus ($-$) saat memasukkan fokus cermin cembung (kaca spion) atau lensa cekung ke dalam rumus!',
    ],
    basicConcepts: [
      {
        title: 'Penjumlahan & Pengurangan Pecahan',
        level: 'dasar',
        summary: 'Persamaan optik berbentuk pecahan $\\frac{1}{s\'} = \\frac{1}{f} - \\frac{1}{s}$.',
        linkedTopicId: 'mtk-vii-3-rasio',
      },
    ],
    advancedConcepts: [
      {
        title: 'Hukum Pembiasan Snellius & Serat Optik',
        level: 'lanjutan',
        summary: 'Hubungan sudut datang, sudut bias, dan indeks bias medium.',
      },
    ],
    simulationId: 'trigo_wave',
    questions: [
      {
        id: 'smp-f5-1',
        topicId: 'fis-smp-5-cahaya-optik',
        subject: 'fisika',
        subtopic: 'Lensa Cembung',
        difficulty: 'dasar',
        isTka: false,
        question: 'Sebuah benda diletakkan $30\\text{ cm}$ di depan lensa cembung yang jarak fokusnya $10\\text{ cm}$. Jarak bayangan yang terbentuk adalah...',
        formula: '\\frac{1}{s\'} = \\frac{1}{f} - \\frac{1}{s}',
        options: ['$15\\text{ cm}$ (nyata)', '$15\\text{ cm}$ (maya)', '$7{,}5\\text{ cm}$ (nyata)', '$30\\text{ cm}$ (nyata)'],
        correctIndex: 0,
        explanation:
          '$\\frac{1}{s\'} = \\frac{1}{10} - \\frac{1}{30} = \\frac{3 - 1}{30} = \\frac{2}{30} = \\frac{1}{15} \\Rightarrow s\' = +15\\text{ cm}$ (nyata, terbalik).',
        conceptTip:
          'Lensa cembung memiliki nilai fokus positif ($f = +10\\text{ cm}$).',
        relatedBasic: 'Pengurangan pecahan.',
        relatedAdvanced: 'Mikroskop dan teropong.',
      },
      {
        id: 'smp-f5-2',
        topicId: 'fis-smp-5-cahaya-optik',
        subject: 'fisika',
        subtopic: 'Cermin Cekung & Perbesaran',
        difficulty: 'menengah',
        isTka: false,
        question: 'Benda setinggi $4\\text{ cm}$ berada $12\\text{ cm}$ di depan cermin cekung yang memiliki jarak fokus $8\\text{ cm}$. Tinggi bayangan yang terbentuk adalah...',
        formula: 'M = \\left|\\frac{s\'}{s}\\right|, \\quad h\' = M \\cdot h',
        options: ['$8\\text{ cm}$', '$4\\text{ cm}$', '$2\\text{ cm}$', '$12\\text{ cm}$'],
        correctIndex: 0,
        explanation:
          '$\\frac{1}{s\'} = \\frac{1}{8} - \\frac{1}{12} = \\frac{3 - 2}{24} = \\frac{1}{24} \\Rightarrow s\' = 24\\text{ cm}$. Perbesaran $M = \\frac{24}{12} = 2\\times$, maka $h\' = 2 \\times 4 = 8\\text{ cm}$.',
        conceptTip:
          'Benda berada antara $f$ ($8\\text{ cm}$) dan $2f$ ($16\\text{ cm}$), jadi bayangan pasti diperbesar.',
        relatedBasic: 'Perbandingan senilai.',
        relatedAdvanced: 'Pembentukan bayangan lensa majemuk.',
      },
      {
        id: 'smp-f5-3',
        topicId: 'fis-smp-5-cahaya-optik',
        subject: 'fisika',
        subtopic: 'Cacat Mata & Kacamata',
        difficulty: 'dasar',
        isTka: false,
        question: 'Seorang siswa penderita miopi (rabun jauh) hanya dapat melihat benda dengan jelas paling jauh pada jarak $2\\text{ meter}$. Kekuatan lensa kacamata yang harus dipakainya adalah...',
        formula: 'P = -\\frac{100}{PR\\text{ (cm)}}',
        options: ['$-0{,}5\\text{ Dioptri}$', '$+0{,}5\\text{ Dioptri}$', '$-2\\text{ Dioptri}$', '$-0{,}25\\text{ Dioptri}$'],
        correctIndex: 0,
        explanation:
          'Titik jauh $PR = 2\\text{ m} = 200\\text{ cm}$. Kekuatan lensa cekung $P = -\\frac{100}{200} = -0{,}5\\text{ D}$.',
        conceptTip:
          'Miopi selalu memakai lensa negatif ($-$) yang dihitung langsung dari titik jauh ($PR$) mata.',
        relatedBasic: 'Pembagian pecahan desimal.',
        relatedAdvanced: 'Kacamata bifokal untuk presbiopi.',
      },
      {
        id: 'smp-f5-4',
        topicId: 'fis-smp-5-cahaya-optik',
        subject: 'fisika',
        subtopic: 'TKA: Pergeseran Benda pada Cermin Cekung',
        difficulty: 'menengah',
        isTka: true,
        question: '[Soal TKA] Sebuah benda diletakkan $20\\text{ cm}$ di depan cermin cekung sehingga terbentuk bayangan nyata sama besar pada jarak $20\\text{ cm}$. Jika benda digeser $5\\text{ cm}$ mendekati cermin, sifat bayangan yang baru adalah...',
        formula: 's = 2f \\text{ saat } s = s\'',
        options: [
          'Nyata, terbalik, diperbesar',
          'Nyata, terbalik, diperkecil',
          'Maya, tegak, diperbesar',
          'Maya, tegak, diperkecil',
        ],
        correctIndex: 0,
        explanation:
          'Bayangan nyata sama besar terjadi tepat di jari-jari kelengkungan $R = 2f = 20\\text{ cm}$, artinya $f = 10\\text{ cm}$. Saat benda digeser $5\\text{ cm}$ mendekati cermin, jarak benda baru $s = 20 - 5 = 15\\text{ cm}$ (berada di Ruang II, antara $10\\text{ cm}$ dan $20\\text{ cm}$). Maka bayangan berada di Ruang III: Nyata, Terbalik, dan Diperbesar.',
        conceptTip:
          'Kunci soal TKA cermin: jika $s = s\'$ (sama besar), jarak benda saat itu pasti sama dengan $2f$!',
        relatedBasic: 'Aturan Ruang I, II, III pada cermin.',
        relatedAdvanced: 'Perhitungan nilai $s\'$ dan perbesaran baru.',
      },
      {
        id: 'smp-f5-5',
        topicId: 'fis-smp-5-cahaya-optik',
        subject: 'fisika',
        subtopic: 'TKA: Cermin Cembung (Spion)',
        difficulty: 'lanjutan',
        isTka: true,
        question: '[Soal TKA] Sebuah mobil di belakang berada $6\\text{ m}$ di depan cermin spion cembung yang jari-jari kelengkungannya $4\\text{ m}$. Jarak bayangan mobil tersebut dari cermin adalah...',
        formula: 'f = -\\frac{R}{2}, \\quad \\frac{1}{s\'} = \\frac{1}{f} - \\frac{1}{s}',
        options: ['$-1{,}5\\text{ m}$ (maya, tegak)', '$+1{,}5\\text{ m}$ (nyata, terbalik)', '$-3\\text{ m}$ (maya, tegak)', '$-1{,}2\\text{ m}$ (maya, tegak)'],
        correctIndex: 0,
        explanation:
          'Cermin cembung bersifat divergen sehingga fokusnya negatif: $f = -\\frac{R}{2} = -\\frac{4}{2} = -2\\text{ m}$. Maka $\\frac{1}{s\'} = \\frac{1}{-2} - \\frac{1}{6} = -\\frac{3}{6} - \\frac{1}{6} = -\\frac{4}{6} = -\\frac{2}{3} \\Rightarrow s\' = -1{,}5\\text{ m}$ (maya, tegak, diperkecil).',
        conceptTip:
          'Spion kendaraan selalu cermin cembung: fokusnya NEGATIF ($f = -R/2$) dan bayangannya selalu maya, tegak, diperkecil!',
        relatedBasic: 'Operasi pecahan bertanda negatif.',
        relatedAdvanced: 'Bidang pandang cermin cembung.',
      },
    ],
  },

  {
    id: 'fis-smp-6-listrik',
    order: 12,
    grade: 'Kelas IX',
    semester: 'Genap',
    subject: 'fisika',
    title: 'Listrik Dinamis, Rangkaian & Daya Listrik',
    gradeRange: 'Kelas IX · Sem Genap',
    estimatedMinutes: 16,
    summary:
      'Memahami Hukum Ohm, rangkaian hambatan seri & paralel, Hukum I Kirchhoff, serta perhitungan energi, daya listrik, dan rekening kWh rumah tangga.',
    coreConcept:
      'Arus listrik $I$ mengalir karena adanya beda potensial $V$ dan dibatasi oleh hambatan $R$ sesuai Hukum Ohm: $V = I \\cdot R$. Penggunaan listrik di rumah diukur dalam kilowatt-jam ($\\text{kWh}$).',
    quickPoints: [
      'Rangkaian Seri: arus $I$ sama di semua titik, $R_s = R_1 + R_2$.',
      'Rangkaian Paralel: tegangan $V$ sama di semua cabang, $R_p = \\frac{R_1 \\cdot R_2}{R_1 + R_2}$ (hasil lebih kecil dari resistor terkecil).',
      'Biaya listrik: ubah Daya ke kilowatt ($\\div 1.000$), kalikan lama pemakaian dalam jam, lalu kalikan tarif per $\\text{kWh}$.',
    ],
    keyFormulas: [
      {
        label: 'Hukum Ohm',
        expression: 'V = I \\cdot R \\implies I = \\frac{V}{R}',
        note: 'Satuan: $V$ (Volt), $I$ (Ampere), $R$ (Ohm / $\\Omega$).',
      },
      {
        label: 'Hambatan Seri & Paralel',
        expression: 'R_s = R_1 + R_2, \\qquad \\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2}',
        note: 'Hukum I Kirchhoff: $\\sum I_{\\text{masuk}} = \\sum I_{\\text{keluar}}$.',
      },
      {
        label: 'Daya & Energi Listrik ($\\text{kWh}$)',
        expression: 'P = V \\cdot I = \\frac{V^2}{R}, \\qquad W = P\\text{ (kW)} \\times t\\text{ (jam)}',
        note: 'Untuk menghitung tagihan listrik bulanan.',
      },
    ],
    studyTips: [
      'Gunakan segitiga $VIR$: tutup huruf yang dicari untuk langsung mengetahui perkalian atau pembagiannya.',
      'Pada rangkaian paralel dua resistor, pakai rumus "kali per tambah" $\\frac{R_1 \\cdot R_2}{R_1 + R_2}$ agar tidak lupa membalik pecahan.',
    ],
    basicConcepts: [
      {
        title: 'Listrik Statis & Beda Potensial (Pengayaan)',
        level: 'dasar',
        summary: 'Arus listrik dinamis terjadi akibat muatan bergerak dari potensial tinggi ke potensial rendah.',
        linkedTopicId: 'fis-ix-listrik-statis',
      },
    ],
    advancedConcepts: [
      {
        title: 'Kemagnetan & Induksi Elektromagnetik (Pengayaan)',
        level: 'lanjutan',
        summary: 'Arus listrik menghasilkan medan magnet serta menggerakkan motor dan transformator.',
        linkedTopicId: 'fis-ix-kemagnetan',
      },
    ],
    simulationId: 'ohm',
    questions: [
      {
        id: 'smp-f6-1',
        topicId: 'fis-smp-6-listrik',
        subject: 'fisika',
        subtopic: 'Hukum Ohm Dasar',
        difficulty: 'dasar',
        isTka: false,
        question: 'Sebuah resistor $15\\ \\Omega$ dipasang pada sumber tegangan baterai $12\\text{ Volt}$. Besar kuat arus listrik yang mengalir adalah...',
        formula: 'I = \\frac{V}{R}',
        options: ['$0{,}8\\text{ A}$', '$1{,}25\\text{ A}$', '$180\\text{ A}$', '$3\\text{ A}$'],
        correctIndex: 0,
        explanation:
          '$I = \\frac{V}{R} = \\frac{12}{15} = \\frac{4}{5} = 0{,}8\\text{ Ampere}$.',
        conceptTip:
          'Sederhanakan pecahan $\\frac{12}{15}$ dengan membagi $3$ menjadi $\\frac{4}{5} = 0{,}8$.',
        relatedBasic: 'Penyederhanaan pecahan ke desimal.',
        relatedAdvanced: 'Rangkaian dengan hambatan dalam baterai.',
      },
      {
        id: 'smp-f6-2',
        topicId: 'fis-smp-6-listrik',
        subject: 'fisika',
        subtopic: 'Rangkaian Paralel',
        difficulty: 'menengah',
        isTka: false,
        question: 'Dua buah lampu dengan hambatan $6\\ \\Omega$ dan $3\\ \\Omega$ dirangkai paralel dan dihubungkan pada tegangan $12\\text{ V}$. Kuat arus total dari baterai adalah...',
        formula: 'R_p = \\frac{R_1 \\cdot R_2}{R_1 + R_2}, \\quad I = \\frac{V}{R_p}',
        options: ['$6\\text{ A}$', '$4\\text{ A}$', '$2\\text{ A}$', '$1{,}33\\text{ A}$'],
        correctIndex: 0,
        explanation:
          '$R_p = \\frac{6 \\times 3}{6 + 3} = \\frac{18}{9} = 2\\ \\Omega$. Maka $I = \\frac{12}{2} = 6\\text{ A}$.',
        conceptTip:
          'Pastikan nilai $R_p$ selalu lebih kecil daripada resistor terkecil ($2\\ \\Omega < 3\\ \\Omega$).',
        relatedBasic: 'Perkalian dan pembagian pecahan.',
        relatedAdvanced: 'Hukum Kirchhoff multi-cabang.',
      },
      {
        id: 'smp-f6-3',
        topicId: 'fis-smp-6-listrik',
        subject: 'fisika',
        subtopic: 'Hukum I Kirchhoff',
        difficulty: 'dasar',
        isTka: false,
        question: 'Pada sebuah titik percabangan arus masuk total sebesar $8\\text{ A}$. Jika terbagi menjadi tiga cabang keluar dengan cabang pertama $2{,}5\\text{ A}$ dan cabang kedua $3\\text{ A}$, kuat arus pada cabang ketiga adalah...',
        formula: '\\sum I_{\\text{masuk}} = \\sum I_{\\text{keluar}}',
        options: ['$2{,}5\\text{ A}$', '$3{,}5\\text{ A}$', '$5{,}5\\text{ A}$', '$1{,}5\\text{ A}$'],
        correctIndex: 0,
        explanation:
          '$8 = 2{,}5 + 3 + I_3 \\Rightarrow I_3 = 8 - 5{,}5 = 2{,}5\\text{ A}$.',
        conceptTip:
          'Arus yang masuk ke persimpangan kabel sama persis dengan jumlah seluruh arus yang keluar.',
        relatedBasic: 'Pengurangan bilangan desimal.',
        relatedAdvanced: 'Hukum II Kirchhoff pada rangkaian tertutup.',
      },
      {
        id: 'smp-f6-4',
        topicId: 'fis-smp-6-listrik',
        subject: 'fisika',
        subtopic: 'TKA: Rekening Listrik Rumah Tangga',
        difficulty: 'menengah',
        isTka: true,
        question: '[Soal TKA] Sebuah rumah menggunakan $4$ lampu masing-masing $25\\text{ W}$ selama $10\\text{ jam/hari}$ dan sebuah setrika $300\\text{ W}$ selama $2\\text{ jam/hari}$. Jika tarif listrik $\\text{Rp}1.500/\\text{kWh}$, biaya pemakaian alat tersebut selama $30\\text{ hari}$ adalah...',
        formula: 'W_{\\text{hari}} = \\sum P(\\text{kW}) \\cdot t(\\text{jam})',
        options: ['$\\text{Rp}72.000$', '$\\text{Rp}45.000$', '$\\text{Rp}54.000$', '$\\text{Rp}90.000$'],
        correctIndex: 0,
        explanation:
          'Energi lampu per hari $= 4 \\times 25\\text{ W} \\times 10\\text{ jam} = 1.000\\text{ Wh} = 1\\text{ kWh}$. Energi setrika per hari $= 300\\text{ W} \\times 2\\text{ jam} = 600\\text{ Wh} = 0{,}6\\text{ kWh}$. Total harian $= 1{,}6\\text{ kWh}$. Dalam $30\\text{ hari} = 30 \\times 1{,}6 = 48\\text{ kWh}$. Biaya $= 48 \\times \\text{Rp}1.500 = \\text{Rp}72.000$.',
        conceptTip:
          'Hitung total $\\text{Wh}$ semua alat dalam 1 hari, bagi $1.000$ menjadi $\\text{kWh}$, baru kalikan $30\\text{ hari}$ dan tarifnya!',
        relatedBasic: 'Operasi aritmetika sosial.',
        relatedAdvanced: 'Efisiensi energi listrik rumah tangga.',
      },
      {
        id: 'smp-f6-5',
        topicId: 'fis-smp-6-listrik',
        subject: 'fisika',
        subtopic: 'TKA: Rangkaian Campuran & Tegangan Jepit',
        difficulty: 'lanjutan',
        isTka: true,
        question: '[Soal TKA] Resistor $R_1 = 4\\ \\Omega$ disusun seri dengan rangkaian paralel dari $R_2 = 6\\ \\Omega$ dan $R_3 = 12\\ \\Omega$. Jika seluruh rangkaian diberi tegangan $16\\text{ Volt}$, besar arus yang melewati resistor $R_2$ ($6\\ \\Omega$) adalah...',
        formula: 'R_{\\text{total}} = R_1 + R_p, \\quad V_p = I \\cdot R_p',
        options: ['$1{,}33\\text{ A}$', '$2\\text{ A}$', '$0{,}67\\text{ A}$', '$4\\text{ A}$'],
        correctIndex: 0,
        explanation:
          'Hambatan paralel $R_p = \\frac{6 \\times 12}{6 + 12} = 4\\ \\Omega$. Total hambatan $R_{\\text{total}} = 4 + 4 = 8\\ \\Omega$, sehingga arus utama $I = \\frac{16}{8} = 2\\text{ A}$. Tegangan di bagian paralel $V_p = I \\cdot R_p = 2 \\times 4 = 8\\text{ V}$. Maka arus yang lewat $R_2$ adalah $I_2 = \\frac{V_p}{R_2} = \\frac{8}{6} \\approx 1{,}33\\text{ A}$.',
        conceptTip:
          'Pada rangkaian campuran, cari arus utama dulu, lalu hitung tegangan bagian paralel ($V_p = I \\cdot R_p$) untuk mengetahui arus di tiap cabangnya.',
        relatedBasic: 'Rangkaian seri dan paralel bertahap.',
        relatedAdvanced: 'Jembatan Wheatstone.',
      },
    ],
  },
];

interface KemendikdasmenAlignment {
  order: number;
  grade: LearningTopic['grade'];
  semester: LearningTopic['semester'];
  title: string;
  gradeRange: string;
  curriculumTrack: NonNullable<LearningTopic['curriculumTrack']>;
  chapterLabel: string;
}

const KEMENDIKDASMEN_ALIGNMENT: Record<string, KemendikdasmenAlignment> = {
  // Pengantar SD -> Jembatan ke Matematika SMP
  'mtk-sd-0-dasar': {
    order: 0,
    grade: 'Pengantar SD',
    semester: 'Prasyarat',
    title: 'Konsep Dasar Matematika SD (Jembatan ke SMP)',
    gradeRange: 'Pengantar SD · Prasyarat SMP',
    curriculumTrack: 'sd_prasyarat',
    chapterLabel: 'Pengantar',
  },

  // === MATEMATIKA SMP — KURIKULUM MERDEKA (KEMENDIKDASMEN) ===
  // Kelas 7
  'mtk-vii-1-bilangan-bulat': {
    order: 1,
    grade: 'Kelas VII',
    semester: 'Ganjil',
    title: 'Bab 1. Bilangan Bulat',
    gradeRange: 'Kelas VII · Bab 1',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 1',
  },
  'mtk-vii-2-bilangan-rasional': {
    order: 2,
    grade: 'Kelas VII',
    semester: 'Ganjil',
    title: 'Bab 2. Bilangan Rasional',
    gradeRange: 'Kelas VII · Bab 2',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 2',
  },
  'mtk-vii-3-rasio': {
    order: 3,
    grade: 'Kelas VII',
    semester: 'Ganjil',
    title: 'Bab 3. Rasio (Perbandingan)',
    gradeRange: 'Kelas VII · Bab 3',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 3',
  },
  'mtk-vii-aljabar': {
    order: 4,
    grade: 'Kelas VII',
    semester: 'Genap',
    title: 'Bab 4. Bentuk Aljabar',
    gradeRange: 'Kelas VII · Bab 4',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 4',
  },
  'mtk-ix-kesebangunan': {
    order: 5,
    grade: 'Kelas VII',
    semester: 'Genap',
    title: 'Bab 5. Kesebangunan',
    gradeRange: 'Kelas VII · Bab 5',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 5',
  },
  'mtk-vii-penyajian-data': {
    order: 6,
    grade: 'Kelas VII',
    semester: 'Genap',
    title: 'Bab 6. Data dan Diagram',
    gradeRange: 'Kelas VII · Bab 6',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 6',
  },
  // Kelas 8
  'mtk-viii-1-pangkat-akar': {
    order: 7,
    grade: 'Kelas VIII',
    semester: 'Ganjil',
    title: 'Bab 1. Bilangan Berpangkat',
    gradeRange: 'Kelas VIII · Bab 1',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 1',
  },
  'mtk-viii-2-pythagoras': {
    order: 8,
    grade: 'Kelas VIII',
    semester: 'Ganjil',
    title: 'Bab 2. Teorema Pythagoras',
    gradeRange: 'Kelas VIII · Bab 2',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 2',
  },
  'mtk-viii-3-plsv-ptlsv': {
    order: 9,
    grade: 'Kelas VIII',
    semester: 'Ganjil',
    title: 'Bab 3. Persamaan Linier dan Pertidaksamaan Linier Satu Variabel',
    gradeRange: 'Kelas VIII · Bab 3',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 3',
  },
  'mtk-viii-relasi-fungsi': {
    order: 10,
    grade: 'Kelas VIII',
    semester: 'Genap',
    title: 'Bab 4. Relasi dan Fungsi',
    gradeRange: 'Kelas VIII · Bab 4',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 4',
  },
  'mtk-viii-garis-lurus': {
    order: 11,
    grade: 'Kelas VIII',
    semester: 'Genap',
    title: 'Bab 5. Persamaan Garis Lurus',
    gradeRange: 'Kelas VIII · Bab 5',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 5',
  },
  'mtk-viii-statistika': {
    order: 12,
    grade: 'Kelas VIII',
    semester: 'Genap',
    title: 'Bab 6. Statistika',
    gradeRange: 'Kelas VIII · Bab 6',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 6',
  },
  // Kelas 9
  'mtk-ix-1-spldv': {
    order: 13,
    grade: 'Kelas IX',
    semester: 'Ganjil',
    title: 'Bab 1. Sistem Persamaan Linear Dua Variabel',
    gradeRange: 'Kelas IX · Bab 1',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 1',
  },
  'mtk-ix-2-bangun-ruang': {
    order: 14,
    grade: 'Kelas IX',
    semester: 'Ganjil',
    title: 'Bab 2. Bangun Ruang',
    gradeRange: 'Kelas IX · Bab 2',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 2',
  },
  'mtk-ix-transformasi': {
    order: 15,
    grade: 'Kelas IX',
    semester: 'Genap',
    title: 'Bab 3. Transformasi Geometri dan Kekongruenan',
    gradeRange: 'Kelas IX · Bab 3',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 3',
  },
  'mtk-smp-6-statistika-peluang': {
    order: 16,
    grade: 'Kelas IX',
    semester: 'Genap',
    title: 'Bab 4. Peluang dan Pemilihan Sampel',
    gradeRange: 'Kelas IX · Bab 4',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 4',
  },

  // Pengayaan Matematika SMP (Pendalaman Tambahan)
  'mtk-vii-garis-sudut-bangun': {
    order: 101,
    grade: 'Kelas VII',
    semester: 'Genap',
    title: 'Garis, Sudut & Bangun Datar',
    gradeRange: 'Kelas VII · Pengayaan',
    curriculumTrack: 'pengayaan',
    chapterLabel: 'Pengayaan',
  },
  'mtk-viii-pola-barisan': {
    order: 102,
    grade: 'Kelas VIII',
    semester: 'Ganjil',
    title: 'Pola & Barisan Bilangan',
    gradeRange: 'Kelas VIII · Pengayaan',
    curriculumTrack: 'pengayaan',
    chapterLabel: 'Pengayaan',
  },
  'mtk-viii-lingkaran': {
    order: 103,
    grade: 'Kelas VIII',
    semester: 'Genap',
    title: 'Lingkaran & Garis Singgung',
    gradeRange: 'Kelas VIII · Pengayaan',
    curriculumTrack: 'pengayaan',
    chapterLabel: 'Pengayaan',
  },
  'mtk-viii-bangun-ruang-datar': {
    order: 104,
    grade: 'Kelas VIII',
    semester: 'Genap',
    title: 'Bangun Ruang Sisi Datar',
    gradeRange: 'Kelas VIII · Pengayaan',
    curriculumTrack: 'pengayaan',
    chapterLabel: 'Pengayaan',
  },
  'mtk-ix-3-fungsi-kuadrat': {
    order: 105,
    grade: 'Kelas IX',
    semester: 'Ganjil',
    title: 'Persamaan & Fungsi Kuadrat',
    gradeRange: 'Kelas IX · Pengayaan',
    curriculumTrack: 'pengayaan',
    chapterLabel: 'Pengayaan',
  },

  // === IPA SMP BERMUATAN FISIKA — KURIKULUM MERDEKA (KEMENDIKDASMEN) ===
  // Kelas 7
  'fis-vii-1-sains-pengukuran': {
    order: 1,
    grade: 'Kelas VII',
    semester: 'Ganjil',
    title: 'Bab 1. Hakikat Ilmu Sains dan Metode Ilmiah (Pengukuran)',
    gradeRange: 'Kelas VII · Bab 1',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 1',
  },
  'fis-vii-2-zat-perubahannya': {
    order: 2,
    grade: 'Kelas VII',
    semester: 'Ganjil',
    title: 'Bab 2. Zat dan Perubahannya (Wujud Zat dan Massa Jenis)',
    gradeRange: 'Kelas VII · Bab 2',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 2',
  },
  'fis-smp-1-pengukuran-kalor': {
    order: 3,
    grade: 'Kelas VII',
    semester: 'Ganjil',
    title: 'Bab 3. Suhu, Kalor, dan Pemuaian',
    gradeRange: 'Kelas VII · Bab 3',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 3',
  },
  'fis-smp-2-gerak-newton': {
    order: 4,
    grade: 'Kelas VII',
    semester: 'Genap',
    title: 'Bab 4. Gerak dan Gaya',
    gradeRange: 'Kelas VII · Bab 4',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 4',
  },
  'fis-vii-bumi-tata-surya': {
    order: 5,
    grade: 'Kelas VII',
    semester: 'Genap',
    title: 'Bab 7. Bumi dan Tata Surya',
    gradeRange: 'Kelas VII · Bab 7',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 7',
  },
  // Kelas 8
  'fis-smp-3-usaha-pesawat': {
    order: 6,
    grade: 'Kelas VIII',
    semester: 'Ganjil',
    title: 'Bab 3. Usaha, Energi, dan Pesawat Sederhana',
    gradeRange: 'Kelas VIII · Bab 3',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 3',
  },
  'fis-smp-4-tekanan-gelombang': {
    order: 7,
    grade: 'Kelas VIII',
    semester: 'Genap',
    title: 'Bab 4. Getaran, Gelombang, dan Cahaya',
    gradeRange: 'Kelas VIII · Bab 4',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 4',
  },
  'fis-viii-6-struktur-bumi': {
    order: 8,
    grade: 'Kelas VIII',
    semester: 'Genap',
    title: 'Bab 6. Struktur Bumi dan Perkembangannya (Lempeng Tektonik & Gempa)',
    gradeRange: 'Kelas VIII · Bab 6',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 6',
  },
  // Kelas 9
  'fis-ix-tekanan-zat': {
    order: 9,
    grade: 'Kelas IX',
    semester: 'Ganjil',
    title: 'Bab 3. Tekanan',
    gradeRange: 'Kelas IX · Bab 3',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 3',
  },
  'fis-smp-6-listrik': {
    order: 10,
    grade: 'Kelas IX',
    semester: 'Genap',
    title: 'Bab 4. Listrik, Magnet, dan Sumber Energi Alternatif',
    gradeRange: 'Kelas IX · Bab 4',
    curriculumTrack: 'kurikulum_merdeka',
    chapterLabel: 'Bab 4',
  },

  // Pengayaan IPA Fisika SMP (Pendalaman Tambahan)
  'fis-viii-gerak-sistem-tubuh': {
    order: 101,
    grade: 'Kelas VIII',
    semester: 'Ganjil',
    title: 'Gerak & Sistem Rangka–Otot Tubuh',
    gradeRange: 'Kelas VIII · Pengayaan',
    curriculumTrack: 'pengayaan',
    chapterLabel: 'Pengayaan',
  },
  'fis-smp-5-cahaya-optik': {
    order: 102,
    grade: 'Kelas VIII',
    semester: 'Genap',
    title: 'Cahaya, Cermin & Alat Optik',
    gradeRange: 'Kelas VIII · Pengayaan',
    curriculumTrack: 'pengayaan',
    chapterLabel: 'Pengayaan',
  },
  'fis-ix-listrik-statis': {
    order: 103,
    grade: 'Kelas IX',
    semester: 'Ganjil',
    title: 'Listrik Statis & Hukum Coulomb',
    gradeRange: 'Kelas IX · Pengayaan',
    curriculumTrack: 'pengayaan',
    chapterLabel: 'Pengayaan',
  },
  'fis-ix-kemagnetan': {
    order: 104,
    grade: 'Kelas IX',
    semester: 'Genap',
    title: 'Kemagnetan, Induksi & Transformator',
    gradeRange: 'Kelas IX · Pengayaan',
    curriculumTrack: 'pengayaan',
    chapterLabel: 'Pengayaan',
  },
};

const DIFFICULTY_RANK: Record<QuestionItem['difficulty'], number> = {
  dasar: 0,
  menengah: 1,
  lanjutan: 2,
};

export const LEARNING_TOPICS: LearningTopic[] = [
  ...BASE_TOPICS,
  ...MATH_EXTRA_TOPICS,
  ...PHYSICS_EXTRA_TOPICS,
]
  .map((topic) => {
    const aligned = KEMENDIKDASMEN_ALIGNMENT[topic.id];
    const extraQuestions = [
      ...(EXTRA_MATH_QUESTIONS[topic.id] || []),
      ...(EXTRA_PHYSICS_QUESTIONS[topic.id] || []),
    ];
    const mergedQuestions = [...topic.questions, ...extraQuestions].sort(
      (a, b) => DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty]
    );
    if (!aligned) {
      return { ...topic, questions: mergedQuestions };
    }
    return {
      ...topic,
      order: aligned.order,
      grade: aligned.grade,
      semester: aligned.semester,
      title: aligned.title,
      gradeRange: aligned.gradeRange,
      curriculumTrack: aligned.curriculumTrack,
      chapterLabel: aligned.chapterLabel,
      questions: mergedQuestions,
    };
  })
  .sort((a, b) => {
    if (a.subject !== b.subject) return a.subject === 'matematika' ? -1 : 1;
    return a.order - b.order;
  });

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'langkah-pertama',
    title: 'Langkah Pertama',
    description: 'Menyelesaikan latihan soal, kuis, atau TKA pertama di FIMA Learning ID.',
    requirementLabel: 'Selesaikan 1 sesi soal',
    category: 'konsistensi',
    xpBonus: 50,
  },
  {
    id: 'skor-sempurna',
    title: 'Skor Sempurna 100',
    description: 'Menjawab seluruh soal dengan benar tanpa kesalahan dalam satu sesi kuis atau TKA.',
    requirementLabel: 'Raih nilai 100%',
    category: 'pencapaian',
    xpBonus: 120,
  },
  {
    id: 'penjelajah-aljabar',
    title: 'Penjelajah Matematika SMP',
    description: 'Menyelesaikan minimal 2 bab berbeda di kurikulum Matematika SMP.',
    requirementLabel: '2 bab Matematika',
    category: 'matematika',
    xpBonus: 90,
  },
  {
    id: 'ahli-fisika',
    title: 'Eksplorator IPA Fisika SMP',
    description: 'Menyelesaikan minimal 2 bab berbeda di kurikulum IPA Fisika SMP.',
    requirementLabel: '2 bab Fisika',
    category: 'fisika',
    xpBonus: 90,
  },
  {
    id: 'master-ganda',
    title: 'Master Matematika & Fisika',
    description: 'Mencapai tingkat pemahaman Mahir (≥ 80%) di minimal satu bab Matematika dan satu bab Fisika.',
    requirementLabel: 'Mahir di 2 mapel',
    category: 'pencapaian',
    xpBonus: 180,
  },
  {
    id: 'ilmuwan-simulasi',
    title: 'Ilmuwan Laboratorium',
    description: 'Mengeksplorasi minimal 2 simulasi interaktif di Laboratorium Konsep.',
    requirementLabel: 'Uji 2 simulasi',
    category: 'konsistensi',
    xpBonus: 70,
  },
  {
    id: 'pembelajar-tekun',
    title: 'Pembelajar Tekun',
    description: 'Menyelesaikan minimal 5 sesi latihan, kuis, atau Tryout TKA.',
    requirementLabel: '5 sesi selesai',
    category: 'konsistensi',
    xpBonus: 100,
  },
  {
    id: 'penakluk-asesmen',
    title: 'Penakluk Tryout TKA SMP',
    description: 'Menyelesaikan Paket Latihan/Tryout TKA SMP dengan skor minimal 75%.',
    requirementLabel: 'Skor TKA ≥ 75%',
    category: 'pencapaian',
    xpBonus: 150,
  },
];

export function buildDiagnosticQuestions(subjectFilter: 'all' | 'matematika' | 'fisika' = 'all'): QuestionItem[] {
  const pool = LEARNING_TOPICS.filter((t) => subjectFilter === 'all' || t.subject === subjectFilter);
  const mathQ = pool
    .filter((t) => t.subject === 'matematika')
    .map((t) => t.questions.find((q) => q.isTka) || t.questions[t.questions.length - 1])
    .filter(Boolean) as QuestionItem[];
  const physQ = pool
    .filter((t) => t.subject === 'fisika')
    .map((t) => t.questions.find((q) => q.isTka) || t.questions[t.questions.length - 1])
    .filter(Boolean) as QuestionItem[];

  // Sample spread across Pengantar SD & Kelas VII-IX cleanly up to 14 questions
  const sampleEvenly = (arr: QuestionItem[], limit: number) => {
    if (arr.length <= limit) return arr;
    const step = arr.length / limit;
    return Array.from({ length: limit }, (_, idx) => arr[Math.min(arr.length - 1, Math.floor(idx * step))]);
  };

  const pickedMath = sampleEvenly(mathQ, subjectFilter === 'matematika' ? 12 : 7);
  const pickedPhys = sampleEvenly(physQ, subjectFilter === 'fisika' ? 12 : 7);

  const selected: QuestionItem[] = [];
  const maxLen = Math.max(pickedMath.length, pickedPhys.length);
  for (let i = 0; i < maxLen; i += 1) {
    if (i < pickedMath.length) selected.push(pickedMath[i]);
    if (i < pickedPhys.length) selected.push(pickedPhys[i]);
  }
  return selected.slice(0, 14);
}

export const DEMO_LEADERBOARD_PEERS = [
  {
    userId: 'peer-nadia',
    displayName: 'Nadia Kusuma (IX)',
    xp: 1420,
    level: 6,
    streakDays: 9,
    badgeCount: 6,
    avgScore: 91,
    quizzesCompleted: 14,
  },
  {
    userId: 'peer-rafi',
    displayName: 'Rafi Pratama (VIII)',
    xp: 1180,
    level: 5,
    streakDays: 6,
    badgeCount: 5,
    avgScore: 86,
    quizzesCompleted: 11,
  },
  {
    userId: 'peer-sinta',
    displayName: 'Sinta Maharani (IX)',
    xp: 890,
    level: 4,
    streakDays: 4,
    badgeCount: 4,
    avgScore: 82,
    quizzesCompleted: 9,
  },
  {
    userId: 'peer-dimas',
    displayName: 'Dimas Nugroho (VII)',
    xp: 640,
    level: 3,
    streakDays: 3,
    badgeCount: 3,
    avgScore: 76,
    quizzesCompleted: 6,
  },
];
