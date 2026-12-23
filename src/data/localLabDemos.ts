export interface LocalLabDemoInfo {
  topicId: string;
  simpleAnalogy: string;
  noJumpSteps: [string, string, string];
  localLabTitle: string;
  localMaterials: string[];
  tryAtHomeSteps: string[];
  observationTakeaway: string;
  joyTip: string;
}

export const LOCAL_LAB_DEMOS: Record<string, LocalLabDemoInfo> = {
  'mtk-sd-0-dasar': {
    topicId: 'mtk-sd-0-dasar',
    simpleAnalogy:
      'Bayangkan kamu punya 1 kotak isi 10 kue dan 4 kue lepas—angka puluhan dan satuan itu cuma cara cepat menghitung tanpa menghitung satu per satu, sedangkan KABATAKU seperti aturan antre kasir agar semua orang dapat hasil yang sama.',
    noJumpSteps: [
      'Kenali dulu nilai angka dari posisi tempatnya (satuan, puluhan, ratusan) dan isi kurung sebagai prioritas pertama.',
      'Kelompokkan kali/bagi sebelum tambah/kurang agar jumlah kotak utuh dihitung duluan sebelum ditambah sisanya.',
      'Terapkan pola kelipatan ×10 atau ÷10 yang sama persis saat naik-turun tangga satuan panjang/massa.',
    ],
    localLabTitle: 'Praktikum Tangga Satuan & Paket Kue Rumahan',
    localMaterials: [
      '10 tusuk lidi atau sedotan diikat karet (1 ikat = 1 puluhan)',
      '10 kancing/biji kacang lepas (satuan)',
      'Penggaris sekolah 30 cm & pita meteran jahit',
    ],
    tryAtHomeSteps: [
      'Buat 2 ikat sedotan (20) + 5 sedotan lepas (5) untuk melihat angka 25 secara nyata.',
      'Ukur panjang meja dengan penggaris cm, lalu geser koma ke kiri 2 kali untuk mengubah cm menjadi meter.',
      'Klik tombol Naik/Turun pada animasi untuk mengamati pengalian dan pembagian 10.',
    ],
    observationTakeaway:
      'Setiap turun 1 anak tangga dikali 10 (tambah satu nol / geser koma ke kanan), naik 1 tangga dibagi 10.',
    joyTip:
      'Jangan terburu-buru menjumlah dari kiri! Lingkari tanda × atau ÷ dulu seperti memberi tanda lampu hijau.',
  },
  'mtk-vii-1-bilangan-bulat': {
    topicId: 'mtk-vii-1-bilangan-bulat',
    simpleAnalogy:
      'Anggap nol (0) sebagai lantai dasar rumahmu: naik ke lantai atas itu bilangan positif (+), turun ke ruang bawah tanah atau sumur itu bilangan negatif (−).',
    noJumpSteps: [
      'Pahami dulu arti tanda minus (−) sebagai arah berlawanan (ke kiri di garis bilangan, turun suhu, atau mundur).',
      'Lihat perpindahan langkah satu per satu: tambah berarti maju/kanan, kurang berarti balik arah/kiri.',
      'Dari situ tampak alami mengapa mengurangi hutang (−(−b)) justru membuat nilaimu bertambah (+b).',
    ],
    localLabTitle: 'Permainan Lompat Ubin Lantai (Garis Bilangan Teras)',
    localMaterials: [
      'Kapur tulis / selotip kertas',
      'Ubin keramik lantai rumah atau batu kerikil penanda',
      'Koin Rp500 atau tutup botol sebagai pion',
    ],
    tryAtHomeSteps: [
      'Beri tanda 0 di tengah ubin, angka +1, +2, +3 ke kanan dan −1, −2, −3 ke kiri.',
      'Letakkan tutup botol di angka 0, geser 3 ubin ke kiri (−3), lalu maju 5 ubin ke kanan (+5).',
      'Amati posisi akhir tutup botol tepat berhenti di angka +2.',
    ],
    observationTakeaway:
      'Bilangan negatif bukan sesuatu yang menakutkan—hanya arah langkah ke sebelah kiri dari titik nol.',
    joyTip:
      'Saat bertemu tanda dobel seperti 4 − (−2), bayangkan dua garis minus berpelukan menjadi tanda +!',
  },
  'mtk-vii-2-bilangan-rasional': {
    topicId: 'mtk-vii-2-bilangan-rasional',
    simpleAnalogy:
      'Pecahan itu seperti memotong satu loyang martabak manis atau kue bolu: angka bawah (penyebut) adalah jumlah potongan seluruhnya, angka atas (pembilang) adalah bagian yang kamu ambil.',
    noJumpSteps: [
      'Pastikan ukuran potongan sama besar terlebih dahulu sebelum membandingkan atau menjumlahkan dua pecahan.',
      'Lihat bahwa 1/2 loyang kue ukurannya persis sama dengan 2/4 atau 4/8 potongan kecil.',
      'Karena ukuran potongannya disamakan (KPK penyebut), pembilangnya baru boleh dijumlahkan langsung.',
    ],
    localLabTitle: 'Demonstrasi Lipat Kertas & Potongan Kue Kertas',
    localMaterials: [
      '2 lembar kertas bekas atau kertas origami persegi',
      'Pensil warna / spidol untuk mengarsir',
      'Gunting kertas tumpul',
    ],
    tryAtHomeSteps: [
      'Lipat kertas pertama menjadi 2 bagian sama besar, arsir 1 bagian (1/2).',
      'Lipat kertas kedua menjadi 4 bagian sama besar, arsir 2 bagian (2/4).',
      'Sejajarkan kedua kertas dan geser jumlah potongan di animasi untuk melihat keduanya tepat sama panjang.',
    ],
    observationTakeaway:
      'Pecahan senilai, desimal 0,5, dan 50% menggambarkan porsi besar yang persis sama, hanya cara menulisnya berbeda.',
    joyTip:
      'Kalau bingung membandingkan pecahan, bayangkan saja mana potongan martabak yang lebih besar!',
  },
  'mtk-vii-aljabar': {
    topicId: 'mtk-vii-aljabar',
    simpleAnalogy:
      'Huruf x dalam aljabar bukan misteri! Anggap saja x itu "1 kantong plastik tertutup berisi kelereng" yang belum kita hitung isinya, sedangkan angka biasa adalah kelereng lepas di luar kantong.',
    noJumpSteps: [
      'Bedakan benda sejenis: kantong kelereng (x) hanya boleh digabung dengan kantong kelereng (x), tidak dengan kelereng lepas.',
      'Tulis jumlah kantong di depan hurufnya (3 kantong = 3x) agar penulisan jauh lebih ringkas.',
      'Saat membuka tanda kurung 2(x + 3), bayangkan kamu punya 2 bungkus paket yang masing-masing berisi x + 3.',
    ],
    localLabTitle: 'Praktikum Kantong Kelereng (Ubin Aljabar Lokal)',
    localMaterials: [
      '3–4 kantong plastik kecil / gelas plastik tertutup (mewakili variabel x)',
      '10 butir kelereng, batu kerikil, atau biji jagung (konstanta satuan)',
      'Kertas label & spidol',
    ],
    tryAtHomeSteps: [
      'Siapkan 2 gelas (2x) + 3 kerikil di meja kiri, lalu tambah 1 gelas (x) + 2 kerikil di meja kanan.',
      'Satukan gelas dengan gelas dan kerikil dengan kerikil—totalnya menjadi 3 gelas + 5 kerikil (3x + 5).',
      'Tekan tombol Gabungkan di animasi untuk melihat penyederhanaan suku sejenis.',
    ],
    observationTakeaway:
      'Aljabar menjadi super mudah bila kamu memandang huruf x dan y sebagai wadah benda yang dikelompokkan berdasarkan jenisnya.',
    joyTip:
      'Selalu lingkari suku yang hurufnya sama dengan warna pensil berbeda—langsung kelihatan mana yang bisa digabung!',
  },
  'mtk-viii-3-plsv-ptlsv': {
    topicId: 'mtk-viii-3-plsv-ptlsv',
    simpleAnalogy:
      'Persamaan linear (PLSV) mirip timbangan pasar dua piringan yang harus selalu rata: kalau piring kiri kamu ambil 2 buah jeruk, piring kanan juga wajib diambil seberat 2 jeruk agar tetap seimbang.',
    noJumpSteps: [
      'Bayangkan tanda "=" sebagai titik poros tengah timbangan yang berat kiri dan kanannya selalu sama.',
      'Singkirkan angka pengganggu satu per satu dengan melakukan kebalikan operasi di KEDUA sisi.',
      'Khusus pertidaksamaan (< atau >), membalik tanda saat dikali/dibagi negatif karena sisi kiri-kanan bertukar urutan besarnya.',
    ],
    localLabTitle: 'Demonstrasi Timbangan Gantungan Baju Sederhana',
    localMaterials: [
      '1 gantungan baju (hanger) plastik atau kayu',
      '2 kantong plastik kresek kecil & tali rafia',
      'Beberapa koin Rp500/kelereng identik sebagai satuan berat & 1 bungkus tertutup (x)',
    ],
    tryAtHomeSteps: [
      'Gantung dua kantong di kiri dan kanan hanger yang digantung pada gagang pintu.',
      'Masukkan 1 bungkus misteri + 2 kelereng di kiri, dan 6 kelereng di kanan sehingga seimbang.',
      'Ambil 2 kelereng dari kiri dan 2 kelereng dari kanan bersamaan—terlihat 1 bungkus = 4 kelereng!',
    ],
    observationTakeaway:
      'Pindah ruas sebenarnya hanyalah jalan pintas dari menambah/mengurangi kedua sisi timbangan secara adil.',
    joyTip:
      'Setelah ketemu nilai x, masukkan kembali ke soal awal—jika kiri = kanan, jawabanmu 100% pasti benar!',
  },
  'mtk-vii-3-rasio': {
    topicId: 'mtk-vii-3-rasio',
    simpleAnalogy:
      'Perbandingan itu seperti resep es sirup: kalau 1 sendok sirup untuk 4 gelas air rasanya pas, maka untuk 8 gelas air kamu butuh 2 sendok sirup agar manisnya tetap sama.',
    noJumpSteps: [
      'Pahami dulu perbandingan senilai (makin banyak porsi, bahan ikut bertambah searah).',
      'Bandingkan dengan berbalik nilai (makin banyak pekerja gotong royong, waktu selesai justru makin singkat).',
      'Gunakan skala peta sebagai perbandingan senilai khusus antara jarak penggaris (cm) dan jarak nyata.',
    ],
    localLabTitle: 'Praktikum Takaran Sirup/Teh & Pengukuran Skala Meja',
    localMaterials: [
      '2 gelas bening ukuran sama',
      'Air mineral & sirup/kecap/pewarna makanan',
      'Sendok makan plastik & penggaris',
    ],
    tryAtHomeSteps: [
      'Campurkan 1 sendok sirup + 4 sendok air di gelas A (rasio 1 : 4).',
      'Campurkan 2 sendok sirup + 8 sendok air di gelas B (rasio 2 : 8) lalu bandingkan kepekatan warnanya.',
      'Geser takaran porsi pada animasi untuk melihat warna dan rasa tetap konsisten.',
    ],
    observationTakeaway:
      'Rasio tetap sama selama kedua angka dikali atau dibagi bilangan yang sama.',
    joyTip:
      'Tentukan dulu: kalau satu sisi naik, sisi lain ikut naik (senilai) atau justru turun (berbalik nilai)?',
  },
  'mtk-vii-garis-sudut-bangun': {
    topicId: 'mtk-vii-garis-sudut-bangun',
    simpleAnalogy:
      'Sudut adalah besar bukaan engsel pintu atau gunting—bukan panjang gagangnya! Pintu terbuka penuh ke dinding membentuk sudut lurus 180°, sedangkan pojok buku tulis adalah siku-siku 90°.',
    noJumpSteps: [
      'Kenali bukaan 90° (pojok siku-siku), 180° (garis lurus), dan 360° (1 putaran penuh jarum jam).',
      'Amati dua sudut bertolak belakang pada gunting terbuka selalu terbuka sama lebar.',
      'Susun 3 sobekan pojok segitiga apa pun berjajar—semuanya pasti tepat membentuk garis lurus 180°.',
    ],
    localLabTitle: 'Demonstrasi Lipatan Kertas Sudut Segitiga 180°',
    localMaterials: [
      '1 lembar kertas bekas berbentuk segitiga sembarang',
      'Gunting kertas & penggaris',
      '2 batang lidi / sumpit untuk peraga sudut gunting',
    ],
    tryAtHomeSteps: [
      'Gambar segitiga sembarang di kertas bekas dan beri tanda warna pada ketiga sudutnya.',
      'Sobek atau gunting ketiga ujung sudutnya, lalu tempelkan saling berimpit di atas garis lurus.',
      'Putar lengan sudut pada animasi dan amati tiga sudut segitiga yang menyatu tepat 180°.',
    ],
    observationTakeaway:
      'Sebesar atau sekecil apa pun bentuk segitiganya, jumlah ketiga sudut dalamnya selalu tepat 180°.',
    joyTip:
      'Gunakan pojok kertas tulis sebagai alat cepat mengecek apakah suatu sudut lebih kecil (lancip) atau lebih besar (tumpul) dari 90°!',
  },
  'mtk-vii-penyajian-data': {
    topicId: 'mtk-vii-penyajian-data',
    simpleAnalogy:
      'Diagram batang itu seperti menumpuk tutup botol atau uang koin berdasarkan warnanya—sekali lirik saja langsung ketahuan mana warna yang paling banyak tanpa membaca tabel panjang.',
    noJumpSteps: [
      'Kumpulkan data mentah dan kelompokkan dengan garis turus (hitung per 5 lidi ikat).',
      'Gambar tinggi batang sesuai frekuensi agar perbandingan antarkategori terlihat seketika.',
      'Ubah porsi tiap kategori terhadap total data menjadi persen (%) atau derajat lingkaran (×360°).',
    ],
    localLabTitle: 'Praktikum Survei Kelereng/Kancing & Diagram Batang Nyata',
    localMaterials: [
      'Segenggam kancing warna-warni / tutup botol bekas / kacang merah & hijau',
      'Kertas berpetak atau kertas bergaris buku tulis',
      'Penggaris & pensil warna',
    ],
    tryAtHomeSteps: [
      'Kelompokkan tutup botol atau kancing berdasarkan 4 jenis warna menjadi 4 barisan tegak sejajar.',
      'Bandingkan tinggi masing-masing barisan untuk menemukan modus (warna terbanyak).',
      'Klik tombol Tambah Suara pada animasi untuk melihat grafik batang dan persentase lingkaran berubah otomatis.',
    ],
    observationTakeaway:
      'Mengubah angka daftar menjadi gambar batang atau lingkaran memudahkan otak melihat pola dalam 2 detik.',
    joyTip:
      'Selalu pastikan jumlah seluruh bagian di diagram sama persis dengan total data responden!',
  },
  'mtk-viii-1-pangkat-akar': {
    topicId: 'mtk-viii-1-pangkat-akar',
    simpleAnalogy:
      'Bilangan berpangkat adalah "perkalian berulang" (seperti melipat kertas koran berulang kali), sedangkan bentuk akar adalah pertanyaan kebalikannya: sisi persegi berapa yang luasnya sekian?',
    noJumpSteps: [
      'Tulis pangkat sebagai perkalian nyata terlebih dahulu ($2^3 = 2\\times 2\\times 2$) sebelum memakai sifat pangkat.',
      'Dari perkalian nyata terlihat jelas bahwa $2^2 \\times 2^3$ menggabungkan total $2+3=5$ kali perkalian.',
      'Pahami notasi ilmiah sebagai cara meringkas angka raksasa (jarak planet) atau sangat kecil (ukuran virus).',
    ],
    localLabTitle: 'Demonstrasi Lipatan Kertas Berlipat Ganda (Eksponen 2ⁿ)',
    localMaterials: [
      '1 lembar kertas koran bekas atau kertas HVS tipis',
      'Penggaris atau pensil untuk mencatat jumlah lapisan',
    ],
    tryAtHomeSteps: [
      'Lipat kertas menjadi dua (terbentuk 2 lapis = 2¹).',
      'Lipat lagi menjadi dua (4 lapis = 2²), lalu ulangi sampai lipatan ke-4 (16 lapis = 2⁴).',
      'Tekan tombol Lipat Kertas di animasi untuk menyaksikan betapa cepat bilangan pangkat bertambah!',
    ],
    observationTakeaway:
      'Pangkat tidak menambah, melainkan melipatgandakan secara berulang; karena itulah pertumbuhan eksponen sangat cepat.',
    joyTip:
      'Hafalkan bilangan kuadrat 1² sampai 15² terlebih dahulu—itu menghemat setengah waktu saat menyederhanakan bentuk akar!',
  },
  'mtk-viii-pola-barisan': {
    topicId: 'mtk-viii-pola-barisan',
    simpleAnalogy:
      'Pola bilangan mirip menyusun anak tangga dari batang korek api atau batu bata: lihat berapa banyak batang baru yang selalu ditambahkan untuk membuat tingkat berikutnya.',
    noJumpSteps: [
      'Susun 3–4 gambar/suku pertama terlebih dahulu lalu perhatikan selisih antar-langkahnya.',
      'Jika selalu bertambah bilangan tetap (+b), itulah barisan aritmetika.',
      'Menghitung suku ke-n berarti mulai dari suku awal (a) lalu melangkah sebanyak (n−1) kali lompatan.',
    ],
    localLabTitle: 'Praktikum Susunan Batang Korek Api / Lidi Berpola',
    localMaterials: [
      '20 batang lidi sapu atau batang korek api bekas yang sudah dipatahkan ujungnya',
      'Meja datar & buku catatan',
    ],
    tryAtHomeSteps: [
      'Susun 1 persegi dari 4 lidi (Pola 1).',
      'Tambahkan 3 lidi menempel di kanannya menjadi 2 persegi (7 lidi, Pola 2), lalu tambah 3 lidi lagi (10 lidi, Pola 3).',
      'Klik Tambah Pola pada animasi untuk melihat aturan 4 + 3(n−1) terbentuk secara visual.',
    ],
    observationTakeaway:
      'Rumus barisan muncul dari pola penambahan nyata, bukan hafalan huruf Uₙ dan b yang asing.',
    joyTip:
      'Selalu tulis selisih di antara dua angka berurutan pakai panah kecil di bawahnya—polanya langsung terbaca!',
  },
  'mtk-viii-relasi-fungsi': {
    topicId: 'mtk-viii-relasi-fungsi',
    simpleAnalogy:
      'Fungsi itu seperti mesin penjual otomatis atau mesin giling tebu: setiap 1 tombol/bahan (domain) yang kamu masukkan, keluar tepat 1 hasil tertentu (range)—tidak mungkin 1 tombol mengeluarkan dua hasil berbeda sekaligus.',
    noJumpSteps: [
      'Pahami relasi sebagai pasangan biasa (bisa memilih banyak, seperti hobi siswa).',
      'Khusus fungsi, setiap anggota kiri (domain) wajib punya TEPAT SATU pasangan di kanan.',
      'Masukkan nilai x ke rumus mesin f(x) untuk memperoleh nilai keluaran f(x) atau y.',
    ],
    localLabTitle: 'Demonstrasi Mesin Kotak Kardus Input–Output',
    localMaterials: [
      '1 kotak kardus bekas sepatu/snack (diberi lubang "Masuk x" dan "Keluar f(x)")',
      'Kartu kertas bertuliskan angka 1, 2, 3, 4',
      'Spidol',
    ],
    tryAtHomeSteps: [
      'Tuliskan aturan mesin di bagian depan kardus, misalnya f(x) = 2x + 1.',
      'Masukkan kartu angka x = 3 ke lubang masuk dan keluarkan kartu hasil 2(3) + 1 = 7.',
      'Pilih angka input pada animasi untuk melihat mesin menghitung langkah demi langkah.',
    ],
    observationTakeaway:
      'Memahami fungsi semudah mengganti huruf x dengan angka yang dimasukkan ke dalam aturan mesin.',
    joyTip:
      'Cukup cek himpunan kiri saja untuk mengetes apakah diagram panah adalah fungsi: tidak boleh selingkuh (2 cabang) dan tidak boleh kosong!',
  },
  'mtk-viii-garis-lurus': {
    topicId: 'mtk-viii-garis-lurus',
    simpleAnalogy:
      'Gradien (m) adalah angka yang menunjukkan seberapa curam sebuah tanjakan jalan atau tangga bambu yang disandarkan ke dinding—semakin tinggi naiknya untuk jarak mendatar yang sama, semakin besar gradiennya.',
    noJumpSteps: [
      'Ukur perubahan naik/turun (Δy) dibagi jarak geser ke kanan (Δx) seperti mengukur kemiringan tangga.',
      'Garis menanjak ke kanan bernilai gradien positif (+), menurun bernilai negatif (−).',
      'Pada persamaan y = mx + c, angka m adalah kemiringannya dan c adalah titik start di sumbu tegak y.',
    ],
    localLabTitle: 'Praktikum Kemiringan Tangga Penggaris / Tusuk Sate di Dinding',
    localMaterials: [
      '1 penggaris kayu/plastik atau tusuk sate lurus',
      'Kardus/buku tebal sebagai dinding tegak dan lantai meja',
      'Penggaris kedua untuk mengukur tinggi tegak dan alas mendatar',
    ],
    tryAtHomeSteps: [
      'Sandarkan penggaris miring pada tumpukan buku setinggi 6 cm dengan jarak alas 8 cm (gradien = 6/8 = 3/4).',
      'Dekatkan kaki penggaris menjadi alas 4 cm dengan tinggi tetap 6 cm—rasakan kemiringannya jadi lebih curam (6/4 = 1,5)!',
      'Geser tombol Alas & Tinggi pada animasi untuk mengamati perubahan nilai gradien m.',
    ],
    observationTakeaway:
      'Gradien = Tegak ÷ Mendatar: makin curam tanjakan, makin besar nilai mutlak gradiennya.',
    joyTip:
      'Ingat kata "Y atas, X bawah" (seperti mendaki gunung: naik vertikal dulu baru maju horizontal)!',
  },
  'mtk-ix-1-spldv': {
    topicId: 'mtk-ix-1-spldv',
    simpleAnalogy:
      'SPLDV mirip menebak harga satuan buku dan pensil dari dua struk belanja teman yang berbeda—kalau satu saja belum cukup, tetapi dengan dua struk kita bisa mencoret barang yang jumlahnya disamakan!',
    noJumpSteps: [
      'Ubah kalimat cerita menjadi dua persamaan sederhana menggunakan 2 huruf yang mudah diingat (misal b = buku, p = pensil).',
      'Samakan jumlah salah satu barang (eliminasi) dengan mengalikan kedua baris struk agar bisa dikurangkan dan lenyap.',
      'Setelah ketemu harga 1 barang, masukkan ke struk awal (substitusi) untuk mengetahui harga barang kedua.',
    ],
    localLabTitle: 'Simulasi Dua Struk Belanja Warung Sekolah',
    localMaterials: [
      '2 buku tulis & 3 pensil (atau benda kecil pengganti seperti batu dan tutup botol)',
      'Kertas catatan struk belanja',
      'Uang mainan / catatan harga',
    ],
    tryAtHomeSteps: [
      'Buat Paket A: 2 buku + 1 pensil = Rp11.000, dan Paket B: 1 buku + 1 pensil = Rp6.000.',
      'Ambil selisih Paket A dikurangi Paket B (1 buku + 0 pensil = Rp5.000), langsung ketemu harga 1 buku!',
      'Putar animasi untuk melihat dua garis belanja bertemu di satu titik harga yang cocok.',
    ],
    observationTakeaway:
      'Titik potong dua garis pada grafik dan hasil eliminasi-substitusi menghasilkan pasangan nilai (x, y) yang persis sama.',
    joyTip:
      'Pilih variabel yang koefisiennya paling kecil atau sudah sama untuk dihilangkan duluan agar hitungannya ringan!',
  },
  'mtk-viii-2-pythagoras': {
    topicId: 'mtk-viii-2-pythagoras',
    simpleAnalogy:
      'Bayangkan menempelkan ubin keramik persegi di ketiga sisi segitiga siku-siku: jumlah ubin dari dua sisi tegak yang pendek ternyata muat persis mengisi seluruh sisi miring yang paling panjang!',
    noJumpSteps: [
      'Kenali selalu sisi miring (hipotenusa) sebagai sisi terpanjang tepat di depan sudut siku-siku 90°.',
      'Pahami a² + b² sebagai luas dua persegi kecil yang digabungkan menjadi luas persegi besar c².',
      'Gunakan akar kuadrat pada langkah terakhir untuk mengubah luas c² menjadi panjang sisi c.',
    ],
    localLabTitle: 'Praktikum Ubin Persegi 3–4–5 di Atas Kertas Berpetak',
    localMaterials: [
      'Kertas berpetak buku matematika atau karton bekas',
      'Penggaris & pensil warna (merah, biru, kuning)',
      'Gunting kertas',
    ],
    tryAtHomeSteps: [
      'Gambar segitiga siku-siku dengan alas 4 kotak dan tinggi 3 kotak, lalu ukur sisi miringnya (pasti tepat 5 kotak).',
      'Gunting persegi ukuran 3×3 (9 petak) dan 4×4 (16 petak), lalu susun seluruh 25 petaknya di atas persegi 5×5!',
      'Klik tombol Susun Ubin pada animasi untuk melihat 9 + 16 petak mengisi penuh persegi 25 petak.',
    ],
    observationTakeaway:
      'Teorema Pythagoras adalah kesamaan luas persegi pada sisi-sisi segitiga siku-siku, bukan sekadar hafalan huruf.',
    joyTip:
      'Hafalkan trio emas Pythagoras (3, 4, 5), (5, 12, 13), (8, 15, 17)—90% soal ujian cukup dikalikan kelipatannya!',
  },
  'mtk-viii-lingkaran': {
    topicId: 'mtk-viii-lingkaran',
    simpleAnalogy:
      'Nilai π ≈ 3,14 bukan angka ajaib! Ambil benang untuk melilit tutup toples mana pun—panjang keliling benangnya pasti selalu sekitar 3,14 kali panjang garis tengah (diameter) tutup itu.',
    noJumpSteps: [
      'Bedakan jari-jari (r, setengah garis tengah) dan diameter (d = 2r, garis tengah penuh).',
      'Lihat dari pengukuran benang bahwa Keliling ÷ diameter selalu tetap sekitar 3,14 (disebut π).',
      'Pahami luas juring dan panjang busur cukup sebagai potongan porsi dari sudut total 360°.',
    ],
    localLabTitle: 'Praktikum Benang & Tutup Toples / Koin Menemukan Nilai π',
    localMaterials: [
      'Tutup toples bulat, kaleng susu bekas, atau piring plastik',
      'Benang kasur / tali rafia tipis',
      'Penggaris 30 cm',
    ],
    tryAtHomeSteps: [
      'Lilitkan benang tepat satu putaran mengelilingi tepi tutup toples, tandai lalu ukur panjangnya (Keliling K).',
      'Ukur garis tengah terlebar tutup toples lewat titik pusat (Diameter d).',
      'Bagi K ÷ d—hasilnya selalu mendekati 3,14! Putar animasi Roda Menggelinding untuk melihat buktinya.',
    ],
    observationTakeaway:
      'Konstanta π (~3,14 atau 22/7) muncul secara alami dari perbandingan keliling dan diameter setiap lingkaran.',
    joyTip:
      'Gunakan π = 22/7 jika jari-jari atau diameternya kelipatan 7 (7, 14, 21, 35); kalau bukan, pakai 3,14!',
  },
  'mtk-viii-bangun-ruang-datar': {
    topicId: 'mtk-viii-bangun-ruang-datar',
    simpleAnalogy:
      'Luas permukaan kardus bukan rumus sulit—cukup gunting lembaran kardus menjadi jaring-jaring datar, lalu jumlahkan luas semua sisi persegi panjang/segitiganya!',
    noJumpSteps: [
      'Buka bangun ruang menjadi bentangan kertas datar (jaring-jaring) agar jumlah dan bentuk sisinya terlihat jelas.',
      'Hitung luas permukaan dengan menjumlahkan luas seluruh sisi jaring-jaring itu.',
      'Untuk volume prisma apa pun (kubus, balok, prisma segitiga), cukup: Luas Alas × Tinggi.',
    ],
    localLabTitle: 'Praktikum Membuka Kardus Bekas Menjadi Jaring-Jaring',
    localMaterials: [
      '1 kotak kardus bekas pasta gigi, obat, atau kemasan makanan ringan',
      'Gunting & penggaris',
    ],
    tryAtHomeSteps: [
      'Potong bagian lem pinggiran kardus pasta gigi dan buka melebar di atas meja.',
      'Amati 3 pasang persegi panjang berhadapan yang berukuran sama (alas-tutup, depan-belakang, kiri-kanan).',
      'Klik tombol Buka / Lipat Kardus pada animasi untuk melihat hubungan jaring-jaring dan rumus luas permukaan.',
    ],
    observationTakeaway:
      'Membuka kardus menunjukkan dengan jelas mengapa luas permukaan balok adalah 2(pl + pt + lt).',
    joyTip:
      'Untuk volume limas, ingat selalu ada pengali 1/3 di depan (sama seperti segitiga memakai 1/2)!',
  },
  'mtk-viii-statistika': {
    topicId: 'mtk-viii-statistika',
    simpleAnalogy:
      'Mean (rata-rata) itu seperti membagikan permen dari beberapa anak ke keranjang bersama lalu dibagi rata semua anak; sedangkan Median adalah anak yang berdiri tepat di tengah barisan setelah berurut dari pendek ke tinggi.',
    noJumpSteps: [
      'Urutkan data dari paling kecil ke paling besar terlebih dahulu sebelum mencari Median atau Kuartil.',
      'Pahami Mean sebagai "pemerataan" jumlah total dibagi banyaknya data.',
      'Pahami Jangkauan (selisih nilai tertinggi − terendah) sebagai ukuran seberapa lebar sebaran datanya.',
    ],
    localLabTitle: 'Demonstrasi Meratakan Tumpukan Buku / Koin (Mean & Median)',
    localMaterials: [
      '15–20 koin Rp500 atau buku tulis dengan ketebalan sama',
      'Meja belajar datar',
    ],
    tryAtHomeSteps: [
      'Buat 5 tumpukan koin dengan tinggi berbeda: 2, 3, 4, 5, dan 6 koin (berurutan).',
      'Tumpukan paling tengah bernilai 4 (itulah Median!).',
      'Pindahkan sebagian koin dari tumpukan tinggi ke rendah hingga semua rata setinggi 4—itulah Mean! Coba di animasi.',
    ],
    observationTakeaway:
      'Rata-rata adalah titik keseimbangan data ketika seluruh selisih diratakan bersama.',
    joyTip:
      'Jangan pernah langsung mencari Median sebelum mengecek apakah angka-angka soal sudah terurut!',
  },
  'mtk-ix-3-fungsi-kuadrat': {
    topicId: 'mtk-ix-3-fungsi-kuadrat',
    simpleAnalogy:
      'Kurva parabola pada fungsi kuadrat adalah bentuk lengkung semburan air selang atau lemparan bola kertas: ada satu titik puncak tertinggi (atau lembah terdalam) di tengah simetrinya.',
    noJumpSteps: [
      'Kenali bahwa tanda koefisien a di depan x² menentukan senyum (+, terbuka ke atas) atau cemberut (−, terbuka ke bawah).',
      'Cari sumbu simetri tepat di tengah dua titik potongnya: x_p = −b / (2a).',
      'Pahami logaritma sebagai kebalikan pangkat: ²log 8 = 3 hanyalah pertanyaan "2 pangkat berapa yang hasilnya 8?".',
    ],
    localLabTitle: 'Demonstrasi Lemparan Bola Kertas & Semprotan Air Membentuk Parabola',
    localMaterials: [
      '1 bola kertas remas / bola tenis meja',
      'Selang air / botol plastik berlubang kecil di bagian samping bawah',
      'Karton hitam atau dinding polos sebagai latar amatan',
    ],
    tryAtHomeSteps: [
      'Lempar pelan bola kertas ke atas serong sambil memperhatikan lintasan lengkungnya mencapai puncak lalu turun simetris.',
      'Ubah koefisien a pada animasi untuk melihat kurva terbuka ke atas (lembah) vs ke bawah (bukit puncak).',
    ],
    observationTakeaway:
      'Lintasan lemparan benda selalu simetris kanan dan kiri terhadap sumbu puncak x_p = −b/(2a).',
    joyTip:
      'Ingat trik senyum: a positif (+) grafiknya tersenyum (terbuka ke atas), a negatif (−) grafiknya cemberut (puncak di atas)!',
  },
  'mtk-ix-transformasi': {
    topicId: 'mtk-ix-transformasi',
    simpleAnalogy:
      'Transformasi geometri adalah 4 cara menggerakkan stiker atau potongan kertas origami: digeser lurus (Translasi), dicerminkan di kaca (Refleksi), diputar seperti jarum jam (Rotasi), atau diperbesar/diperkecil fotokopinya (Dilatasi).',
    noJumpSteps: [
      'Translasi cukup menambah posisi awal (x, y) dengan langkah geser (a, b).',
      'Refleksi membalik jarak titik ke cermin secara tegak lurus dan sama jauh di balik cermin.',
      'Rotasi memutar mengelilingi poros, sedangkan Dilatasi mengalikan ukuran dengan faktor skala k.',
    ],
    localLabTitle: 'Praktikum Origami Segitiga & Cermin Saku di Kertas Berpetak',
    localMaterials: [
      'Potongan segitiga kertas warna / origami kecil',
      '1 lembar kertas berpetak dengan sumbu X dan Y',
      'Cermin saku kecil',
    ],
    tryAtHomeSteps: [
      'Letakkan segitiga kertas di kuadran kanan atas (x > 0, y > 0) pada kertas berpetak.',
      'Geser ke kiri/kanan (Translasi), letakkan cermin di sumbu Y untuk melihat bayangannya (Refleksi), atau putar 90° (Rotasi).',
      'Klik ke-4 tombol Transformasi pada animasi untuk melihat perubahan koordinatnya langsung!',
    ],
    observationTakeaway:
      'Translasi, refleksi, dan rotasi hanya mengubah posisi/arah tanpa mengubah ukuran; hanya dilatasi yang mengubah ukuran.',
    joyTip:
      'Cukup uji satu titik pojok saja (misal titik A) lalu ikuti aturan koordinatnya—jauh lebih cepat daripada menghitung seluruh bangun!',
  },
  'mtk-ix-kesebangunan': {
    topicId: 'mtk-ix-kesebangunan',
    simpleAnalogy:
      'Dua benda kongruen itu seperti dua keping koin Rp500 yang sama persis ukuran dan bentuknya; sedangkan sebangun itu seperti pasfoto ukuran 2×3 dan 4×6—bentuk wajahnya sama persis, hanya ukurannya diperbesar dengan rasio yang sama.',
    noJumpSteps: [
      'Cek dulu kesamaan sudut-sudut yang bersesuaian (dua sudut sama di segitiga otomatis membuat sudut ketiga sama).',
      'Bandingkan sisi-sisi yang menghadap sudut yang sama agar tidak terbalik saat membuat perbandingan.',
      'Gunakan perbandingan senilai itu untuk menghitung tinggi tiang bendera atau pohon tanpa memanjat!',
    ],
    localLabTitle: 'Praktikum Mengukur Tinggi Benda Memakai Bayangan Matahari / Senter',
    localMaterials: [
      '1 penggaris tegak atau tongkat kecil 30 cm',
      'Senter HP (atau cahaya matahari pagi/sore di halaman)',
      'Botol minum / benda lebih tinggi untuk diukur tinggi bayangannya',
    ],
    tryAtHomeSteps: [
      'Berdirikan penggaris 30 cm dan botol air berdampingan di bawah cahaya senter atau matahari.',
      'Ukur panjang bayangan penggaris dan panjang bayangan botol di lantai/meja.',
      'Geser ketinggian matahari pada animasi—rasio Tinggi : Bayangan selalu sama untuk kedua benda!',
    ],
    observationTakeaway:
      'Segitiga bayangan yang dibentuk sinar sejajar selalu sebangun sehingga perbandingan sisinya selalu sama.',
    joyTip:
      'Selalu lingkari sisi yang menghadap sudut sama sebelum menuliskan pecahan perbandingannya!',
  },
  'mtk-ix-2-bangun-ruang': {
    topicId: 'mtk-ix-2-bangun-ruang',
    simpleAnalogy:
      'Kerucut kertas yang lebar alas dan tingginya persis sama dengan kaleng tabung hanya menampung sepertiga (1/3) isi kaleng—artinya butuh tepat 3 kali tuang penuh kerucut untuk memenuhi 1 tabung!',
    noJumpSteps: [
      'Lihat kesamaan lingkaran alas pada tabung dan kerucut (πr²).',
      'Pahami selimut tabung jika dibelah lurus adalah persegi panjang selebar keliling lingkaran (2πr × t).',
      'Buktikan faktor 1/3 pada volume kerucut dan 4/3 pada bola melalui perbandingan isi air.',
    ],
    localLabTitle: 'Praktikum Menuang Beras/Pasir dari Kerucut Kertas ke Tabung',
    localMaterials: [
      '1 kaleng susu/gelas silinder lurus tanpa mengecil di bawah',
      'Kertas karton bekas dibentuk menjadi kerucut dengan diameter mulut & tinggi persis sama dengan gelas',
      'Beras, pasir halus, atau air',
    ],
    tryAtHomeSteps: [
      'Isi penuh kerucut kertas dengan beras/pasir lalu tuangkan ke dalam gelas tabung.',
      'Ulangi menuang ke-2 dan ke-3 kalinya hingga gelas tabung penuh tepat di permukaan atas.',
      'Tekan tombol Tuang pada animasi 3× untuk menyaksikan pembuktian V_kerucut = 1/3 πr²t!',
    ],
    observationTakeaway:
      'Tiga kerucut penuh selalu mengisi tepat satu tabung yang jari-jari dan tingginya sama.',
    joyTip:
      'Ingat kemiripan mudah: Tabung = πr²t, Kerucut = 1/3 πr²t, Bola = 4/3 πr³!',
  },
  'mtk-smp-6-statistika-peluang': {
    topicId: 'mtk-smp-6-statistika-peluang',
    simpleAnalogy:
      'Peluang adalah cara mengukur seberapa mungkin sesuatu terjadi dengan pecahan antara 0 (mustahil) sampai 1 (pasti terjadi)—seperti peluang muncul gambar Garuda saat melempar 1 koin selalu 1 dari 2 sisi (1/2).',
    noJumpSteps: [
      'Daftarkan dulu seluruh kemungkinan hasil yang bisa muncul (Ruang Sampel n(S)).',
      'Hitung berapa banyak kejadian yang kita inginkan (n(A)).',
      'Bagikan n(A) ÷ n(S), lalu kalikan banyaknya percobaan untuk menaksir frekuensi harapan.',
    ],
    localLabTitle: 'Praktikum Lempar Koin Rp500 & Pengambilan Kelereng Acak',
    localMaterials: [
      '2 keping uang logam Rp500 atau Rp1.000',
      '1 kantong plastik gelap berisi 3 kelereng merah & 2 kelereng biru (atau kertas warna terlipat)',
      'Tabel catatan hasil lemparan',
    ],
    tryAtHomeSteps: [
      'Lempar 1 koin sebanyak 20 kali dan catat berapa kali muncul Angka vs Gambar.',
      'Perhatikan perbandingannya semakin mendekati 50% : 50% (1/2) saat lemparan makin banyak.',
      'Klik Lempar Koin pada animasi untuk mengumpulkan 10+ hasil percobaan dalam sekejap!',
    ],
    observationTakeaway:
      'Semakin banyak percobaan acak dilakukan, frekuensi relatifnya semakin mendekati nilai peluang teoritis.',
    joyTip:
      'Untuk soal dua dadu atau dua koin, buatlah tabel kotak kecil baris × kolom agar tidak ada pasangan yang terlewat!',
  },

  // ==================== IPA FISIKA SMP ====================
  'fis-vii-1-sains-pengukuran': {
    topicId: 'fis-vii-1-sains-pengukuran',
    simpleAnalogy:
      'Mengukur artinya membandingkan suatu benda dengan satuan standar yang disepakati bersama—seperti mengapa semua penjual kain memakai meteran yang sama agar tidak berbeda hasil dengan jengkal tangan tiap orang.',
    noJumpSteps: [
      'Bedakan satuan tidak baku (jengkal, depa) dengan satuan baku internasional SI (meter, kilogram, sekon).',
      'Kenali 7 besaran pokok beserta alat ukurnya (penggaris cm, jangka sorong 0,01 cm, mikrometer 0,01 mm).',
      'Baca skala pengukur tegak lurus dari depan (menghindari kesalahan paralaks) lalu gabungkan skala utama + nonius.',
    ],
    localLabTitle: 'Praktikum Mengukur Diameter Kelereng & Menghindari Salah Paralaks',
    localMaterials: [
      '1 penggaris plastik sekolah & 2 balok penghapus karet untuk mengapit kelereng',
      '1 butir kelereng / uang logam Rp500',
      'Stopwatch di HP untuk mengukur waktu ayunan',
    ],
    tryAtHomeSteps: [
      'Apit kelereng dengan dua penghapus tegak lurus di atas penggaris agar diameternya terbaca jelas tanpa miring.',
      'Bandingkan panjang meja memakai jengkal tangan anggota keluarga vs penggaris meteran.',
      'Geser posisi benda dan sudut pandang mata pada animasi untuk mengamati cara baca presisi!',
    ],
    observationTakeaway:
      'Alat ukur berketelitian lebih tinggi (jangka sorong/mikrometer) memperkecil keraguan pada benda berukuran kecil.',
    joyTip:
      'Saat membaca penggaris atau gelas ukur, posisikan mata sejajar lurus dengan garis skala agar angka tidak bergeser!',
  },
  'fis-vii-2-zat-perubahannya': {
    topicId: 'fis-vii-2-zat-perubahannya',
    simpleAnalogy:
      'Massa jenis (ρ = m/V) itu menunjukkan seberapa "padat berdesakan" bahan suatu benda: segelas kapas jauh lebih ringan daripada segelas besi karena partikel besi jauh lebih rapat. Benda yang kurang rapat akan terapung!',
    noJumpSteps: [
      'Amati susunan partikel padat (rapat teratur), cair (agak longgar mengalir), dan gas (bebas menyebar).',
      'Bandingkan berat benda untuk ukuran ruang yang sama (Massa ÷ Volume = Massa Jenis).',
      'Bedakan perubahan fisika (es mencair tetap H₂O) dengan perubahan kimia (kertas terbakar menjadi abu baru).',
    ],
    localLabTitle: 'Praktikum Telur Mengapung di Air Garam Dapur',
    localMaterials: [
      '1 gelas bening berisi air keran',
      '1 butir telur ayam mentah',
      '4–5 sendok makan garam dapur & sendok pengaduk',
    ],
    tryAtHomeSteps: [
      'Masukkan telur perlahan ke air tawar—telur tenggelam karena massa jenis telur lebih besar dari air tawar.',
      'Tambahkan 3–5 sendok garam dapur sambil diaduk larut hingga telur melayang lalu mengapung ke permukaan!',
      'Geser takaran garam pada animasi untuk menyaksikan perubahan gaya angkat massa jenis air!',
    ],
    observationTakeaway:
      'Benda tenggelam jika massa jenisnya lebih besar daripada cairan, dan mengapung jika lebih kecil.',
    joyTip:
      'Pertanyaan ajaib membedakan fisika vs kimia: "Apakah muncul zat baru yang tak bisa kembali ke bentuk asal?" Jika ya, itulah kimia!',
  },
  'fis-smp-1-pengukuran-kalor': {
    topicId: 'fis-smp-1-pengukuran-kalor',
    simpleAnalogy:
      'Suhu adalah tingkat panasnya suatu benda (diukur termometer), sedangkan kalor adalah tenaga panas yang mengalir pindah dari benda panas ke benda dingin—membuat partikel bergetar lebih kencang dan memuai membesar.',
    noJumpSteps: [
      'Bedakan suhu (derajat °C/K) dari kalor (energi Joule yang berpindah saat dipanaskan/didinginkan).',
      'Amati bahwa panas membuat zat padat, cair, maupun udara memuai (mengambil ruang lebih besar).',
      'Pahami tiga jalan kalor berpindah: lewat sentuhan zat padat (konduksi), aliran fluida (konveksi), dan tanpa perantara (radiasi).',
    ],
    localLabTitle: 'Praktikum Balon Mengembang Tanpa Ditiup (Pemuaian Udara Botol)',
    localMaterials: [
      '1 botol plastik air mineral bekas ukuran sedang',
      '1 buah balon karet kecil dipasang di mulut botol',
      '1 mangkuk berisi air hangat (dari termos) & 1 mangkuk air dingin/es',
    ],
    tryAtHomeSteps: [
      'Pasang mulut balon rapat menutupi mulut botol plastik kosong.',
      'Celupkan bagian bawah botol ke mangkuk air hangat—balon perlahan berdiri dan mengembang!',
      'Pindahkan ke air dingin/es—balon mengempis lagi. Putar animasi untuk melihat gerakan partikel udara!',
    ],
    observationTakeaway:
      'Udara di dalam botol memuai ketika menerima kalor dari air hangat, dan menyusut saat dingin.',
    joyTip:
      'Ingat konversi suhu cukup dengan perbandingan skala dasar: C : R : (F − 32) = 5 : 4 : 9!',
  },
  'fis-smp-2-gerak-newton': {
    topicId: 'fis-smp-2-gerak-newton',
    simpleAnalogy:
      'Hukum I Newton (kelembaman/inersia) adalah sifat "malas berubah gerak": tubuhmu terdorong ke depan saat bus mengerem mendadak karena tubuh masih ingin terus bergerak maju!',
    noJumpSteps: [
      'Bedakan jarak tempuh total (skalar) dengan perpindahan lurus awal-akhir (vektor).',
      'Pahami kecepatan (v) sebagai jarak per detik, dan percepatan (a) sebagai perubahan kecepatan tiap detik.',
      'Hubungkan gaya dengan Hukum Newton I (diam/tetap bila ΣF = 0), II (F = m·a), dan III (aksi = −reaksi).',
    ],
    localLabTitle: 'Praktikum Koin Jatuh Lurus ke Gelas (Hukum I Newton / Inersia)',
    localMaterials: [
      '1 gelas plastik atau kaca yang kokoh',
      '1 lembar kartu nama / potongan kartu remi atau karton kecil licin',
      '1 keping uang logam Rp500',
    ],
    tryAtHomeSteps: [
      'Letakkan kartu karton mendatar di atas mulut gelas, lalu taruh koin Rp500 tepat di tengah kartu.',
      'Sentil atau tarik kartu dengan sangat cepat lurus ke samping.',
      'Koin tidak ikut terbang melainkan jatuh lurus ke dalam gelas! Uji pada animasi dengan tarikan Pelan vs Cepat.',
    ],
    observationTakeaway:
      'Benda yang diam cenderung mempertahankan keadaan diamnya ketika tumpuannya ditarik mendadak.',
    joyTip:
      'Rumus F = m · a cukup dibayangkan seperti mendorong troli belanja: makin berat isinya (m), makin besar tenaga dorong (F) yang dibutuhkan!',
  },
  'fis-vii-bumi-tata-surya': {
    topicId: 'fis-vii-bumi-tata-surya',
    simpleAnalogy:
      'Bumi yang berputar pada porosnya (rotasi) membuat bagian yang menghadap Matahari mengalami siang dan bagian belakangnya mengalami malam, sedangkan miringnya sumbu Bumi 23,5° saat mengelilingi Matahari memunculkan pergantian musim.',
    noJumpSteps: [
      'Bedakan rotasi (berputar pada sumbu diri sendiri selama 24 jam) dengan revolusi (mengelilingi Matahari 365¼ hari).',
      'Amati arah datang cahaya yang selalu menyinari separuh bola Bumi secara bergantian.',
      'Hubungkan gaya tarik gravitasi Matahari yang menjaga planet-planet tetap berada pada lintasan orbit elips.',
    ],
    localLabTitle: 'Praktikum Senter HP & Bola/Jeruk (Simulasi Siang-Malam & Fase Bulan)',
    localMaterials: [
      '1 buah jeruk bulat besar atau bola plastik (sebagai Bumi)',
      '1 senter HP (sebagai Matahari) & tusuk sate sebagai poros Bumi',
      'Ruangan agak redup',
    ],
    tryAtHomeSteps: [
      'Tancapkan tusuk sate menembus jeruk sedikit miring dan beri tanda titik spidol sebagai posisi Indonesia.',
      'Sorotkan senter HP dari jarak ±50 cm sambil memutar tusuk sate perlahan berlawanan arah jarum jam.',
      'Amati kapan titik Indonesia terkena sinar (siang) dan membelakangi senter (malam), serta uji lewat animasi orbit.',
    ],
    observationTakeaway:
      'Matahari terlihat terbit di timur dan terbenam di barat karena Bumi berotasi dari barat ke timur.',
    joyTip:
      'Ingat perbedaan cepat: Rotasi = berputar di tempat (siang-malam), Revolusi = berkeliling (tahun & musim)!',
  },
  'fis-smp-3-usaha-pesawat': {
    topicId: 'fis-smp-3-usaha-pesawat',
    simpleAnalogy:
      'Pesawat sederhana tidak menciptakan energi gratis—ia hanya "menukar" tenaga dorong besar menjadi jarak dorong yang lebih panjang (seperti jalan tanjakan berliku di gunung atau gagang gunting yang panjang).',
    noJumpSteps: [
      'Dalam fisika, Usaha (W = F·s) baru bernilai nol jika benda tidak berpindah tempat sama sekali (mendorong tembok).',
      'Bandingkan posisi Titik Tumpu (T), Beban (B), dan Kuasa (K) untuk membedakan tuas jenis 1, 2, dan 3.',
      'Semakin panjang lengan kuasa atau semakin landai bidang miring, semakin kecil gaya dorong yang kamu perlukan.',
    ],
    localLabTitle: 'Praktikum Pengungkit Penggaris & Pensil Mengangkat Tumpukan Koin',
    localMaterials: [
      '1 penggaris plastik/kayu 30 cm (batang tuas)',
      '1 pensil segi enam / spidol bulat (titik tumpu)',
      '6–8 koin Rp500 (sebagian sebagai beban, sebagian sebagai kuasa)',
    ],
    tryAtHomeSteps: [
      'Letakkan 4 koin bertumpuk di ujung kiri penggaris (angka 0 cm) dan pensil tumpuan di bawah angka 10 cm.',
      'Tekan dengan 2 koin di ujung kanan (angka 30 cm)—terlihat hanya butuh 2 koin untuk mengangkat 4 koin!',
      'Geser posisi pensil tumpu di animasi untuk membuktikan F_kuasa × l_k = F_beban × l_b.',
    ],
    observationTakeaway:
      'Memperpanjang jarak lengan kuasa memperbesar keuntungan mekanis sehingga beban berat terangkat ringan.',
    joyTip:
      'Hafalkan urutan huruf tengah tuas: T-B-K (Tumpu tengah = jenis 1, Beban tengah = jenis 2, Kuasa tengah = jenis 3)!',
  },
  'fis-viii-gerak-sistem-tubuh': {
    topicId: 'fis-viii-gerak-sistem-tubuh',
    simpleAnalogy:
      'Lenganmu saat mengangkat botol minum sebenarnya adalah tuas jenis ke-3: sendi siku adalah titik tumpu, otot bisep di dekat siku menarik sebagai kuasa, dan botol di telapak tangan adalah bebannya!',
    noJumpSteps: [
      'Identifikasi tulang sebagai batang tuas kaku, sendi sebagai titik tumpu (poros), dan otot sebagai sumber gaya tarik.',
      'Karena otot bisep menempel dekat dengan sendi siku (l_k < l_b), tanganmu bergerak cepat dan lebar.',
      'Perhatikan kerja otot bisep (berkontraksi memendek) berlawanan (antagonis) dengan trisep yang relaksasi.',
    ],
    localLabTitle: 'Demonstrasi Sendi Siku & Lengan Mengangkat Botol Air',
    localMaterials: [
      '1 botol air mineral isi 600 mL',
      'Tangan kanan sendiri untuk meraba otot bisep lengan atas',
    ],
    tryAtHomeSteps: [
      'Pegang botol air di telapak tangan dengan lengan lurus, sementara tangan kiri meraba otot bisep.',
      'Tekuk siku perlahan mengangkat botol—rasakan otot bisep mengeras memendek tepat di dekat sendi siku.',
      'Gerakkan sudut tekukan siku pada animasi untuk mengamati posisi tumpu, gaya otot, dan beban.',
    ],
    observationTakeaway:
      'Tubuh manusia memadukan prinsip tuas fisika pada rangka sendi dan gaya tarik otot untuk menghasilkan gerakan lincah.',
    joyTip:
      'Cara paling mudah mengingat bagian tuas tubuh: selalu cari dulu di mana letak SENDI (tumpu) dan OTOT penariknya (kuasa)!',
  },
  'fis-smp-4-tekanan-gelombang': {
    topicId: 'fis-smp-4-tekanan-gelombang',
    simpleAnalogy:
      'Gelombang adalah "getaran yang berjalan membawa energi" tanpa membawa berpindah bendanya—sama seperti tali rafia yang dihentak ke atas bawah: gelombangnya lari ke depan, tetapi pita di tengah tali hanya naik-turun di tempat!',
    noJumpSteps: [
      'Bedakan Frekuensi (banyak getaran per 1 detik, dalam Hz) dan Periode (waktu untuk 1 kali getaran penuh, T = 1/f).',
      'Hitung 1 gelombang penuh pada tali sebagai 1 bukit + 1 lembah utuh (panjang gelombang λ).',
      'Ingat bunyi butuh medium zat untuk merambat dan cepat rambat gelombang dirangkum oleh v = λ · f.',
    ],
    localLabTitle: 'Praktikum Penggaris Bergetar di Tepi Meja & Gelombang Tali Pita',
    localMaterials: [
      '1 penggaris plastik fleksibel 30 cm',
      '1 tali rafia atau tali jemuran sepanjang 1,5 meter + 1 potong pita warna di tengah tali',
      'Meja belajar',
    ],
    tryAtHomeSteps: [
      'Tekan salah satu ujung penggaris di tepi meja dengan 20 cm menjulur, petik ujungnya (nada rendah), lalu pendekkan jadi 10 cm (nada melengking tinggi—frekuensi naik!).',
      'Hentakkan tali berpita di lantai: pita hanya bergerak naik-turun saat gelombang merambat sepanjang tali.',
      'Ubah frekuensi dan panjang penggaris/tali pada animasi untuk mendeteksi perubahan λ dan f!',
    ],
    observationTakeaway:
      'Semakin pendek bagian penggaris yang bergetar, semakin tinggi frekuensinya dan semakin pendek panjang gelombangnya.',
    joyTip:
      'Hafalkan saja segitiga ajaib gelombang: v di atas, λ dan f di bawah (v = λ × f; f = v / λ)!',
  },
  'fis-smp-5-cahaya-optik': {
    topicId: 'fis-smp-5-cahaya-optik',
    simpleAnalogy:
      'Pembiasan cahaya terjadi karena cahaya berubah kecepatan saat berpindah antara udara dan air—seperti mobil yang satu rodanya masuk ke pasir, arah jalannya langsung membelok sehingga pensil di dalam gelas air tampak patah!',
    noJumpSteps: [
      'Cahaya merambat lurus dan memantul dari cermin dengan sudut datang persis sama dengan sudut pantul.',
      'Saat melewati batas dua medium berbeda kerapatan (udara → air/kaca), cahaya membelok (pembiasan).',
      'Prinsip pemfokusan lensa ini dipakai oleh mata kita (lensa mata memfokuskan gambar ke retina) maupun kamera & lup.',
    ],
    localLabTitle: 'Praktikum Pensil Patah di Gelas Air & Pembiasan Koin Tak Terlihat',
    localMaterials: [
      '1 gelas kaca bening berisi air',
      '1 pensil kayu lurus',
      '1 koin Rp500 & cangkir keramik/tidak tembus pandang',
    ],
    tryAtHomeSteps: [
      'Masukkan pensil miring ke dalam gelas kaca berisi air dan amati dari samping—pensil tampak bengkok tepat di batas air.',
      'Taruh koin di dasar cangkir kosong, mundur sampai koin nyaris tak terlihat bibir cangkir, lalu tuangkan air—koin muncul kembali oleh pembiasan!',
      'Klik tombol Tuang Air & Geser Sudut Senter di animasi untuk melihat pembelokan berkas cahaya!',
    ],
    observationTakeaway:
      'Sinar dari air menuju udara dibiaskan menjauhi garis normal sehingga posisi benda di air tampak lebih dangkal/bergeser.',
    joyTip:
      'Ingat arah sifat cermin & lensa: Cermin Cekung = mengumpulkan sinar (seperti lup/lensa Cembung), Cermin Cembung = menyebarkan (spion)!',
  },
  'fis-ix-tekanan-zat': {
    topicId: 'fis-ix-tekanan-zat',
    simpleAnalogy:
      'Tekanan adalah seberapa terkonsentrasi suatu dorongan pada luas pijakan (P = F/A): jarum tajam mudah menembus kain karena ujungnya sangat sempit, sedangkan di air tekanan makin dalam makin kuat menekan segala arah!',
    noJumpSteps: [
      'Pada zat padat, luas sentuh kecil menghasilkan tekanan besar (sepatu hak tinggi lebih mudah menancap di tanah daripada sepatu datar).',
      'Pada zat cair diam (tekanan hidrostatis), tekanan hanya ditentukan massa jenis cairan, gravitasi, dan kedalaman (P = ρ·g·h).',
      'Di ruang tertutup (Hukum Pascal), tekanan diteruskan sama rata sehingga pipa kecil dapat mengangkat mobil di pipa besar.',
    ],
    localLabTitle: 'Praktikum Botol Air Pancuran 3 Lubang & Suntikan Hidrolik',
    localMaterials: [
      '1 botol plastik bekas 1,5 L (dilubangi kecil 3 titik: atas, tengah, bawah) + selotip',
      'Air keran & baskom penampung',
      '2 suntikan plastik tanpa jarum + selang kecil (opsional untuk uji Pascal)',
    ],
    tryAtHomeSteps: [
      'Tutup ketiga lubang botol dengan selotip, isi penuh air, letakkan di tepi baskom lalu cabut selotip bersamaan.',
      'Amati pancaran dari lubang paling bawah jauh lebih deras dan jauh dibanding lubang paling atas.',
      'Putar animasi untuk mengukur jarak pancuran air dan uji dongkrak suntikan Pascal!',
    ],
    observationTakeaway:
      'Semakin dalam dari permukaan air (h besar), semakin besar tekanan hidrostatis yang mendorong air memancar keluar.',
    joyTip:
      'Jangan keliru mengukur kedalaman h: selalu ukur jarak dari PERMUKAAN AIR ke benda, bukan dari dasar kolam!',
  },
  'fis-ix-listrik-statis': {
    topicId: 'fis-ix-listrik-statis',
    simpleAnalogy:
      'Listrik statis adalah "muatan listrik diam" akibat gesekan yang memindahkan elektron: saat penggaris plastik digosok ke rambut kering, penggaris menangkap elektron ekstra sehingga bermuatan negatif dan mampu menarik serpihan kertas!',
    noJumpSteps: [
      'Setiap benda awalnya netral karena jumlah muatan positif (proton) sama dengan negatif (elektron).',
      'Gesekan hanya memindahkan elektron (negatif)—benda yang menerima elektron menjadi bermuatan negatif, yang kehilangan menjadi positif.',
      'Muatan sejenis saling tolak-menolak, muatan berlawanan tarik-menarik dengan besar gaya F = k·q₁·q₂ / r².',
    ],
    localLabTitle: 'Praktikum Penggaris Plastik Mengangkat Potongan Kertas Kering',
    localMaterials: [
      '1 penggaris plastik (atau balon karet ditiup)',
      'Sobekan kecil-kecil kertas tisu atau kertas buku tulis (± 0,5 cm)',
      'Rambut kering atau kain wol/kaus kering',
    ],
    tryAtHomeSteps: [
      'Taburkan sobekan kertas sangat kecil di atas meja yang kering.',
      'Gosokkan penggaris plastik cepat selama 15 detik ke rambut kering, lalu dekatkan tepat di atas kertas tanpa menyentuhnya.',
      'Klik tombol Gosok Penggaris pada animasi untuk melihat elektron berpindah dan kertas melompat menempel!',
    ],
    observationTakeaway:
      'Perpindahan elektron akibat gesekan menciptakan gaya tarik elektrostatis sementara antara benda bermuatan dan benda netral ringan.',
    joyTip:
      'Ingat aturan jarak Hukum Coulomb: jika jarak dua muatan diperbesar 2 kali lipat, gaya tariknya turun menjadi 1/2² = 1/4 kalinya!',
  },
  'fis-smp-6-listrik': {
    topicId: 'fis-smp-6-listrik',
    simpleAnalogy:
      'Bayangkan arus listrik seperti aliran air di selang: Tegangan (V) adalah dorongan pompanya, Kuat Arus (I) adalah deras air yang mengalir, dan Hambatan (R) adalah batu/penyempitan di dalam pipa.',
    noJumpSteps: [
      'Arus listrik hanya mengalir apabila rangkaian tertutup dari kutub positif (+) baterai ke kutub negatif (−).',
      'Hukum Ohm (V = I·R) berarti makin besar hambatan di jalan kabel, makin kecil arus yang lewat.',
      'Pada rangkaian seri arus sama di semua titik (1 jalan), sedangkan di paralel tegangan cabang sama dan kabel lain tetap menyala meski 1 lampu putus.',
    ],
    localLabTitle: 'Simulasi Rangkaian Lampu Senter Seri vs Paralel (Baterai AA)',
    localMaterials: [
      '2 baterai AA 1,5 V & isolasi listrik',
      '2 lampu senter mini + kabel serabut tipis/kertas aluminium foil',
      'Penjepit kertas atau selotip',
    ],
    tryAtHomeSteps: [
      'Susun 2 lampu berderet satu jalur (Seri) ke baterai dan amati terangnya—lalu lepaskan 1 lampu (keduanya langsung padam).',
      'Susun 2 lampu bercabang sejajar (Paralel)—lepaskan 1 lampu dan amati lampu satunya tetap menyala terang!',
      'Klik sakelar Seri/Paralel & Putus Lampu pada animasi untuk membuktikannya dengan aman!',
    ],
    observationTakeaway:
      'Instalasi lampu rumah kita disusun secara paralel agar setiap ruangan mendapat tegangan penuh dan tidak ikut mati jika satu lampu rusak.',
    joyTip:
      'Hafalkan Hukum Ohm dengan segitiga V-I-R: tutup huruf yang ditanya, sisa dua hurufnya langsung jadi rumusmu!',
  },
  'fis-ix-kemagnetan': {
    topicId: 'fis-ix-kemagnetan',
    simpleAnalogy:
      'Listrik dan magnet adalah dua sahabat kembar: arus listrik yang mengalir memutari paku besi mampu menyulap paku biasa menjadi magnet kuat (elektromagnet), dan sebaliknya magnet yang digerakkan cepat dapat membangkitkan listrik!',
    noJumpSteps: [
      'Magnet memiliki kutub Utara & Selatan: senama tolak-menolak, tak senama tarik-menarik.',
      'Arus listrik searah yang meliliti paku besi menghasilkan medan magnet sementara yang kekuatannya naik bila lilitan/arus diperbesar.',
      'Perubahan medan magnet pada kumparan menghasilkan GGL induksi (prinsip generator dan trafo pengubah tegangan).',
    ],
    localLabTitle: 'Praktikum Membuat Elektromagnet Paku Besi & Klip Kertas',
    localMaterials: [
      '1 paku besi besar ± 7–10 cm (non-stainless)',
      'Kawat tembaga berisolasi / kabel tipis ± 80 cm',
      '1 baterai 1,5 V & beberapa klip kertas logam kecil',
    ],
    tryAtHomeSteps: [
      'Lilitkan kawat tembaga rapat melingkari paku besi sebanyak 20–30 lilitan.',
      'Tempelkan kedua ujung kawat ke kutub (+) dan (−) baterai (jangan terlalu lama agar baterai tak panas), lalu dekatkan paku ke klip kertas—klip langsung terangkat!',
      'Nyalakan/matikan sakelar baterai di animasi untuk melihat sifat kemagnetan paku seketika muncul dan hilang.',
    ],
    observationTakeaway:
      'Elektromagnet bisa dinyalakan, dimatikan, dan diatur kekuatannya—dipakai di bel listrik, speaker, dan derek besi tua.',
    joyTip:
      'Pada soal trafo, tegangan selalu SEBANDING lurus dengan jumlah lilitan (Vp/Vs = Np/Ns), sedangkan arusnya berbalik arah!',
  },
  'fis-viii-6-struktur-bumi': {
    topicId: 'fis-viii-6-struktur-bumi',
    simpleAnalogy:
      'Bayangkan Bumi seperti telur rebus yang kulitnya retak-retak: kulit tipisnya adalah kerak Bumi (tempat rumah, sawah, dan desa kita), putih telurnya adalah mantel tebal, dan kuning telurnya adalah inti Bumi yang sangat panas. Kepingan kulit telur yang retak itu bisa bergeser pelan—ketika saling bertumbukan atau bergesekan kuat, tanah kita ikut bergetar dan terjadilah gempa bumi.',
    noJumpSteps: [
      'Kenali dulu 4 lapisan Bumi dari luar ke dalam: Kerak (tipis tempat tinggal kita), Mantel (tebal dan panas), Inti Luar (cair), dan Inti Dalam (padat di pusat).',
      'Pahami 3 gerak kepingan tanah (lempeng): bertumbukan (bikin gempa besar & gunung berapi), saling menjauh, atau saling bergeser menyamping.',
      'Jika ada gempa, gelombang yang paling cepat tiba disebut gelombang P, disusul gelombang S; makin lama jedanya, makin jauh pusat gempa dari tempat kita.',
    ],
    localLabTitle: 'Praktikum Lempeng Bumi Pakai Baskom & Kerupuk / Biskuit',
    localMaterials: [
      '1 baskom atau ember berisi air jernih',
      '2 potong biskuit / daun mangga kering / styrofoam tipis',
      '1 butir telur rebus (opsional, untuk melihat lapisan mirip Bumi)',
    ],
    tryAtHomeSteps: [
      'Letakkan 2 potong daun kering atau styrofoam di atas air baskom—anggap itu lempeng tanah di atas mantel Bumi.',
      'Gerakkan tangan pelan di air agar kedua potongan saling bertumbukan: lihat bagaimana ujungnya mendorong atau naik ke atas.',
      'Geserkan kedua potongan saling berpapasan: rasakan sedikit guncangan saat tepinya tersangkut lalu lepas tiba-tiba—begitulah gempa terjadi.',
    ],
    observationTakeaway:
      'Permukaan Bumi tidak diam kaku; lempeng-lempeng raksasa bergerak pelan tiap tahun sehingga Indonesia yang berada di pertemuan lempeng wajib memahami kesiapsiagaan gempa.',
    joyTip:
      'Saat gempa terasa: ingat 3 kata mudah — Merunduk, Berlindung di bawah meja kuat, dan Berpegangan. Saat di pantai dan air laut surut tiba-tiba, segera lari ke tempat tinggi!',
  },
};
