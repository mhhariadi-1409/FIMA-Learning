export type ComputerTrackId = 'dasar' | 'word' | 'excel' | 'powerpoint' | 'mengetik';
export type ComputerLevelLabel = 'Pemula (SD–SMP)' | 'Menengah (SMP)' | 'Semua Tingkat';

export interface ComputerLessonStep {
  title: string;
  detail: string;
  shortcut?: string;
}

export interface ComputerLessonExample {
  title: string;
  scenario: string;
  previewLines: string[];
  resultNote: string;
}

export interface ComputerLessonItem {
  id: string;
  order: number;
  title: string;
  level: ComputerLevelLabel;
  estimatedMinutes: number;
  goal: string;
  explanation: string;
  steps: ComputerLessonStep[];
  tips: string[];
  commonMistake: string;
  example: ComputerLessonExample;
}

export interface ComputerQuickQuizItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ComputerTrackDefinition {
  id: ComputerTrackId;
  shortTitle: string;
  title: string;
  subtitle: string;
  targetOutcome: string;
  heroImage: string;
  heroAlt: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  lessons: ComputerLessonItem[];
  quickQuiz: ComputerQuickQuizItem[];
}

export interface TypingDrillItem {
  id: string;
  levelLabel: string;
  title: string;
  description: string;
  text: string;
}

export const TYPING_DRILLS: TypingDrillItem[] = [
  {
    id: 'drill-home-row',
    levelLabel: 'Level 1 · Baris Pangkal',
    title: 'Latihan Tombol Asal (F dan J)',
    description: 'Rasakan benjolan kecil di huruf F dan J dengan kedua jari telunjuk, lalu ketik pelan tanpa melihat keyboard.',
    text: 'asdf jkl; fdsa ;lkj sad dad ask lad fall flask jad',
  },
  {
    id: 'drill-kata-sekolah',
    levelLabel: 'Level 2 · Kata Sekolah',
    title: 'Kosakata Belajar & Pondok',
    description: 'Melatih perpindahan jari ke baris atas dan bawah menggunakan kata sehari-hari yang akrab.',
    text: 'buku tulis pena meja kelas ilmu rajin sabar baca hitung gambar cetak',
  },
  {
    id: 'drill-kalimat-santri',
    levelLabel: 'Level 3 · Kalimat Utuh',
    title: 'Mengetik Kalimat Rapi & Spasi',
    description: 'Biasakan menekan spasi dengan ibu jari dan gunakan jari kelingking kanan untuk tombol Enter atau titik.',
    text: 'Santri rajin belajar komputer agar tugas sekolah lebih rapi dan cepat selesai.',
  },
];

export const COMPUTER_TRACKS: ComputerTrackDefinition[] = [
  // ==================== 1. KOMPUTER DASAR (SD & SMP) ====================
  {
    id: 'dasar',
    shortTitle: 'Komputer Dasar',
    title: 'Pengantar Komputer Dasar (SD & SMP)',
    subtitle: 'Mulai benar-benar dari nol: mengenal bagian komputer, mouse, keyboard, file/folder, dan adab memakai perangkat dengan aman.',
    targetOutcome: 'Siswa berani dan mandiri menyalakan komputer, mengelola tugas dalam folder rapi, memakai pintasan keyboard wajib, serta mematikan perangkat dengan aman.',
    heroImage: '/src/assets/images/komputer_dasar_guide_1798030245663.jpg',
    heroAlt: 'Ilustrasi bagian utama komputer desktop, laptop, keyboard, mouse, flashdisk, dan printer',
    accentBg: 'bg-[#0B1936]',
    accentBorder: 'border-[#1E3A6E]',
    accentText: 'text-[#38BDF8]',
    lessons: [
      {
        id: 'kd-0',
        order: 1,
        title: 'Cara Membuka & Menyalakan Komputer (Dari Nol, Ramah Anak SD)',
        level: 'Pemula (SD–SMP)',
        estimatedMinutes: 5,
        goal: 'Berani membuka layar laptop dan menyalakan komputer sendiri dari awal sampai muncul layar Desktop.',
        explanation:
          'Jangan takut salah! Membuka komputer itu semudah menyalakan lampu di rumah. Cukup **pelan-pelan**, **tangan kering**, dan tekan tombol Power **1 kali saja** — lalu tunggu dengan sabar.',
        steps: [
          {
            title: '1. Siapkan Tempat & Tangan Kering',
            detail: 'Duduk nyaman di meja yang kering dan bersih. Jauhkan gelas minum dan makanan supaya tidak tumpah ke keyboard. Cek kabel listrik — jika belum terpasang, minta bantuan orang tua atau guru.',
          },
          {
            title: '2. Buka Layar Laptop Pelan-Pelan',
            detail: 'Khusus laptop: pegang **bagian tengah atas** layar dengan satu tangan, lalu tahan bagian bawah dengan tangan satunya agar tidak terangkat. Buka sampai posisi nyaman di depan mata (tidak perlu dipaksa sampai rata).',
          },
          {
            title: '3. Cari & Tekan Tombol Power (⏻) 1 Kali',
            detail: 'Cari tombol bulat bergambar **lingkaran dengan garis (⏻)**. Pada laptop biasanya di pojok kanan atas keyboard atau pinggir bodi. Pada komputer meja (PC), nyalakan tombol **Monitor** dulu lalu tekan tombol **Power di kotak CPU** 1 kali saja!',
            shortcut: 'Power ⏻ (1×)',
          },
          {
            title: '4. Tunggu Sabar 15–30 Detik (Jangan Ditekan Lagi!)',
            detail: 'Komputer butuh waktu bangun tidur sebentar. Kalau layar masih gelap atau muncul gambar berputar, diamkan dulu — **jangan menekan tombol Power berkali-kali**.',
          },
          {
            title: '5. Masukkan Sandi (Jika Ada) & Lihat Layar Desktop',
            detail: 'Jika muncul kotak kata sandi/PIN, ketik perlahan lalu tekan **Enter**. Setelah layar utama (**Desktop**) penuh ikon muncul, artinya komputer sudah bangun dan siap dipakai belajar!',
          },
        ],
        tips: [
          'Kalau layar laptop terasa redup, coba cek tombol kecerahan (ikon matahari) atau tanyakan ke guru.',
          'Selalu pegang bagian tengah layar saat membuka laptop supaya engselnya awet bertahun-tahun.',
        ],
        commonMistake: 'Menekan tombol Power berkali-kali saat komputer sedang memuat logo — justru bisa membuat komputer mati mendadak!',
        example: {
          title: 'Perbandingan Cepat: Laptop vs Komputer Meja (PC)',
          scenario: 'Supaya tidak bingung saat pertama kali duduk di depan komputer:',
          previewLines: [
            'LAPTOP (Bisa Dilipat):',
            '  1) Buka layar pelan  →  2) Tekan tombol Power 1×  →  3) Tunggu Desktop',
            '',
            'KOMPUTER MEJA (PC Terpisah):',
            '  1) Tekan Power Monitor  →  2) Tekan Power kotak CPU 1×  →  3) Tunggu Desktop',
          ],
          resultNote: 'Kalau layar sudah penuh ikon (Documents, Word, Recycle Bin) dan panah mouse bisa digerakkan, kamu sudah BERHASIL!',
        },
      },
      {
        id: 'kd-1',
        order: 2,
        title: 'Mengenal Bagian Utama Komputer (Hardware)',
        level: 'Pemula (SD–SMP)',
        estimatedMinutes: 5,
        goal: 'Memahami fungsi layar, otak komputer (CPU), papan ketik, mouse, dan alat tambahan.',
        explanation:
          'Anggap komputer seperti tubuh manusia: **Monitor** adalah wajah yang menampilkan gambar, **Keyboard** dan **Mouse** adalah tangan untuk memberi perintah, sedangkan **CPU** adalah otaknya yang berpikir cepat.',
        steps: [
          {
            title: 'Monitor (Layar)',
            detail: 'Menampilkan tulisan, gambar, video, dan tugas sekolah yang sedang kita kerjakan.',
          },
          {
            title: 'CPU / Mesin Utama',
            detail: 'Pusat pengolahan data. Pada laptop, CPU sudah menyatu rapi di bawah keyboard.',
          },
          {
            title: 'Keyboard & Mouse (Touchpad)',
            detail: 'Keyboard untuk mengetik huruf/angka; Mouse untuk menggeser panah (kursor) dan memilih menu.',
          },
          {
            title: 'Alat Tambahan: Flashdisk, Speaker & Printer',
            detail: 'Flashdisk menyimpan & memindah file, speaker mengeluarkan suara, printer mencetak tugas ke kertas.',
          },
        ],
        tips: [
          'Jangan pernah menarik kabel listrik saat monitor masih menyala.',
          'Jika memakai laptop, touchpad di bawah tombol spasi sudah menggantikan fungsi mouse.',
        ],
        commonMistake: 'Mengira monitor adalah otaknya komputer — padahal otak aslinya adalah CPU di dalam kotak atau bodi laptop.',
        example: {
          title: 'Alur Kerja Sederhana di Sekolah',
          scenario: 'Kamu ingin mengetik dan mencetak surat izin sakit.',
          previewLines: [
            '1. Keyboard → mengetik isi surat izin',
            '2. CPU      → menyimpan & memproses huruf menjadi halaman rapi',
            '3. Monitor  → mengecek apakah masih ada salah ketik',
            '4. Printer  → mencetak surat ke kertas A4',
          ],
          resultNote: 'Input (Keyboard) → Proses (CPU) → Output (Monitor / Printer).',
        },
      },
      {
        id: 'kd-2',
        order: 3,
        title: 'Perangkat Keras vs Aplikasi (Software)',
        level: 'Pemula (SD–SMP)',
        estimatedMinutes: 4,
        goal: 'Membedakan barang yang bisa disentuh (hardware) dan program di dalam layar (software).',
        explanation:
          'Jika **Hardware** adalah tubuh laptop yang bisa kamu pegang, maka **Software** adalah ilmu dan keterampilan di dalamnya — seperti Windows, Microsoft Word, Excel, PowerPoint, dan browser internet.',
        steps: [
          {
            title: 'Sistem Operasi (Windows / Linux / Android)',
            detail: 'Pengatur utama agar seluruh tombol, layar, dan aplikasi bisa menyala serentak.',
          },
          {
            title: 'Aplikasi Pengolah Tugas (Office)',
            detail: 'Word untuk dokumen/makalah, Excel untuk tabel & hitung otomatis, PowerPoint untuk presentasi.',
          },
          {
            title: 'Browser Internet',
            detail: 'Seperti Chrome atau Edge untuk membuka website belajar seperti FIMA Learning ID.',
          },
        ],
        tips: [
          'Ingat rumus gampang: Bisa dipegang & dijatuhkan = Hardware; Hanya terlihat di layar = Software.',
        ],
        commonMistake: 'Menutup aplikasi yang sedang macet dengan mematikan tombol power secara paksa.',
        example: {
          title: 'Pasangan Hardware & Software',
          scenario: 'Mencocokkan kebutuhan belajar dengan aplikasinya.',
          previewLines: [
            '• Membuat jadwal pelajaran → Word atau Excel',
            '• Menghitung uang kas kelas → Excel',
            '• Presentasi tugas IPA     → PowerPoint',
            '• Belajar mandiri online   → Browser (Chrome/Edge)',
          ],
          resultNote: 'Pilih aplikasi sesuai tugas agar pekerjaan jauh lebih cepat.',
        },
      },
      {
        id: 'kd-3',
        order: 4,
        title: 'Menyalakan, Memakai Mouse & Mematikan dengan Aman',
        level: 'Pemula (SD–SMP)',
        estimatedMinutes: 6,
        goal: 'Menguasai klik kiri, klik kanan, klik ganda, scroll, dan prosedur Shut Down yang benar.',
        explanation:
          'Belajar mouse itu seperti memegang sendok dengan tenang. Cukup letakkan telapak tangan rileks, jari telunjuk di tombol **kiri**, dan jari tengah di tombol **kanan**.',
        steps: [
          {
            title: 'Klik Kiri (1×)',
            detail: 'Untuk memilih file, menekan tombol, atau menaruh garis kedip tempat mengetik.',
          },
          {
            title: 'Klik Ganda (2× cepat)',
            detail: 'Untuk membuka folder atau membuka aplikasi di layar utama (Desktop).',
          },
          {
            title: 'Klik Kanan (1×)',
            detail: 'Memunculkan menu pilihan tambahan (Salin/Copy, Ganti Nama/Rename, Hapus/Delete).',
          },
          {
            title: 'Shut Down (Mematikan Resmi)',
            detail: 'Klik ikon Start (logo Windows) → Power → Shut Down, lalu tunggu layar mati total baru tutup laptop.',
          },
        ],
        tips: [
          'Simpan (Ctrl+S) semua tugas sebelum menekan Shut Down.',
          'Jika mouse terasa licin berlebihan, pakai alas buku tulis polos atau mousepad.',
        ],
        commonMistake: 'Langsung menekan lama tombol power atau mencabut listrik saat masih di tengah Windows — bisa merusak file!',
        example: {
          title: 'Urutan Aman Membuka & Menutup Laptop',
          scenario: 'Selesai mengerjakan tugas Bahasa Indonesia selama 30 menit.',
          previewLines: [
            '✓ Tekan Ctrl + S untuk menyimpan tugas',
            '✓ Tutup jendela Word (tanda X di kanan atas)',
            '✓ Klik Start → Power → Shut Down',
            '✓ Tunggu lampu daya laptop padam sebelum ditutup',
          ],
          resultNote: 'Kebiasaan baik ini membuat laptop awet bertahun-tahun.',
        },
      },
      {
        id: 'kd-4',
        order: 5,
        title: 'Merapikan Tugas Sekolah dengan File & Folder',
        level: 'Pemula (SD–SMP)',
        estimatedMinutes: 6,
        goal: 'Membuat folder per mata pelajaran dan memberi nama file yang rapi agar tidak pernah hilang.',
        explanation:
          'Bayangkan **Folder** seperti map plastik warna-warni di tas sekolah, dan **File** adalah lembaran kertas tugas di dalamnya. Jika semua kertas ditaruh di meja tanpa map, pasti sulit dicari!',
        steps: [
          {
            title: 'Buka File Explorer',
            detail: 'Tekan tombol Windows + E, lalu pilih menu Documents atau Drive D (jangan menumpuk di Desktop).',
            shortcut: 'Win + E',
          },
          {
            title: 'Buat Folder Baru',
            detail: 'Klik kanan di area kosong → New → Folder → ketik nama misalnya "Tugas_Kelas7" lalu Enter.',
            shortcut: 'Ctrl + Shift + N',
          },
          {
            title: 'Beri Nama File yang Jelas',
            detail: 'Jangan simpan dengan nama "Dokumen1". Pakai pola: Mapel_Judul_Nama (contoh: IPA_TataSurya_Ahmad).',
          },
          {
            title: 'Melepas Flashdisk dengan Aman (Eject)',
            detail: 'Klik kanan ikon flashdisk di pojok kanan bawah → Eject sebelum mencabutnya.',
          },
        ],
        tips: [
          'Pisahkan folder sesuai mata pelajaran: Matematika, IPA, Bahasa_Indonesia, PAI.',
          'Hindari menyimpan file penting di folder Downloads karena mudah terhapus.',
        ],
        commonMistake: 'Mencabut flashdisk langsung saat proses menyalin belum selesai sehingga file menjadi rusak (corrupt).',
        example: {
          title: 'Contoh Susunan Folder Rapi',
          scenario: 'Struktur folder belajar untuk siswa SMP:',
          previewLines: [
            '📁 Documents / Tugas_SMP_Ahmad',
            '   ├── 📁 Matematika   → PR_Pecahan_Ahmad.docx',
            '   ├── 📁 IPA_Fisika   → Laporan_Kalor_Ahmad.docx',
            '   └── 📁 Presentasi   → Tata_Surya_Kelompok2.pptx',
          ],
          resultNote: 'Saat guru meminta tugas minggu lalu, kamu menemukannya dalam 3 detik!',
        },
      },
      {
        id: 'kd-5',
        order: 6,
        title: 'Pintasan Keyboard Wajib untuk Anak Sekolah',
        level: 'Menengah (SMP)',
        estimatedMinutes: 5,
        goal: 'Mempercepat pekerjaan mengetik dan menyunting tugas dengan kombinasi tombol Ctrl.',
        explanation:
          'Kamu tidak harus selalu bolak-balik memegang mouse. Tombol **Ctrl** (Control) di pojok kiri bawah jika ditekan bersama huruf tertentu bisa bekerja secepat kilat!',
        steps: [
          {
            title: 'Salin & Tempel (Copy & Paste)',
            detail: 'Blok tulisan → tekan Ctrl + C untuk menyalin → pindahkan kursor → Ctrl + V untuk menempel.',
            shortcut: 'Ctrl + C / V',
          },
          {
            title: 'Batalkan Kesalahan (Undo)',
            detail: 'Jika tulisan tidak sengaja terhapus, jangan panik! Langsung tekan Ctrl + Z untuk mengembalikannya.',
            shortcut: 'Ctrl + Z',
          },
          {
            title: 'Pilih Semua & Simpan Cepat',
            detail: 'Ctrl + A memilih seluruh isi halaman; Ctrl + S menyimpan file setiap beberapa menit.',
            shortcut: 'Ctrl + A / S',
          },
          {
            title: 'Backspace vs Delete',
            detail: 'Backspace menghapus huruf di **kiri** kursor; Delete menghapus huruf di **kanan** kursor.',
          },
        ],
        tips: [
          'Jadikan **Ctrl + Z** sahabat terbaikmu — salah hapus bukan lagi masalah!',
          'Biasakan menekan **Ctrl + S** setiap selesai 1 paragraf.',
        ],
        commonMistake: 'Menekan huruf C/V tanpa menahan tombol Ctrl sehingga teks yang diblok malah terganti huruf "c".',
        example: {
          title: 'Tabel Pintasan Emas',
          scenario: '6 tombol ajaib yang dipakai di Word, Excel, dan PowerPoint:',
          previewLines: [
            'Ctrl + S  → Simpan (Save)',
            'Ctrl + Z  → Batalkan salah (Undo)',
            'Ctrl + C  → Salin (Copy)',
            'Ctrl + X  → Potong / Pindah (Cut)',
            'Ctrl + V  → Tempel (Paste)',
            'Ctrl + P  → Cetak ke kertas (Print)',
          ],
          resultNote: 'Hafalkan 6 pintasan ini, pekerjaanmu langsung 2× lebih cepat.',
        },
      },
      {
        id: 'kd-6',
        order: 7,
        title: 'Adab, Kesehatan Mata & Keamanan Digital',
        level: 'Semua Tingkat',
        estimatedMinutes: 4,
        goal: 'Menjaga tubuh tetap sehat dan akun/komputer tetap aman dari virus dan penipuan.',
        explanation:
          'Komputer adalah alat kebaikan. Gunakan dengan adab duduk yang sehat, jarak mata aman, serta kewaspadaan terhadap file atau tautan asing.',
        steps: [
          {
            title: 'Aturan Mata 20-20-20',
            detail: 'Setiap 20 menit melihat layar, alihkan pandangan ke benda hijau/jauh (sekitar 6 meter) selama 20 detik.',
          },
          {
            title: 'Jarak & Posisi Duduk',
            detail: 'Jaga jarak mata ± 50–60 cm dari layar, punggung bersandar tegak, dan kaki menapak nyaman.',
          },
          {
            title: 'Keamanan Tautan & Flashdisk',
            detail: 'Jangan klik iklan "Selamat Kamu Menang Hadiah!" atau memasang aplikasi dari sumber yang tidak dikenal.',
          },
        ],
        tips: [
          'Jauhkan gelas air minum dan makanan berminyak dari keyboard.',
          'Jika memakai komputer sekolah/pondok bersama, selalu keluar akun (Log Out) setelah selesai.',
        ],
        commonMistake: 'Membungkuk terlalu dekat ke layar dalam ruangan gelap sehingga mata cepat lelah dan pusing.',
        example: {
          title: 'Daftar Periksa Sebelum Selesai Belajar',
          scenario: 'Kebiasaan santri bijak saat selesai memakai komputer:',
          previewLines: [
            '✓ Istirahatkan mata jika sudah 20–30 menit',
            '✓ Simpan file ke folder sendiri & log out akun pribadi',
            '✓ Bersihkan meja dari remah makanan',
            '✓ Tutup layar perlahan tanpa menekan LCD',
          ],
          resultNote: 'Ilmu didapat, mata tetap sehat, komputer pun terawat.',
        },
      },
    ],
    quickQuiz: [
      {
        id: 'q-kd-1',
        question: 'Jika sebuah paragraf di tugas Word tidak sengaja terhapus, pintasan keyboard tercepat untuk mengembalikannya adalah...',
        options: ['Ctrl + S', 'Ctrl + Z', 'Ctrl + P', 'Ctrl + A'],
        correctIndex: 1,
        explanation: 'Ctrl + Z (Undo) langsung membatalkan tindakan terakhir dan mengembalikan tulisan yang terhapus.',
      },
      {
        id: 'q-kd-2',
        question: 'Bagian komputer yang berfungsi sebagai "otak" pemroses utama adalah...',
        options: ['Monitor', 'Mouse', 'CPU', 'Printer'],
        correctIndex: 2,
        explanation: 'CPU (Central Processing Unit) adalah pusat pengolahan perintah dan data di dalam komputer.',
      },
      {
        id: 'q-kd-3',
        question: 'Cara paling aman mematikan komputer setelah selesai belajar adalah...',
        options: ['Langsung cabut colokan listrik', 'Tahan tombol power sampai mati', 'Simpan file lalu klik Start → Shut Down', 'Langsung tutup layar laptop saat masih menyala'],
        correctIndex: 2,
        explanation: 'Shut Down resmi menutup sistem operasi dengan rapi agar file tidak rusak.',
      },
      {
        id: 'q-kd-4',
        question: 'Aturan menjaga kesehatan mata 20-20-20 berarti setiap 20 menit melihat layar, kita melihat jauh selama...',
        options: ['2 detik', '20 detik', '20 menit', '1 jam'],
        correctIndex: 1,
        explanation: 'Melihat objek jauh (sekitar 6 m / 20 kaki) selama 20 detik membantu otot mata kembali rileks.',
      },
    ],
  },

  // ==================== 2. OFFICE WORD (PEMULA -> MENENGAH) ====================
  {
    id: 'word',
    shortTitle: 'Office Word',
    title: 'Panduan Microsoft Word (Pemula → Menengah)',
    subtitle: 'Belajar runut menyusun makalah, surat izin, laporan praktikum, jadwal pelajaran dengan tabel & gambar, hingga siap cetak PDF.',
    targetOutcome: 'Siswa mampu menghasilkan dokumen sekolah yang rapi, sejajar, berhalaman, berisi tabel/gambar yang tidak berantakan, dan tersimpan sebagai PDF.',
    heroImage: '/src/assets/images/office_word_guide_1798030248828.jpg',
    heroAlt: 'Ilustrasi jendela Microsoft Word dengan halaman A4, judul, paragraf rapi, gambar, dan tabel',
    accentBg: 'bg-[#10326E]',
    accentBorder: 'border-[#2563EB]/60',
    accentText: 'text-[#93C5FD]',
    lessons: [
      {
        id: 'wd-1',
        order: 1,
        title: 'Mengatur Ukuran Kertas & Margin Sebelum Mengetik',
        level: 'Pemula (SD–SMP)',
        estimatedMinutes: 5,
        goal: 'Membuat ukuran kertas A4 dan batas tepi (margin) standar sekolah sejak awal.',
        explanation:
          'Kesalahan paling sering adalah mengetik panjang dulu baru mengatur kertas! Padahal jika kertas diatur **di awal**, susunan baris dan gambar tidak akan bergeser di akhir.',
        steps: [
          {
            title: 'Buka tab Layout',
            detail: 'Di bagian pita atas (Ribbon), klik menu **Layout** (atau Page Layout pada Word versi lama).',
          },
          {
            title: 'Pilih Ukuran Kertas A4',
            detail: 'Klik **Size** → pilih **A4** (ukuran kertas standar tugas sekolah dan print di Indonesia).',
          },
          {
            title: 'Atur Margin (Batas Tepi)',
            detail: 'Klik **Margins** → pilih **Normal (2,54 cm)**, atau **Custom Margins** → Atas 3 cm, Kiri 4 cm (untuk jilid), Bawah 3 cm, Kanan 3 cm.',
          },
          {
            title: 'Pilih Arah Kertas',
            detail: 'Klik **Orientation**: **Portrait** (berdiri) untuk makalah/surat, **Landscape** (tidur) untuk tabel lebar atau jadwal.',
          },
        ],
        tips: [
          'Margin kiri dibuat lebih lebar (4 cm) jika tugas akan dijilid agar tulisan tidak tertutup lakban.',
        ],
        commonMistake: 'Membiarkan ukuran kertas Letter lalu kaget saat hasil print bagian bawah terpotong.',
        example: {
          title: 'Setelan Standar Makalah Sekolah',
          scenario: 'Makalah IPA 5 halaman yang akan dijilid.',
          previewLines: [
            'Ukuran Kertas : A4 (21 × 29,7 cm)',
            'Orientasi     : Portrait (Berdiri)',
            'Margin        : Atas 3 | Bawah 3 | Kanan 3 | Kiri 4 cm',
            'Font & Ukuran : Times New Roman 12 pt (atau Calibri 11 pt)',
          ],
          resultNote: 'Setelan ini langsung terlihat seperti tugas juara!',
        },
      },
      {
        id: 'wd-2',
        order: 2,
        title: 'Merapikan Huruf, Paragraf & Spasi Baris',
        level: 'Pemula (SD–SMP)',
        estimatedMinutes: 6,
        goal: 'Mengatur Bold/Italic/Underline, rata kiri-kanan (Justify), dan spasi agar enak dibaca.',
        explanation:
          'Tulisan yang rapi membuat guru senang membacanya. Ingat aturan blok dulu (**highlight** kalimat dengan mouse) baru klik tombol perubah gaya!',
        steps: [
          {
            title: 'Tebal, Miring & Garis Bawah',
            detail: 'Gunakan **Ctrl + B** (Tebal untuk judul), **Ctrl + I** (Miring untuk istilah asing/Latin), **Ctrl + U** (Garis bawah).',
            shortcut: 'Ctrl + B / I / U',
          },
          {
            title: 'Perataan Teks (Alignment)',
            detail: 'Judul bab pakai **Center (Ctrl+E)**; isi paragraf makalah pakai **Justify (Ctrl+J)** agar tepi kiri & kanan lurus.',
            shortcut: 'Ctrl + E / J',
          },
          {
            title: 'Spasi Baris (Line Spacing)',
            detail: 'Blok paragraf → ikon panah atas-bawah di grup Paragraph → pilih **1.15** atau **1.5**.',
          },
          {
            title: 'Alinea Awal Paragraf',
            detail: 'Taruh kursor di awal kalimat pertama lalu tekan tombol **Tab** sekali (jangan menekan Spasi 10 kali!).',
          },
        ],
        tips: [
          'Pakai **Remove Space After Paragraph** jika jarak antar enter terasa terlalu jauh.',
          'Gunakan tombol **Format Painter** (ikon kuas) untuk meniru gaya satu judul ke judul lain.',
        ],
        commonMistake: 'Merapikan teks ke tengah menggunakan tombol Spasi berkali-kali — pasti miring saat dicetak!',
        example: {
          title: 'Perbandingan Paragraf Rapi vs Berantakan',
          scenario: 'Contoh paragraf pembuka laporan praktikum:',
          previewLines: [
            'Judul     : LAPORAN PRAKTIKUM KALOR  (Bold, Center, 14 pt)',
            'Paragraf  : Rata Kanan-Kiri (Justify), spasi 1.5, awal Tab 1×',
            'Kata Asing: suhu, kalor, *thermal* (Italic khusus kata asing)',
          ],
          resultNote: 'Halaman terlihat bersih, profesional, dan sangat nyaman dibaca.',
        },
      },
      {
        id: 'wd-3',
        order: 3,
        title: 'Membuat Daftar Poin, Nomor & Judul Bab Otomatis',
        level: 'Pemula (SD–SMP)',
        estimatedMinutes: 5,
        goal: 'Menyusun langkah/daftar menggunakan Bullets & Numbering serta memakai Styles Heading.',
        explanation:
          'Kalau ada daftar alat praktikum atau langkah kegiatan, jangan tulis tanda strip `-` manual. Gunakan fitur **Bullets** (titik) atau **Numbering** (angka 1, 2, 3) agar otomatis lurus!',
        steps: [
          {
            title: 'Membuat Numbering / Bullets',
            detail: 'Klik tab **Home** → pilih ikon titik (Bullets) atau angka (Numbering). Tekan Enter untuk poin baru.',
          },
          {
            title: 'Sub-poin Bertingkat',
            detail: 'Setelah Enter, tekan **Tab** untuk menjorokkan jadi sub-poin (a, b, c). Tekan **Shift + Tab** untuk kembali.',
          },
          {
            title: 'Terapkan Heading 1 & Heading 2',
            detail: 'Pada kotak **Styles** di kanan tab Home, tandai judul bab utama sebagai **Heading 1** dan sub-bab sebagai **Heading 2**.',
          },
        ],
        tips: [
          'Dengan memakai Heading 1 & 2, kamu nanti bisa membuat **Daftar Isi Otomatis** dalam 1 klik!',
        ],
        commonMistake: 'Mengetik angka "1.", "2.", "3." manual lalu saat menyisipkan baris di tengah harus mengganti nomor satu per satu.',
        example: {
          title: 'Daftar Alat Praktikum IPA',
          scenario: 'Menulis daftar alat dan bahan dengan rapi:',
          previewLines: [
            'A. Alat dan Bahan  [Heading 2]',
            '   1. Gelas ukur 100 mL',
            '   2. Termometer batang',
            '   3. Air hangat dan es batu',
          ],
          resultNote: 'Lurus sempurna walaupun kalimatnya panjang ke baris kedua.',
        },
      },
      {
        id: 'wd-4',
        order: 4,
        title: 'Menyisipkan Tabel Jadwal & Gambar Tanpa Geser',
        level: 'Menengah (SMP)',
        estimatedMinutes: 7,
        goal: 'Membuat tabel jadwal pelajaran/piket dan mengatur posisi foto dengan Wrap Text.',
        explanation:
          'Banyak siswa kesal karena saat memasukkan foto di Word, semua tulisan mendadak kabur ke halaman lain! Kuncinya satu: selalu atur **Wrap Text** setelah menyisipkan gambar.',
        steps: [
          {
            title: 'Membuat Tabel Rapi',
            detail: 'Klik **Insert → Table** → geser kotak sesuai jumlah kolom & baris (misal 6 kolom × 5 baris untuk jadwal).',
          },
          {
            title: 'Menggabung Sel (Merge Cells)',
            detail: 'Blok beberapa sel atas → klik kanan → **Merge Cells** untuk membuat judul besar seperti "JADWAL PELAJARAN".',
          },
          {
            title: 'Menyisipkan Gambar',
            detail: 'Klik **Insert → Pictures → This Device** → pilih foto tugas atau ilustrasi dari komputermu.',
          },
          {
            title: 'Atur Wrap Text → Square / In Front',
            detail: 'Klik gambar → muncul ikon pelangi kecil di sudut kanan atas gambar → pilih **Square** agar teks mengelilingi rapi atau **Top and Bottom**.',
          },
        ],
        tips: [
          'Kecilkan gambar **selalu dari sudut pojok** (diagonal), jangan dari samping atau atas agar foto tidak gepeng!',
        ],
        commonMistake: 'Menarik sisi samping gambar sehingga wajah atau diagram terlihat lonjong/gepeng.',
        example: {
          title: 'Tabel Jadwal Piket Kelas',
          scenario: 'Struktur tabel sederhana 3 kolom:',
          previewLines: [
            '| Hari   | Petugas 1 | Petugas 2 |',
            '|--------|-----------|-----------|',
            '| Senin  | Ahmad     | Zaid      |',
            '| Selasa | Bilal     | Umar      |',
          ],
          resultNote: 'Beri warna lembut pada baris judul (Shading) agar mudah dilihat dari jauh.',
        },
      },
      {
        id: 'wd-5',
        order: 5,
        title: 'Nomor Halaman, Header/Footer & Daftar Isi Dasar',
        level: 'Menengah (SMP)',
        estimatedMinutes: 7,
        goal: 'Menambahkan nomor halaman otomatis dan membuat Daftar Isi dari Heading.',
        explanation:
          'Untuk makalah tebal di SMP, jangan pernah mengetik nomor halaman manual di bawah tiap halaman. Biarkan Word menghitungnya otomatis!',
        steps: [
          {
            title: 'Tambah Nomor Halaman',
            detail: 'Klik **Insert → Page Number → Bottom of Page** → pilih posisi tengah atau kanan bawah.',
          },
          {
            title: 'Sampul Tanpa Nomor',
            detail: 'Jika halaman 1 adalah Cover, centang **Different First Page** di tab Header & Footer.',
          },
          {
            title: 'Pindah Halaman Bersih (Page Break)',
            detail: 'Untuk mulai bab baru di halaman berikutnya, tekan **Ctrl + Enter** (jangan tekan Enter 15 kali!).',
            shortcut: 'Ctrl + Enter',
          },
          {
            title: 'Daftar Isi Otomatis',
            detail: 'Taruh kursor di halaman Daftar Isi → klik **References → Table of Contents → Automatic Table 1**.',
          },
        ],
        tips: [
          'Klik kanan Daftar Isi → **Update Field** setiap kali ada halaman atau judul bab yang berubah.',
        ],
        commonMistake: 'Memakai tombol Enter berkali-kali untuk pindah halaman — saat ditambah 1 kalimat di atas, halaman bawah langsung berantakan.',
        example: {
          title: 'Susunan Makalah 1 Klik',
          scenario: 'Memakai Ctrl + Enter & Heading:',
          previewLines: [
            'Hal 1 : Sampul / Cover (Different First Page → tanpa nomor)',
            'Hal 2 : Daftar Isi Otomatis (References → Table of Contents)',
            'Hal 3 : BAB I Pendahuluan  [Heading 1]',
            'Hal 4 : BAB II Pembahasan  [Heading 1]',
          ],
          resultNote: 'Halaman otomatis terhitung akurat meski kamu menambah banyak paragraf.',
        },
      },
      {
        id: 'wd-6',
        order: 6,
        title: 'Menyimpan Jadi PDF & Mencetak Tugas (Print)',
        level: 'Menengah (SMP)',
        estimatedMinutes: 4,
        goal: 'Mencegah tugas bergeser di komputer warnet/guru dengan format PDF dan cetak yang hemat kertas.',
        explanation:
          'Pernah mengirim file `.docx` lalu saat dibuka guru tulisannya berantakan? Itu karena perbedaan font. Solusinya: selalu kirim versi **PDF**!',
        steps: [
          {
            title: 'Simpan File Asli (.docx)',
            detail: 'Selalu simpan dulu file Word aslinya agar kapan saja bisa diedit ulang.',
            shortcut: 'Ctrl + S',
          },
          {
            title: 'Ubah ke PDF (Save As)',
            detail: 'Klik **File → Save As** (atau **F12**) → di kolom *Save as type*, pilih **PDF** → klik **Save**.',
            shortcut: 'F12',
          },
          {
            title: 'Periksa Print Preview',
            detail: 'Tekan **Ctrl + P** → lihat pratinjau tiap halaman di sebelah kanan. Pastikan tidak ada halaman kosong di akhir.',
            shortcut: 'Ctrl + P',
          },
        ],
        tips: [
          'Jika hanya ingin mencetak halaman 2 sampai 4, ketik `2-4` pada kolom **Pages**.',
        ],
        commonMistake: 'Mengirim tugas Word langsung tanpa cek halaman terakhir sehingga keluar 1 kertas kosong berisi satu baris titik.',
        example: {
          title: 'Dua File di Foldermu',
          scenario: 'Pola penyimpanan tugas akhir:',
          previewLines: [
            '📄 Makalah_Sejarah_Ahmad.docx  (Simpan untuk diedit lagi)',
            '📕 Makalah_Sejarah_Ahmad.pdf   (Kirim ke guru / cetak di printer)',
          ],
          resultNote: 'PDF menjamin tata letak, font, dan gambar terkunci persis sama di semua HP dan komputer.',
        },
      },
    ],
    quickQuiz: [
      {
        id: 'q-wd-1',
        question: 'Untuk membuat paragraf makalah rata lurus di tepi kiri dan kanan sekaligus, tombol perataan yang dipakai adalah...',
        options: ['Align Left (Ctrl+L)', 'Center (Ctrl+E)', 'Align Right (Ctrl+R)', 'Justify (Ctrl+J)'],
        correctIndex: 3,
        explanation: 'Justify (Ctrl + J) meratakan tepi kiri dan kanan paragraf agar tampak rapi seperti buku cetak.',
      },
      {
        id: 'q-wd-2',
        question: 'Pintasan terbaik untuk langsung memulai BAB baru di halaman berikutnya tanpa menekan Enter berkali-kali adalah...',
        options: ['Ctrl + Enter (Page Break)', 'Ctrl + B', 'Ctrl + N', 'Shift + Spasi'],
        correctIndex: 0,
        explanation: 'Ctrl + Enter menyisipkan Page Break sehingga bab baru selalu terkunci rapi di awal halaman berikutnya.',
      },
      {
        id: 'q-wd-3',
        question: 'Agar posisi foto mudah digeser dan teks mengelilingi gambar dengan rapi, kita harus mengatur fitur...',
        options: ['Font Color', 'Wrap Text (misal Square)', 'Header & Footer', 'Spell Check'],
        correctIndex: 1,
        explanation: 'Wrap Text mengatur interaksi antara gambar dan paragraf di sekitarnya.',
      },
      {
        id: 'q-wd-4',
        question: 'Format file terbaik untuk mengirim tugas ke guru agar font dan tabel tidak bergeser di HP maupun laptop lain adalah...',
        options: ['.txt', '.pdf', '.bmp', '.zip'],
        correctIndex: 1,
        explanation: 'Format PDF mengunci tampilan halaman, jenis huruf, dan posisi gambar persis seperti saat kamu menyimpannya.',
      },
    ],
  },

  // ==================== 3. OFFICE EXCEL (PEMULA -> MENENGAH) ====================
  {
    id: 'excel',
    shortTitle: 'Office Excel',
    title: 'Panduan Microsoft Excel (Pemula → Menengah)',
    subtitle: 'Ubah pekerjaan hitung panjang menjadi 1 detik! Cocok untuk kas kelas, daftar nilai, jadwal piket, rata-rata, status lulus, dan grafik.',
    targetOutcome: 'Siswa paham alamat sel, mampu membuat tabel rapi, memakai rumus SUM/AVERAGE/MAX/MIN/IF, Autofill, Sort, dan membuat grafik.',
    heroImage: '/src/assets/images/office_excel_guide_1798030249674.jpg',
    heroAlt: 'Ilustrasi jendela Microsoft Excel lengkap dengan baris, kolom, rumus, grafik batang, dan diagram lingkaran',
    accentBg: 'bg-[#0A3B2A]',
    accentBorder: 'border-emerald-600/60',
    accentText: 'text-emerald-300',
    lessons: [
      {
        id: 'ex-1',
        order: 1,
        title: 'Mengenal Kolom, Baris & Alamat Sel',
        level: 'Pemula (SD–SMP)',
        estimatedMinutes: 5,
        goal: 'Paham membaca alamat sel seperti A1, B3, dan berpindah sel dengan lancar.',
        explanation:
          'Excel mirip papan catur atau koordinat peta! **Kolom** berdiri ke bawah diberi nama huruf (**A, B, C**), sedangkan **Baris** tidur ke samping diberi nama angka (**1, 2, 3**). Kotak pertemuannya disebut **Sel**.',
        steps: [
          {
            title: 'Sebut Huruf Dulu, Baru Angka',
            detail: 'Kotak di kolom B dan baris 4 bernama sel **B4** (lihat juga di kotak kecil *Name Box* kiri atas).',
          },
          {
            title: 'Mengenal Rentang Sel (Range)',
            detail: 'Tulisan **C2:C10** berarti semua kotak mulai dari C2 lurus ke bawah sampai C10.',
          },
          {
            title: 'Navigasi Cepat',
            detail: 'Tekan **Enter** untuk turun ke bawah; **Tab** untuk geser ke kanan; **Panah** untuk pindah bebas.',
          },
        ],
        tips: [
          'Satu kotak hanya untuk **satu data**! Jangan menulis "80 dan 90" di satu sel agar tetap bisa dihitung rumus.',
        ],
        commonMistake: 'Menulis angka bersama kata seperti "85 poin" di satu sel — Excel akan menganggapnya teks sehingga gagal dijumlahkan!',
        example: {
          title: 'Contoh Peta Alamat Sel',
          scenario: 'Tabel mini kas kelas:',
          previewLines: [
            '    |   A        |   B     |',
            '  1 | Nama       | Uang    |',
            '  2 | Ahmad      | 5000    |  ← Sel B2 berisi 5000',
            '  3 | Bilal      | 10000   |  ← Sel B3 berisi 10000',
          ],
          resultNote: 'Jika menulis =B2+B3 di sel B4, hasilnya otomatis 15000.',
        },
      },
      {
        id: 'ex-2',
        order: 2,
        title: 'Merapikan Tabel, Garis Border & Format Rupiah',
        level: 'Pemula (SD–SMP)',
        estimatedMinutes: 6,
        goal: 'Mengatur lebar kolom otomatis, menggabung judul tabel, memberi garis cetak, dan format mata uang Rp.',
        explanation:
          'Garis tipis abu-abu di layar Excel **tidak ikut tercetak** di kertas! Agar tabel tampak nyata dan tajam saat dicetak, kita wajib menambahkan **All Borders**.',
        steps: [
          {
            title: 'Lebarkan Kolom Otomatis',
            detail: 'Klik ganda (2×) garis pembatas di antara huruf kolom A dan B agar lebar menyesuaikan tulisan terpanjang.',
          },
          {
            title: 'Gabung Judul (Merge & Center)',
            detail: 'Blok sel judul dari A1 sampai D1 → klik tombol **Merge & Center** di tab Home.',
          },
          {
            title: 'Beri Garis Tabel (All Borders)',
            detail: 'Blok seluruh data tabel → klik ikon kotak jendela (Borders) → pilih **All Borders**.',
          },
          {
            title: 'Format Angka Rupiah',
            detail: 'Blok kolom uang → klik ikon uang / **Number Format → Currency / Accounting → Rp Indonesian**.',
          },
        ],
        tips: [
          'Jangan ketik "Rp" pakai tangan! Pakai Format Currency agar angkanya tetap bisa dijumlahkan rumus.',
        ],
        commonMistake: 'Muncul tanda `####` di sel? Itu bukan error — cukup lebarkan kolomnya karena angkanya terlalu sempit!',
        example: {
          title: 'Tabel Kas Kelas Siap Cetak',
          scenario: 'Tampilan tabel setelah diberi All Borders & Currency:',
          previewLines: [
            '|   DAFTAR KAS KELAS VII-A (Merge A1:C1)   |',
            '| No | Nama Santri  | Setoran     |',
            '|  1 | Ahmad Fauzan | Rp10.000    |',
            '|  2 | Zaid Malik   | Rp15.000    |',
          ],
          resultNote: 'Jika nominal berubah, format Rp tetap rapi secara otomatis.',
        },
      },
      {
        id: 'ex-3',
        order: 3,
        title: 'Rumus Hitung Cepat: SUM, AVERAGE, MAX, MIN',
        level: 'Pemula (SD–SMP)',
        estimatedMinutes: 7,
        goal: 'Menghitung jumlah total, rata-rata, nilai tertinggi, dan terendah dalam 1 detik.',
        explanation:
          'Aturan sakti Excel nomor satu: **setiap rumus WAJIB diawali tanda sama dengan (`=`)**. Tanpa `=`, Excel mengira kamu hanya menulis kalimat biasa.',
        steps: [
          {
            title: 'Total / Jumlah: SUM',
            detail: 'Ketik `=SUM(C2:C6)` lalu Enter untuk menjumlahkan seluruh angka dari C2 sampai C6.',
          },
          {
            title: 'Rata-Rata: AVERAGE',
            detail: 'Ketik `=AVERAGE(C2:C6)` untuk mencari nilai rata-rata otomatis.',
          },
          {
            title: 'Tertinggi & Terendah: MAX & MIN',
            detail: 'Ketik `=MAX(C2:C6)` (tertinggi) dan `=MIN(C2:C6)` (terendah).',
          },
          {
            title: 'Hitung Banyak Data: COUNT',
            detail: 'Ketik `=COUNT(C2:C6)` untuk menghitung berapa banyak sel yang berisi angka.',
          },
        ],
        tips: [
          'Setelah mengetik `=SUM(`, kamu boleh langsung **blok sel angka pakai mouse**, lalu tekan Enter — Excel otomatis menutup kurungnya!',
        ],
        commonMistake: 'Menulis angka mentah di dalam rumus seperti `=80+75+90` — padahal pakai alamat sel `=SUM(C2:C4)` otomatis ikut berubah jika nilai diedit!',
        example: {
          title: 'Rekap Nilai 5 Mapel (Sel C2:C6)',
          scenario: 'Nilai: 80, 85, 90, 75, 95.',
          previewLines: [
            '=SUM(C2:C6)     → 425   (Total nilai)',
            '=AVERAGE(C2:C6) → 85    (Nilai rata-rata)',
            '=MAX(C2:C6)     → 95    (Nilai tertinggi)',
            '=MIN(C2:C6)     → 75    (Nilai terendah)',
          ],
          resultNote: 'Jika nilai 75 diperbaiki jadi 85, keempat hasil di atas ikut berubah seketika!',
        },
      },
      {
        id: 'ex-4',
        order: 4,
        title: 'Menulis Rumus Sendiri & Trik Tarik Autofill',
        level: 'Menengah (SMP)',
        estimatedMinutes: 6,
        goal: 'Menguasai operator +, -, *, / dan memperbanyak nomor/rumus otomatis dengan Fill Handle.',
        explanation:
          'Di Excel, tanda kali bukan huruf `x`, melainkan bintang **`*`**. Tanda bagi bukan `:`, melainkan garis miring **`/`**. Setelah 1 baris jadi, kamu cukup **menarik sudut kanan bawah sel** untuk 30 siswa sekaligus!',
        steps: [
          {
            title: 'Operator Matematika Excel',
            detail: 'Tambah (`+`), Kurang (`-`), Kali (`*`), Bagi (`/`), Pangkat (`^`). Contoh total belanja: `=B2*C2`.',
          },
          {
            title: 'Buat Nomor Urut 1–30 Cepat',
            detail: 'Ketik `1` di A2, `2` di A3 → blok keduanya → arahkan mouse ke titik hijau kecil pojok kanan bawah hingga muncul tanda **`+`** hitam → tarik ke bawah!',
          },
          {
            title: 'Salin Rumus ke Semua Baris',
            detail: 'Klik sel hasil baris pertama → klik ganda tanda **`+`** di sudut kanan bawah untuk mengisi sampai akhir tabel.',
          },
        ],
        tips: [
          'Jika satu sel patokan tidak boleh ikut bergeser saat ditarik (misal harga satuan di `$E$1`), tekan tombol **F4** untuk menguncinya dengan tanda `$`.',
        ],
        commonMistake: 'Menulis `=B2 x C2` — Excel akan memunculkan error `#NAME?`. Selalu pakai bintang `*`!',
        example: {
          title: 'Tabel Koperasi Sekolah',
          scenario: 'Menghitung total harga 3 barang:',
          previewLines: [
            '| Barang | Jumlah (B) | Harga (C) | Total (=B*C) |',
            '| Buku   | 5          | 4000      | =B2*C2 → 20000 |',
            '| Pena   | 4          | 2500      | =B3*C3 → 10000 |',
          ],
          resultNote: 'Cukup ketik rumus 1 kali di baris Buku, lalu tarik ke bawah untuk puluhan barang!',
        },
      },
      {
        id: 'ex-5',
        order: 5,
        title: 'Logika Sederhana IF & Mengurutkan Data (Sort)',
        level: 'Menengah (SMP)',
        estimatedMinutes: 7,
        goal: 'Menampilkan keterangan "Tuntas / Perlu Latihan" otomatis dan mengurutkan peringkat nilai.',
        explanation:
          'Fungsi **IF** artinya "**JIKA** syarat benar, tulis ini; **KALAU TIDAK**, tulis itu." Sangat cocok untuk menilai ketuntasan KKM nilai 75!',
        steps: [
          {
            title: 'Tulis Rumus IF',
            detail: 'Di kolom Keterangan, ketik `=IF(C2>=75;"Tuntas";"Latihan Lagi")` (beberapa komputer memakai koma `,` sebagai pemisah, cek petunjuk kecil di bawah sel!).',
          },
          {
            title: 'Urutkan Nilai Terbesar → Terkecil',
            detail: 'Klik salah satu judul kolom → tab **Data → Filter** → klik panah kecil di kolom Nilai → **Sort Largest to Smallest**.',
          },
          {
            title: 'Saring Data Tertentu',
            detail: 'Klik panah Filter di kolom Keterangan → centang hanya "Tuntas" untuk melihat siapa saja yang sudah lulus.',
          },
        ],
        tips: [
          'Teks kata di dalam rumus IF **wajib diapit tanda kutip ganda** (`"Tuntas"`).',
          'Lihat tooltip kecil Excel: jika tertulis `;`, pakai `;`; jika tertulis `,`, pakai `,`.',
        ],
        commonMistake: 'Salah pemisah antara koma (`,`) dan titik koma (`;`) sehingga muncul pesan peringatan sintaks.',
        example: {
          title: 'Penilaian Otomatis KKM 75',
          scenario: 'Rumus di sel D2: `=IF(C2>=75;"Tuntas";"Latihan Lagi")`',
          previewLines: [
            'Nilai 88 → Tuntas',
            'Nilai 75 → Tuntas',
            'Nilai 68 → Latihan Lagi',
          ],
          resultNote: 'Jika ada 40 siswa, semua keterangan langsung muncul dalam 1 tarikan Autofill!',
        },
      },
      {
        id: 'ex-6',
        order: 6,
        title: 'Membuat Grafik Batang/Lingkaran & Cetak Pas 1 Halaman',
        level: 'Menengah (SMP)',
        estimatedMinutes: 6,
        goal: 'Mengubah tabel angka menjadi grafik visual yang cantik dan mencetak pas di kertas A4.',
        explanation:
          'Grafik membantu teman dan guru melihat perbandingan data dalam sekejap tanpa membaca deretan angka panjang.',
        steps: [
          {
            title: 'Blok Label & Angka Saja',
            detail: 'Blok 2 kolom (misal kolom Nama Bulan dan kolom Jumlah Kas). Jangan ikut memblok baris Total!',
          },
          {
            title: 'Sisipkan Grafik',
            detail: 'Klik tab **Insert → Recommended Charts** → pilih **Clustered Column** (batang) atau **Pie** (lingkaran).',
          },
          {
            title: 'Beri Judul Jelas',
            detail: 'Klik ganda tulisan "Chart Title" → ganti jadi judul bermakna misalnya "Tabungan Kelas VII-A".',
          },
          {
            title: 'Cetak Pas 1 Halaman',
            detail: 'Klik **Page Layout → Scale to Fit → Width: 1 page** agar kolom kanan tidak tumpah ke kertas kedua!',
          },
        ],
        tips: [
          'Pakai **Grafik Batang** untuk membandingkan banyak item; pakai **Grafik Lingkaran (Pie)** untuk melihat porsi persen dari total.',
        ],
        commonMistake: 'Ikut memblok baris "TOTAL" saat membuat grafik sehingga ada 1 batang raksasa yang menenggelamkan data lainnya.',
        example: {
          title: 'Ringkasan Grafik Tugas IPA',
          scenario: 'Membandingkan pertumbuhan kecambah selama 5 hari:',
          previewLines: [
            'Hari 1: 1 cm | Hari 2: 2 cm | Hari 3: 4 cm | Hari 4: 6 cm | Hari 5: 8 cm',
            '→ Blok kedua baris → Insert → Chart → Line / Column Chart',
            '→ Judul: "Pertumbuhan Kecambah (cm)"',
          ],
          resultNote: 'Tren kenaikan pertumbuhan langsung terbaca jelas untuk laporan & PowerPoint.',
        },
      },
    ],
    quickQuiz: [
      {
        id: 'q-ex-1',
        question: 'Setiap rumus perhitungan di Microsoft Excel wajib diawali dengan tanda...',
        options: ['+ (tambah)', ': (titik dua)', '= (sama dengan)', '# (pagar)'],
        correctIndex: 2,
        explanation: 'Tanda sama dengan (=) memberi tahu Excel bahwa isi sel adalah rumus yang harus dihitung.',
      },
      {
        id: 'q-ex-2',
        question: 'Rumus yang tepat untuk menghitung rata-rata nilai dari sel B2 sampai B6 adalah...',
        options: ['=SUM(B2:B6)', '=AVERAGE(B2:B6)', '=MAX(B2:B6)', '=COUNT(B2:B6)'],
        correctIndex: 1,
        explanation: 'AVERAGE menghitung nilai rata-rata dari rentang sel yang dipilih.',
      },
      {
        id: 'q-ex-3',
        question: 'Jika sebuah sel di Excel menampilkan `####`, penyebab yang paling mungkin adalah...',
        options: ['Komputer terkena virus', 'Rumus pasti salah', 'Lebar kolom terlalu sempit untuk angkanya', 'File belum disimpan'],
        correctIndex: 2,
        explanation: 'Cukup klik ganda batas kanan huruf kolom untuk melebarkannya agar angka muncul normal.',
      },
      {
        id: 'q-ex-4',
        question: 'Tanda perkalian yang benar di dalam rumus Excel adalah...',
        options: ['x', '×', '*', '.'],
        correctIndex: 2,
        explanation: 'Excel memakai tanda bintang (*) untuk perkalian dan garis miring (/) untuk pembagian.',
      },
    ],
  },

  // ==================== 4. OFFICE POWERPOINT (PEMULA -> MENENGAH) ====================
  {
    id: 'powerpoint',
    shortTitle: 'Office PowerPoint',
    title: 'Panduan Microsoft PowerPoint (Pemula → Menengah)',
    subtitle: 'Membuat slide presentasi tugas kelompok yang bersih, menarik, ringkas, dan percaya diri tampil di depan kelas.',
    targetOutcome: 'Siswa mampu merancang 5–8 slide presentasi efektif dengan aturan 5×5, gambar rapi, transisi tenang, catatan pembicara, dan cetak handout.',
    heroImage: '/src/assets/images/office_powerpoint_guide_1798030249786.jpg',
    heroAlt: 'Ilustrasi dek slide presentasi PowerPoint dengan slide utama dan thumbnail slide yang rapi',
    accentBg: 'bg-[#6B2609]',
    accentBorder: 'border-orange-500/60',
    accentText: 'text-amber-300',
    lessons: [
      {
        id: 'pp-1',
        order: 1,
        title: 'Membuat Slide Baru & Memilih Tema Kontras Bersih',
        level: 'Pemula (SD–SMP)',
        estimatedMinutes: 5,
        goal: 'Mengatur layar lebar 16:9 dan memilih tema slide yang terbaca jelas dari bangku paling belakang.',
        explanation:
          'Slide PowerPoint bukan buku bacaan — slide adalah **papan visual** untuk membantu teman mengerti cerita kita. Pilih warna latar bersih agar tulisan menyala jelas!',
        steps: [
          {
            title: 'Cek Ukuran Slide 16:9',
            detail: 'Klik tab **Design → Slide Size → Widescreen (16:9)** agar penuh di layar TV/proyektor modern.',
          },
          {
            title: 'Pilih Tema yang Tenang',
            detail: 'Pilih satu tema sederhana dengan **maksimal 2–3 warna utama** (misal putih + biru tua + kuning hangat).',
          },
          {
            title: 'Tambah Slide Baru',
            detail: 'Tekan **Ctrl + M** (bukan Ctrl+N!) untuk menambah slide baru. Pilih **Layout** sesuai kebutuhan (Title & Content, Two Content).',
            shortcut: 'Ctrl + M',
          },
        ],
        tips: [
          'Pakai latar terang + huruf gelap untuk ruangan kelas terang, atau latar gelap + huruf putih untuk ruangan redup.',
        ],
        commonMistake: 'Menulis huruf warna kuning terang di atas latar putih — tidak akan terbaca sama sekali di proyektor!',
        example: {
          title: 'Rancangan 6 Slide Tugas Kelompok Ideal',
          scenario: 'Topik: "Perubahan Wujud Zat di Rumah":',
          previewLines: [
            'Slide 1 : Judul, Logo/Gambar, Nama Kelompok',
            'Slide 2 : Apa Itu Wujud Zat? (Padat, Cair, Gas)',
            'Slide 3 : Contoh Perubahan (Mencair, Menguap, Membeku)',
            'Slide 4 : Foto Hasil Praktikum Sederhana',
            'Slide 5 : Kesimpulan Penting (3 poin)',
            'Slide 6 : Terima Kasih & Sesi Tanya Jawab',
          ],
          resultNote: 'Ringkas, runut, dan sangat mudah diingat oleh pendengar.',
        },
      },
      {
        id: 'pp-2',
        order: 2,
        title: 'Aturan Emas Isi Slide (Jangan Salin Paragraf!)',
        level: 'Pemula (SD–SMP)',
        estimatedMinutes: 5,
        goal: 'Menerapkan aturan 5×5 dan ukuran huruf minimal agar slide tajam dan tidak penuh sesak.',
        explanation:
          'Jika slide penuh tulisan panjang, teman-teman sibuk membaca dan tidak mendengarkan suaramu! Gunakan **Aturan 5×5**: maksimal ~5 poin per slide, tiap poin singkat (± 5–7 kata).',
        steps: [
          {
            title: 'Ukuran Huruf Besar & Jelas',
            detail: 'Judul minimal **32–40 pt**, isi poin minimal **22–26 pt**. Hindari huruf kecil di bawah 18 pt!',
          },
          {
            title: 'Ubah Paragraf Jadi Kata Kunci',
            detail: 'Ganti kalimat 3 baris menjadi 1 kalimat pendek yang kuat; jelaskan detailnya lewat **ucapanmu**.',
          },
          {
            title: 'Sisakan Ruang Kosong',
            detail: 'Biarkan sekitar 30% area slide kosong agar mata penonton merasa lega dan fokus pada poin inti.',
          },
        ],
        tips: [
          'Coba mundur 2 meter dari laptop: kalau tulisan masih mudah dibaca, berarti ukuran hurufmu sudah pas!',
        ],
        commonMistake: 'Menyalin seluruh halaman makalah Word lalu menempelkannya jadi satu slide semut yang tidak terbaca.',
        example: {
          title: 'Contoh Ubah Kalimat Panjang → Poin Tajam',
          scenario: 'Topik manfaat energi matahari:',
          previewLines: [
            '❌ Terlalu panjang: "Energi matahari sangat bermanfaat bagi kehidupan manusia sehari-hari untuk menjemur pakaian dan panel surya..."',
            '✅ Ringkas & kuat : "• Sumber cahaya & panas alami"',
            '                    "• Membantu fotosintesis tumbuhan"',
            '                    "• Energi bersih panel surya"',
          ],
          resultNote: 'Penonton langsung paham dalam 3 detik!',
        },
      },
      {
        id: 'pp-3',
        order: 3,
        title: 'Menambah Gambar, SmartArt & Merapikan Posisi (Align)',
        level: 'Menengah (SMP)',
        estimatedMinutes: 6,
        goal: 'Mempercantik slide dengan diagram alur SmartArt, foto bersih, dan perataan sejajar.',
        explanation:
          'Satu gambar atau diagram alur yang tepat sering jauh lebih kuat dari 50 kata penjelasan.',
        steps: [
          {
            title: 'Sisipkan Gambar Beresolusi Jelas',
            detail: 'Klik **Insert → Pictures** → pilih gambar jernih (tidak buram atau pecah). Kecilkan dari sudut pojok.',
          },
          {
            title: 'Buat Diagram Alur dengan SmartArt',
            detail: 'Klik **Insert → SmartArt → Process** → pilih bentuk panah untuk menjelaskan tahapan (misal siklus air).',
          },
          {
            title: 'Sejajarkan Kotak (Align)',
            detail: 'Tahan Shift sambil klik 3 kotak → **Shape Format → Align → Align Middle & Distribute Horizontally**.',
          },
        ],
        tips: [
          'Aktifkan garis bantu **View → Gridlines / Smart Guides** agar posisi foto lurus sempurna.',
        ],
        commonMistake: 'Memasang terlalu banyak stiker atau foto menumpuk tanpa jarak sehingga terlihat ramai dan membingungkan.',
        example: {
          title: 'Diagram SmartArt Sederhana',
          scenario: 'Menjelaskan urutan siklus air:',
          previewLines: [
            '[ 1. Penguapan ]  →  [ 2. Pengembunan ]  →  [ 3. Turun Hujan ]',
          ],
          resultNote: 'Diagram alur membuat penjelasan IPA & IPS terlihat sangat rapi.',
        },
      },
      {
        id: 'pp-4',
        order: 4,
        title: 'Transisi & Animasi Secukupnya (Tetap Profesional)',
        level: 'Menengah (SMP)',
        estimatedMinutes: 5,
        goal: 'Membedakan transisi antar slide dan animasi objek, lalu memilih efek yang tenang & cepat.',
        explanation:
          '**Transisi** adalah efek perpindahan dari slide 1 ke slide 2. **Animasi** adalah efek masuk/gerak satu objek (seperti munculnya poin satu per satu saat diklik).',
        steps: [
          {
            title: 'Pilih Transisi Halus',
            detail: 'Klik tab **Transitions → Fade** atau **Push** (durasi 0,5 detik). Klik **Apply To All** agar seragam.',
          },
          {
            title: 'Animasi Poin Seperlunya',
            detail: 'Klik daftar poin → tab **Animations → Appear** atau **Fade** agar poin muncul saat kamu siap membahasnya.',
          },
          {
            title: 'Hindari Efek Berlebih',
            detail: 'Hindari animasi memantul/berputar terlalu lama — itu membuat teman pusing dan menghabiskan waktu presentasi.',
          },
        ],
        tips: [
          'Aturan emas: jika efeknya membuat penonton fokus pada *gerakannya* bukan *ilmunya*, ganti dengan **Fade**!',
        ],
        commonMistake: 'Memakai 10 jenis transisi berbeda di 10 slide sehingga presentasi terasa seperti taman bermain.',
        example: {
          title: 'Kombinasi Efek Paling Aman',
          scenario: 'Standar presentasi rapi untuk sekolah & lomba:',
          previewLines: [
            'Transisi semua slide : Fade (durasi 0.5 detik)',
            'Animasi poin penting : Appear / Fade (On Click)',
            'Foto & Judul         : Tanpa animasi berputar',
          ],
          resultNote: 'Cepat, tenang, dan tampak sangat profesional di hadapan dewan guru.',
        },
      },
      {
        id: 'pp-5',
        order: 5,
        title: 'Catatan Pembicara (Notes) & Latihan Tampil (F5)',
        level: 'Menengah (SMP)',
        estimatedMinutes: 5,
        goal: 'Menaruh contekan rapi di Speaker Notes dan menguasai tombol cepat saat presentasi.',
        explanation:
          'Agar tidak grogi lupa materi saat maju ke depan kelas, simpan kalimat lengkapmu di kotak **Notes** (bawah slide) — bukan ditumpahkan ke atas slide!',
        steps: [
          {
            title: 'Isi Speaker Notes',
            detail: 'Klik tombol **Notes** di bilah paling bawah layar → ketik poin bicara untuk diingat.',
          },
          {
            title: 'Mulai Presentasi Layar Penuh',
            detail: 'Tekan **F5** untuk mulai dari Slide 1, atau **Shift + F5** untuk mulai dari slide yang sedang aktif.',
            shortcut: 'F5 / Shift + F5',
          },
          {
            title: 'Tombol Sakti Saat Presentasi',
            detail: 'Panah kanan/Spasi = lanjut; Panah kiri = mundur; Huruf **B** = layar hitam sebentar (agar fokus ke kamu); **Esc** = keluar.',
          },
        ],
        tips: [
          'Latih membaca suara keras 2 kali sambil menghitung waktu (misal 1 slide = ± 45 detik).',
        ],
        commonMistake: 'Menghadap layar proyektor terus sambil membaca slide dan membelakangi teman-teman di kelas.',
        example: {
          title: 'Kartu Kendali Presenter Cilik',
          scenario: 'Pintasan yang wajib kamu ingat saat maju:',
          previewLines: [
            'F5          → Mulai dari awal',
            'Spasi / →   → Slide berikutnya',
            '←           → Kembali ke slide sebelumnya',
            'B           → Gelapkan layar (saat diskusi)',
            'Esc         → Keluar dari mode Slide Show',
          ],
          resultNote: 'Kamu tampil tenang seperti pembicara sungguhan!',
        },
      },
      {
        id: 'pp-6',
        order: 6,
        title: 'Menyimpan Handout PDF & Mengirim File Aman',
        level: 'Menengah (SMP)',
        estimatedMinutes: 4,
        goal: 'Menyimpan cadangan PDF agar slide tidak rusak font-nya saat diputar di laptop sekolah.',
        explanation:
          'Sama seperti Word, jenis huruf cantik yang terpasang di laptopmu mungkin belum tentu ada di komputer sekolah. Selalu siapkan **cadangan PDF**!',
        steps: [
          {
            title: 'Simpan File Asli (.pptx)',
            detail: 'Tekan Ctrl + S agar animasi dan slide tetap bisa diedit.',
          },
          {
            title: 'Simpan Cadangan PDF',
            detail: 'Klik **File → Save As → PDF** sebagai pengaman bila komputer tujuan tidak punya PowerPoint terbaru.',
          },
          {
            title: 'Cetak Hemat 4 Slide per Lembar',
            detail: 'Di menu **Ctrl + P → Full Page Slides → ubah jadi 4 Slides Horizontal** agar hemat kertas!',
          },
        ],
        tips: [
          'Jika memakai video di dalam slide, bawa juga file video aslinya dalam **satu folder yang sama**.',
        ],
        commonMistake: 'Hanya membawa file `.pptx` tanpa mengecek apakah proyektor sekolah sudah mendukung font tersebut.',
        example: {
          title: 'Paket Aman Presentasi',
          scenario: 'Isi folder flashdisk sebelum hari tampil:',
          previewLines: [
            '📁 Presentasi_IPA_Kelompok1',
            '   ├── Presentasi_IPA.pptx  (file utama dengan animasi)',
            '   └── Presentasi_IPA.pdf   (cadangan anti berantakan)',
          ],
          resultNote: 'Anti panik di hari presentasi!',
        },
      },
    ],
    quickQuiz: [
      {
        id: 'q-pp-1',
        question: 'Tombol cepat untuk menambah slide baru di dalam presentasi PowerPoint adalah...',
        options: ['Ctrl + N', 'Ctrl + M', 'Ctrl + P', 'Ctrl + B'],
        correctIndex: 1,
        explanation: 'Ctrl + M menambah slide baru di file yang sama, sedangkan Ctrl + N membuat file presentasi baru.',
      },
      {
        id: 'q-pp-2',
        question: 'Prinsip isi slide yang baik sesuai aturan 5×5 adalah...',
        options: ['Menyalin 5 paragraf penuh dari makalah', 'Maksimal sekitar 5 poin singkat per slide', 'Memakai 5 jenis huruf berbeda', 'Ukuran huruf 5 pt agar muat banyak'],
        correctIndex: 1,
        explanation: 'Aturan 5×5 menjaga slide tetap ringkas, lapang, dan mudah dibaca dari belakang kelas.',
      },
      {
        id: 'q-pp-3',
        question: 'Tombol keyboard untuk memulai Slide Show layar penuh dari Slide 1 adalah...',
        options: ['F1', 'F5', 'F12', 'Esc'],
        correctIndex: 1,
        explanation: 'F5 langsung memulai presentasi dari slide pertama; Shift + F5 dari slide yang sedang aktif.',
      },
      {
        id: 'q-pp-4',
        question: 'Ukuran huruf isi poin di slide presentasi sebaiknya minimal...',
        options: ['8–10 pt', '12 pt', '22–26 pt', '72 pt'],
        correctIndex: 2,
        explanation: 'Minimal 22–26 pt memastikan teks tetap terbaca jelas oleh penonton di bangku belakang.',
      },
    ],
  },

  // ==================== 5. TIPS & LATIHAN MENGETIK 10 JARI ====================
  {
    id: 'mengetik',
    shortTitle: 'Mengetik 10 Jari',
    title: 'Tips & Latihan Mengetik 10 Jari',
    subtitle: 'Rahasia mengetik lebih cepat, santai, tanpa lelah leher karena terus menunduk melihat keyboard — lengkap dengan papan tombol interaktif.',
    targetOutcome: 'Siswa hafal posisi baris pangkal (ASDF JKL;), tugas tiap jari, dan mampu mengetik kalimat sederhana dengan akurat.',
    heroImage: '/src/assets/images/typing_10_fingers_guide_1798030250552.jpg',
    heroAlt: 'Ilustrasi posisi dua tangan di atas keyboard warna-warni sesuai pembagian 10 jari',
    accentBg: 'bg-[#2C1A52]',
    accentBorder: 'border-indigo-400/50',
    accentText: 'text-indigo-200',
    lessons: [
      {
        id: 'ty-1',
        order: 1,
        title: 'Mengenal Baris Pangkal (Home Row: ASDF · JKL;)',
        level: 'Pemula (SD–SMP)',
        estimatedMinutes: 5,
        goal: 'Menemukan posisi awal jari tanpa harus melihat keyboard.',
        explanation:
          'Coba raba huruf **`F`** dan **`J`** di keyboardmu — pasti ada **benjolan garis kecil**! Itulah kompas rahasia bagi kedua jari telunjuk agar tanganmu selalu kembali ke rumah yang benar.',
        steps: [
          {
            title: 'Tangan Kiri: A – S – D – F',
            detail: 'Kelingking di **A**, Jari Manis di **S**, Jari Tengah di **D**, Telunjuk di **F** (ada benjolan).',
          },
          {
            title: 'Tangan Kanan: J – K – L – ;',
            detail: 'Telunjuk di **J** (ada benjolan), Jari Tengah di **K**, Jari Manis di **L**, Kelingking di **;**.',
          },
          {
            title: 'Dua Ibu Jari: Spasi',
            detail: 'Kedua jempol beristirahat santai tepat di atas tombol panjang **Spasi (Spacebar)**.',
          },
        ],
        tips: [
          'Setiap selesai menjangkau huruf baris atas atau bawah, **pulangkan jari ke baris pangkal**.',
        ],
        commonMistake: 'Menempelkan pergelangan tangan terlalu berat di meja — angkat sedikit agar jari lincah melengkung.',
        example: {
          title: 'Posisi Rumah 10 Jari',
          scenario: 'Selalu cek benjolan kecil di F dan J sebelum mulai mengetik:',
          previewLines: [
            'Kiri  : [A] Kelingking  [S] Manis  [D] Tengah  [F] Telunjuk★',
            'Kanan : [J] Telunjuk★   [K] Tengah [L] Manis   [;] Kelingking',
            'Bawah : [      Spasi      ] → Ibu Jari Kiri / Kanan',
          ],
          resultNote: '★ = tombol bertanda benjolan kecil.',
        },
      },
      {
        id: 'ty-2',
        order: 2,
        title: 'Strategi Belajar Cepat: Akurasi Dulu, Baru Kecepatan',
        level: 'Semua Tingkat',
        estimatedMinutes: 5,
        goal: 'Membangun kebiasaan otot jari yang tahan lama dalam 10 menit sehari.',
        explanation:
          'Banyak pemula terburu-buru ingin cepat sehingga sering salah ketik dan menekan Backspace berkali-kali. Padahal mengetik **pelan tapi 100% tepat** otomatis membuat tanganmu sangat cepat dalam 2–3 minggu!',
        steps: [
          {
            title: 'Latihan 10 Menit Rutin',
            detail: 'Lebih baik berlatih 10 menit setiap hari saat liburan daripada 2 jam sekaligus lalu berhenti.',
          },
          {
            title: 'Jangan Intip Keyboard',
            detail: 'Coba lihat peta warna jari di layar (bukan tombol fisik) untuk melatih ingatan tangan.',
          },
          {
            title: 'Pakai Kelingking untuk Enter & Shift',
            detail: 'Kelingking kanan menekan **Enter** & **Backspace**; untuk huruf kapital kiri tekan **Shift kanan** dan sebaliknya.',
          },
        ],
        tips: [
          'Jika mengetik dengan irama yang stabil (tuk-tuk-tuk-tuk), otak dan jari lebih cepat menghafal!',
        ],
        commonMistake: 'Hanya memakai "gaya 11 jari" (2 jari telunjuk mematuk keyboard) — leher cepat pegal dan lambat saat tugas panjang.',
        example: {
          title: 'Target Realistis Siswa SD–SMP',
          scenario: 'Perkembangan santai selama masa liburan:',
          previewLines: [
            'Minggu 1 : Hafal A-S-D-F & J-K-L-;  (akurasi ≥ 90%)',
            'Minggu 2 : Lancar mengetik kata tanpa melihat (15–20 kata/mnt)',
            'Minggu 3 : Lancar mengetik paragraf tugas Word (25–35 kata/mnt)',
          ],
          resultNote: 'Coba langsung papan ketik interaktif di bawah ini!',
        },
      },
    ],
    quickQuiz: [
      {
        id: 'q-ty-1',
        question: 'Dua tombol keyboard yang memiliki benjolan garis kecil sebagai patokan kedua jari telunjuk adalah...',
        options: ['A dan L', 'F dan J', 'D dan K', 'G dan H'],
        correctIndex: 1,
        explanation: 'Huruf F (telunjuk kiri) dan J (telunjuk kanan) selalu diberi tanda raba agar kita bisa menemukan posisi tanpa melihat.',
      },
      {
        id: 'q-ty-2',
        question: 'Jari yang bertugas menekan tombol Spasi (Spacebar) adalah...',
        options: ['Jari telunjuk', 'Jari kelingking', 'Ibu jari (jempol)', 'Jari tengah'],
        correctIndex: 2,
        explanation: 'Ibu jari kiri atau kanan paling nyaman dan cepat menekan tombol Spasi.',
      },
      {
        id: 'q-ty-3',
        question: 'Saat belajar mengetik 10 jari di awal, mana yang lebih penting diutamakan terlebih dahulu?',
        options: ['Kecepatan maksimal meski banyak salah', 'Akurasi (ketepatan huruf) dan posisi jari benar', 'Menekan keyboard sekeras mungkin', 'Melihat keyboard setiap satu huruf'],
        correctIndex: 1,
        explanation: 'Akurasi dulu! Jika otot jari sudah tepat, kecepatan akan naik sendiri dengan cepat.',
      },
    ],
  },
];
