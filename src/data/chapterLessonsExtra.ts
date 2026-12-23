import { ChapterLessonPlan } from '../types';

export const EXTRA_CHAPTER_LESSONS: Record<string, ChapterLessonPlan> = {
  // ==================== MATEMATIKA KURIKULUM MERDEKA (11 BAB BARU) ====================
  'mtk-vii-aljabar': {
    topicId: 'mtk-vii-aljabar',
    learningObjectives: [
      'Mengidentifikasi variabel, koefisien, konstanta, dan suku sejenis dalam suatu ekspresi aljabar.',
      'Menyederhanakan penjumlahan, pengurangan, serta perkalian suku dua bentuk aljabar secara teliti.',
      'Memfaktorkan bentuk kuadrat sederhana dan memodelkan soal cerita geometri ke dalam kalimat aljabar.',
    ],
    prerequisiteSummary:
      'Kuasai sifat distributif dan operasi hitung bilangan bulat positif maupun negatif dari Bab 1 Kelas VII.',
    stages: [
      {
        stageNumber: 1,
        title: 'Mengenal Unsur Aljabar & Suku Sejenis',
        explanation:
          'Bentuk aljabar tersusun dari variabel (huruf peubah), koefisien (angka pengali di depan variabel), dan konstanta (bilangan tetap). Dua suku disebut sejenis apabila memiliki huruf variabel dan pangkat yang persis sama.',
        keyEquation: '5x - 3y + 7 \\quad \\Rightarrow \\quad \\text{Koef. } x = 5,\\; \\text{Koef. } y = -3,\\; \\text{Konstanta} = 7',
        highlightNote:
          'Suku $4x^2$ TIDAK sejenis dengan $4x$ karena pangkat variabelnya berbeda; keduanya tidak boleh dijumlahkan.',
      },
      {
        stageNumber: 2,
        title: 'Penjumlahan, Pengurangan & Hukum Distributif',
        explanation:
          'Gabungkan koefisien pada suku-suku sejenis. Apabila ada tanda minus di depan kurung, kalikan tanda negatif ke seluruh suku di dalam kurung.',
        keyEquation: 'a(b + c) = ab + ac, \\qquad -(2x - 5) = -2x + 5',
        highlightNote:
          'Selalu sertakan tanda di sebelah kiri koefisien ketika mengelompokkan suku sejenis.',
      },
      {
        stageNumber: 3,
        title: 'Perkalian Suku Dua & Identitas Istimewa',
        explanation:
          'Perkalian dua kurung $(ax + b)(cx + d)$ dilakukan dengan mengalikan setiap suku kurung pertama ke setiap suku kurung kedua, lalu menggabungkan suku sejenis di tengah.',
        keyEquation: '(a + b)^2 = a^2 + 2ab + b^2, \\qquad (a - b)(a + b) = a^2 - b^2',
        highlightNote:
          'Kesalahan paling klasik: menulis $(x + 3)^2 = x^2 + 9$. Yang benar ada suku tengah $2 \\cdot x \\cdot 3 = 6x$!',
      },
      {
        stageNumber: 4,
        title: 'Pemfaktoran Dasar Bentuk Kuadrat',
        explanation:
          'Memfaktorkan $x^2 + bx + c$ menjadi $(x + p)(x + q)$ berarti mencari pasangan bilangan bulat $p$ dan $q$ sehingga $p + q = b$ dan $p \\cdot q = c$.',
        keyEquation: 'x^2 + (p + q)x + pq = (x + p)(x + q)',
        highlightNote:
          'Selalu uji balik hasil pemfaktoranmu dengan mengalikan ulang secara cepat.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Menyederhanakan Selisih Perkalian Kurung',
      problem: 'Tentukan bentuk paling sederhana dari $4(3x - 2) - 3(2x - 5)$!',
      steps: [
        'Kalikan kurung pertama: $4(3x - 2) = 12x - 8$.',
        'Kalikan kurung kedua beserta tanda negatifnya: $-3(2x - 5) = -6x + 15$.',
        'Kelompokkan suku sejenis: $(12x - 6x) + (-8 + 15) = 6x + 7$.',
      ],
      finalAnswer: '$6x + 7$',
    },
    commonPitfall:
      'Lupa mengalikan tanda minus pada suku kedua di dalam kurung serta menulis $(-3)^2$ menjadi $-9$ saat substitusi.',
    mediaGuide:
      'Putar video pembahasan soal Aljabar (termasuk Soal TKA keliling segitiga aljabar) untuk melihat langkah penyederhanaan yang terstruktur.',
  },

  'mtk-vii-garis-sudut-bangun': {
    topicId: 'mtk-vii-garis-sudut-bangun',
    learningObjectives: [
      'Menghitung besar sudut berpenyiku, berpelurus, bertolak belakang, serta sudut pada dua garis sejajar.',
      'Menentukan luas dan keliling segitiga, jajargenjang, trapesium, dan belah ketupat.',
      'Menyelesaikan masalah gabungan sudut garis sejajar dan sifat segiempat pada soal TKA.',
    ],
    prerequisiteSummary:
      'Kuasai penyelesaian PLSV sederhana ($5x + 30 = 180$) serta luas persegi panjang dan segitiga dari Pengantar SD.',
    stages: [
      {
        stageNumber: 1,
        title: 'Sudut Berpenyiku, Berpelurus & Bertolak Belakang',
        explanation:
          'Dua sudut saling berpenyiku berjumlah $90^\\circ$, dua sudut saling berpelurus berjumlah $180^\\circ$, dan dua sudut bertolak belakang besarnya selalu sama persis.',
        keyEquation: '\\angle A + \\angle B = 90^\\circ \\text{ (Penyiku)}, \\qquad \\angle A + \\angle B = 180^\\circ \\text{ (Pelurus)}',
        highlightNote:
          'Pada segitiga apa pun, jumlah ketiga sudut dalamnya selalu $180^\\circ$; pada segiempat selalu $360^\\circ$.',
      },
      {
        stageNumber: 2,
        title: 'Garis Sejajar Dipotong Garis Transversal',
        explanation:
          'Apabila dua garis sejajar dipotong garis ketiga, pasangan sudut sehadap, dalam berseberangan, dan luar berseberangan bernilai SAMA BESAR. Sementara sudut dalam sepihak dan luar sepihak berjumlah $180^\\circ$.',
        keyEquation: '\\angle_{\\text{dalam sepihak 1}} + \\angle_{\\text{dalam sepihak 2}} = 180^\\circ',
        highlightNote:
          'Gunakan garis bantu sejajar tambahan apabila ada garis yang patah membentuk sudut di antara dua garis sejajar.',
      },
      {
        stageNumber: 3,
        title: 'Segitiga, Jajargenjang & Trapesium',
        explanation:
          'Alas dan tinggi bangun datar selalu tegak lurus ($90^\\circ$). Trapesium memadukan dua sisi sejajar dengan tinggi tegak lurus di antara keduanya.',
        keyEquation: 'L_{\\triangle} = \\frac{1}{2} a t, \\qquad L_{\\text{trap}} = \\frac{a + b}{2} \\cdot t',
        highlightNote:
          'Pada trapesium sama kaki, selisih dua sisi sejajar dibagi dua menjadi alas segitiga siku-siku di kanan-kiri.',
      },
      {
        stageNumber: 4,
        title: 'Belah Ketupat & Layang-Layang',
        explanation:
          'Kedua diagonal belah ketupat dan layang-layang selalu berpotongan saling tegak lurus. Luasnya adalah setengah hasil kali kedua diagonalnya.',
        keyEquation: 'L = \\frac{d_1 \\times d_2}{2}',
        highlightNote:
          'Hati-hati: diagonal bukan keliling! Untuk mencari keliling belah ketupat, cari sisi miring dari setengah kedua diagonalnya.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Garis Sejajar & Sudut Berpelurus',
      problem:
        'Dua garis sejajar dipotong transversal. Sudut luar sepihaknya bernilai $(4x + 10)^\\circ$ dan $(x + 20)^\\circ$. Tentukan nilai $x$ dan besar sudut terbesarnya!',
      steps: [
        'Sudut luar sepihak berjumlah $180^\\circ$: $(4x + 10) + (x + 20) = 180$.',
        'Sederhanakan: $5x + 30 = 180 \\implies 5x = 150 \\implies x = 30$.',
        'Hitung besar masing-masing sudut: $4(30) + 10 = 130^\\circ$ dan $30 + 20 = 50^\\circ$.',
      ],
      finalAnswer: '$x = 30$ dengan sudut terbesar $130^\\circ$',
    },
    commonPitfall:
      'Menyamakan sudut dalam sepihak ($a = b$) padahal seharusnya dijumlahkan sama dengan $180^\\circ$ ($a + b = 180^\\circ$).',
    mediaGuide:
      'Tonton seluruh 5 video pembahasan soal untuk menguasai perbandingan penyiku–pelurus serta keliling trapesium sama kaki.',
  },

  'mtk-vii-penyajian-data': {
    topicId: 'mtk-vii-penyajian-data',
    learningObjectives: [
      'Menafsirkan tabel frekuensi, diagram batang, dan diagram garis untuk melihat selisih serta tren perubahan.',
      'Mengonversi data diagram lingkaran dalam satuan derajat ($360^\\circ$) maupun persentase ($100\\%$).',
      'Menyelesaikan soal perbandingan antar kategori diagram lingkaran secara efisien.',
    ],
    prerequisiteSummary:
      'Kuasai penyederhanaan pecahan, persentase, serta perbandingan senilai dari Pengantar SD dan Rasio Kelas VII.',
    stages: [
      {
        stageNumber: 1,
        title: 'Tabel Frekuensi & Diagram Batang',
        explanation:
          'Diagram batang menampilkan tinggi batang sesuai frekuensi masing-masing kategori terpisah sehingga mudah melihat kategori terbanyak, tersedikit, atau ketuntasan terhadap KKM.',
        highlightNote:
          'Perhatikan kata "minimal $8$" atau "$\\ge 8$": frekuensi skor $8$ ikut dijumlahkan.',
      },
      {
        stageNumber: 2,
        title: 'Membaca Tren pada Diagram Garis',
        explanation:
          'Diagram garis menghubungkan nilai pengamatan berurutan waktu (jam, hari, bulan, tahun). Kenaikan paling tajam terlihat dari selisih vertikal terbesar antar dua titik bersebelahan.',
        highlightNote:
          'Garis mendatar menunjukkan tidak ada perubahan; garis turun menunjukkan penurunan nilai.',
      },
      {
        stageNumber: 3,
        title: 'Diagram Lingkaran Derajat ($360^\\circ$)',
        explanation:
          'Satu putaran lingkaran penuh tepat $360^\\circ$. Nilai suatu juring dihitung dengan membandingkan sudut pusatnya terhadap $360^\\circ$ lalu dikalikan total seluruh data.',
        keyEquation: '\\text{Jumlah}_A = \\frac{\\theta_A}{360^\\circ} \\times N_{\\text{total}}',
        highlightNote:
          'Sudut siku-siku ($90^\\circ$) selalu bernilai tepat seperempat ($\\frac{1}{4}$) dari total data.',
      },
      {
        stageNumber: 4,
        title: 'Diagram Lingkaran Persentase & Perbandingan Langsung',
        explanation:
          'Satu lingkaran penuh sama dengan $100\\%$. Jika total data belum diketahui namun salah satu kategori diketahui nilainya, bandingkan langsung sudut atau persen kedua kategori.',
        keyEquation: '\\text{Nilai}_A = \\frac{\\theta_A}{\\theta_B} \\times \\text{Nilai}_B',
        highlightNote:
          'Untuk mencari selisih dua kategori, kurangkan persentase atau sudutnya lebih dahulu sebelum dikali total.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Diagram Lingkaran Tanpa Total Awal',
      problem:
        'Pada diagram lingkaran hobi siswa, Futsal $135^\\circ$, Basket $90^\\circ$, dan sisanya Voli. Jika ada $60$ siswa gemar Basket, berapa banyak siswa gemar Voli?',
      steps: [
        'Hitung sudut juring Voli: $360^\\circ - (135^\\circ + 90^\\circ) = 360^\\circ - 225^\\circ = 135^\\circ$.',
        'Bandingkan langsung dengan Basket: $\\text{Voli} = \\frac{135^\\circ}{90^\\circ} \\times 60 = \\frac{3}{2} \\times 60 = 90$ siswa.',
      ],
      finalAnswer: '$90$ siswa',
    },
    commonPitfall:
      'Memakai pembagi $100$ padahal satuannya derajat ($360^\\circ$), atau sebaliknya memakai $360$ untuk angka persentase.',
    mediaGuide:
      'Putar video pembahasan soal TKA selisih panen diagram lingkaran untuk melihat trik penyederhanaan hitung tanpa mencari total awal.',
  },

  'mtk-viii-pola-barisan': {
    topicId: 'mtk-viii-pola-barisan',
    learningObjectives: [
      'Menemukan aturan pola bilangan khusus seperti persegi, segitiga, persegi panjang, dan Fibonacci.',
      'Menghitung suku ke-$n$ ($U_n$) serta jumlah $n$ suku pertama ($S_n$) barisan dan deret aritmetika.',
      'Menyelesaikan soal aplikasi barisan geometri sederhana (pembelahan bakteri/pertumbuhan).',
    ],
    prerequisiteSummary:
      'Kuasai bentuk aljabar linear serta aturan bilangan berpangkat dasar dari Kelas VIII Bab 1.',
    stages: [
      {
        stageNumber: 1,
        title: 'Pola Bilangan & Konfigurasi Objek',
        explanation:
          'Mengubah gambar noktah/batang korek api menjadi barisan angka membantu melihat pola penambahannya. Pola segitiga ke-$n$ adalah $\\frac{n(n+1)}{2}$, pola persegi $n^2$, dan pola Fibonacci menjumlahkan dua suku sebelumnya.',
        keyEquation: 'T_n = \\frac{n(n + 1)}{2}, \\qquad P_n = n^2',
        highlightNote:
          'Uji rumus pola $n$ selalu terhadap suku ke-$1$, ke-$2$, dan ke-$3$ sebelum memakainya untuk suku besar.',
      },
      {
        stageNumber: 2,
        title: 'Barisan Aritmetika ($U_n$)',
        explanation:
          'Barisan aritmetika memiliki selisih antarsuku tetap yang disebut beda ($b = U_2 - U_1$). Untuk mencapai suku ke-$n$ dari suku awal $a$, terdapat $(n - 1)$ kali penambahan beda.',
        keyEquation: 'U_n = a + (n - 1)b, \\qquad b = \\frac{U_p - U_q}{p - q}',
        highlightNote:
          'Rumus beda dua suku berjauhan $b = \\frac{U_p - U_q}{p - q}$ memotong banyak waktu dibanding menyusun SPLDV!',
      },
      {
        stageNumber: 3,
        title: 'Deret Aritmetika ($S_n$)',
        explanation:
          'Deret aritmetika menjumlahkan $n$ suku pertama barisan aritmetika. Gunakan rumus $(a + U_n)$ bila suku terakhir sudah diketahui, atau rumus $(2a + (n-1)b)$ jika baru diketahui $a$ dan $b$.',
        keyEquation: 'S_n = \\frac{n}{2}\\bigl(2a + (n - 1)b\\bigr) = \\frac{n}{2}(a + U_n)',
        highlightNote:
          'Kata kunci soal: "baris ke-$k$" berarti $U_k$, sedangkan "jumlah total seluruhnya hingga baris ke-$k$" berarti $S_k$.',
      },
      {
        stageNumber: 4,
        title: 'Barisan Geometri & Pembelahan Sel',
        explanation:
          'Pada barisan geometri, tiap suku diperoleh dengan mengalikan rasio tetap $r$. Pada pembelahan bakteri setiap periode $T$, banyaknya fase pembelahan $k = t/T$ dipakai langsung sebagai pangkat.',
        keyEquation: 'U_n = a \\cdot r^{n - 1}, \\qquad N_{\\text{bakteri}} = N_0 \\cdot r^{t/T}',
        highlightNote:
          'Pada pembelahan bakteri dari waktu $t = 0$, $N_0$ belum mengalami pembelahan sehingga $t/T$ tidak dikurangi $1$.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Menentukan $S_{15}$ dari Dua Suku Berjauhan',
      problem: 'Diketahui barisan aritmetika dengan $U_4 = 17$ dan $U_{10} = 41$. Hitung $S_{15}$!',
      steps: [
        'Hitung beda: $b = \\frac{41 - 17}{10 - 4} = \\frac{24}{6} = 4$.',
        'Cari suku pertama $a = U_4 - 3b = 17 - 12 = 5$.',
        'Hitung $S_{15} = \\frac{15}{2}(2(5) + 14(4)) = \\frac{15}{2}(10 + 56) = \\frac{15}{2}(66) = 15 \\times 33 = 495$.',
      ],
      finalAnswer: '$495$',
    },
    commonPitfall:
      'Menggunakan $r^{n}$ alih-alih $r^{n-1}$ pada suku ke-$n$ geometri biasa, atau sebaliknya mengurangi $1$ pada pangkat soal pembelahan bakteri.',
    mediaGuide:
      'Tonton video pembahasan soal aula kursi dan pembelahan bakteri agar tidak tertukar antara $U_n$ dan $S_n$.',
  },

  'mtk-viii-relasi-fungsi': {
    topicId: 'mtk-viii-relasi-fungsi',
    learningObjectives: [
      'Membedakan relasi biasa dengan fungsi (pemetaan) serta menentukan domain, kodomain, dan range.',
      'Menghitung banyaknya pemetaan yang mungkin dari himpunan $A$ ke $B$ maupun korespondensi satu-satu.',
      'Menentukan nilai fungsi dan menyusun rumus fungsi linear $f(x) = ax + b$ dari dua nilai yang diketahui.',
    ],
    prerequisiteSummary:
      'Kuasai substitusi bilangan bulat negatif pada bentuk aljabar serta sistem persamaan dua variabel sederhana.',
    stages: [
      {
        stageNumber: 1,
        title: 'Syarat Mutlak Fungsi (Pemetaan)',
        explanation:
          'Suatu relasi dari himpunan $A$ ke $B$ adalah fungsi jika dan hanya jika setiap anggota $A$ memiliki TEPAT SATU pasangan di $B$. Pada himpunan pasangan berurutan $(x, y)$, tidak boleh ada nilai $x$ yang muncul lebih dari satu kali.',
        highlightNote:
          'Anggota kodomain $B$ boleh menerima lebih dari satu panah atau tidak terpanah sama sekali—syarat ketat hanya berlaku pada domain $A$.',
      },
      {
        stageNumber: 2,
        title: 'Domain, Kodomain, Range & Banyak Pemetaan',
        explanation:
          'Domain adalah daerah asal ($A$), kodomain adalah daerah kawan ($B$), dan range adalah himpunan bagian $B$ yang benar-benar mendapat pasangan. Banyak pemetaan $A \\to B$ bernilai $n(B)^{n(A)}$.',
        keyEquation: 'n(A \\to B) = \\bigl(n(B)\\bigr)^{n(A)}',
        highlightNote:
          'Ingat jembatan "Tujuan pangkat Asal" agar posisi $n(B)$ dan $n(A)$ tidak pernah tertukar.',
      },
      {
        stageNumber: 3,
        title: 'Menghitung Nilai Fungsi & Prapeta',
        explanation:
          'Untuk menghitung $f(k)$, ganti setiap $x$ dengan $k$. Apabila bentuknya $f(px + q) = mx + c$ dan diminta $f(k)$, samakan terlebih dahulu $px + q = k$ untuk mencari $x$ yang tepat.',
        keyEquation: 'f(x) = ax + b',
        highlightNote:
          'Mencari nilai $x$ jika diketahui $f(x) = y_0$ berarti memecahkan persamaan $ax + b = y_0$.',
      },
      {
        stageNumber: 4,
        title: 'Menyusun Rumus Fungsi $f(x) = ax + b$',
        explanation:
          'Jika diketahui $f(x_1) = y_1$ dan $f(x_2) = y_2$, gradien fungsi langsung didapat dari $a = \\frac{y_2 - y_1}{x_2 - x_1}$, lalu substitusi salah satu titik untuk memperoleh konstanta $b$.',
        keyEquation: 'a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}, \\qquad b = f(x_1) - a x_1',
        highlightNote:
          'Setelah $a$ dan $b$ ketemu, cek ulang dengan mensubstitusi titik kedua untuk menjamin nol kesalahan hitung.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Menyusun Fungsi Linear & Mencari Bayangan',
      problem: 'Diketahui $f(x) = ax + b$ dengan $f(-1) = -7$ dan $f(3) = 5$. Tentukan nilai $f(10)$!',
      steps: [
        'Hitung $a = \\frac{5 - (-7)}{3 - (-1)} = \\frac{12}{4} = 3$.',
        'Cari $b$ menggunakan $f(3) = 5$: $3(3) + b = 5 \\implies b = 5 - 9 = -4$.',
        'Jadi $f(x) = 3x - 4$, sehingga $f(10) = 3(10) - 4 = 26$.',
      ],
      finalAnswer: '$26$',
    },
    commonPitfall:
      'Membalik basis dan pangkat pada $n(B)^{n(A)}$, serta langsung memasukkan $k$ ke ruas kanan pada fungsi berbentuk $f(2x - 1)$.',
    mediaGuide:
      'Tonton video pembahasan soal fungsi tarif taksi online dan soal substitusi $f(2x-1)$ pada daftar video di samping.',
  },

  'mtk-viii-garis-lurus': {
    topicId: 'mtk-viii-garis-lurus',
    learningObjectives: [
      'Menghitung gradien ($m$) dari grafik, dua titik, maupun persamaan eksplisit/implisit garis lurus.',
      'Menentukan persamaan garis baru yang sejajar atau tegak lurus terhadap suatu garis acuan.',
      'Menyusun persamaan garis dari titik potong sumbu-$X$ dan sumbu-$Y$ pada koordinat Cartesius.',
    ],
    prerequisiteSummary:
      'Kuasai operasi bilangan negatif pada pembagian serta rumus fungsi linear $f(x) = ax + b$.',
    stages: [
      {
        stageNumber: 1,
        title: 'Makna & Rumus Gradien ($m$)',
        explanation:
          'Gradien adalah ukuran kemiringan garis lurus yang menunjukkan perubahan $y$ setiap kenaikan $1$ satuan $x$. Garis yang naik ke kanan memiliki gradien positif, sedangkan yang turun ke kanan bergradien negatif.',
        keyEquation: 'm = \\frac{y_2 - y_1}{x_2 - x_1}',
        highlightNote:
          'Garis mendatar sejajar sumbu-$X$ memiliki $m = 0$; garis tegak sejajar sumbu-$Y$ gradiennya tak terdefinisi.',
      },
      {
        stageNumber: 2,
        title: 'Membaca Gradien dari Bentuk Persamaan',
        explanation:
          'Pada bentuk eksplisit $y = mx + c$, gradien adalah koefisien $x$. Pada bentuk implisit $ax + by + c = 0$, ubah ke bentuk $y$ atau pakai rumus langsung $m = -\\frac{a}{b}$.',
        keyEquation: 'y = mx + c, \\qquad ax + by + c = 0 \\implies m = -\\frac{a}{b}',
        highlightNote:
          'Pastikan $x$ dan $y$ berada pada sisi yang sama dari tanda $=$ sebelum memakai $-\\frac{a}{b}$.',
      },
      {
        stageNumber: 3,
        title: 'Syarat Dua Garis Sejajar & Tegak Lurus',
        explanation:
          'Dua garis sejajar memiliki kecondongan persis sama ($m_1 = m_2$). Dua garis yang saling berpotongan membentuk sudut siku-siku $90^\\circ$ memenuhi perkalian gradien $m_1 \\cdot m_2 = -1$.',
        keyEquation: 'm_1 = m_2 \\text{ (Sejajar)}, \\qquad m_2 = -\\frac{1}{m_1} \\text{ (Tegak Lurus)}',
        highlightNote:
          'Untuk mencari $m_2$ yang tegak lurus dengan $m_1 = -\\frac{3}{4}$, cukup balik pecahannya dan ganti tanda menjadi $+\\frac{4}{3}$.',
      },
      {
        stageNumber: 4,
        title: 'Menyusun Persamaan Garis Lurus',
        explanation:
          'Apabila diketahui sebuah titik $(x_1, y_1)$ dan gradien $m$, masukkan ke $y - y_1 = m(x - x_1)$. Apabila diketahui titik potong $(a, 0)$ dan $(0, b)$ pada sumbu koordinat, langsung pakai $bx + ay = ab$.',
        keyEquation: 'y - y_1 = m(x - x_1), \\qquad bx + ay = a \\cdot b',
        highlightNote:
          'Selalu uji persamaan akhir dengan memasukkan koordinat titik yang dilalui untuk verifikasi.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Garis Tegak Lurus Melalui Satu Titik',
      problem: 'Tentukan persamaan garis melalui $(-2, 3)$ dan tegak lurus garis $x + 3y = 6$!',
      steps: [
        'Cari gradien garis acuan: $m_1 = -\\frac{a}{b} = -\\frac{1}{3}$.',
        'Karena tegak lurus, balik dan ubah tanda: $m_2 = +3$.',
        'Masukkan ke $y - y_1 = m_2(x - x_1)$: $y - 3 = 3(x - (-2)) \\implies y - 3 = 3x + 6 \\implies y = 3x + 9$.',
      ],
      finalAnswer: '$y = 3x + 9$',
    },
    commonPitfall:
      'Terbalik meletakkan $\\frac{\\Delta x}{\\Delta y}$ saat menghitung gradien atau lupa membalik tanda pada syarat tegak lurus.',
    mediaGuide:
      'Putar seluruh 5 video pembahasan soal Persamaan Garis Lurus untuk memahami trik cepat $bx + ay = ab$.',
  },

  'mtk-viii-lingkaran': {
    topicId: 'mtk-viii-lingkaran',
    learningObjectives: [
      'Menghitung besar sudut pusat, sudut keliling, serta sudut segiempat tali busur pada lingkaran.',
      'Menentukan panjang busur dan luas juring berdasarkan perbandingan sudut pusat terhadap $360^\\circ$.',
      'Menghitung panjang garis singgung persekutuan luar maupun persekutuan dalam dua lingkaran.',
    ],
    prerequisiteSummary:
      'Kuasai keliling dan luas lingkaran dari Pengantar SD serta Teorema Pythagoras dari Bab sebelumnya.',
    stages: [
      {
        stageNumber: 1,
        title: 'Sudut Pusat, Sudut Keliling & Tali Busur',
        explanation:
          'Sudut pusat yang menghadap busur yang sama besarnya dua kali sudut keliling. Akibatnya, sudut keliling yang menghadap diameter (sudut pusat $180^\\circ$) selalu bernilai $90^\\circ$.',
        keyEquation: '\\angle_{\\text{pusat}} = 2 \\cdot \\angle_{\\text{keliling}}, \\qquad \\angle A + \\angle C = 180^\\circ \\text{ (Tali Busur)}',
        highlightNote:
          'Pada segiempat tali busur, pasangan sudut yang saling berhadapan selalu berjumlah $180^\\circ$.',
      },
      {
        stageNumber: 2,
        title: 'Panjang Busur & Luas Juring',
        explanation:
          'Busur adalah bagian dari keliling lingkaran, sedangkan juring adalah bagian dari luas lingkaran, sehingga keduanya berbanding lurus dengan sudut pusat $\\theta$ terhadap $360^\\circ$.',
        keyEquation: '\\text{Busur} = \\frac{\\theta}{360^\\circ} \\cdot 2\\pi r, \\qquad L_{\\text{juring}} = \\frac{\\theta}{360^\\circ} \\cdot \\pi r^2',
        highlightNote:
          'Apabila diketahui keliling lingkaran atau luas juring tanpa sudut, cukup kalikan rasio $\\frac{\\theta_1}{\\theta_2}$ untuk mencari juring lain.',
      },
      {
        stageNumber: 3,
        title: 'Garis Singgung Persekutuan Luar (GSPL)',
        explanation:
          'Garis singgung selalu tegak lurus terhadap jari-jari di titik singgung. Dengan menggeser garis singgung luar sejajar ke pusat lingkaran kecil, terbentuk segitiga siku-siku dengan sisi tegak $(R - r)$ dan hipotenusa jarak kedua pusat $p$.',
        keyEquation: 'l = \\sqrt{p^2 - (R - r)^2}',
        highlightNote:
          'Jarak pusat $p$ selalu paling panjang karena berperan sebagai sisi miring segitiga siku-siku!',
      },
      {
        stageNumber: 4,
        title: 'Garis Singgung Persekutuan Dalam (GSPD)',
        explanation:
          'Garis singgung dalam menyilang di antara kedua lingkaran. Pada segitiga bantu yang terbentuk, panjang sisi tegaknya adalah jumlah kedua jari-jari $(R + r)$.',
        keyEquation: 'd = \\sqrt{p^2 - (R + r)^2}',
        highlightNote:
          'Ingat: Luar $\\to$ kuRang $(R - r)$, Dalam $\\to$ di-tamBah $(R + r)$.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Mencari Jari-Jari dari Garis Singgung Luar',
      problem:
        'Jarak pusat dua lingkaran $25\\text{ cm}$, panjang GSPL $24\\text{ cm}$, dan jari-jari lingkaran besar $15\\text{ cm}$. Berapa jari-jari lingkaran kecil?',
      steps: [
        'Cari selisih jari-jari: $(R - r)^2 = p^2 - l^2 = 25^2 - 24^2 = 625 - 576 = 49$.',
        'Tarik akar: $R - r = \\sqrt{49} = 7\\text{ cm}$.',
        'Substitusi $R = 15$: $15 - r = 7 \\implies r = 8\\text{ cm}$.',
      ],
      finalAnswer: '$8\\text{ cm}$',
    },
    commonPitfall:
      'Tertukar memakai $R + r$ pada garis singgung luar atau menggunakan diameter alih-alih jari-jari pada rumus.',
    mediaGuide:
      'Putar seluruh 5 video pembahasan soal Lingkaran untuk melatih kecepatan pengenalan tripel Pythagoras pada soal garis singgung.',
  },

  'mtk-viii-bangun-ruang-datar': {
    topicId: 'mtk-viii-bangun-ruang-datar',
    learningObjectives: [
      'Menghitung panjang kerangka rusuk, diagonal bidang, diagonal ruang, luas, dan volume kubus serta balok.',
      'Menentukan luas permukaan dan volume prisma tegak dengan alas segitiga maupun segiempat.',
      'Menghitung volume serta luas permukaan limas segiempat beraturan dengan tinggi sisi tegak Pythagoras.',
    ],
    prerequisiteSummary:
      'Kuasai luas bangun datar (segitiga, belah ketupat, persegi panjang) dari Kelas VII serta Teorema Pythagoras.',
    stages: [
      {
        stageNumber: 1,
        title: 'Kubus & Balok (Rusuk, Diagonal & Luas)',
        explanation:
          'Kubus dan balok masing-masing mempunyai $12$ rusuk, $6$ sisi, dan $8$ titik sudut. Pada kubus bersisi $s$, diagonal bidang bernilai $s\\sqrt{2}$ dan diagonal ruang bernilai $s\\sqrt{3}$.',
        keyEquation: 'K_{\\text{balok}} = 4(p + l + t), \\qquad L_{\\text{balok}} = 2(pl + pt + lt)',
        highlightNote:
          'Untuk balok tanpa tutup (seperti akuarium/bak mandi), luas sisi atas $p \\cdot l$ hanya dihitung satu kali (bagian alas saja).',
      },
      {
        stageNumber: 2,
        title: 'Prisma Tegak (Sisi Alas & Tutup Kongruen)',
        explanation:
          'Setiap bangun ruang dengan alas dan tutup kongruen serta rusuk tegak lurus alas disebut prisma. Volume prisma selalu Luas Alas dikali Tinggi, sedangkan luas permukaannya 2 kali luas alas ditambah selimut keliling alas kali tinggi.',
        keyEquation: 'V_{\\text{prisma}} = L_{\\text{alas}} \\times t, \\qquad L_p = 2L_{\\text{alas}} + K_{\\text{alas}} \\cdot t',
        highlightNote:
          'Alas prisma bisa menghadap ke samping saat bangun dibaringkan—pastikan memilih dua sisi sejajar kongruen sebagai alas.',
      },
      {
        stageNumber: 3,
        title: 'Volume Limas ($\\frac{1}{3}$ Prisma)',
        explanation:
          'Limas memiliki satu alas dan puncak meruncing ke satu titik, sehingga volumenya tepat sepertiga volume prisma yang alas dan tingginya sama.',
        keyEquation: 'V_{\\text{limas}} = \\frac{1}{3} \\times L_{\\text{alas}} \\times t_{\\text{limas}}',
        highlightNote:
          'Tinggi pada rumus volume adalah tinggi tegak lurus dari puncak langsung ke titik tengah bidang alas.',
      },
      {
        stageNumber: 4,
        title: 'Luas Permukaan Limas & Tinggi Sisi Tegak',
        explanation:
          'Sisi tegak limas berbentuk segitiga miring. Tinggi segitiga sisi tegak ($t_s$) dicari terlebih dahulu menggunakan Teorema Pythagoras antara tinggi limas $t$ dan setengah panjang rusuk alas.',
        keyEquation: 't_{\\text{segitiga}} = \\sqrt{t_{\\text{limas}}^2 + \\left(\\frac{s}{2}\\right)^2}, \\qquad L_p = L_{\\text{alas}} + \\sum L_{\\triangle\\text{tegak}}',
        highlightNote:
          'Jangan pernah memasukkan tinggi limas $t$ langsung sebagai tinggi segitiga selimut limas!',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Volume Limas Persegi dari Keliling Alas',
      problem: 'Limas segiempat beraturan memiliki keliling alas $40\\text{ cm}$ dan tinggi sisi tegaknya $13\\text{ cm}$. Hitung volumenya!',
      steps: [
        'Cari panjang sisi alas persegi: $s = \\frac{40}{4} = 10\\text{ cm} \\implies L_{\\text{alas}} = 10^2 = 100\\text{ cm}^2$.',
        'Cari tinggi limas $t$ memakai Pythagoras dengan setengah sisi alas ($5\\text{ cm}$): $t = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12\\text{ cm}$.',
        'Hitung volume limas: $V = \\frac{1}{3} \\times 100 \\times 12 = 400\\text{ cm}^3$.',
      ],
      finalAnswer: '$400\\text{ cm}^3$',
    },
    commonPitfall:
      'Tertukar antara tinggi limas tegak dengan tinggi sisi tegak miring, serta lupa faktor $2$ pada alas prisma.',
    mediaGuide:
      'Tonton video pembahasan soal Prisma Belah Ketupat dan Limas untuk memantapkan perbedaan tinggi limas vs tinggi sisi tegak.',
  },

  'mtk-viii-statistika': {
    topicId: 'mtk-viii-statistika',
    learningObjectives: [
      'Menghitung ukuran pemusatan data (mean, median, modus) dari daftar data maupun tabel frekuensi.',
      'Menyelesaikan masalah rata-rata gabungan dua kelompok serta nilai siswa susulan.',
      'Menentukan ukuran penyebaran data: jangkauan, kuartil ($Q_1, Q_2, Q_3$), dan jangkauan interkuartil.',
    ],
    prerequisiteSummary:
      'Kuasai membaca diagram dan tabel frekuensi dasar dari Kelas VII Bab 6 (Data dan Diagram).',
    stages: [
      {
        stageNumber: 1,
        title: 'Mean, Median & Modus pada Tabel Frekuensi',
        explanation:
          'Mean adalah jumlah hasil kali nilai dengan frekuensinya dibagi total frekuensi. Median ($Q_2$) adalah nilai tengah setelah data diurutkan. Modus adalah nilai berfrekuensi paling tinggi.',
        keyEquation: '\\bar{x} = \\frac{\\sum (x_i \\cdot f_i)}{\\sum f_i}',
        highlightNote:
          'Buat kolom frekuensi kumulatif di sebelah tabel agar posisi data ke-$\\frac{n+1}{2}$ langsung ditemukan dalam hitungan detik.',
      },
      {
        stageNumber: 2,
        title: 'Rata-Rata Gabungan & Perubahan Data',
        explanation:
          'Saat dua kelompok digabung, jumlahkan total nilai masing-masing kelompok ($n_1\\bar{x}_1 + n_2\\bar{x}_2$) lalu bagi dengan total anggota ($n_1 + n_2$).',
        keyEquation: '\\bar{x}_{\\text{gab}} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}',
        highlightNote:
          'Metode cepat: perbandingan selisih rata-rata ke nilai gabungan berbanding terbalik dengan rasio jumlah siswa.',
      },
      {
        stageNumber: 3,
        title: 'Kuartil ($Q_1, Q_2, Q_3$)',
        explanation:
          'Setelah data diurutkan dari terkecil ke terbesar, $Q_2$ membagi data menjadi separuh kiri dan separuh kanan. Kuartil bawah ($Q_1$) adalah median separuh kiri, sedangkan kuartil atas ($Q_3$) adalah median separuh kanan.',
        highlightNote:
          'Apabila banyaknya data ganjil, data tepat di posisi $Q_2$ tidak dimasukkan saat mencari $Q_1$ dan $Q_3$.',
      },
      {
        stageNumber: 4,
        title: 'Jangkauan & Jangkauan Interkuartil',
        explanation:
          'Jangkauan ($R$) mengukur rentang data ekstrem ($x_{\\max} - x_{\\min}$), sementara Jangkauan Interkuartil ($H = Q_3 - Q_1$) mengukur sebaran $50\\%$ data bagian tengah sehingga tidak terpengaruh nilai pencilan ekstrem.',
        keyEquation: 'R = x_{\\max} - x_{\\min}, \\qquad H = Q_3 - Q_1',
        highlightNote:
          'Simpangan kuartil (jangkauan semi-interkuartil) bernilai setengah dari jangkauan interkuartil: $Q_d = \\frac{1}{2}(Q_3 - Q_1)$.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Kuartil & Jangkauan Interkuartil Data Genap',
      problem: 'Tentukan $Q_1, Q_2, Q_3$ dan jangkauan interkuartil dari data: $8, 4, 10, 6, 5, 12, 9, 7$!',
      steps: [
        'Urutkan data ($n = 8$): $4, 5, 6, 7, 8, 9, 10, 12$.',
        'Median $Q_2$ berada di antara data ke-4 dan ke-5: $Q_2 = \\frac{7 + 8}{2} = 7{,}5$.',
        'Separuh kiri ($4, 5, 6, 7$) $\\implies Q_1 = \\frac{5 + 6}{2} = 5{,}5$. Separuh kanan ($8, 9, 10, 12$) $\\implies Q_3 = \\frac{9 + 10}{2} = 9{,}5$.',
        'Jangkauan interkuartil $= 9{,}5 - 5{,}5 = 4$.',
      ],
      finalAnswer: '$Q_1 = 5{,}5$, $Q_2 = 7{,}5$, $Q_3 = 9{,}5$, Interkuartil $= 4$',
    },
    commonPitfall:
      'Langsung menentukan median atau kuartil sebelum data diurutkan dari kecil ke besar!',
    mediaGuide:
      'Putar video pembahasan soal TKA pemusatan data dan rata-rata gabungan pada pemutar video.',
  },

  'mtk-ix-transformasi': {
    topicId: 'mtk-ix-transformasi',
    learningObjectives: [
      'Menentukan bayangan titik dan garis akibat translasi $T(a,b)$ serta refleksi terhadap sumbu maupun garis $x=h$, $y=k$, $y=x$.',
      'Menerapkan aturan rotasi $90^\\circ$, $-90^\\circ$, dan $180^\\circ$ berpusat di $O(0,0)$ maupun titik sebarang.',
      'Menghitung bayangan dan perubahan luas bangun akibat dilatasi faktor skala $k$.',
    ],
    prerequisiteSummary:
      'Kuasai sistem koordinat Cartesius $(x, y)$, operasi bilangan negatif, dan kuadran grafik.',
    stages: [
      {
        stageNumber: 1,
        title: 'Translasi (Pergeseran)',
        explanation:
          'Translasi menggeser seluruh titik sejauh komponen horizontal $a$ (kanan $+$, kiri $-$) dan komponen vertikal $b$ (atas $+$, bawah $-$) tanpa memutar atau mengubah ukuran bangun.',
        keyEquation: 'P(x, y) \\xrightarrow{T\\binom{a}{b}} P\'(x + a, y + b)',
        highlightNote:
          'Jika terjadi dua translasi beruntun $T_1$ dilanjutkan $T_2$, cukup jumlahkan komponen keduanya menjadi satu translasi gabungan.',
      },
      {
        stageNumber: 2,
        title: 'Refleksi (Pencerminan)',
        explanation:
          'Jarak benda ke garis cermin selalu sama dengan jarak bayangan ke garis cermin pada arah tegak lurus. Garis cermin mendatar ($y = k$, sumbu-$X$) hanya mengubah koordinat $y$; garis tegak ($x = h$, sumbu-$Y$) hanya mengubah koordinat $x$.',
        keyEquation: 'M_x: (x,-y), \\quad M_y: (-x,y), \\quad M_{x=h}: (2h-x, y), \\quad M_{y=x}: (y,x)',
        highlightNote:
          'Pada pencerminan terhadap garis $y = -x$, koordinat bertukar tempat sekaligus berubah tanda menjadi $(-y, -x)$.',
      },
      {
        stageNumber: 3,
        title: 'Rotasi (Perputaran)',
        explanation:
          'Rotasi memutar titik sebesar sudut $\\alpha$ terhadap pusat putaran. Sudut positif berarti berlawanan arah jarum jam; sudut negatif searah jarum jam.',
        keyEquation: 'R_{+90^\\circ}: (-y, x), \\quad R_{-90^\\circ}: (y, -x), \\quad R_{180^\\circ}: (-x, -y)',
        highlightNote:
          'Jika pusat rotasinya $P(p, q)$ bukan $(0,0)$, geser ke pusat dulu $(x-p, y-q)$, terapkan rumus rotasi, lalu tambahkan kembali $(p, q)$.',
      },
      {
        stageNumber: 4,
        title: 'Dilatasi (Perkalian Ukuran)',
        explanation:
          'Dilatasi memperbesar ($|k| > 1$) atau memperkecil ($0 < |k| < 1$) jarak titik terhadap pusat dengan faktor skala $k$. Jika $k$ negatif, arah bayangan berbalik ke sisi seberang pusat.',
        keyEquation: 'D_{[O, k]}: (kx, ky), \\qquad L_{\\text{bayangan}} = k^2 \\cdot L_{\\text{awal}}',
        highlightNote:
          'Panjang sisi berubah sebesar $|k|$ kali, sedangkan luas bangun berubah sebesar $k^2$ kali!',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Komposisi Refleksi & Rotasi',
      problem: 'Titik $M(2, -5)$ dicerminkan terhadap garis $y = 1$, lalu dirotasikan $180^\\circ$ berpusat di $O(0,0)$. Tentukan bayangan akhirnya!',
      steps: [
        'Refleksi terhadap garis mendatar $y = 1$: $x$ tetap $2$, sedangkan $y\' = 2(1) - (-5) = 2 + 5 = 7$. Jadi $M\'(2, 7)$.',
        'Rotasi $180^\\circ$ pusat $O(0,0)$ mengubah tanda kedua koordinat: $M\'\'(-2, -7)$.',
      ],
      finalAnswer: '$M\'\'(-2, -7)$',
    },
    commonPitfall:
      'Lupa tanda kali $2$ pada $2h - x$ saat refleksi garis $x = h$, serta lupa mengkuadratkan $k$ saat mencari luas bayangan dilatasi.',
    mediaGuide:
      'Putar video pembahasan soal invers transformasi TKA untuk melatih logika bekerja mundur dari bayangan ke titik awal.',
  },

  'mtk-ix-kesebangunan': {
    topicId: 'mtk-ix-kesebangunan',
    learningObjectives: [
      'Membedakan kekongruenan dan kesebangunan bangun datar beserta syarat sudut dan sisinya.',
      'Menyelesaikan perbandingan segitiga sebangun, segitiga siku-siku dengan garis tinggi, dan garis sejajar trapesium.',
      'Menerapkan konsep kesebangunan pada bingkai foto serta pengukuran tinggi benda menggunakan bayangan.',
    ],
    prerequisiteSummary:
      'Kuasai perbandingan senilai (Kelas VII), garis sejajar dan sudut sehadap, serta Teorema Pythagoras.',
    stages: [
      {
        stageNumber: 1,
        title: 'Kekongruenan vs Kesebangunan',
        explanation:
          'Dua bangun KONGKUEN memiliki bentuk dan ukuran persis sama (kriteria segitiga: S-S-S, S-Sd-S, Sd-S-Sd). Dua bangun SEBANGUN memiliki bentuk sama meskipun ukurannya berbeda karena rasio semua sisi bersesuaian sama besar.',
        highlightNote:
          'Dua bangun yang sama sisi beraturan (seperti dua persegi atau dua segitiga sama sisi apa pun ukurannya) PASTI sebangun.',
      },
      {
        stageNumber: 2,
        title: 'Strategi Memasangkan Sisi Segitiga Sebangun',
        explanation:
          'Sisi yang bersesuaian selalu terletak tepat di hadapan pasangan sudut yang sama besar. Susun perbandingan secara konsisten: bangun kecil di pembilang semua, bangun besar di penyebut semua.',
        keyEquation: '\\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{AC}{PR}',
        highlightNote:
          'Pada segitiga bertumpuk oleh garis sejajar $DE \\parallel BC$, ingat perbandingan sisi sejajar: $\\frac{AD}{AB} = \\frac{DE}{BC}$ (pakai sisi penuh $AB = AD + DB$, bukan $DB$ saja!).',
      },
      {
        stageNumber: 3,
        title: 'Segitiga Siku-Siku Bergaris Tinggi & Trapesium',
        explanation:
          'Garis tinggi $CD$ dari sudut siku-siku $C$ membelah segitiga menjadi dua segitiga kecil yang sebangun satu sama lain dan sebangun dengan segitiga induk.',
        keyEquation: 'CD^2 = AD \\cdot DB, \\qquad EF_{\\text{trapesium}} = \\frac{DE \\cdot AB + EA \\cdot DC}{DE + EA}',
        highlightNote:
          'Rumus kali silang pada trapesium sangat hemat waktu karena langsung menjumlah hasil kali silang ruas dan sisi sejajar.',
      },
      {
        stageNumber: 4,
        title: 'Aplikasi Foto–Karton & Bayangan Tinggi Benda',
        explanation:
          'Jika foto sebangun dengan karton, rasio lebar foto terhadap lebar karton sama persis dengan rasio tinggi foto terhadap tinggi karton. Sinar matahari paralel pada waktu bersamaan membentuk segitiga sebangun antara objek dan bayangannya.',
        keyEquation: '\\frac{h_{\\text{objek}}}{b_{\\text{objek}}} = \\frac{h_{\\text{acuan}}}{b_{\\text{acuan}}}',
        highlightNote:
          'Samakan satuan tinggi dan bayangan (misal keduanya dalam meter atau sentimeter) sebelum melakukan perkalian silang.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Segitiga Bertumpuk Garis Sejajar',
      problem:
        'Pada $\\triangle ABC$, titik $D$ pada $AB$ dan $E$ pada $AC$ sehingga $DE \\parallel BC$. Jika $AD = 6\\text{ cm}$, $DB = 3\\text{ cm}$, dan $BC = 15\\text{ cm}$, tentukan panjang $DE$!',
      steps: [
        'Hitung panjang sisi utuh segitiga besar: $AB = AD + DB = 6 + 3 = 9\\text{ cm}$.',
        'Terapkan perbandingan kesebangunan segitiga kecil $ADE$ dan segitiga besar $ABC$: $\\frac{AD}{AB} = \\frac{DE}{BC}$.',
        '$\\frac{6}{9} = \\frac{DE}{15} \\implies \\frac{2}{3} = \\frac{DE}{15} \\implies DE = 10\\text{ cm}$.',
      ],
      finalAnswer: '$10\\text{ cm}$',
    },
    commonPitfall:
      'Membandingkan $\\frac{AD}{DB} = \\frac{DE}{BC}$! Padahal $DB$ hanya potongan sisi, seharusnya dibandingkan dengan sisi penuh $AB = AD + DB$.',
    mediaGuide:
      'Putar video pembahasan soal bingkai foto, trapesium, dan menara bayangan untuk menguasai keempat tipe soal kesebangunan SMP.',
  },

  // ==================== IPA SUB FISIKA KURIKULUM MERDEKA (7 BAB BARU) ====================
  'fis-vii-1-sains-pengukuran': {
    topicId: 'fis-vii-1-sains-pengukuran',
    learningObjectives: [
      'Menjelaskan hakikat ilmu sains, langkah metode ilmiah, serta menentukan variabel bebas, terikat, dan kontrol.',
      'Membedakan $7$ besaran pokok SI beserta satuannya dengan besaran turunan.',
      'Membaca hasil pengukuran mistar, jangka sorong, mikrometer sekrup, neraca, serta gelas ukur.',
    ],
    prerequisiteSummary:
      'Kuasai konversi tangga satuan metrik panjang, massa, dan volume serta penjumlahan desimal dari Pengantar SD.',
    stages: [
      {
        stageNumber: 1,
        title: 'Metode Ilmiah & Variabel Percobaan',
        explanation:
          'Penelitian ilmiah berjalan sistematis dari observasi, merumuskan masalah dan hipotesis, merancang eksperimen, hingga menarik kesimpulan. Variabel bebas adalah faktor yang sengaja dibedakan; variabel terikat adalah hasil yang diamati/diukur; variabel kontrol adalah faktor yang dijaga sama.',
        highlightNote:
          'Dalam satu eksperimen yang adil, hanya ada satu variabel bebas yang diubah agar penyebab perubahan jelas terlihat.',
      },
      {
        stageNumber: 2,
        title: 'Besaran Pokok SI & Besaran Turunan',
        explanation:
          'Besaran pokok adalah besaran dasar yang satuannya ditetapkan secara internasional (meter, kilogram, sekon, kelvin, ampere, kandela, mol). Besaran turunan seperti kecepatan ($\\text{m/s}$), massa jenis ($\\text{kg/m}^3$), dan gaya ($\\text{N}$) diturunkan dari kombinasi besaran pokok.',
        highlightNote:
          'Dalam SI, satuan suhu adalah kelvin ($\\text{K}$), massa adalah kilogram ($\\text{kg}$), dan waktu adalah sekon ($\\text{s}$).',
      },
      {
        stageNumber: 3,
        title: 'Jangka Sorong & Mikrometer Sekrup',
        explanation:
          'Jangka sorong membaca diameter/kedalaman hingga ketelitian $0{,}01\\text{ cm}$. Mikrometer sekrup jauh lebih presisi untuk benda tipis hingga ketelitian $0{,}01\\text{ mm}$.',
        keyEquation: '\\text{Hasil} = \\text{Skala Utama} + (\\text{Skala Nonius/Putar} \\times \\text{Ketelitian})',
        highlightNote:
          'Pada jangka sorong, selalu baca skala utama tepat di sebelah kiri angka nol nonius—jangan membaca dari tepi besi gesernya.',
      },
      {
        stageNumber: 4,
        title: 'Mengukur Volume Benda Tak Beraturan',
        explanation:
          'Volume batu atau kunci yang bentuknya tidak teratur diukur menggunakan gelas ukur berisi air: selisih pembacaan volume sesudah dan sebelum benda dicelupkan adalah volume benda tersebut ($1\\text{ mL} = 1\\text{ cm}^3$).',
        keyEquation: 'V_{\\text{benda}} = V_{\\text{akhir}} - V_{\\text{awal}}',
        highlightNote:
          'Saat membaca permukaan air pada gelas ukur, arahkan mata sejajar dengan dasar lengkungan cekung (miniskus bawah).',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Pembacaan Mikrometer Sekrup',
      problem:
        'Skala utama mikrometer sekrup berhenti di garis $4{,}5\\text{ mm}$ dan garis skala putar yang sejajar sumbu utama berada di angka $32$. Berapakah ketebalan kawat yang diukur?',
      steps: [
        'Catat Skala Utama (termasuk garis setengah milimeter di bawah): $4{,}5\\text{ mm}$.',
        'Kalikan Skala Putar dengan ketelitian mikrometer: $32 \\times 0{,}01\\text{ mm} = 0{,}32\\text{ mm}$.',
        'Jumlahkan keduanya: $4{,}5 + 0{,}32 = 4{,}82\\text{ mm}$.',
      ],
      finalAnswer: '$4{,}82\\text{ mm}$',
    },
    commonPitfall:
      'Melewatkan garis $0{,}5\\text{ mm}$ pada skala utama mikrometer atau tertukar antara satuan $\\text{cm}$ (jangka sorong) dan $\\text{mm}$ (mikrometer).',
    mediaGuide:
      'Tonton seluruh 5 video pembahasan soal Pengukuran agar pembacaan jangka sorong dan variabel percobaan langsung akurat.',
  },

  'fis-vii-2-zat-perubahannya': {
    topicId: 'fis-vii-2-zat-perubahannya',
    learningObjectives: [
      'Menjelaskan susunan partikel pada zat padat, cair, dan gas serta perubahan wujud zat.',
      'Membedakan perubahan fisika dan perubahan kimia berdasarkan terbentuknya zat baru.',
      'Menghitung massa jenis zat tunggal maupun campuran serta memprediksi kondisi terapung/tenggelam.',
    ],
    prerequisiteSummary:
      'Kuasai pengukuran massa (neraca) dan volume (bangun ruang/gelas ukur) dari Bab Pengukuran sebelumnya.',
    stages: [
      {
        stageNumber: 1,
        title: 'Model Partikel Zat Padat, Cair & Gas',
        explanation:
          'Partikel zat padat tersusun sangat rapat dan teratur sehingga bentuk dan volumenya tetap. Partikel zat cair agak renggang dan bisa saling bergeser sehingga mengalir mengikuti wadah dengan volume tetap. Partikel gas sangat berjauhan dan bergerak bebas memenuhi ruang.',
        highlightNote:
          'Hanya gas yang volumenya bisa dimampatkan dengan mudah karena ruang antarpartikelnya masih sangat lebar.',
      },
      {
        stageNumber: 2,
        title: 'Perubahan Fisika vs Perubahan Kimia',
        explanation:
          'Perubahan fisika hanya mengubah bentuk, ukuran, atau wujud tanpa menghasilkan zat baru (es mencair, kayu dipotong, gula larut). Perubahan kimia membentuk zat baru dengan sifat berbeda (besi berkarat, nasi basi, kertas terbakar, fermentasi).',
        highlightNote:
          'Gula dilarutkan dalam air masih terasa manis sehingga tidak ada zat baru—itu perubahan FISIKA!',
      },
      {
        stageNumber: 3,
        title: 'Massa Jenis Zat ($\\rho$)',
        explanation:
          'Massa jenis menyatakan massa tiap satuan volume dan merupakan sifat khas suatu bahan. Dua benda terbuat dari bahan yang sama (misal dua potong emas berbeda ukuran) tetap memiliki massa jenis yang sama persis.',
        keyEquation: '\\rho = \\frac{m}{V} \\quad (1\\text{ g/cm}^3 = 1.000\\text{ kg/m}^3)',
        highlightNote:
          'Satuan $\\text{g}$ harus berpasangan dengan $\\text{cm}^3$, dan $\\text{kg}$ harus berpasangan dengan $\\text{m}^3$.',
      },
      {
        stageNumber: 4,
        title: 'Terapung, Melayang, Tenggelam & Campuran',
        explanation:
          'Benda dengan massa jenis lebih kecil daripada cairan akan terapung; sama akan melayang; lebih besar akan tenggelam. Untuk campuran dua zat cair, massa jenis campuran adalah total massa dibagi total volume.',
        keyEquation: '\\rho_{\\text{camp}} = \\frac{m_1 + m_2}{V_1 + V_2}',
        highlightNote:
          'Jangan pernah merata-rata massa jenis dua cairan langsung jika volumenya berbeda—hitung selalu massa totalnya!',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Menentukan Bahan Logam dari Massa Jenis',
      problem: 'Sebuah kubus logam bersisi $4\\text{ cm}$ bermassa $172{,}8\\text{ gram}$. Hitung massa jenisnya dalam SI!',
      steps: [
        'Hitung volume kubus: $V = 4^3 = 64\\text{ cm}^3$.',
        'Hitung massa jenis dalam $\\text{g/cm}^3$: $\\rho = \\frac{172{,}8}{64} = 2{,}7\\text{ g/cm}^3$.',
        'Konversi ke satuan SI (kali $1.000$): $\\rho = 2{,}7 \\times 1.000 = 2.700\\text{ kg/m}^3$ (aluminium).',
      ],
      finalAnswer: '$2.700\\text{ kg/m}^3$',
    },
    commonPitfall:
      'Menganggap massa jenis berubah saat benda dipotong lebih kecil, serta salah mencampurkan satuan $\\text{g}$ dengan $\\text{m}^3$.',
    mediaGuide:
      'Putar video pembahasan soal TKA massa jenis campuran dan kondisi benda dalam dua cairan berbeda.',
  },

  'fis-vii-bumi-tata-surya': {
    topicId: 'fis-vii-bumi-tata-surya',
    learningObjectives: [
      'Membedakan fenomena akibat rotasi Bumi dengan fenomena akibat revolusi Bumi.',
      'Menghitung perbedaan waktu lokal berdasarkan garis bujur Bumi ($15^\\circ = 1\\text{ jam}$).',
      'Menjelaskan peran gaya gravitasi dalam mempertahankan orbit planet, pasang surut air laut, serta gerhana.',
    ],
    prerequisiteSummary:
      'Kuasai konsep Hukum I dan II Newton tentang inersia gerak lurus dan gaya tarik dari bab Gerak & Gaya.',
    stages: [
      {
        stageNumber: 1,
        title: 'Rotasi Bumi & Perbedaan Waktu Bujur',
        explanation:
          'Bumi berputar pada porosnya dari barat ke timur dalam $24$ jam ($360^\\circ$). Hal ini menyebabkan siang–malam, gerak semu harian Matahari, pembelokan arus angin/laut (efek Coriolis), dan perbedaan waktu $1$ jam tiap $15^\\circ$ bujur.',
        keyEquation: '\\Delta t = \\frac{\\Delta \\text{Bujur}}{15^\\circ} \\text{ jam}',
        highlightNote:
          'Wilayah lebih di timur waktunya lebih cepat (ditambah), contohnya WIT selalu $2$ jam lebih cepat daripada WIB.',
      },
      {
        stageNumber: 2,
        title: 'Revolusi Bumi & Kemiringan $23{,}5^\\circ$',
        explanation:
          'Bumi mengelilingi Matahari dalam $365{,}25$ hari dengan poros miring $23{,}5^\\circ$. Kemiringan inilah yang menyebabkan belahan utara dan selatan bergantian menerima sinar lebih tegak sehingga timbul pergantian $4$ musim dan perubahan lama siang–malam.',
        highlightNote:
          'Jika poros Bumi tegak lurus tanpa kemiringan $23{,}5^\\circ$, tidak akan ada pergantian empat musim meski Bumi tetap berevolusi.',
      },
      {
        stageNumber: 3,
        title: 'Gravitasi & Stabilitas Orbit Planet',
        explanation:
          'Planet tidak jatuh ke Matahari karena memiliki kecepatan gerak menyamping (inersia), sementara gaya gravitasi Matahari menarik tegak lurus ke pusat sebagai gaya sentripetal yang melengkungkan orbit menjadi elips (Hukum I–II Kepler).',
        keyEquation: 'F \\propto \\frac{m_1 m_2}{r^2}',
        highlightNote:
          'Hukum II Kepler: ketika planet berada di titik terdekat (perihelion), tarikan gravitasi lebih kuat sehingga planet melaju lebih cepat.',
      },
      {
        stageNumber: 4,
        title: 'Pasang Surut & Gerhana',
        explanation:
          'Gravitasi Bulan dan Matahari menarik air laut Bumi. Saat Bulan Baru atau Purnama (ketiganya segaris), terjadi pasang purnama tertinggi. Gerhana Matahari terjadi jika Bulan berada di antara Matahari dan Bumi.',
        highlightNote:
          'Meskipun Matahari jauh lebih masif daripada Bulan, pengaruh pasang surut Bulan lebih dominan karena jaraknya jauh lebih dekat ke Bumi.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Menentukan Waktu Lokal Berdasarkan Bujur',
      problem:
        'Jika di London ($0^\\circ$) menunjukkan pukul $12.00$, pukul berapakah di Jakarta yang berada pada $105^\\circ\\text{ BT}$?',
      steps: [
        'Hitung selisih bujur: $105^\\circ - 0^\\circ = 105^\\circ$ ke arah timur.',
        'Bagi dengan $15^\\circ$: $\\Delta t = \\frac{105^\\circ}{15^\\circ} = 7\\text{ jam}$.',
        'Karena berada di Bujur Timur (lebih cepat), tambahkan waktu: $12.00 + 7\\text{ jam} = 19.00$.',
      ],
      finalAnswer: 'Pukul $19.00$',
    },
    commonPitfall:
      'Mengira pergantian musim terjadi karena jarak Bumi ke Matahari (padahal karena kemiringan poros $23{,}5^\\circ$ selama revolusi).',
    mediaGuide:
      'Tonton video pembahasan soal hukum kuadrat terbalik gravitasi satelit serta perhitungan perbedaan waktu bujur.',
  },

  'fis-viii-gerak-sistem-tubuh': {
    topicId: 'fis-viii-gerak-sistem-tubuh',
    learningObjectives: [
      'Mengklasifikasikan prinsip kerja tuas jenis I, II, dan III pada gerak sendi dan otot tubuh manusia.',
      'Menghitung besar gaya otot penahan beban menggunakan persamaan keseimbangan lengan tuas.',
      'Menganalisis gaya gesek statis pada benda diam serta gaya kontak sistem dua benda bersentuhan.',
    ],
    prerequisiteSummary:
      'Kuasai Hukum Newton (Kelas VII) serta rumus kesetimbangan tuas $w \\cdot l_b = F \\cdot l_k$ (Kelas VIII).',
    stages: [
      {
        stageNumber: 1,
        title: 'Sistem Rangka & Otot Sebagai Tuas Biologis',
        explanation:
          'Sendi tulang berperan sebagai titik tumpu, kontraksi otot menghasilkan gaya kuasa, dan bagian tubuh atau benda yang diangkat menjadi beban. Leher saat menengadah adalah Tuas I, kaki berjinjit adalah Tuas II, dan lengan menekuk siku adalah Tuas III.',
        highlightNote:
          'Hafalkan urutan titik di tengah: Tumpu (I) – Beban (II) – Kuasa (III).',
      },
      {
        stageNumber: 2,
        title: 'Menghitung Gaya Otot pada Sendi Siku & Kaki',
        explanation:
          'Dengan menyamakan momen gaya kuasa dan momen gaya beban terhadap sendi, kita bisa mengetahui seberapa besar gaya tarik otot yang dibutuhkan untuk menahan beban di ujung tangan atau kaki.',
        keyEquation: 'F_{\\text{otot}} \\cdot l_{\\text{kuasa}} = w_{\\text{beban}} \\cdot l_{\\text{beban}}',
        highlightNote:
          'Pada lengan manusia, titik lekat otot bisep sangat dekat dengan siku ($l_k \\ll l_b$) sehingga otot harus menarik beberapa kali lipat lebih kuat daripada berat beban.',
      },
      {
        stageNumber: 3,
        title: 'Gaya Gesek Statis vs Kinetis',
        explanation:
          'Selama gaya dorong belum melampaui gaya gesek statis maksimum ($f_{s,\\text{maks}}$), benda tetap DIAM dan gaya gesek yang bekerja saat itu tepat sama besar dengan gaya dorongnya (bukan nilai maksimumnya!).',
        highlightNote:
          'Begitu benda mulai bergerak, gaya gesek berubah menjadi gaya gesek kinetis yang biasanya sedikit lebih kecil daripada gesek statis maksimum.',
      },
      {
        stageNumber: 4,
        title: 'Sistem Dua Benda Saling Mendorong',
        explanation:
          'Apabila gaya mendatar $F$ mendorong benda A dan benda B bersama-sama di lantai licin, cari percepatan bersama seluruh massa sistem terlebih dahulu lalu hitung gaya kontak pada benda depan ($F_{AB} = m_B \\cdot a$).',
        keyEquation: 'a = \\frac{F}{m_A + m_B}, \\qquad F_{\\text{kontak}} = m_B \\cdot a',
        highlightNote:
          'Benda B di bagian depan hanya merasakan dorongan gaya kontak dari A, tidak merasakan gaya luar $F$ secara langsung.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Gaya Kontak Dua Balok Bersentuhan',
      problem:
        'Balok $3\\text{ kg}$ di kiri didorong gaya $40\\text{ N}$ ke kanan sambil mendorong balok $5\\text{ kg}$ di depannya pada lantai licin. Hitung gaya kontak antar kedua balok!',
      steps: [
        'Hitung percepatan total sistem: $a = \\frac{40}{3 + 5} = \\frac{40}{8} = 5\\text{ m/s}^2$.',
        'Fokus pada balok depan ($5\\text{ kg}$): satu-satunya gaya mendatar padanya adalah gaya kontak $F_{\\text{kontak}} = 5 \\times 5 = 25\\text{ N}$.',
      ],
      finalAnswer: '$25\\text{ N}$',
    },
    commonPitfall:
      'Menjawab gaya gesek sama dengan $f_{s,\\text{maks}}$ padahal benda masih diam dengan gaya dorong lebih kecil, dan lupa menggabungkan massa saat mencari percepatan sistem.',
    mediaGuide:
      'Putar video pembahasan soal gaya otot bisep, kaki berjinjit, serta TKA gaya kontak dua balok.',
  },

  'fis-ix-tekanan-zat': {
    topicId: 'fis-ix-tekanan-zat',
    learningObjectives: [
      'Menghitung tekanan pada zat padat ($P = F/A$) serta tekanan hidrostatis fluida diam ($P_h = \\rho g h$).',
      'Menerapkan Hukum Pascal pada mesin pengangkat hidrolik dan Hukum Archimedes pada benda terapung/tenggelam.',
      'Menghitung ketinggian tempat dari penurunan barometer raksa ($76\\text{ cmHg}$) serta tekanan gas.',
    ],
    prerequisiteSummary:
      'Kuasai massa jenis zat ($\\rho = m/V$) dari Kelas VII serta perhitungan luas penampang bidang.',
    stages: [
      {
        stageNumber: 1,
        title: 'Tekanan Zat Padat',
        explanation:
          'Tekanan berbanding lurus dengan gaya tekan tegak lurus $F$ dan berbanding terbalik dengan luas bidang sentuh $A$. Itulah sebabnya mata kapak dibuat tajam ($A$ kecil) agar tekanannya besar, sedangkan kaki bebek berselaput ($A$ besar) agar tidak amblas di lumpur.',
        keyEquation: 'P = \\frac{F}{A} = \\frac{m \\cdot g}{A} \\quad (1\\text{ Pa} = 1\\text{ N/m}^2)',
        highlightNote:
          'Jika sebuah balok berdiri pada sisi tersempitnya, tekanannya terhadap lantai mencapai nilai paling besar.',
      },
      {
        stageNumber: 2,
        title: 'Tekanan Hidrostatis Fluida Diam',
        explanation:
          'Semakin dalam kita menyelam, semakin berat kolom air di atas kita sehingga tekanan hidrostatis bertambah besar. Kedalaman $h$ selalu diukur dari PERMUKAAN ATAS zat cair.',
        keyEquation: 'P_h = \\rho \\cdot g \\cdot h',
        highlightNote:
          'Tekanan hidrostatis tidak bergantung pada bentuk wadah maupun luas penampangnya—hanya pada $\\rho$, $g$, dan kedalaman $h$.',
      },
      {
        stageNumber: 3,
        title: 'Hukum Pascal & Hukum Archimedes',
        explanation:
          'Hukum Pascal menyatakan tekanan pada fluida tertutup diteruskan sama rata sehingga gaya kecil pada luas sempit mampu mengangkat beban berat pada luas besar. Hukum Archimedes menyatakan gaya apung sebesar berat fluida yang dipindahkan.',
        keyEquation: '\\frac{F_1}{A_1} = \\frac{F_2}{A_2}, \\qquad F_A = \\rho_{\\text{cair}} \\cdot g \\cdot V_{\\text{celup}} = w_{\\text{udara}} - w_{\\text{air}}',
        highlightNote:
          'Untuk benda terapung, fraksi volume tercelup sama persis dengan rasio massa jenis benda terhadap cairan: $\\frac{V_{\\text{celup}}}{V_{\\text{total}}} = \\frac{\\rho_{\\text{benda}}}{\\rho_{\\text{cair}}}$.',
      },
      {
        stageNumber: 4,
        title: 'Tekanan Gas & Barometer Ketinggian',
        explanation:
          'Di ruang tertutup bersuhu tetap berlaku Hukum Boyle ($P_1 V_1 = P_2 V_2$). Di atmosfer terbuka, tekanan udara di pantai $76\\text{ cmHg}$ dan turun $1\\text{ cmHg}$ setiap kenaikan ketinggian $100\\text{ m}$.',
        keyEquation: 'P_1 V_1 = P_2 V_2, \\qquad h = (76 - P_{\\text{cmHg}}) \\times 100\\text{ m}',
        highlightNote:
          'Cek apakah soal memberi tekanan dalam $\\text{cmHg}$ dan tanyakan ketinggian dari permukaan laut.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Dongkrak Hidrolik dengan Perbandingan Diameter',
      problem:
        'Pengisap kecil dan besar suatu dongkrak hidrolik berbentuk lingkaran berdiameter $4\\text{ cm}$ dan $20\\text{ cm}$. Berapa gaya pada pengisap kecil untuk mengangkat beban $5.000\\text{ N}$?',
      steps: [
        'Karena luas lingkaran sebanding dengan $d^2$, gunakan perbandingan diameter kuadrat: $\\frac{A_2}{A_1} = \\left(\\frac{20}{4}\\right)^2 = 5^2 = 25$.',
        'Terapkan Hukum Pascal: $F_1 = \\frac{F_2}{25} = \\frac{5.000}{25} = 200\\text{ N}$.',
      ],
      finalAnswer: '$200\\text{ N}$',
    },
    commonPitfall:
      'Mengukur kedalaman $h$ dari dasar kolam alih-alih permukaan air, dan lupa mengkuadratkan perbandingan diameter piston hidrolik.',
    mediaGuide:
      'Putar seluruh 5 video pembahasan soal Tekanan Zat untuk menguasai soal hidrostatis, Pascal, Archimedes, dan ketinggian barometer.',
  },

  'fis-ix-listrik-statis': {
    topicId: 'fis-ix-listrik-statis',
    learningObjectives: [
      'Menjelaskan proses perpindahan elektron saat dua benda digosok hingga menjadi bermuatan listrik.',
      'Menentukan jenis muatan melalui deret interaksi tolak-menolak dan tarik-menarik.',
      'Menghitung gaya Hukum Coulomb, kuat medan listrik, serta beda potensial ($V = W/q$).',
    ],
    prerequisiteSummary:
      'Kuasai bilangan berpangkat dan notasi ilmiah ($10^9, 10^{-6}$) serta operasi pecahan bertingkat.',
    stages: [
      {
        stageNumber: 1,
        title: 'Cara Benda Bermuatan & Perpindahan Elektron',
        explanation:
          'Atom terdiri dari proton positif di inti dan elektron negatif yang mengelilinginya. Saat benda digosok, hanya ELEKTRON yang berpindah. Kaca kehilangan elektron ke sutra menjadi positif; plastik menerima elektron dari wol menjadi negatif.',
        highlightNote:
          'Tidak pernah ada proton yang berpindah saat penggosokan listrik statis.',
      },
      {
        stageNumber: 2,
        title: 'Interaksi Muatan & Elektroskop',
        explanation:
          'Muatan sejenis selalu tolak-menolak dan muatan berbeda jenis saling tarik-menarik. Ketika benda bermuatan didekatkan ke kepala elektroskop netral, daun elektroskop membuka akibat induksi muatan sejenis pada kedua daunnya.',
        highlightNote:
          'Dalam deret interaksi benda bermuatan, mulailah dari muatan yang sudah diketahui jenisnya lalu telusuri satu per satu.',
      },
      {
        stageNumber: 3,
        title: 'Hukum Coulomb & Perubahan Jarak',
        explanation:
          'Besar gaya tarik/tolak antardua muatan berbanding lurus dengan perkalian besar muatan dan berbanding terbalik dengan kuadrat jaraknya. Jika jarak dijauhkan $n$ kali, gaya turun menjadi $\\frac{1}{n^2}$ kali.',
        keyEquation: 'F = k\\frac{q_1 q_2}{r^2}, \\qquad \\frac{F_2}{F_1} = \\frac{q_1\' q_2\'}{q_1 q_2} \\cdot \\left(\\frac{r_1}{r_2}\\right)^2',
        highlightNote:
          'Jika jarak diperpendek menjadi $\\frac{1}{2}$ kali semula, gaya melonjak menjadi $\\frac{1}{(1/2)^2} = 4$ kali!',
      },
      {
        stageNumber: 4,
        title: 'Medan Listrik & Beda Potensial',
        explanation:
          'Kuat medan listrik ($E$) adalah gaya yang dirasakan tiap satu Coulomb muatan uji. Beda potensial ($V$) adalah besar energi/usaha yang diperlukan untuk memindahkan satu Coulomb muatan.',
        keyEquation: 'E = \\frac{F}{q} = k\\frac{Q}{r^2}, \\qquad V = \\frac{W}{q}',
        highlightNote:
          'Petir menyambar dari awan berpotensial tinggi ke bumi karena loncatan cepat elektron menyeimbangkan beda potensial besar.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Menghitung Gaya Coulomb dengan Notasi Ilmiah',
      problem:
        'Dua muatan $+4\\,\\mu\\text{C}$ dan $-5\\,\\mu\\text{C}$ terpisah sejauh $3\\text{ cm}$ ($k = 9 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$). Hitung gaya tarik-menariknya!',
      steps: [
        'Ubah satuan ke SI: $q_1 = 4 \\times 10^{-6}\\text{ C}$, $q_2 = 5 \\times 10^{-6}\\text{ C}$, $r = 3 \\times 10^{-2}\\text{ m}$.',
        'Masukkan ke Hukum Coulomb: $F = 9 \\times 10^9 \\times \\frac{(4\\times 10^{-6})(5\\times 10^{-6})}{(3\\times 10^{-2})^2}$.',
        '$F = 9 \\times 10^9 \\times \\frac{20 \\times 10^{-12}}{9 \\times 10^{-4}} = 20 \\times 10^{9 - 12 + 4} = 20 \\times 10^1 = 200\\text{ N}$.',
      ],
      finalAnswer: '$200\\text{ N}$',
    },
    commonPitfall:
      'Lupa mengkuadratkan jarak $r$ atau lupa mengubah satuan sentimeter ke meter dan mikro-coulomb ke Coulomb.',
    mediaGuide:
      'Tonton video pembahasan soal TKA perbandingan ganda Hukum Coulomb untuk melatih perhitungan cepat tanpa konstanta $k$.',
  },

  'fis-ix-kemagnetan': {
    topicId: 'fis-ix-kemagnetan',
    learningObjectives: [
      'Menentukan kutub magnet hasil gosokan searah, induksi, dan elektromagnet kaidah tangan kanan.',
      'Menghitung Gaya Lorentz ($F = B I L$) pada kawat berarus dalam medan magnet.',
      'Menerapkan rumus transformator ideal ($V_p/V_s = N_p/N_s = I_s/I_p$) serta menjelaskan induksi Faraday dan energi alternatif.',
    ],
    prerequisiteSummary:
      'Kuasai Hukum Ohm, arus listrik, dan daya listrik ($P = V \\cdot I$) dari Bab Listrik Dinamis.',
    stages: [
      {
        stageNumber: 1,
        title: 'Cara Membuat Magnet & Menentukan Kutubnya',
        explanation:
          'Besi/baja dapat dijadikan magnet dengan menggosok searah, induksi magnet, atau dialiri arus DC (elektromagnet). Pada gosokan searah, ujung pertama mendapat kutub yang sama dengan kutub penggosok, sedangkan ujung terakhir yang ditinggalkan mendapat kutub berlawanan.',
        highlightNote:
          'Genggam kumparan elektromagnet dengan tangan kanan: keempat jari mengikuti arah arus $I$, maka ibu jari menunjuk kutub UTARA.',
      },
      {
        stageNumber: 2,
        title: 'Gaya Lorentz & Kaidah Tangan Kanan',
        explanation:
          'Kawat berarus listrik di dalam medan magnet mengalami Gaya Lorentz yang mendasari prinsip kerja motor listrik dan kipas angin. Makin kuat medan, makin besar arus, atau makin panjang kawat, makin besar gayanya.',
        keyEquation: 'F = B \\cdot I \\cdot L',
        highlightNote:
          'Jika arus sejajar dengan arah garis gaya magnet, besar Gaya Lorentz bernilai nol.',
      },
      {
        stageNumber: 3,
        title: 'Induksi Faraday & Transformator (Trafo)',
        explanation:
          'Perubahan fluks magnet pada kumparan membangkitkan GGL induksi (generator & dinamo). Transformator AC menaikkan tegangan (step-up: $N_s > N_p$) atau menurunkannya (step-down: $N_s < N_p$).',
        keyEquation: '\\frac{V_p}{V_s} = \\frac{N_p}{N_s} = \\frac{I_s}{I_p}',
        highlightNote:
          'Pada trafo ideal, daya primer sama dengan daya sekunder ($V_p I_p = V_s I_s$), sehingga tegangan tinggi berpasangan dengan arus kecil.',
      },
      {
        stageNumber: 4,
        title: 'Efisiensi Trafo & Energi Alternatif Ramah Lingkungan',
        explanation:
          'Sebagian energi trafo nyata hilang menjadi panas sehingga efisiensi $\\eta = \\frac{P_s}{P_p} \\times 100\\%$. Pembangkit listrik modern memanfaatkan generator induksi pada PLTA, PLTB (angin), dan panas bumi, serta panel surya fotovoltaik.',
        keyEquation: '\\eta = \\frac{V_s \\cdot I_s}{V_p \\cdot I_p} \\times 100\\%',
        highlightNote:
          'Transmisi listrik PLN dinaikkan ke tegangan ekstra tinggi lewat trafo step-up agar arus transmisi kecil dan panas hilang ($I^2 R$) minimal.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Efisiensi Transformator Tak Ideal',
      problem:
        'Trafo step-down dengan $V_p = 200\\text{ V}$, $I_p = 2\\text{ A}$ menghasilkan $V_s = 40\\text{ V}$ dan $I_s = 8\\text{ A}$. Hitung efisiensinya!',
      steps: [
        'Hitung daya masuk primer: $P_p = V_p \\cdot I_p = 200 \\times 2 = 400\\text{ W}$.',
        'Hitung daya keluar sekunder: $P_s = V_s \\cdot I_s = 40 \\times 8 = 320\\text{ W}$.',
        'Hitung efisiensi: $\\eta = \\frac{320}{400} \\times 100\\% = 80\\%$.',
      ],
      finalAnswer: '$80\\%$',
    },
    commonPitfall:
      'Menyamakan posisi $I_p/I_s$ dengan $V_p/V_s$—padahal pada transformator, perbandingan arus terbalik ($I_s/I_p = V_p/V_s$).',
    mediaGuide:
      'Putar video pembahasan soal TKA Transformator yang digabung dengan hambatan lampu Hukum Ohm pada akhir bab ini.',
  },
  'fis-viii-6-struktur-bumi': {
    topicId: 'fis-viii-6-struktur-bumi',
    learningObjectives: [
      'Menjelaskan susunan lapisan dalam Bumi beserta wujud fisik masing-masing lapisan.',
      'Membedakan tiga jenis pergerakan lempeng tektonik (konvergen, divergen, transform) dan kaitannya dengan gempa serta gunung berapi di Indonesia.',
      'Menghitung jarak episentrum gempa menggunakan rumus Laska dan selisih waktu tiba gelombang seismik P serta S.',
    ],
    prerequisiteSummary:
      'Pastikan kamu telah memahami perbedaan gelombang longitudinal dan transversal serta perhitungan dasar jarak $s = v \\cdot t$ dari bab sebelumnya.',
    stages: [
      {
        stageNumber: 1,
        title: 'Lapisan Penyusun Struktur Bumi',
        explanation:
          'Bumi tersusun berlapis-lapis seperti bawang: kerak bumi (tipis dan padat tempat kita berpijak), mantel bumi (lapisan tertebal dengan arus konveksi panas lambat), inti luar (cair dari besi-nikel yang membangkitkan medan magnet Bumi), dan inti dalam (padat akibat tekanan luar biasa).',
        keyEquation: '\\text{Kerak} \\to \\text{Mantel (Astenosfer)} \\to \\text{Inti Luar (Cair)} \\to \\text{Inti Dalam (Padat)}',
        highlightNote:
          'Gabungan kerak bumi dan bagian paling atas mantel yang kaku membentuk litosfer yang terpecah menjadi lempeng-lempeng tektonik.',
      },
      {
        stageNumber: 2,
        title: 'Tiga Jenis Batas Lempeng Tektonik',
        explanation:
          'Arus konveksi di mantel menggerakkan lempeng beberapa sentimeter tiap tahun. Batas konvergen (bertumbukan) menghasilkan pegunungan lipatan dan zona subduksi, divergen (menjauh) membentuk kerak samudra baru, dan transform (bergeser menyamping) memicu sesar geser besar.',
        keyEquation: '\\text{Konvergen (Bertemu)} \\;\\cdot\\; \\text{Divergen (Menjauh)} \\;\\cdot\\; \\text{Transform (Bergeser)}',
        highlightNote:
          'Indonesia terletak di pertemuan lempeng Indo-Australia, Eurasia, dan Pasifik—alasan utama negeri kita kaya tanah vulkanik sekaligus rawan gempa.',
      },
      {
        stageNumber: 3,
        title: 'Gelombang Seismik & Rumus Laska',
        explanation:
          'Energi patahnya batuan di hiposentrum menjalar sebagai gelombang Primer ($P$, longitudinal, paling cepat) dan Sekunder ($S$, transversal, lebih lambat dan tidak melewati cairan). Selisih waktu tiba keduanya di stasiun seismograf dapat dipakai menentukan jarak episentrum.',
        keyEquation: '\\Delta = \\left((S - P) - 1\'\\right) \\times 1.000\\text{ km}',
        highlightNote:
          'Konversikan detik ke menit dengan pembagi $60$: contohnya $1\\text{ menit } 30\\text{ detik} = 1{,}5\\text{ menit}$, bukan $1{,}3\\text{ menit}$.',
      },
      {
        stageNumber: 4,
        title: 'Mitigasi Gempa Bumi & Gunung Berapi',
        explanation:
          'Setiap kenaikan $1$ skala magnitudo gempa berarti energi yang dilepaskan sekitar $31{,}6$ kali lebih besar. Saat merasakan guncangan di dalam ruangan, segera merunduk, lindungi kepala di bawah meja kokoh, dan berpegangan hingga guncangan reda.',
        keyEquation: '\\text{Drop} \\to \\text{Cover} \\to \\text{Hold On}',
        highlightNote:
          'Jika berada di pesisir pantai dan terjadi gempa kuat lebih dari 30 detik atau air laut surut tiba-tiba, segera evakuasi menuju tempat tinggi.',
      },
    ],
    workedExample: {
      title: 'Contoh Terbimbing: Menghitung Jarak Episentrum Gempa',
      problem:
        'Gelombang $P$ tiba pukul $10.05\\text{.}15$ WIB dan gelombang $S$ tiba pukul $10.08\\text{.}45$ WIB di stasiun pencatat. Hitung jarak episentrum gempa!',
      steps: [
        'Hitung selisih waktu tiba: $S - P = 10.08\\text{.}45 - 10.05\\text{.}15 = 3\\text{ menit } 30\\text{ detik}$.',
        'Ubah ke satuan menit desimal: $3\\text{ menit } + \\frac{30}{60}\\text{ menit} = 3{,}5\\text{ menit}$.',
        'Masukkan ke rumus Laska: $\\Delta = (3{,}5 - 1) \\times 1.000\\text{ km} = 2{,}5 \\times 1.000 = 2.500\\text{ km}$.',
      ],
      finalAnswer: '$2.500\\text{ km}$',
    },
    commonPitfall:
      'Menulis $2\\text{ menit } 30\\text{ detik}$ sebagai $2{,}3\\text{ menit}$—ingat $1\\text{ menit} = 60\\text{ detik}$, jadi $30\\text{ detik}$ adalah $0{,}5\\text{ menit}$.',
    mediaGuide:
      'Gunakan Simulasi Gelombang untuk melihat beda arah rambat gelombang longitudinal dan transversal, lalu kerjakan 2 soal TKA di akhir bab ini.',
  },
};
