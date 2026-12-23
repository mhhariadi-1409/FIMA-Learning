import React, { useEffect, useState } from 'react';
import { Award, Sparkles, UserCheck, X } from 'lucide-react';

interface VisitorNameModalProps {
  isOpen: boolean;
  initialName: string;
  canDismiss: boolean;
  isSaving: boolean;
  onSubmitName: (name: string) => Promise<void> | void;
  onClose: () => void;
}

export const VisitorNameModal: React.FC<VisitorNameModalProps> = ({
  isOpen,
  initialName,
  canDismiss,
  isSaving,
  onSubmitName,
  onClose,
}) => {
  const [nameInput, setNameInput] = useState(initialName);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setNameInput(initialName);
      setErrorMsg(null);
    }
  }, [isOpen, initialName]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.replace(/\s+/g, ' ').trim();
    if (cleaned.length < 2) {
      setErrorMsg('Tuliskan minimal 2 huruf untuk namamu ya.');
      return;
    }
    if (cleaned.length > 60) {
      setErrorMsg('Nama maksimal 60 karakter.');
      return;
    }
    setErrorMsg(null);
    await onSubmitName(cleaned);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071124]/65 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="visitor-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] shadow-2xl overflow-hidden">
        {/* Compact navy header */}
        <div className="bg-[#0B1936] text-white px-6 py-5 flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#FBBF24]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ahlan wa Sahlan di FIMA Learning ID</span>
            </div>
            <h2
              id="visitor-modal-title"
              className="text-lg font-extrabold leading-snug"
            >
              Kenalan Dulu Yuk, Siapa Namamu?
            </h2>
          </div>
          {canDismiss && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup kotak nama pengunjung"
              className="p-1 rounded-lg text-[#93C5FD] hover:bg-white/10 hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <p className="text-xs sm:text-sm text-[#4A5B7C] dark:text-[#CBD8F0] leading-relaxed">
            Namamu otomatis tercatat di{' '}
            <strong className="text-[#0B1730] dark:text-white">
              Statistik Pengunjung
            </strong>{' '}
            dan berpeluang masuk daftar{' '}
            <strong className="text-[#1D4ED8] dark:text-[#38BDF8]">
              5 Besar Pengunjung
            </strong>{' '}
            Harian, Mingguan, Bulanan, dan Sepanjang Masa.
          </p>

          <div className="space-y-1.5">
            <label
              htmlFor="fima-visitor-name-input"
              className="block text-xs font-semibold text-[#0B1730] dark:text-white"
            >
              Nama Lengkap / Nama Panggilan
            </label>
            <input
              id="fima-visitor-name-input"
              type="text"
              autoFocus
              maxLength={60}
              value={nameInput}
              onChange={(e) => {
                setNameInput(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="Contoh: Ahmad Fauzan (Kelas 7)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F6F8FC] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-sm text-[#0B1730] dark:text-white focus:outline-none focus:border-[#2563EB]"
            />
            {errorMsg && (
              <p className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                {errorMsg}
              </p>
            )}
          </div>

          <div className="flex items-start gap-2 rounded-xl bg-[#F4F7FC] dark:bg-[#091428] border border-[#E2E8F2] dark:border-[#1B3057] px-3 py-2.5 text-[11px] text-[#4A5B7C] dark:text-[#9CB0D4]">
            <Award className="w-4 h-4 text-[#B45309] dark:text-[#FBBF24] shrink-0 mt-0.5" />
            <span>
              Cukup tulis nama saja (tanpa email atau sandi). Nama akan disimpan otomatis di perangkatmu sehingga kunjungan berikutnya langsung terhitung.
            </span>
          </div>

          <div className="flex items-center gap-2 pt-1">
            {canDismiss && (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-[#EEF2F9] dark:bg-[#152544] text-[#0B1730] dark:text-[#CBD8F0] text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                Batal
              </button>
            )}
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1936] hover:bg-[#152E61] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
            >
              <UserCheck className="w-4 h-4 text-[#FBBF24]" />
              {isSaving ? 'Menyimpan...' : 'Simpan & Mulai Belajar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
