import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCopy,
  FilePlus2,
  FileSpreadsheet,
  FileText,
  Folder,
  FolderOpen,
  FolderPlus,
  Laptop,
  Lightbulb,
  Monitor,
  MonitorPlay,
  MousePointer2,
  Pencil,
  Power,
  Presentation,
  RotateCcw,
  Save,
  Trash2,
  Undo2,
  X,
} from 'lucide-react';

const MISSIONS_STORAGE_KEY = 'fima_computer_missions_v2';

type VirtualFileType = 'docx' | 'xlsx' | 'pptx' | 'pdf';

interface VirtualFile {
  id: string;
  name: string;
  type: VirtualFileType;
  folderId: string; // 'root' or folder id
  content: string;
  inTrash?: boolean;
}

interface VirtualFolder {
  id: string;
  name: string;
}

interface MissionDef {
  id: number;
  stage: '0 · Menyalakan Komputer' | 'A · File & Folder' | 'B · Office Bertahap' | 'C · Menutup Aman';
  title: string;
  goal: string;
  instruction: string;
  hint: string;
  shortcut?: string;
}

const STARTUP_STEPS = {
  laptop: [
    {
      title: '1. Siapkan Meja Bersih & Kering',
      detail: 'Pastikan tangan kering dan tidak ada gelas air minum atau makanan di dekat laptop. Duduk dengan punggung tegak.',
      screenState: 'off' as const,
    },
    {
      title: '2. Buka Layar Laptop Pelan-Pelan',
      detail: 'Pegang bagian tengah atas layar dengan satu tangan, tangan satunya menahan bagian bawah agar tidak terangkat. Buka sampai posisi nyaman untuk dilihat.',
      screenState: 'off' as const,
    },
    {
      title: '3. Tekan Tombol Power 1 Kali Saja',
      detail: 'Cari tombol bulat bergambar lingkaran dengan garis (⏻) di pojok kanan atas keyboard atau sisi laptop. Tekan lembut 1 kali lalu lepaskan!',
      screenState: 'booting' as const,
    },
    {
      title: '4. Tunggu Layar Menyala (Sabar 15–30 Detik)',
      detail: 'Kalau layar masih gelap atau muncul logo berputar, jangan panik dan jangan tekan tombol Power lagi. Tunggu sampai muncul layar Selamat Datang.',
      screenState: 'booting' as const,
    },
    {
      title: '5. Masuk ke Desktop & Coba Geser Mouse',
      detail: 'Jika diminta PIN atau kata sandi, ketik lalu tekan Enter. Setelah gambar layar utama (Desktop) muncul, geser pelan jari di touchpad atau mouse.',
      screenState: 'desktop' as const,
    },
  ],
  pc: [
    {
      title: '1. Cek Meja & Kabel Listrik (Aman)',
      detail: 'Pastikan tangan dan meja kering. Lihat apakah kabel sudah terpasang di stopkontak. Jika ragu atau belum terpasang, minta bantuan orang tua atau guru.',
      screenState: 'off' as const,
    },
    {
      title: '2. Nyalakan Layar (Monitor)',
      detail: 'Tekan tombol Power kecil di pinggir bawah atau belakang layar monitor 1 kali sampai lampu kecilnya menyala.',
      screenState: 'off' as const,
    },
    {
      title: '3. Tekan Tombol Power di Kotak CPU',
      detail: 'Cari kotak besar di samping atau bawah meja (itulah otak komputer/CPU). Tekan tombol Power besar (ikon ⏻) 1 kali saja lalu lepaskan!',
      screenState: 'booting' as const,
    },
    {
      title: '4. Tunggu Logo Windows Selesai Memuat',
      detail: 'Tunggu kira-kira 15–30 detik sampai tulisan "Selamat Datang" selesai. Jangan menekan tombol berkali-kali agar komputer tidak macet.',
      screenState: 'booting' as const,
    },
    {
      title: '5. Desktop Siap & Gerakkan Mouse',
      detail: 'Masukkan kata sandi (jika ada) lalu tekan Enter. Pegang mouse santai: telunjuk di tombol kiri, jari tengah di tombol kanan. Komputer siap dipakai!',
      screenState: 'desktop' as const,
    },
  ],
};

const MISSIONS: MissionDef[] = [
  {
    id: 1,
    stage: '0 · Menyalakan Komputer',
    title: 'Cara Membuka & Menyalakan Komputer (Dari Nol)',
    goal: 'Berani membuka layar dan menyalakan laptop atau komputer meja sendiri dengan aman.',
    instruction: 'Pilih dulu jenis perangkatmu (Laptop atau Komputer Meja/PC), lalu klik 5 langkah menyalakan komputer secara BERURUTAN dari nomor 1 sampai 5!',
    hint: 'Ingat aturan emas anak pintar: tangan harus kering, tombol Power cukup ditekan 1 kali saja, lalu tunggu dengan sabar sampai Desktop muncul.',
    shortcut: 'Tombol Power ⏻ (1×)',
  },
  {
    id: 2,
    stage: 'A · File & Folder',
    title: 'Membuat Folder Tugas Baru',
    goal: 'Mengelompokkan tugas agar rapi seperti map sekolah.',
    instruction: 'Klik tombol "+ Folder Baru", ketik nama folder (misal: Tugas_Sekolah), lalu tekan Simpan Folder.',
    hint: 'Gunakan nama jelas tanpa simbol aneh. Di Windows asli, pintasannya adalah Ctrl + Shift + N.',
    shortcut: 'Ctrl + Shift + N',
  },
  {
    id: 3,
    stage: 'A · File & Folder',
    title: 'Membuat Dokumen / File Baru',
    goal: 'Mengetahui cara membuat file Word, Excel, atau PowerPoint baru.',
    instruction: 'Klik tombol "+ File Baru", pilih jenis file (misal Word .docx), beri nama file (misal: Catatan_IPA), lalu tekan Buat File.',
    hint: 'Di aplikasi Office, membuat file baru memakai menu File → New atau pintasan Ctrl + N.',
    shortcut: 'Ctrl + N',
  },
  {
    id: 4,
    stage: 'A · File & Folder',
    title: 'Membuka Dokumen yang Sudah Ada',
    goal: 'Membuka file tugas untuk dibaca atau diedit kembali.',
    instruction: 'Klik tombol "Buka" pada salah satu file (seperti Dokumen1.docx atau file buatanmu) di daftar file.',
    hint: 'Di komputer asli, kamu cukup klik ganda (2× cepat) pada nama file, atau tekan Ctrl + O di dalam aplikasi.',
    shortcut: 'Ctrl + O',
  },
  {
    id: 5,
    stage: 'A · File & Folder',
    title: 'Mengganti Nama File (Rename)',
    goal: 'Mengubah nama file yang membingungkan seperti "Dokumen1" menjadi nama yang rapi.',
    instruction: 'Klik tombol "Ganti Nama" (ikon pensil) pada file mana saja, ubah namanya (misal: Laporan_Kalor), lalu tekan Simpan.',
    hint: 'Di Windows, klik file sekali lalu tekan F2 (atau klik kanan → Rename) untuk mengganti nama dengan cepat.',
    shortcut: 'F2',
  },
  {
    id: 6,
    stage: 'A · File & Folder',
    title: 'Menyalin & Memindahkan File ke Folder',
    goal: 'Menaruh file tugas ke dalam folder yang tepat.',
    instruction: 'Klik "Pindah ke Folder" pada sebuah file, lalu pilih folder tujuan (misal: Tugas_Sekolah) untuk menyimpannya di dalam map tersebut.',
    hint: 'Di komputer asli: Ctrl + X (Potong/Cut) lalu buka folder dan tekan Ctrl + V (Tempel/Paste).',
    shortcut: 'Ctrl + X / V',
  },
  {
    id: 7,
    stage: 'A · File & Folder',
    title: 'Menghapus File & Mengembalikannya (Restore)',
    goal: 'Berani menghapus file tidak terpakai tanpa takut kehilangan file penting.',
    instruction: 'Hapus 1 file dengan ikon Tempat Sampah → buka tab "Recycle Bin" → klik "Pulihkan (Restore)" pada file tersebut.',
    hint: 'File yang dihapus biasa (Delete) tidak langsung hilang permanen; ia mampir dulu ke Recycle Bin agar bisa diselamatkan.',
    shortcut: 'Delete',
  },
  {
    id: 8,
    stage: 'B · Office Bertahap',
    title: 'Word: Atur Kertas A4 & Judul Rapi',
    goal: 'Menyiapkan dokumen Word sekolah yang rapi sebelum mulai mengetik panjang.',
    instruction: 'Pada simulator Word di bawah: pilih kertas A4, tekan tombol Tebal (B) & Rata Tengah, lalu ketik judul makalahmu dan klik "Simpan Word".',
    hint: 'Selalu atur ukuran kertas A4 dan margin terlebih dahulu agar halaman tidak bergeser saat dicetak.',
    shortcut: 'Ctrl + B / E',
  },
  {
    id: 9,
    stage: 'B · Office Bertahap',
    title: 'Word: Simpan ke Format PDF',
    goal: 'Mengunci tata letak tugas agar tidak berubah saat dibuka di HP/laptop guru.',
    instruction: 'Klik tombol "Simpan Sebagai PDF (Save As)" pada editor Word untuk menghasilkan file .pdf baru di daftar foldermu.',
    hint: 'Pintasan cepat membuka Save As di Word adalah tombol F12, lalu ubah Save as type ke PDF.',
    shortcut: 'F12',
  },
  {
    id: 10,
    stage: 'B · Office Bertahap',
    title: 'Excel: Menghitung Total Kas dengan =SUM',
    goal: 'Menjumlahkan angka otomatis tanpa kalkulator.',
    instruction: 'Di tabel mini Excel di bawah, ketik rumus =SUM(B2:B4) di kotak hasil lalu tekan "Hitung Rumus".',
    hint: 'Ingat aturan utama Excel: selalu diawali tanda sama dengan (=), tanpa spasi berlebih!',
    shortcut: '=SUM(B2:B4)',
  },
  {
    id: 11,
    stage: 'B · Office Bertahap',
    title: 'Excel: Rata-Rata & Status Lulus (AVERAGE / IF)',
    goal: 'Menghitung rata-rata dan menentukan status Tuntas secara otomatis.',
    instruction: 'Ketik =AVERAGE(B2:B4) lalu klik "Cek Rata-Rata & Status" untuk melihat Excel menilai ketuntasan KKM 75 otomatis.',
    hint: 'AVERAGE mencari nilai tengah rata-rata dari rentang B2 sampai B4.',
    shortcut: '=AVERAGE(B2:B4)',
  },
  {
    id: 12,
    stage: 'B · Office Bertahap',
    title: 'PowerPoint: Tambah Slide & Poin Singkat',
    goal: 'Membuat slide presentasi yang ringkas mengikuti aturan 5×5.',
    instruction: 'Klik "+ Slide Baru (Ctrl+M)", isi judul singkat (misal: Kesimpulan) dan 2–3 poin pendek, lalu klik "Simpan Presentasi".',
    hint: 'Jangan menumpuk paragraf panjang di slide; cukup tulis kata kuncinya saja.',
    shortcut: 'Ctrl + M',
  },
  {
    id: 13,
    stage: 'C · Menutup Aman',
    title: 'Menyimpan & Mematikan Komputer dengan Benar',
    goal: 'Menutup pekerjaan dengan urutan aman agar file tidak rusak dan laptop awet.',
    instruction: 'Klik 4 langkah penutupan komputer secara BERURUTAN: (1) Simpan Ctrl+S → (2) Tutup Aplikasi (X) → (3) Start → (4) Shut Down.',
    hint: 'Jangan pernah mencabut listrik langsung atau menahan tombol power saat Windows masih terbuka.',
    shortcut: 'Start → Shut Down',
  },
];

const INITIAL_FOLDERS: VirtualFolder[] = [
  { id: 'fld-contoh', name: 'Contoh_Materi' },
];

const INITIAL_FILES: VirtualFile[] = [
  {
    id: 'file-1',
    name: 'Dokumen1',
    type: 'docx',
    folderId: 'root',
    content: 'Ringkasan pelajaran IPA tentang perubahan wujud zat: mencair, membeku, menguap, dan mengembun.',
  },
  {
    id: 'file-2',
    name: 'Jadwal_Piket',
    type: 'xlsx',
    folderId: 'fld-contoh',
    content: 'Senin: Ahmad & Zaid | Selasa: Bilal & Umar | Rabu: Hasan & Husein',
  },
];

function loadCompletedMissions(): number[] {
  try {
    const raw = localStorage.getItem(MISSIONS_STORAGE_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr.map(Number).filter((n) => n >= 1 && n <= 13) : [];
  } catch {
    return [];
  }
}

function saveCompletedMissions(ids: number[]): void {
  try {
    localStorage.setItem(MISSIONS_STORAGE_KEY, JSON.stringify(Array.from(new Set(ids)).sort((a, b) => a - b)));
  } catch {
    // ignore storage errors
  }
}

function fileIcon(type: VirtualFileType) {
  if (type === 'xlsx') return <FileSpreadsheet className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />;
  if (type === 'pptx') return <Presentation className="w-4 h-4 text-orange-600 dark:text-orange-400 shrink-0" />;
  if (type === 'pdf') return <FileText className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />;
  return <FileText className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0" />;
}

export const ComputerPracticeMissions: React.FC = () => {
  const [activeMissionId, setActiveMissionId] = useState<number>(1);
  const [completedIds, setCompletedIds] = useState<number[]>(() => loadCompletedMissions());
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [showHint, setShowHint] = useState(false);

  // Mission 1 Startup Simulator state
  const [deviceMode, setDeviceMode] = useState<'laptop' | 'pc'>('laptop');
  const [startupStep, setStartupStep] = useState<number>(0);

  // Virtual File Explorer state
  const [folders, setFolders] = useState<VirtualFolder[]>(INITIAL_FOLDERS);
  const [files, setFiles] = useState<VirtualFile[]>(INITIAL_FILES);
  const [currentFolder, setCurrentFolder] = useState<string>('root'); // 'root' | folderId | 'trash'
  const [openedFileId, setOpenedFileId] = useState<string | null>(null);
  const [hasDeletedOne, setHasDeletedOne] = useState(false);

  // Explorer forms
  const [showNewFolder, setShowNewFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [showNewFile, setShowNewFile] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [newFileType, setNewFileType] = useState<VirtualFileType>('docx');
  const [renamingFileId, setRenamingFileId] = useState<string | null>(null);
  const [renameDraft, setRenameDraft] = useState('');
  const [movingFileId, setMovingFileId] = useState<string | null>(null);

  // Mini Word state
  const [wordPaper, setWordPaper] = useState<'Letter' | 'A4'>('Letter');
  const [wordBold, setWordBold] = useState(false);
  const [wordCenter, setWordCenter] = useState(false);
  const [wordTitle, setWordTitle] = useState('');
  const [wordBody, setWordBody] = useState('');

  // Mini Excel state
  const [excelAmounts, setExcelAmounts] = useState<[number, number, number]>([10000, 15000, 20000]);
  const [excelFormula, setExcelFormula] = useState('');
  const [excelResult, setExcelResult] = useState<string | null>(null);
  const [excelScores, setExcelScores] = useState<[number, number, number]>([80, 70, 90]);
  const [avgFormula, setAvgFormula] = useState('');
  const [avgResult, setAvgResult] = useState<{ avg: number; status: string } | null>(null);

  // Mini PowerPoint state
  const [slides, setSlides] = useState<Array<{ title: string; bullets: string }>>([
    { title: 'Tugas IPA Kelompok 1', bullets: 'Disusun oleh Santri Kelas 7' },
  ]);
  const [slideTitleDraft, setSlideTitleDraft] = useState('');
  const [slideBulletsDraft, setSlideBulletsDraft] = useState('');

  // Mission 12 Shutdown sequence state
  const [shutdownStep, setShutdownStep] = useState<number>(0);

  const activeMission = useMemo(
    () => MISSIONS.find((m) => m.id === activeMissionId) || MISSIONS[0],
    [activeMissionId]
  );

  const markMissionDone = (id: number, msg: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(id) ? prev : [...prev, id];
      saveCompletedMissions(next);
      return next;
    });
    setFeedback({ ok: true, msg });
  };

  const handleSelectMission = (id: number) => {
    setActiveMissionId(id);
    setFeedback(null);
    setShowHint(false);
  };

  const handleResetAll = () => {
    setCompletedIds([]);
    saveCompletedMissions([]);
    setFolders(INITIAL_FOLDERS);
    setFiles(INITIAL_FILES);
    setCurrentFolder('root');
    setOpenedFileId(null);
    setHasDeletedOne(false);
    setWordPaper('Letter');
    setWordBold(false);
    setWordCenter(false);
    setWordTitle('');
    setWordBody('');
    setExcelFormula('');
    setExcelResult(null);
    setAvgFormula('');
    setAvgResult(null);
    setSlides([{ title: 'Tugas IPA Kelompok 1', bullets: 'Disusun oleh Santri Kelas 7' }]);
    setStartupStep(0);
    setShutdownStep(0);
    setActiveMissionId(1);
    setFeedback({ ok: true, msg: 'Seluruh latihan diulang dari Misi 01. Selamat berlatih kembali!' });
  };

  // --- Startup Simulator Action (Mission 1) ---
  const activeStartupSteps = STARTUP_STEPS[deviceMode];
  const handleSwitchDevice = (mode: 'laptop' | 'pc') => {
    setDeviceMode(mode);
    setStartupStep(0);
    setFeedback(null);
  };

  const handleClickStartup = (idx: number) => {
    if (idx === startupStep) {
      const next = startupStep + 1;
      setStartupStep(next);
      if (next === activeStartupSteps.length) {
        markMissionDone(
          1,
          `Pintar sekali! ${deviceMode === 'laptop' ? 'Laptop' : 'Komputer meja'} sudah menyala sampai layar Desktop! Klik "Lanjut Misi 02" untuk belajar membuat folder.`
        );
      } else {
        setFeedback({
          ok: true,
          msg: `Betul! Sekarang klik langkah nomor ${next + 1}.`,
        });
      }
    } else if (idx > startupStep) {
      setFeedback({
        ok: false,
        msg: `Eits, belum waktunya lompat! Kerjakan dulu langkah nomor ${startupStep + 1}: "${activeStartupSteps[startupStep].title}".`,
      });
    }
  };

  // --- Explorer Actions ---
  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newFolderName.trim().slice(0, 32);
    if (clean.length < 2) {
      setFeedback({ ok: false, msg: 'Ketik nama folder minimal 2 huruf, contoh: Tugas_Sekolah.' });
      return;
    }
    const id = `fld-${Date.now().toString(36)}`;
    setFolders((prev) => [...prev, { id, name: clean }]);
    setNewFolderName('');
    setShowNewFolder(false);
    markMissionDone(2, `Mantap! Folder "${clean}" berhasil dibuat rapi di Documents.`);
  };

  const handleCreateFile = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newFileName.trim().replace(/\.[a-z0-9]+$/i, '').slice(0, 36);
    if (clean.length < 2) {
      setFeedback({ ok: false, msg: 'Ketik nama file minimal 2 huruf, contoh: Catatan_IPA.' });
      return;
    }
    const folderTarget = currentFolder === 'trash' ? 'root' : currentFolder;
    const newF: VirtualFile = {
      id: `file-${Date.now().toString(36)}`,
      name: clean,
      type: newFileType,
      folderId: folderTarget,
      content: `Isi awal dokumen ${clean}.${newFileType} — dibuat saat latihan FIMA Learning ID.`,
    };
    setFiles((prev) => [newF, ...prev]);
    setNewFileName('');
    setShowNewFile(false);
    if (currentFolder === 'trash') setCurrentFolder('root');
    markMissionDone(3, `Hebat! File baru "${clean}.${newFileType}" berhasil dibuat.`);
  };

  const handleOpenFile = (file: VirtualFile) => {
    setOpenedFileId(file.id);
    markMissionDone(4, `Berhasil! Dokumen "${file.name}.${file.type}" sudah terbuka untuk dibaca/diedit.`);
  };

  const handleConfirmRename = (e: React.FormEvent) => {
    e.preventDefault();
    if (!renamingFileId) return;
    const clean = renameDraft.trim().replace(/\.[a-z0-9]+$/i, '').slice(0, 36);
    if (clean.length < 2) {
      setFeedback({ ok: false, msg: 'Nama file baru minimal 2 huruf.' });
      return;
    }
    setFiles((prev) =>
      prev.map((f) => (f.id === renamingFileId ? { ...f, name: clean } : f))
    );
    setRenamingFileId(null);
    setRenameDraft('');
    markMissionDone(5, `Bagus sekali! Nama file sudah diganti menjadi "${clean}".`);
  };

  const handleMoveFile = (fileId: string, destFolderId: string) => {
    const destName =
      destFolderId === 'root'
        ? 'Documents'
        : folders.find((fl) => fl.id === destFolderId)?.name || 'Folder';
    setFiles((prev) =>
      prev.map((f) => (f.id === fileId ? { ...f, folderId: destFolderId } : f))
    );
    setMovingFileId(null);
    markMissionDone(6, `Berhasil! File telah dipindahkan ke dalam folder "${destName}".`);
  };

  const handleDeleteToTrash = (file: VirtualFile) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === file.id ? { ...f, inTrash: true } : f))
    );
    if (openedFileId === file.id) setOpenedFileId(null);
    setHasDeletedOne(true);
    setFeedback({
      ok: true,
      msg: `File "${file.name}.${file.type}" dipindah ke Recycle Bin. Sekarang buka tab "Recycle Bin" lalu klik Pulihkan (Restore)!`,
    });
  };

  const handleRestoreFile = (file: VirtualFile) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === file.id ? { ...f, inTrash: false, folderId: 'root' } : f))
    );
    markMissionDone(
      7,
      `Keren! File "${file.name}.${file.type}" berhasil dipulihkan kembali ke Documents tanpa hilang.`
    );
  };

  // --- Office Mini Lab Actions ---
  const handleSaveWord = () => {
    if (wordPaper !== 'A4') {
      setFeedback({ ok: false, msg: 'Ubah dulu ukuran kertas ke A4 agar pas dicetak di sekolah!' });
      return;
    }
    if (wordTitle.trim().length < 2) {
      setFeedback({ ok: false, msg: 'Ketik judul makalahmu minimal 2 huruf dulu.' });
      return;
    }
    if (!wordBold || !wordCenter) {
      setFeedback({ ok: false, msg: 'Aktifkan tombol Tebal (B) dan Rata Tengah untuk judul yang rapi.' });
      return;
    }
    const clean = wordTitle.trim().replace(/\s+/g, '_').slice(0, 32);
    setFiles((prev) => [
      {
        id: `wd-${Date.now().toString(36)}`,
        name: clean,
        type: 'docx',
        folderId: 'root',
        content: wordBody || wordTitle,
      },
      ...prev,
    ]);
    markMissionDone(8, `Mantap! Dokumen Word "${clean}.docx" dengan kertas A4 tersimpan rapi.`);
  };

  const handleExportPdf = () => {
    const clean = (wordTitle.trim() || 'Makalah_Sekolah').replace(/\s+/g, '_').slice(0, 32);
    setFiles((prev) => [
      {
        id: `pdf-${Date.now().toString(36)}`,
        name: clean,
        type: 'pdf',
        folderId: 'root',
        content: `Versi PDF terkunci dari "${clean}" — siap dikirim ke guru!`,
      },
      ...prev,
    ]);
    markMissionDone(9, `Berhasil! "${clean}.pdf" sudah dibuat dan terkunci rapi di foldermu.`);
  };

  const handleRunExcelSum = (e: React.FormEvent) => {
    e.preventDefault();
    const norm = excelFormula.trim().toUpperCase().replace(/\s+/g, '');
    if (norm === '=SUM(B2:B4)' || norm === '=B2+B3+B4') {
      const total = excelAmounts[0] + excelAmounts[1] + excelAmounts[2];
      setExcelResult(`Rp${total.toLocaleString('id-ID')}`);
      markMissionDone(
        10,
        `Benar! Rumus ${norm} langsung menghitung total kas kelas: Rp${total.toLocaleString('id-ID')}.`
      );
    } else {
      setFeedback({
        ok: false,
        msg: 'Awali dengan tanda = lalu ketik tepat: =SUM(B2:B4)',
      });
    }
  };

  const handleRunExcelAvg = (e: React.FormEvent) => {
    e.preventDefault();
    const norm = avgFormula.trim().toUpperCase().replace(/\s+/g, '');
    if (norm === '=AVERAGE(B2:B4)') {
      const avg = Math.round((excelScores[0] + excelScores[1] + excelScores[2]) / 3);
      const status = avg >= 75 ? 'Tuntas (≥ 75)' : 'Latihan Lagi (< 75)';
      setAvgResult({ avg, status });
      markMissionDone(
        11,
        `Tepat sekali! Rata-rata otomatis = ${avg}, status nilai: ${status}.`
      );
    } else {
      setFeedback({
        ok: false,
        msg: 'Ketik tepat: =AVERAGE(B2:B4) untuk menghitung rata-rata otomatis.',
      });
    }
  };

  const handleAddSlide = (e: React.FormEvent) => {
    e.preventDefault();
    if (slideTitleDraft.trim().length < 2 || slideBulletsDraft.trim().length < 3) {
      setFeedback({ ok: false, msg: 'Isi judul slide dan minimal 2 poin singkat dulu ya.' });
      return;
    }
    setSlides((prev) => [
      ...prev,
      { title: slideTitleDraft.trim(), bullets: slideBulletsDraft.trim() },
    ]);
    setSlideTitleDraft('');
    setSlideBulletsDraft('');
    markMissionDone(12, 'Hebat! Slide baru berhasil ditambahkan dengan poin singkat & rapi.');
  };

  const shutdownSequence = [
    { label: '1. Simpan Tugas (Ctrl + S)', icon: Save },
    { label: '2. Tutup Aplikasi (X)', icon: X },
    { label: '3. Klik Menu Start', icon: MonitorPlay },
    { label: '4. Klik Power → Shut Down', icon: Power },
  ];

  const handleClickShutdown = (idx: number) => {
    if (idx === shutdownStep) {
      const nextStep = shutdownStep + 1;
      setShutdownStep(nextStep);
      if (nextStep === shutdownSequence.length) {
        markMissionDone(13, 'Sempurna! Kamu sudah menyelesaikan 13/13 latihan komputer dari menyalakan hingga mematikan dengan aman!');
      } else {
        setFeedback({
          ok: true,
          msg: `Urutan benar! Sekarang klik langkah ke-${nextStep + 1}.`,
        });
      }
    } else {
      setFeedback({
        ok: false,
        msg: `Belum pas — urutan yang benar sekarang adalah "${shutdownSequence[shutdownStep].label}".`,
      });
    }
  };

  const visibleFiles = useMemo(() => {
    if (currentFolder === 'trash') return files.filter((f) => f.inTrash);
    return files.filter((f) => !f.inTrash && f.folderId === currentFolder);
  }, [files, currentFolder]);

  const trashCount = files.filter((f) => f.inTrash).length;
  const openedFile = files.find((f) => f.id === openedFileId && !f.inTrash) || null;
  const pct = Math.round((completedIds.length / MISSIONS.length) * 100);

  return (
    <div className="space-y-6">
      {/* Header Progress Strip */}
      <section className="rounded-2xl bg-[#0B1936] text-white border border-[#1E3A6E] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-[#FBBF24]">
            Simulasi Aman &amp; Bertahap · Tidak Bisa Merusak Komputer Asli
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold leading-snug">
            13 Misi Latihan Berurutan Komputer &amp; Office
          </h2>
          <p className="text-xs sm:text-sm text-[#CBD8F0] leading-relaxed max-w-2xl">
            Praktikkan langsung mulai dari membuka &amp; menyalakan komputer seperti anak SD, membuat
            folder, membuat file baru, membuka, mengganti nama, memindahkan, menghapus &amp;
            memulihkan file, sampai Word, Excel, PowerPoint, dan Shut Down aman.
          </p>
        </div>

        <div className="flex flex-col items-start lg:items-end gap-2 shrink-0 min-w-[200px]">
          <div className="text-xs font-mono-num font-bold text-[#93C5FD]">
            Misi Selesai: {completedIds.length} / {MISSIONS.length} ({pct}%)
          </div>
          <div className="w-full h-2 rounded-full bg-[#152D5A] overflow-hidden">
            <div
              className="h-full bg-emerald-400 transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#CBD8F0] hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Ulangi Semua dari Misi 01
          </button>
        </div>
      </section>

      {/* Main Split Layout: Mission List (Left) + Live Virtual Workspace (Right) */}
      <div className="grid lg:grid-cols-12 gap-5 items-start">
        {/* Left: Sequential Mission Roadmap */}
        <aside className="lg:col-span-4 rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-2 max-h-[680px] overflow-y-auto">
          <div className="text-xs font-bold text-[#4A5B7C] dark:text-[#9CB0D4] px-1 pb-1">
            Urutan Latihan (Klik Misi)
          </div>
          {MISSIONS.map((m) => {
            const isActive = m.id === activeMissionId;
            const isDone = completedIds.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleSelectMission(m.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl border transition-colors flex items-start gap-2.5 cursor-pointer ${
                  isActive
                    ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white border-[#0B1936] dark:border-[#3B82F6]'
                    : isDone
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/25 text-[#0B1730] dark:text-[#E2E8F0] border-emerald-200 dark:border-emerald-800/60'
                    : 'bg-[#F8FAFC] dark:bg-[#091428] text-[#1E293B] dark:text-[#CBD8F0] border-[#E2E8F0] dark:border-[#1E335A] hover:border-[#93C5FD]'
                }`}
              >
                <span
                  className={`font-mono-num text-[11px] font-extrabold w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${
                    isDone
                      ? 'bg-emerald-600 text-white'
                      : isActive
                      ? 'bg-[#F59E0B] text-[#071124]'
                      : 'bg-[#E2E8F0] dark:bg-[#152544] text-[#334155] dark:text-[#9CB0D4]'
                  }`}
                >
                  {isDone ? '✓' : String(m.id).padStart(2, '0')}
                </span>
                <div className="min-w-0 space-y-0.5">
                  <div
                    className={`text-[10px] font-semibold ${
                      isActive ? 'text-[#FDE68A]' : 'text-[#64748B] dark:text-[#9CB0D4]'
                    }`}
                  >
                    {m.stage}
                  </div>
                  <div className="text-xs font-bold leading-snug">{m.title}</div>
                </div>
              </button>
            );
          })}
        </aside>

        {/* Right: Active Mission Instruction + Live Virtual Lab */}
        <div className="lg:col-span-8 space-y-4">
          {/* Instruction Banner */}
          <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#1D4ED8] dark:text-[#38BDF8]">
                Misi {String(activeMission.id).padStart(2, '0')} · {activeMission.stage}
              </span>
              {activeMission.shortcut && (
                <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded bg-[#DBEAFE] dark:bg-[#1E3A6E] text-[#1E3A8A] dark:text-[#BFDBFE]">
                  Pintasan: {activeMission.shortcut}
                </span>
              )}
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-[#0B1730] dark:text-white">
              {activeMission.title}
            </h3>

            <p className="text-xs sm:text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
              <strong>Yang harus kamu lakukan:</strong> {activeMission.instruction}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] dark:text-[#FBBF24] cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                {showHint ? 'Sembunyikan Petunjuk' : 'Lihat Petunjuk Mudah'}
              </button>

              {activeMission.id < MISSIONS.length && (
                <button
                  type="button"
                  onClick={() => handleSelectMission(activeMission.id + 1)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0B1936] dark:bg-[#2563EB] text-white text-xs font-semibold cursor-pointer"
                >
                  <span>Lanjut Misi {String(activeMission.id + 1).padStart(2, '0')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {showHint && (
              <div className="rounded-xl bg-[#FFFBEB] dark:bg-[#171A12] border border-[#F59E0B]/40 px-4 py-2.5 text-xs text-[#78350F] dark:text-[#FDE68A] leading-relaxed">
                {activeMission.hint}
              </div>
            )}

            {feedback && (
              <div
                className={`rounded-xl px-4 py-3 text-xs sm:text-sm font-medium flex items-start gap-2 border ${
                  feedback.ok
                    ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                    : 'bg-rose-50 dark:bg-rose-950/35 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                }`}
              >
                {feedback.ok && <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />}
                <span>{feedback.msg}</span>
              </div>
            )}
          </div>

          {/* ===== STAGE 0 (Mission 1): Interactive SD-Level Computer Startup Simulator ===== */}
          {activeMission.id === 1 && (
            <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-5">
              {/* Toggle: Laptop vs PC Desktop */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0] dark:border-[#1E335A]">
                <div className="text-xs font-bold text-[#0B1730] dark:text-white">
                  Pilih komputer yang kamu pakai:
                </div>
                <div className="inline-flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleSwitchDevice('laptop')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      deviceMode === 'laptop'
                        ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                        : 'bg-[#F1F5F9] dark:bg-[#091428] text-[#334155] dark:text-[#CBD8F0]'
                    }`}
                  >
                    <Laptop className="w-4 h-4 shrink-0" />
                    Laptop (Lipat)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchDevice('pc')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      deviceMode === 'pc'
                        ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                        : 'bg-[#F1F5F9] dark:bg-[#091428] text-[#334155] dark:text-[#CBD8F0]'
                    }`}
                  >
                    <Monitor className="w-4 h-4 shrink-0" />
                    Komputer Meja (PC)
                  </button>
                </div>
              </div>

              {/* Live Mini Screen Preview */}
              <div className="grid md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-5">
                  <div className="rounded-2xl border-4 border-[#1E293B] dark:border-[#334155] bg-[#0B1220] overflow-hidden shadow-sm">
                    <div className="h-44 p-3 flex flex-col justify-between relative">
                      {startupStep < 2 && (
                        <div className="m-auto text-center space-y-1.5">
                          <Power className="w-8 h-8 mx-auto text-[#475569]" />
                          <div className="text-xs font-bold text-[#94A3B8]">
                            Layar Masih Mati (Gelap)
                          </div>
                          <div className="text-[11px] text-[#64748B]">
                            Ikuti langkah 1 → 2 → 3 dulu ya!
                          </div>
                        </div>
                      )}

                      {(startupStep === 2 || startupStep === 3) && (
                        <div className="m-auto text-center space-y-2">
                          <div className="w-8 h-8 mx-auto rounded-full border-4 border-[#38BDF8]/30 border-t-[#38BDF8] animate-spin" />
                          <div className="text-xs font-bold text-[#7DD3FC]">
                            Komputer Sedang Menyala...
                          </div>
                          <div className="text-[11px] text-[#93C5FD]">
                            Tunggu sebentar, jangan tekan tombol Power lagi!
                          </div>
                        </div>
                      )}

                      {startupStep >= 4 && (
                        <>
                          <div className="grid grid-cols-3 gap-2 text-center pt-1">
                            <div className="rounded-lg bg-white/10 p-2 space-y-1">
                              <Folder className="w-5 h-5 mx-auto text-[#FBBF24]" />
                              <div className="text-[9px] text-white font-semibold truncate">
                                Documents
                              </div>
                            </div>
                            <div className="rounded-lg bg-white/10 p-2 space-y-1">
                              <FileText className="w-5 h-5 mx-auto text-[#60A5FA]" />
                              <div className="text-[9px] text-white font-semibold truncate">
                                Word
                              </div>
                            </div>
                            <div className="rounded-lg bg-white/10 p-2 space-y-1">
                              <Trash2 className="w-5 h-5 mx-auto text-[#CBD5E1]" />
                              <div className="text-[9px] text-white font-semibold truncate">
                                Recycle Bin
                              </div>
                            </div>
                          </div>
                          <div className="mt-auto space-y-1.5">
                            <div className="rounded-lg bg-emerald-600/90 text-white text-[10px] font-bold px-2.5 py-1 inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 shrink-0" />
                              Desktop Siap Dipakai!
                            </div>
                            <div className="h-6 rounded-md bg-[#0F172A]/90 border border-white/10 px-2 flex items-center justify-between text-[9px] text-[#CBD5E1]">
                              <span className="font-bold text-[#38BDF8]">⊞ Start</span>
                              <span className="inline-flex items-center gap-1">
                                <MousePointer2 className="w-2.5 h-2.5" /> Siap
                              </span>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="text-center text-[11px] font-semibold text-[#64748B] dark:text-[#9CB0D4] mt-2">
                    Layar Contoh: {startupStep >= 5 ? '5/5 Selesai — Siap Belajar!' : `${startupStep}/5 Langkah`}
                  </div>
                </div>

                {/* Ordered Clickable Steps */}
                <div className="md:col-span-7 space-y-2">
                  {activeStartupSteps.map((step, idx) => {
                    const isDone = idx < startupStep;
                    const isNext = idx === startupStep;
                    return (
                      <button
                        key={step.title}
                        type="button"
                        onClick={() => handleClickStartup(idx)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer space-y-1 ${
                          isDone
                            ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-400 text-emerald-900 dark:text-emerald-200'
                            : isNext
                            ? 'bg-[#EFF6FF] dark:bg-[#13294E] border-[#2563EB] text-[#0B1730] dark:text-white'
                            : 'bg-[#F8FAFC] dark:bg-[#091428] border-[#DCE4F0] dark:border-[#1E335A] text-[#475569] dark:text-[#9CB0D4]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs sm:text-sm font-bold">{step.title}</span>
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          ) : isNext ? (
                            <span className="text-[10px] font-bold text-[#1D4ED8] dark:text-[#7DD3FC] whitespace-nowrap">
                              Klik ini →
                            </span>
                          ) : null}
                        </div>
                        <p className="text-xs leading-relaxed opacity-90">{step.detail}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Simple Safety Reminders for SD Kids */}
              <div className="grid sm:grid-cols-3 gap-2.5 pt-2 border-t border-[#E2E8F0] dark:border-[#1E335A]">
                <div className="rounded-xl bg-[#FFFBEB] dark:bg-[#1A1A10] border border-[#F59E0B]/40 p-3 text-xs text-[#78350F] dark:text-[#FDE68A] leading-relaxed">
                  <strong>Jauhkan Air:</strong> Jangan taruh gelas minum atau makanan di sebelah komputer.
                </div>
                <div className="rounded-xl bg-[#FFFBEB] dark:bg-[#1A1A10] border border-[#F59E0B]/40 p-3 text-xs text-[#78350F] dark:text-[#FDE68A] leading-relaxed">
                  <strong>Tekan 1× Saja:</strong> Jangan menekan tombol Power berkali-kali saat loading.
                </div>
                <div className="rounded-xl bg-[#EFF6FF] dark:bg-[#0F2040] border border-[#93C5FD]/50 p-3 text-xs text-[#1E3A8A] dark:text-[#BFDBFE] leading-relaxed">
                  <strong>Boleh Bertanya:</strong> Jika ada kabel lepas atau sandi lupa, panggil guru atau orang tua.
                </div>
              </div>
            </section>
          )}

          {/* ===== STAGE A (Missions 2–7): Live Virtual File Explorer ===== */}
          {activeMission.id >= 2 && activeMission.id <= 7 && (
            <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] overflow-hidden">
              {/* Explorer Toolbar */}
              <div className="px-4 py-3 bg-[#EEF2F9] dark:bg-[#091428] border-b border-[#DCE4F0] dark:border-[#1E335A] flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setCurrentFolder('root')}
                    className={`px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 cursor-pointer ${
                      currentFolder === 'root'
                        ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                        : 'bg-white dark:bg-[#0E1B33] text-[#334155] dark:text-[#CBD8F0] border border-[#DCE4F0] dark:border-[#1E335A]'
                    }`}
                  >
                    <FolderOpen className="w-3.5 h-3.5" />
                    Documents
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentFolder('trash')}
                    className={`px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 cursor-pointer tabular-nums ${
                      currentFolder === 'trash'
                        ? 'bg-rose-700 text-white'
                        : 'bg-white dark:bg-[#0E1B33] text-[#334155] dark:text-[#CBD8F0] border border-[#DCE4F0] dark:border-[#1E335A]'
                    }`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Recycle Bin ({trashCount})
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowNewFolder((v) => !v);
                      setShowNewFile(false);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B1936] dark:bg-[#2563EB] text-white text-xs font-semibold cursor-pointer"
                  >
                    <FolderPlus className="w-3.5 h-3.5" />
                    + Folder Baru
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowNewFile((v) => !v);
                      setShowNewFolder(false);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#071124] text-xs font-bold cursor-pointer"
                  >
                    <FilePlus2 className="w-3.5 h-3.5" />
                    + File Baru
                  </button>
                </div>
              </div>

              {/* Inline Forms */}
              <div className="p-4 space-y-4">
                {showNewFolder && (
                  <form
                    onSubmit={handleCreateFolder}
                    className="rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#93C5FD] p-3.5 flex flex-wrap items-center gap-2"
                  >
                    <input
                      type="text"
                      value={newFolderName}
                      onChange={(e) => setNewFolderName(e.target.value)}
                      placeholder="Nama folder (misal: Tugas_Sekolah)"
                      className="flex-1 min-w-[180px] px-3 py-2 rounded-lg bg-white dark:bg-[#0E1B33] border border-[#CBD5E1] dark:border-[#2D5194] text-xs sm:text-sm text-[#0B1730] dark:text-white"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#0B1936] dark:bg-[#2563EB] text-white text-xs font-bold cursor-pointer"
                    >
                      Simpan Folder
                    </button>
                  </form>
                )}

                {showNewFile && (
                  <form
                    onSubmit={handleCreateFile}
                    className="rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#F59E0B] p-3.5 flex flex-wrap items-center gap-2"
                  >
                    <select
                      value={newFileType}
                      onChange={(e) => setNewFileType(e.target.value as VirtualFileType)}
                      className="px-3 py-2 rounded-lg bg-white dark:bg-[#0E1B33] border border-[#CBD5E1] dark:border-[#2D5194] text-xs font-semibold text-[#0B1730] dark:text-white"
                    >
                      <option value="docx">Word (.docx)</option>
                      <option value="xlsx">Excel (.xlsx)</option>
                      <option value="pptx">PowerPoint (.pptx)</option>
                    </select>
                    <input
                      type="text"
                      value={newFileName}
                      onChange={(e) => setNewFileName(e.target.value)}
                      placeholder="Nama file (misal: Catatan_IPA)"
                      className="flex-1 min-w-[180px] px-3 py-2 rounded-lg bg-white dark:bg-[#0E1B33] border border-[#CBD5E1] dark:border-[#2D5194] text-xs sm:text-sm text-[#0B1730] dark:text-white"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#F59E0B] text-[#071124] text-xs font-bold cursor-pointer"
                    >
                      Buat File
                    </button>
                  </form>
                )}

                {/* Folders List when in Documents root */}
                {currentFolder === 'root' && (
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wide text-[#64748B] dark:text-[#9CB0D4]">
                      Folder ({folders.length})
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {folders.map((fld) => {
                        const count = files.filter((f) => !f.inTrash && f.folderId === fld.id).length;
                        return (
                          <button
                            key={fld.id}
                            type="button"
                            onClick={() => setCurrentFolder(fld.id)}
                            className="text-left px-3.5 py-2.5 rounded-xl bg-[#FFFBEB] dark:bg-[#1A1A10] border border-[#F59E0B]/40 hover:border-[#F59E0B] flex items-center justify-between gap-2 cursor-pointer"
                          >
                            <span className="inline-flex items-center gap-2 text-xs font-bold text-[#78350F] dark:text-[#FDE68A] truncate">
                              <Folder className="w-4 h-4 text-[#D97706] shrink-0" />
                              {fld.name}
                            </span>
                            <span className="font-mono-num text-[11px] text-[#92400E] dark:text-[#FCD34D]">
                              {count} file
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Breadcrumb when inside a subfolder */}
                {currentFolder !== 'root' && currentFolder !== 'trash' && (
                  <button
                    type="button"
                    onClick={() => setCurrentFolder('root')}
                    className="text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8] hover:underline cursor-pointer"
                  >
                    ← Kembali ke Documents
                  </button>
                )}

                {/* Files List */}
                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wide text-[#64748B] dark:text-[#9CB0D4]">
                    {currentFolder === 'trash'
                      ? 'File di Recycle Bin (Masih Bisa Dipulihkan)'
                      : `File di Lokasi Ini (${visibleFiles.length})`}
                  </div>

                  {visibleFiles.length === 0 ? (
                    <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-dashed border-[#CBD5E1] dark:border-[#2D5194] p-6 text-center text-xs text-[#64748B] dark:text-[#9CB0D4]">
                      {currentFolder === 'trash'
                        ? hasDeletedOne
                          ? 'Semua file sudah dipulihkan!'
                          : 'Belum ada file terhapus. Hapus salah satu file dari Documents untuk mencoba Misi 07.'
                        : 'Folder ini masih kosong. Buat file baru atau pindahkan file ke sini.'}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {visibleFiles.map((file) => (
                        <div
                          key={file.id}
                          className="rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#E2E8F0] dark:border-[#1E335A] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {fileIcon(file.type)}
                            {renamingFileId === file.id ? (
                              <form onSubmit={handleConfirmRename} className="flex items-center gap-1.5">
                                <input
                                  type="text"
                                  autoFocus
                                  value={renameDraft}
                                  onChange={(e) => setRenameDraft(e.target.value)}
                                  className="px-2 py-1 rounded bg-white dark:bg-[#0E1B33] border border-[#2563EB] text-xs text-[#0B1730] dark:text-white"
                                />
                                <button
                                  type="submit"
                                  className="px-2.5 py-1 rounded bg-[#2563EB] text-white text-[11px] font-bold cursor-pointer"
                                >
                                  Simpan
                                </button>
                              </form>
                            ) : (
                              <span className="text-xs sm:text-sm font-semibold text-[#0B1730] dark:text-white truncate">
                                {file.name}.{file.type}
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                            {file.inTrash ? (
                              <button
                                type="button"
                                onClick={() => handleRestoreFile(file)}
                                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold cursor-pointer"
                              >
                                <Undo2 className="w-3 h-3" />
                                Pulihkan (Restore)
                              </button>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleOpenFile(file)}
                                  className="px-2.5 py-1 rounded-lg bg-[#DBEAFE] dark:bg-[#1E3A6E] text-[#1E3A8A] dark:text-[#BFDBFE] text-[11px] font-bold cursor-pointer"
                                >
                                  Buka
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setRenamingFileId(file.id);
                                    setRenameDraft(file.name);
                                  }}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-[#0E1B33] border border-[#CBD5E1] dark:border-[#2D5194] text-[11px] font-semibold text-[#334155] dark:text-[#CBD8F0] cursor-pointer"
                                >
                                  <Pencil className="w-3 h-3" />
                                  Ganti Nama
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setMovingFileId(movingFileId === file.id ? null : file.id)
                                  }
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-[#0E1B33] border border-[#CBD5E1] dark:border-[#2D5194] text-[11px] font-semibold text-[#334155] dark:text-[#CBD8F0] cursor-pointer"
                                >
                                  <ClipboardCopy className="w-3 h-3" />
                                  Pindah
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteToTrash(file)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 text-[11px] font-semibold cursor-pointer"
                                >
                                  <Trash2 className="w-3 h-3" />
                                  Hapus
                                </button>
                              </>
                            )}
                          </div>

                          {movingFileId === file.id && (
                            <div className="w-full pt-2 border-t border-[#E2E8F0] dark:border-[#1E335A] flex flex-wrap items-center gap-1.5 text-[11px]">
                              <span className="font-semibold text-[#4A5B7C] dark:text-[#9CB0D4]">
                                Pindahkan ke:
                              </span>
                              <button
                                type="button"
                                onClick={() => handleMoveFile(file.id, 'root')}
                                className="px-2 py-1 rounded bg-[#EEF2F9] dark:bg-[#152544] font-semibold cursor-pointer"
                              >
                                Documents
                              </button>
                              {folders.map((fld) => (
                                <button
                                  key={fld.id}
                                  type="button"
                                  onClick={() => handleMoveFile(file.id, fld.id)}
                                  className="px-2 py-1 rounded bg-[#FEF3C7] text-[#78350F] font-semibold cursor-pointer"
                                >
                                  📁 {fld.name}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Opened Document Preview Window */}
                {openedFile && (
                  <div className="rounded-xl bg-white dark:bg-[#071124] border-2 border-[#2563EB] p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] dark:border-[#1E335A] pb-2">
                      <span className="inline-flex items-center gap-2 text-xs font-bold text-[#0B1730] dark:text-white">
                        {fileIcon(openedFile.type)}
                        Sedang Membuka: {openedFile.name}.{openedFile.type}
                      </span>
                      <button
                        type="button"
                        onClick={() => setOpenedFileId(null)}
                        className="text-xs font-bold text-rose-600 cursor-pointer inline-flex items-center gap-1"
                      >
                        <X className="w-3.5 h-3.5" /> Tutup
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
                      {openedFile.content}
                    </p>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* ===== STAGE B (Missions 8–9): Mini Word Practice ===== */}
          {(activeMission.id === 8 || activeMission.id === 9) && (
            <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0] dark:border-[#1E335A]">
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={wordPaper}
                    onChange={(e) => setWordPaper(e.target.value as 'Letter' | 'A4')}
                    className="px-2.5 py-1.5 rounded-lg bg-[#F8FAFC] dark:bg-[#091428] border border-[#CBD5E1] dark:border-[#2D5194] text-xs font-semibold"
                  >
                    <option value="Letter">Kertas: Letter</option>
                    <option value="A4">Kertas: A4 (Standar)</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => setWordBold((v) => !v)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-extrabold cursor-pointer ${
                      wordBold
                        ? 'bg-[#0B1936] text-white border-[#0B1936]'
                        : 'bg-white dark:bg-[#091428] border-[#CBD5E1] dark:border-[#2D5194]'
                    }`}
                  >
                    B (Tebal)
                  </button>
                  <button
                    type="button"
                    onClick={() => setWordCenter((v) => !v)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                      wordCenter
                        ? 'bg-[#0B1936] text-white border-[#0B1936]'
                        : 'bg-white dark:bg-[#091428] border-[#CBD5E1] dark:border-[#2D5194]'
                    }`}
                  >
                    Rata Tengah
                  </button>
                </div>
                <span className="text-[11px] font-mono text-[#64748B] dark:text-[#9CB0D4]">
                  Kertas aktif: {wordPaper}
                </span>
              </div>

              <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#071124] border border-[#CBD5E1] dark:border-[#1E335A] p-5 space-y-3">
                <input
                  type="text"
                  value={wordTitle}
                  onChange={(e) => setWordTitle(e.target.value)}
                  placeholder="Ketik judul makalah di sini (misal: LAPORAN PRAKTIKUM IPA)..."
                  className={`w-full bg-transparent border-b border-dashed border-[#CBD5E1] pb-2 focus:outline-none text-base sm:text-lg text-[#0B1730] dark:text-white ${
                    wordBold ? 'font-extrabold' : 'font-normal'
                  } ${wordCenter ? 'text-center' : 'text-left'}`}
                />
                <textarea
                  rows={3}
                  value={wordBody}
                  onChange={(e) => setWordBody(e.target.value)}
                  placeholder="Tulis 1 kalimat paragraf pembuka tugas sekolahmu..."
                  className="w-full bg-transparent focus:outline-none text-xs sm:text-sm text-[#334155] dark:text-[#CBD8F0]"
                />
              </div>

              <div className="flex flex-wrap gap-2 justify-end">
                <button
                  type="button"
                  onClick={handleSaveWord}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1D4ED8] text-white text-xs font-bold cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  Simpan Word (.docx)
                </button>
                <button
                  type="button"
                  onClick={handleExportPdf}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-700 text-white text-xs font-bold cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Simpan Sebagai PDF (F12)
                </button>
              </div>
            </section>
          )}

          {/* ===== STAGE B (Mission 10): Mini Excel SUM ===== */}
          {activeMission.id === 10 && (
            <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-emerald-700 text-white">
                      <th className="p-2 border border-emerald-800 w-10">#</th>
                      <th className="p-2 border border-emerald-800 text-left">A · Nama Santri</th>
                      <th className="p-2 border border-emerald-800 text-right">B · Setoran Kas</th>
                    </tr>
                  </thead>
                  <tbody className="tabular-nums">
                    {(['Ahmad', 'Bilal', 'Zaid'] as const).map((nama, i) => (
                      <tr key={nama}>
                        <td className="p-2 border border-[#DCE4F0] dark:border-[#1E335A] text-center font-mono text-[#64748B]">
                          {i + 2}
                        </td>
                        <td className="p-2 border border-[#DCE4F0] dark:border-[#1E335A]">{nama}</td>
                        <td className="p-2 border border-[#DCE4F0] dark:border-[#1E335A] text-right">
                          <input
                            type="number"
                            value={excelAmounts[i]}
                            onChange={(e) => {
                              const next = [...excelAmounts] as [number, number, number];
                              next[i] = Number(e.target.value) || 0;
                              setExcelAmounts(next);
                            }}
                            className="w-24 text-right bg-transparent font-mono focus:outline-none"
                          />
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-[#F8FAFC] dark:bg-[#091428] font-bold">
                      <td className="p-2 border border-[#DCE4F0] dark:border-[#1E335A] text-center font-mono">
                        5
                      </td>
                      <td className="p-2 border border-[#DCE4F0] dark:border-[#1E335A]">TOTAL</td>
                      <td className="p-2 border border-[#DCE4F0] dark:border-[#1E335A] text-right text-emerald-700 dark:text-emerald-400">
                        {excelResult || '(masukkan rumus)'}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <form onSubmit={handleRunExcelSum} className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold px-2 py-2 rounded bg-[#E8EEF7] dark:bg-[#152544]">
                  fx
                </span>
                <input
                  type="text"
                  value={excelFormula}
                  onChange={(e) => setExcelFormula(e.target.value)}
                  placeholder="Ketik: =SUM(B2:B4)"
                  className="flex-1 min-w-[180px] px-3 py-2 rounded-lg bg-[#F8FAFC] dark:bg-[#091428] border border-[#CBD5E1] dark:border-[#2D5194] font-mono text-sm"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  Hitung Rumus
                </button>
              </form>
            </section>
          )}

          {/* ===== STAGE B (Mission 11): Mini Excel AVERAGE & IF ===== */}
          {activeMission.id === 11 && (
            <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-4">
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-emerald-700 text-white">
                      <th className="p-2 border border-emerald-800 w-10">#</th>
                      <th className="p-2 border border-emerald-800 text-left">A · Mata Pelajaran</th>
                      <th className="p-2 border border-emerald-800 text-right">B · Nilai</th>
                    </tr>
                  </thead>
                  <tbody className="tabular-nums">
                    {(['Matematika', 'IPA Fisika', 'Bahasa Indonesia'] as const).map((mapel, i) => (
                      <tr key={mapel}>
                        <td className="p-2 border border-[#DCE4F0] dark:border-[#1E335A] text-center font-mono text-[#64748B]">
                          {i + 2}
                        </td>
                        <td className="p-2 border border-[#DCE4F0] dark:border-[#1E335A]">{mapel}</td>
                        <td className="p-2 border border-[#DCE4F0] dark:border-[#1E335A] text-right">
                          <input
                            type="number"
                            value={excelScores[i]}
                            onChange={(e) => {
                              const next = [...excelScores] as [number, number, number];
                              next[i] = Number(e.target.value) || 0;
                              setExcelScores(next);
                            }}
                            className="w-16 text-right bg-transparent font-mono focus:outline-none"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <form onSubmit={handleRunExcelAvg} className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold px-2 py-2 rounded bg-[#E8EEF7] dark:bg-[#152544]">
                  fx
                </span>
                <input
                  type="text"
                  value={avgFormula}
                  onChange={(e) => setAvgFormula(e.target.value)}
                  placeholder="Ketik: =AVERAGE(B2:B4)"
                  className="flex-1 min-w-[180px] px-3 py-2 rounded-lg bg-[#F8FAFC] dark:bg-[#091428] border border-[#CBD5E1] dark:border-[#2D5194] font-mono text-sm"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  Cek Rata-Rata &amp; Status
                </button>
              </form>

              {avgResult && (
                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800 px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-900 dark:text-emerald-200">
                  Rata-rata = {avgResult.avg} · Status IF(KKM 75): {avgResult.status}
                </div>
              )}
            </section>
          )}

          {/* ===== STAGE B (Mission 12): Mini PowerPoint Slide Builder ===== */}
          {activeMission.id === 12 && (
            <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-4">
              <div className="grid sm:grid-cols-2 gap-3">
                {slides.map((s, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#0B1936] text-white border border-orange-500/50 p-4 space-y-1.5"
                  >
                    <div className="text-[10px] font-mono text-amber-300">Slide {idx + 1}</div>
                    <div className="text-sm font-bold">{s.title}</div>
                    <p className="text-xs text-[#CBD8F0] whitespace-pre-line">{s.bullets}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddSlide} className="rounded-xl bg-[#F8FAFC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-4 space-y-2.5">
                <div className="text-xs font-bold text-[#B45309] dark:text-[#FBBF24]">
                  + Tambah Slide Baru (Ctrl + M)
                </div>
                <input
                  type="text"
                  value={slideTitleDraft}
                  onChange={(e) => setSlideTitleDraft(e.target.value)}
                  placeholder="Judul slide (misal: Kesimpulan)"
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#0E1B33] border border-[#CBD5E1] dark:border-[#2D5194] text-xs sm:text-sm"
                />
                <textarea
                  rows={2}
                  value={slideBulletsDraft}
                  onChange={(e) => setSlideBulletsDraft(e.target.value)}
                  placeholder="Tulis 2–3 poin singkat saja (contoh: • Air menguap saat dipanaskan)"
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#0E1B33] border border-[#CBD5E1] dark:border-[#2D5194] text-xs sm:text-sm"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold cursor-pointer"
                >
                  Simpan Slide Baru
                </button>
              </form>
            </section>
          )}

          {/* ===== STAGE C (Mission 13): Safe Shutdown Sequence ===== */}
          {activeMission.id === 13 && (
            <section className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-5 space-y-4">
              <div className="grid sm:grid-cols-2 gap-3">
                {shutdownSequence.map((item, idx) => {
                  const Icon = item.icon;
                  const isDone = idx < shutdownStep;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      disabled={isDone}
                      onClick={() => handleClickShutdown(idx)}
                      className={`p-4 rounded-xl border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                        isDone
                          ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-400 text-emerald-900 dark:text-emerald-200'
                          : 'bg-[#F8FAFC] dark:bg-[#091428] border-[#CBD5E1] dark:border-[#2D5194] hover:border-[#2563EB] text-[#0B1730] dark:text-white'
                      }`}
                    >
                      <Icon className="w-5 h-5 shrink-0" />
                      <span className="text-xs sm:text-sm font-bold">{item.label}</span>
                      {isDone && <CheckCircle2 className="w-4 h-4 ml-auto shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
