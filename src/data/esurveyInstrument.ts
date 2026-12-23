export type EsurveyClassOption = 'SD / Persiapan' | 'Kelas VII' | 'Kelas VIII' | 'Kelas IX';
export type EsurveyGender = 'Laki-laki' | 'Perempuan';
export type EsurveyHolidayFreq = '1-2 hari' | '3-5 hari' | '6-10 hari' | '>10 hari';

export type EsurveyDimensionKey =
  | 'pemahamanKonsep'
  | 'berpikirKritis'
  | 'berpikirKreatif'
  | 'literasiNumerasi'
  | 'literasiSains';

export type EsurveyItemKey =
  | 'pk1'
  | 'pk2'
  | 'pk3'
  | 'bk1'
  | 'bk2'
  | 'bk3'
  | 'kr1'
  | 'kr2'
  | 'kr3'
  | 'ln1'
  | 'ln2'
  | 'ln3'
  | 'ls1'
  | 'ls2'
  | 'ls3';

export interface EsurveyDimensionMeta {
  key: EsurveyDimensionKey;
  code: string;
  title: string;
  englishTitle: string;
  description: string;
  expertFocus: string;
}

export interface EsurveyItemDefinition {
  key: EsurveyItemKey;
  code: string;
  dimension: EsurveyDimensionKey;
  statement: string;
  aikenV: number;
  validationStatus: 'Valid (Sangat Layak)';
}

export const ESURVEY_STUDY_CASE = {
  id: 'ponpes_arrobbani_wanasaba' as const,
  title: 'E-Survey Pembelajaran Website FIMA Learning ID',
  subtitle: 'Studi Kasus: Belajar Mandiri Waktu Liburan bagi Santri & Peserta Didik Pondok Pesantren Ar-Robbani Wanasaba',
  location: 'Wanasaba, Lombok Timur, Nusa Tenggara Barat',
  instrumentSummary:
    'Instrumen terdiri atas 15 butir pernyataan terstruktur yang telah divalidasi oleh panel ahli (Ahli Materi Matematika & Fisika, Ahli Pembelajaran/Pedagogik, serta Ahli Media Pendidikan Digital) dengan rata-rata koefisien validitas isi Aiken’s V = 0,89 (Kategori: Sangat Valid) dan dianalisis bersama statistik aktivitas belajar aktual responden pada website FIMA Learning ID.',
  validators: [
    'Ahli Materi Matematika & Fisika (Kesesuaian Konsep & Anti-Miskonsepsi)',
    'Ahli Pembelajaran & Pedagogik (Keruntutan Alur, Berpikir Kritis & Kreatif)',
    'Ahli Literasi & Media Web Edukasi (Numerasi, Sains & Keterbacaan Santri)',
  ],
};

export const ESURVEY_CLASSES: EsurveyClassOption[] = [
  'SD / Persiapan',
  'Kelas VII',
  'Kelas VIII',
  'Kelas IX',
];

export const ESURVEY_GENDERS: EsurveyGender[] = ['Laki-laki', 'Perempuan'];

export const ESURVEY_HOLIDAY_FREQUENCIES: EsurveyHolidayFreq[] = [
  '1-2 hari',
  '3-5 hari',
  '6-10 hari',
  '>10 hari',
];

export const LIKERT_OPTIONS: { value: 1 | 2 | 3 | 4 | 5; shortLabel: string; label: string }[] = [
  { value: 1, shortLabel: '1 · STS', label: 'Sangat Tidak Setuju' },
  { value: 2, shortLabel: '2 · TS', label: 'Tidak Setuju' },
  { value: 3, shortLabel: '3 · CS', label: 'Cukup Setuju' },
  { value: 4, shortLabel: '4 · S', label: 'Setuju' },
  { value: 5, shortLabel: '5 · SS', label: 'Sangat Setuju' },
];

export const ESURVEY_DIMENSIONS: EsurveyDimensionMeta[] = [
  {
    key: 'pemahamanKonsep',
    code: 'PK',
    title: 'Pemahaman Konsep',
    englishTitle: 'Conceptual Understanding',
    description:
      'Kemampuan menangkap makna inti materi Matematika dan Fisika secara runut tanpa konsep yang loncat, termasuk arti simbol dan rumus.',
    expertFocus: 'Alur 1→2→3, analogi sehari-hari, asal-usul huruf simbol, dan suara penjelas.',
  },
  {
    key: 'berpikirKritis',
    code: 'BK',
    title: 'Berpikir Kritis',
    englishTitle: 'Critical Thinking',
    description:
      'Kemampuan menganalisis soal langkah demi langkah, mengecek kebenaran proses hitung, dan menemukan letak kekeliruan saat berlatih.',
    expertFocus: 'Penyelesaian soal bertahap, pemeriksaan alasan fisis/matematis, dan evaluasi mandiri.',
  },
  {
    key: 'berpikirKreatif',
    code: 'KR',
    title: 'Berpikir Kreatif',
    englishTitle: 'Creative Thinking',
    description:
      'Kemampuan mencoba variasi variabel pada simulasi/praktikum bahan sekitar rumah serta mencari ide penerapan rumus di lingkungan pondok dan rumah.',
    expertFocus: 'Eksplorasi parameter simulasi interaktif & praktikum bahan sederhana sehari-hari.',
  },
  {
    key: 'literasiNumerasi',
    code: 'LN',
    title: 'Literasi Numerasi',
    englishTitle: 'Numeracy Literacy',
    description:
      'Kemampuan menggunakan bilangan, rasio, grafik, dan perhitungan matematis untuk memecahkan persoalan nyata selama aktivitas harian.',
    expertFocus: 'Soal cerita kontekstual, perbandingan senilai/diskon, grafik, dan Tryout TKA.',
  },
  {
    key: 'literasiSains',
    code: 'LS',
    title: 'Literasi Sains',
    englishTitle: 'Scientific Literacy',
    description:
      'Kemampuan menjelaskan peristiwa alam dan kehidupan sekitar (kalor, gerak, cahaya, tekanan, listrik) secara ilmiah dengan dasar bukti pengamatan.',
    expertFocus: 'Menu Relasi Nyata, demonstrasi praktikum lokal, dan profil penemuan ilmuwan.',
  },
];

export const ESURVEY_ITEMS: EsurveyItemDefinition[] = [
  // 1. Pemahaman Konsep
  {
    key: 'pk1',
    code: 'PK-1',
    dimension: 'pemahamanKonsep',
    statement:
      'Penjelasan materi di website FIMA Learning ID disusun secara runut dan sederhana sehingga saya mudah memahami konsep dasar tanpa merasa ada langkah yang meloncat.',
    aikenV: 0.92,
    validationStatus: 'Valid (Sangat Layak)',
  },
  {
    key: 'pk2',
    code: 'PK-2',
    dimension: 'pemahamanKonsep',
    statement:
      'Informasi arti simbol dan asal-usul huruf rumus (misalnya A = Area, F = Force, s = spatium) membantu saya mengingat rumus bukan sekadar menghafal.',
    aikenV: 0.89,
    validationStatus: 'Valid (Sangat Layak)',
  },
  {
    key: 'pk3',
    code: 'PK-3',
    dimension: 'pemahamanKonsep',
    statement:
      'Simulasi visual, animasi praktikum, dan fitur suara penjelasan dengan jeda kalimat memudahkan saya memahami materi meski belajar mandiri waktu liburan pondok.',
    aikenV: 0.90,
    validationStatus: 'Valid (Sangat Layak)',
  },

  // 2. Berpikir Kritis
  {
    key: 'bk1',
    code: 'BK-1',
    dimension: 'berpikirKritis',
    statement:
      'Pembahasan soal langkah demi langkah pada FIMA Learning ID melatih saya menelusuri alasan logis mengapa suatu jawaban benar atau keliru.',
    aikenV: 0.91,
    validationStatus: 'Valid (Sangat Layak)',
  },
  {
    key: 'bk2',
    code: 'BK-2',
    dimension: 'berpikirKritis',
    statement:
      'Setelah melihat hasil kuis dan umpan balik subtopik yang masih lemah, saya mampu menilai bagian konsep mana yang perlu saya perbaiki terlebih dahulu.',
    aikenV: 0.88,
    validationStatus: 'Valid (Sangat Layak)',
  },
  {
    key: 'bk3',
    code: 'BK-3',
    dimension: 'berpikirKritis',
    statement:
      'Latihan soal TKA dan soal kontekstual di website ini mendorong saya menganalisis data soal sebelum langsung memasukkan angka ke dalam rumus.',
    aikenV: 0.87,
    validationStatus: 'Valid (Sangat Layak)',
  },

  // 3. Berpikir Kreatif
  {
    key: 'kr1',
    code: 'KR-1',
    dimension: 'berpikirKreatif',
    statement:
      'Pengaturan parameter pada simulasi interaktif memicu rasa ingin tahu saya untuk mencoba berbagai skenario dan melihat pola perubahan grafik maupun gerak benda.',
    aikenV: 0.89,
    validationStatus: 'Valid (Sangat Layak)',
  },
  {
    key: 'kr2',
    code: 'KR-2',
    dimension: 'berpikirKreatif',
    statement:
      'Ide praktikum dengan alat sederhana yang mudah dijumpai di sekitar rumah atau asrama pondok membuat saya terpikir mencoba percobaan sains secara kreatif.',
    aikenV: 0.86,
    validationStatus: 'Valid (Sangat Layak)',
  },
  {
    key: 'kr3',
    code: 'KR-3',
    dimension: 'berpikirKreatif',
    statement:
      'Penjelasan yang fleksibel di FIMA Learning ID membantu saya memikirkan cara penyelesaian soal atau penerapan konsep matematika dan fisika dalam kegiatan sehari-hari.',
    aikenV: 0.88,
    validationStatus: 'Valid (Sangat Layak)',
  },

  // 4. Literasi Numerasi
  {
    key: 'ln1',
    code: 'LN-1',
    dimension: 'literasiNumerasi',
    statement:
      'Website FIMA Learning ID meningkatkan ketelitian saya dalam melakukan perhitungan bilangan, pecahan, perbandingan, dan konversi satuan dalam soal.',
    aikenV: 0.91,
    validationStatus: 'Valid (Sangat Layak)',
  },
  {
    key: 'ln2',
    code: 'LN-2',
    dimension: 'literasiNumerasi',
    statement:
      'Saya menjadi lebih percaya diri membaca grafik, tabel, atau informasi angka untuk mengambil keputusan (seperti menghitung harga hemat, debit air, atau jarak tempuh).',
    aikenV: 0.89,
    validationStatus: 'Valid (Sangat Layak)',
  },
  {
    key: 'ln3',
    code: 'LN-3',
    dimension: 'literasiNumerasi',
    statement:
      'Belajar numerasi melalui FIMA Learning ID selama waktu liburan membantu menjaga dan meningkatkan kesiapan saya menghadapi pelajaran Matematika serta asesmen TKA.',
    aikenV: 0.90,
    validationStatus: 'Valid (Sangat Layak)',
  },

  // 5. Literasi Sains
  {
    key: 'ls1',
    code: 'LS-1',
    dimension: 'literasiSains',
    statement:
      'Menu Relasi Nyata dan materi Fisika di FIMA Learning ID membantu saya menjelaskan peristiwa alam dan keseharian (seperti panas memasak, bayangan, petir, dan listrik) secara ilmiah.',
    aikenV: 0.92,
    validationStatus: 'Valid (Sangat Layak)',
  },
  {
    key: 'ls2',
    code: 'LS-2',
    dimension: 'literasiSains',
    statement:
      'Profil ilmuwan muslim dan dunia beserta temuannya menumbuhkan motivasi saya bahwa ilmu sains sangat dekat dengan kehidupan manusia dan peradaban.',
    aikenV: 0.87,
    validationStatus: 'Valid (Sangat Layak)',
  },
  {
    key: 'ls3',
    code: 'LS-3',
    dimension: 'literasiSains',
    statement:
      'Glosarium istilah sains serta eksperimen virtual membuat saya lebih memahami keterkaitan antara pengamatan fenomena alam, data ukur, dan hukum fisika.',
    aikenV: 0.88,
    validationStatus: 'Valid (Sangat Layak)',
  },
];
