import React, { useEffect, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Camera,
  Check,
  Copy,
  Download,
  HeartHandshake,
  ImagePlus,
  QrCode,
  RotateCcw,
  ScanLine,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  DEFAULT_DONATION_CONFIG,
  loadLocalDonationConfig,
  saveSharedDonationConfig,
  SiteDonationConfig,
  subscribeSharedDonationConfig,
} from '../services/learningEngine';

interface DonationZiswafViewProps {
  currentUser: User | null;
  isSuperAdmin: boolean;
  isOffline: boolean;
}

const DONATION_ALLOCATIONS = [
  'Operasional akses belajar gratis & mode offline bagi siswa di seluruh daerah.',
  'Pengembangan modul Kurikulum Merdeka, latihan TKA, dan video pembahasan bertahap.',
  'Pemeliharaan laboratorium simulasi interaktif Matematika & Fisika bebas iklan.',
];

const QUICK_AMOUNTS = [10000, 25000, 50000, 100000];

const formatRupiah = (amount: number): string =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);

/**
 * Resize uploaded QR image cleanly using canvas so crisp QR modules stay sharp
 * while remaining lightweight for localStorage persistence.
 */
async function processQrImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar tidak valid.'));
      img.onload = () => {
        const maxDim = 480;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const targetW = Math.max(120, Math.round(img.width * scale));
        const targetH = Math.max(120, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, targetW, targetH);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, 0, 0, targetW, targetH);
        const pngData = canvas.toDataURL('image/png');
        if (pngData.length <= 320000) {
          resolve(pngData);
          return;
        }
        const webpData = canvas.toDataURL('image/webp', 0.85);
        if (webpData.length <= 320000) {
          resolve(webpData);
          return;
        }
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

interface BarcodeDetectorLike {
  detect: (source: ImageBitmapSource) => Promise<Array<{ rawValue?: string }>>;
}

export const DonationZiswafView: React.FC<DonationZiswafViewProps> = ({
  currentUser,
  isSuperAdmin,
  isOffline,
}) => {
  const [config, setConfig] = useState<SiteDonationConfig>(() => loadLocalDonationConfig());
  const [selectedAmount, setSelectedAmount] = useState<number>(25000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [isEditingAccount, setIsEditingAccount] = useState(false);
  const [draftName, setDraftName] = useState(config.ovoAccountName);
  const [draftNumber, setDraftNumber] = useState(config.ovoNumber);
  const [savingCloud, setSavingCloud] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // QR Scanner (Camera / Decode uploaded image) State
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [scanResultText, setScanResultText] = useState<string | null>(null);
  const [scanErrorText, setScanErrorText] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const ovoFileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const unsub = subscribeSharedDonationConfig(!isOffline, (cloudCfg) => {
      setConfig(cloudCfg);
      setDraftName(cloudCfg.ovoAccountName);
      setDraftNumber(cloudCfg.ovoNumber);
    });
    return unsub;
  }, [isOffline]);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setIsCameraOpen(false);
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const showToast = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const canManageDonation = isSuperAdmin && !!currentUser && !isOffline;

  const handleUploadQr = async (file: File | undefined) => {
    if (!file || !canManageDonation || !currentUser) return;
    if (!file.type.startsWith('image/')) {
      showToast('Mohon unggah file gambar (PNG, JPG, WebP, atau SVG).');
      return;
    }
    setSavingCloud(true);
    try {
      const dataUrl = await processQrImageFile(file);
      const saved = await saveSharedDonationConfig(currentUser, {
        ovoAccountName: config.ovoAccountName,
        ovoNumber: config.ovoNumber,
        ovoQrDataUrl: dataUrl,
      });
      setConfig(saved);
      showToast('QR Code OVO berhasil diunggah ke cloud & tampil di semua perangkat.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Gagal memproses gambar QR.');
    } finally {
      setSavingCloud(false);
    }
  };

  const handleDropQr = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (!canManageDonation) return;
    const file = e.dataTransfer.files?.[0];
    void handleUploadQr(file);
  };

  const handleRemoveQr = async () => {
    if (!canManageDonation || !currentUser) return;
    setSavingCloud(true);
    try {
      const saved = await saveSharedDonationConfig(currentUser, {
        ovoAccountName: config.ovoAccountName,
        ovoNumber: config.ovoNumber,
        ovoQrDataUrl: null,
      });
      setConfig(saved);
      showToast('QR Code OVO dihapus dari pengaturan cloud.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Gagal menghapus QR Code.');
    } finally {
      setSavingCloud(false);
    }
  };

  const handleSaveAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canManageDonation || !currentUser) return;
    setSavingCloud(true);
    try {
      const saved = await saveSharedDonationConfig(currentUser, {
        ovoAccountName: draftName.trim() || DEFAULT_DONATION_CONFIG.ovoAccountName,
        ovoNumber: draftNumber.trim() || DEFAULT_DONATION_CONFIG.ovoNumber,
        ovoQrDataUrl: config.ovoQrDataUrl,
      });
      setConfig(saved);
      setIsEditingAccount(false);
      showToast('Detail akun OVO tersimpan di cloud & tampil seragam di semua akun.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Gagal menyimpan detail akun OVO.');
    } finally {
      setSavingCloud(false);
    }
  };

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(config.ovoNumber);
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 2000);
    } catch {
      showToast('Salin manual nomor OVO dari kotak detail.');
    }
  };

  const handleStartCameraScan = async () => {
    setScanErrorText(null);
    setScanResultText(null);
    const BarcodeDetectorCtor = (
      window as unknown as { BarcodeDetector?: new (opts?: { formats?: string[] }) => BarcodeDetectorLike }
    ).BarcodeDetector;

    if (!navigator.mediaDevices?.getUserMedia) {
      setScanErrorText(
        'Kamera tidak tersedia di perangkat atau peramban ini. Gunakan aplikasi OVO/e-Wallet di ponsel untuk memindai QR Code di atas.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      streamRef.current = stream;
      setIsCameraOpen(true);

      window.setTimeout(async () => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }
        if (!BarcodeDetectorCtor) {
          setScanErrorText(
            'Kamera aktif, namun browser ini belum mendukung pembacaan QR otomatis (BarcodeDetector). Arahkan kamera aplikasi OVO di HP Anda langsung ke gambar QR Code.'
          );
          return;
        }
        const detector = new BarcodeDetectorCtor({ formats: ['qr_code'] });
        const scanTick = async () => {
          if (!streamRef.current || !videoRef.current) return;
          try {
            const found = await detector.detect(videoRef.current);
            if (found.length > 0 && found[0].rawValue) {
              setScanResultText(found[0].rawValue);
              stopCamera();
              return;
            }
          } catch {
            // continue polling while camera active
          }
          if (streamRef.current) {
            window.requestAnimationFrame(() => void scanTick());
          }
        };
        window.requestAnimationFrame(() => void scanTick());
      }, 150);
    } catch {
      setScanErrorText(
        'Izin kamera ditolak atau dibatasi jendela preview. Anda tetap dapat memindai QR Code langsung menggunakan aplikasi OVO di ponsel.'
      );
    }
  };

  const effectiveAmount =
    customAmount.trim() !== '' ? Math.max(0, Number(customAmount) || 0) : selectedAmount;

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <section className="rounded-2xl bg-[#0B1936] text-white border border-[#1E3A6E] p-7 md:p-9 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#FDE68A]">
              <HeartHandshake className="w-4 h-4 text-[#FBBF24]" />
              <span>Dukungan Komunitas FIMA Learning ID</span>
            </div>
            <h1 className="text-2xl md:text-4xl font-extrabold leading-tight">
              Donasi Sukarela via OVO / QRIS
            </h1>
            <p className="text-sm md:text-base text-[#CBD8F0] leading-relaxed">
              Dukung keberlangsungan belajar gratis Matematika &amp; Fisika melalui akun{' '}
              <strong className="text-white">OVO / QRIS</strong> untuk pelajar Indonesia. Anda dapat memindai maupun mengunggah gambar QR Code OVO langsung di halaman ini.
            </p>
          </div>

          <div className="rounded-xl bg-[#071124]/80 border border-[#1E3A6E] p-4 space-y-1.5 lg:max-w-xs shrink-0">
            <div className="flex items-center gap-2 text-xs font-bold text-[#34D399]">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Bersifat Sukarela</span>
            </div>
            <p className="text-xs text-[#CBD8F0] leading-relaxed">
              Tidak ada materi, soal TKA, video pembahasan, maupun simulasi yang dikunci. Seluruh akses belajar tetap gratis bagi setiap siswa.
            </p>
          </div>
        </div>
      </section>

      {statusMessage && (
        <div className="rounded-xl bg-[#EEF2F9] dark:bg-[#0E1B33] border border-[#1D4ED8]/40 px-4 py-3 text-xs font-semibold text-[#0B1730] dark:text-[#93C5FD]">
          {statusMessage}
        </div>
      )}

      {/* Main Split: Left Program Details | Right OVO Account + QR Scan & Upload */}
      <section className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-5">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8]">
                Sukarela · Akun OVO / QRIS
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-[#0B1730] dark:text-white">
                Dukung FIMA Learning ID Tetap Gratis untuk Semua Pelajar
              </h2>
              <p className="text-sm font-medium text-[#4A5B7C] dark:text-[#9CB0D4]">
                Setiap kontribusi membantu menjaga platform tetap terbuka, ringan, dan bebas iklan.
              </p>
            </div>

            <p className="text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
              Setiap donasi sukarela melalui akun OVO membantu pemeliharaan server, penyusunan soal TKA terbaru, narasi pembahasan bertahap, serta pengembangan simulasi interaktif Matematika dan Fisika.
            </p>

            <div className="pt-3 border-t border-[#EBF0F7] dark:border-[#1A2D4F] space-y-2.5">
              <div className="text-xs font-semibold text-[#0B1730] dark:text-white">
                Fokus Pemanfaatan Donasi:
              </div>
              <ul className="space-y-2">
                {DONATION_ALLOCATIONS.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-[#CBD8F0] leading-relaxed"
                  >
                    <span className="font-mono-num text-xs font-bold text-[#B45309] dark:text-[#FBBF24] mt-0.5 shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-4 text-xs text-[#334155] dark:text-[#CBD8F0] leading-relaxed">
              <strong className="text-[#0B1730] dark:text-white">Catatan: </strong>
              Donasi ini bersifat 100% sukarela tanpa paksaan dan tanpa syarat. Seluruh materi belajar tetap terbuka penuh bagi siapa pun.
            </div>
          </div>

          {/* Nominal Pilihan Sukarela */}
          <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-[#0B1730] dark:text-white">
                Referensi Nominal Donasi OVO (Sukarela)
              </h3>
              <span className="text-xs text-[#64748B] dark:text-[#9CB0D4]">
                Masukkan nominal bebas di aplikasi OVO Anda
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {QUICK_AMOUNTS.map((amt) => {
                const active = customAmount.trim() === '' && selectedAmount === amt;
                return (
                  <button
                    key={amt}
                    onClick={() => {
                      setSelectedAmount(amt);
                      setCustomAmount('');
                    }}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold font-mono-num transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                        : 'bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-[#0B1730] dark:text-[#CBD8F0]'
                    }`}
                  >
                    {formatRupiah(amt)}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <input
                type="number"
                min={0}
                placeholder="Atau ketik nominal sukarela lain (Rp)..."
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className="flex-1 px-3.5 py-2 rounded-xl bg-[#F6F8FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-sm font-mono-num text-[#0B1730] dark:text-white"
              />
              <div className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4] shrink-0">
                Pilihan saat ini:{' '}
                <strong className="font-mono-num text-[#0B1730] dark:text-white">
                  {effectiveAmount > 0 ? formatRupiah(effectiveAmount) : 'Nominal Bebas'}
                </strong>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: OVO Account Card + QR Display + Upload QR + Scanner */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] p-6 space-y-5">
            {/* OVO Header & Editable Account Details */}
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="text-xs font-bold text-[#6D28D9] dark:text-[#C4B5FD]">
                  Rekening Dompet Digital OVO
                </div>
                <h3 className="text-lg font-bold text-[#0B1730] dark:text-white">
                  {config.ovoAccountName}
                </h3>
              </div>
              {isSuperAdmin && (
                <button
                  onClick={() => {
                    setDraftName(config.ovoAccountName);
                    setDraftNumber(config.ovoNumber);
                    setIsEditingAccount((v) => !v);
                  }}
                  disabled={savingCloud || isOffline}
                  className="text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8] hover:underline whitespace-nowrap cursor-pointer disabled:opacity-50"
                >
                  {isEditingAccount ? 'Batal' : 'Ubah Akun OVO'}
                </button>
              )}
            </div>

            {isEditingAccount ? (
              <form onSubmit={handleSaveAccount} className="space-y-3 rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] p-4">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0]">
                    Nama Pemilik Akun OVO
                  </span>
                  <input
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    maxLength={60}
                    className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-[#0E1B33] border border-[#CBD5E1] dark:border-[#1E335A] text-sm text-[#0B1730] dark:text-white"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#354B73] dark:text-[#CBD8F0]">
                    Nomor HP / ID Akun OVO
                  </span>
                  <input
                    type="text"
                    value={draftNumber}
                    onChange={(e) => setDraftNumber(e.target.value)}
                    maxLength={40}
                    className="w-full px-3 py-1.5 rounded-lg bg-white dark:bg-[#0E1B33] border border-[#CBD5E1] dark:border-[#1E335A] text-sm font-mono-num text-[#0B1730] dark:text-white"
                  />
                </label>
                <button
                  type="submit"
                  className="w-full py-2 rounded-lg bg-[#0B1936] dark:bg-[#2563EB] text-white text-xs font-bold cursor-pointer"
                >
                  Simpan Info Akun OVO
                </button>
              </form>
            ) : (
              <div className="flex items-center justify-between gap-2 rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] px-4 py-3">
                <div className="min-w-0">
                  <div className="text-[11px] text-[#64748B] dark:text-[#9CB0D4]">
                    Nomor / ID OVO Tujuan
                  </div>
                  <div className="text-sm font-bold font-mono-num text-[#0B1730] dark:text-white truncate">
                    {config.ovoNumber}
                  </div>
                </div>
                <button
                  onClick={handleCopyNumber}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#132544] border border-[#CBD5E1] dark:border-[#244073] text-xs font-semibold text-[#0B1730] dark:text-white shrink-0 cursor-pointer"
                >
                  {copiedNotice ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedNotice ? 'Tersalin' : 'Salin'}
                </button>
              </div>
            )}

            {/* Scannable QR Display + Drag & Drop Upload Zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDropQr}
              className={`rounded-2xl border-2 border-dashed p-5 text-center transition-colors space-y-4 ${
                isDragging
                  ? 'border-[#F59E0B] bg-[#FEF3C7]/40 dark:bg-[#F59E0B]/10'
                  : 'border-[#CBD5E1] dark:border-[#2D5194] bg-[#F8FAFC] dark:bg-[#091428]'
              }`}
            >
              <div className="flex items-center justify-between text-xs text-[#4A5B7C] dark:text-[#9CB0D4]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B1730] dark:text-white">
                  <QrCode className="w-4 h-4 text-[#6D28D9] dark:text-[#C4B5FD]" />
                  QR Code OVO / QRIS Utama
                </span>
                {config.ovoQrDataUrl && (
                  <span className="text-emerald-700 dark:text-emerald-300 font-semibold">
                    Siap Di-scan
                  </span>
                )}
              </div>

              {config.ovoQrDataUrl ? (
                <div className="space-y-3">
                  <div className="mx-auto w-56 h-56 sm:w-64 sm:h-64 rounded-2xl bg-white p-3 border border-[#DCE4F0] shadow-sm flex items-center justify-center">
                    <img
                      src={config.ovoQrDataUrl}
                      alt="QR Code OVO FIMA Learning ID"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4] leading-relaxed">
                    Buka aplikasi <strong>OVO</strong> atau dompet digital berlogo QRIS di ponsel Anda, pilih <strong>Scan</strong>, lalu arahkan kamera ke QR Code di atas.
                  </p>
                </div>
              ) : (
                <div className="py-8 px-4 space-y-3">
                  <div className="mx-auto w-14 h-14 rounded-2xl bg-[#EEF2F9] dark:bg-[#132544] flex items-center justify-center text-[#1D4ED8] dark:text-[#38BDF8]">
                    <ImagePlus className="w-7 h-7" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-[#0B1730] dark:text-white">
                      Belum Ada Gambar QR Code OVO Diunggah
                    </div>
                    <p className="text-xs text-[#4A5B7C] dark:text-[#9CB0D4] leading-relaxed">
                      {isSuperAdmin
                        ? 'Unggah tangkapan layar / gambar QR Code OVO atau QRIS resmi (PNG/JPG) dengan tombol di bawah atau seret file ke kotak ini agar tampil di seluruh perangkat.'
                        : 'QR Code OVO resmi sedang disiapkan oleh pengelola FIMA Learning ID. Anda tetap dapat menyalin nomor tujuan OVO di atas.'}
                    </p>
                  </div>
                </div>
              )}

                {isSuperAdmin ? (
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    <input
                      ref={ovoFileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        void handleUploadQr(e.target.files?.[0]);
                        e.target.value = '';
                      }}
                    />

                    <button
                      onClick={() => ovoFileInputRef.current?.click()}
                      disabled={savingCloud || isOffline}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B1936] hover:bg-[#152E61] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      {savingCloud ? 'Menyimpan...' : config.ovoQrDataUrl ? 'Ganti QR OVO' : 'Upload QR Code OVO'}
                    </button>

                    {config.ovoQrDataUrl && (
                      <>
                        <a
                          href={config.ovoQrDataUrl}
                          download="qr-ovo-fima.png"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-[#132544] border border-[#CBD5E1] dark:border-[#244073] text-xs font-semibold text-[#0B1730] dark:text-white"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Unduh QR
                        </a>
                        <button
                          onClick={handleRemoveQr}
                          disabled={savingCloud || isOffline}
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-rose-300 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300 cursor-pointer disabled:opacity-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Hapus
                        </button>
                      </>
                    )}
                  </div>
                ) : (
                  config.ovoQrDataUrl && (
                    <div className="flex items-center justify-center pt-1">
                      <a
                        href={config.ovoQrDataUrl}
                        download="qr-ovo-fima.png"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-[#132544] border border-[#CBD5E1] dark:border-[#244073] text-xs font-semibold text-[#0B1730] dark:text-white"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Unduh QR
                      </a>
                    </div>
                  )
                )}
              </div>

            {/* Optional Browser QR Camera Verifier */}
            <div className="pt-2 border-t border-[#EBF0F7] dark:border-[#1A2D4F] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0B1730] dark:text-white">
                  <ScanLine className="w-4 h-4 text-[#1D4ED8] dark:text-[#38BDF8]" />
                  <span>Pemindai QR via Kamera Perangkat</span>
                </div>
                {isCameraOpen ? (
                  <button
                    onClick={stopCamera}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-semibold cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Tutup Kamera
                  </button>
                ) : (
                  <button
                    onClick={handleStartCameraScan}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EEF2F9] dark:bg-[#132544] text-[#0B1730] dark:text-[#CBD8F0] text-xs font-semibold hover:opacity-90 cursor-pointer"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    Uji Scan Kamera
                  </button>
                )}
              </div>

              {isCameraOpen && (
                <div className="rounded-xl overflow-hidden bg-black border border-[#1E3A6E]">
                  <video ref={videoRef} playsInline muted className="w-full max-h-56 object-cover" />
                </div>
              )}

              {scanResultText && (
                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 p-3 text-xs text-emerald-800 dark:text-emerald-200 break-all">
                  <strong>Isi QR Terbaca:</strong> {scanResultText}
                </div>
              )}

              {scanErrorText && (
                <p className="text-xs text-[#64748B] dark:text-[#9CB0D4] leading-relaxed">
                  {scanErrorText}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
