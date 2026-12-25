import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CHARACTER_PRESETS } from '../data/mockFinanceData';
import type { CharacterKey, WalletAccount } from '../types/finance';

interface AddWalletModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (wallet: Omit<WalletAccount, 'id'>) => void;
}

const CHAR_KEYS: CharacterKey[] = [
  'hiburan',
  'tagihan',
  'harian',
  'tabungan',
  'investasi',
  'darurat',
];

export function AddWalletModal({ open, onClose, onSubmit }: AddWalletModalProps) {
  const [name, setName] = useState('');
  const [provider, setProvider] = useState('');
  const [balance, setBalance] = useState('0');
  const [icon, setIcon] = useState<WalletAccount['icon']>('bank');
  const [charKey, setCharKey] = useState<CharacterKey>('hiburan');
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setName('');
      setProvider('');
      setBalance('0');
      setIcon('bank');
      setCharKey('hiburan');
      setError('');
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Masukkan nama dompet terlebih dahulu.');
      return;
    }
    const preset = CHARACTER_PRESETS[charKey];
    onSubmit({
      name: name.trim(),
      provider: provider.trim() || undefined,
      balance: Number(balance) || 0,
      icon,
      characterKey: preset.key,
      characterName: preset.name,
      characterRole: preset.role,
      characterImage: preset.image,
      gradientClass: preset.gradientClass,
      accentHex: preset.accentHex,
      shadowRgba: preset.shadowRgba,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Tambah dompet baru"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px] animate-fade-in"
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-[460px] rounded-t-[28px] sm:rounded-[26px] border border-[#E2E5EC] bg-white p-6 sm:p-7 shadow-2xl dark:border-white/15 dark:bg-[#111318] animate-modal-in max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <h2 className="font-display text-[28px] font-extrabold uppercase tracking-[0.025em] leading-[0.98] text-[#111318] dark:text-white">
            Tambah Dompet
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#5B6270] hover:bg-black/5 dark:text-[#A8B0BF] dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="w-name" className="block text-[13px] font-semibold text-[#111318] dark:text-[#E5E7EB]">
              Nama dompet
            </label>
            <input
              id="w-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
              placeholder="Contoh: GoPay, Jago, SeaBank"
              className="mt-1.5 h-[44px] w-full rounded-xl border border-[#DCE0E8] bg-[#F7F8FA] px-4 text-[14px] text-[#111318] focus:border-[#DC2626] focus:outline-none dark:border-white/15 dark:bg-[#1A1E28] dark:text-white dark:focus:border-[#FACC15]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="w-prov" className="block text-[13px] font-semibold text-[#111318] dark:text-[#E5E7EB]">
                Bank / label
              </label>
              <input
                id="w-prov"
                type="text"
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
                placeholder="Opsional"
                className="mt-1.5 h-[44px] w-full rounded-xl border border-[#DCE0E8] bg-[#F7F8FA] px-3.5 text-[14px] text-[#111318] focus:border-[#DC2626] focus:outline-none dark:border-white/15 dark:bg-[#1A1E28] dark:text-white dark:focus:border-[#FACC15]"
              />
            </div>
            <div>
              <label htmlFor="w-bal" className="block text-[13px] font-semibold text-[#111318] dark:text-[#E5E7EB]">
                Saldo awal
              </label>
              <input
                id="w-bal"
                type="number"
                value={balance}
                onChange={(e) => setBalance(e.target.value)}
                className="mt-1.5 h-[44px] w-full rounded-xl border border-[#DCE0E8] bg-[#F7F8FA] px-3.5 font-mono text-[14px] text-[#111318] tabular-nums focus:border-[#DC2626] focus:outline-none dark:border-white/15 dark:bg-[#1A1E28] dark:text-white dark:focus:border-[#FACC15]"
              />
            </div>
          </div>

          <div>
            <p className="mb-2 text-[13px] font-semibold text-[#111318] dark:text-[#E5E7EB]">
              Jenis ikon
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'cash', label: 'Tunai' },
                  { id: 'bank', label: 'Bank' },
                  { id: 'savings', label: 'Tabungan' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setIcon(opt.id)}
                  className={`h-[38px] rounded-xl text-[13px] font-bold border cursor-pointer ${
                    icon === opt.id
                      ? 'border-[#DC2626] bg-[#FEF2F2] text-[#DC2626] dark:border-[#FACC15] dark:bg-[#FACC15]/14 dark:text-[#FACC15]'
                      : 'border-[#DCE0E8] text-[#5B6270] dark:border-white/15 dark:text-[#A8B0BF]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-[13px] font-semibold text-[#111318] dark:text-[#E5E7EB]">
              Pilih karakter penjaga
            </p>
            <div className="grid grid-cols-3 gap-2.5">
              {CHAR_KEYS.map((key) => {
                const preset = CHARACTER_PRESETS[key];
                const active = charKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCharKey(key)}
                    className={`flex flex-col items-center rounded-2xl p-2.5 transition-transform active:scale-95 cursor-pointer border-2 ${
                      active
                        ? 'border-[#DC2626] bg-[#FEF2F2] dark:border-[#FACC15] dark:bg-[#FACC15]/14'
                        : 'border-transparent hover:border-[#DCE0E8] dark:hover:border-white/20'
                    }`}
                  >
                    <span
                      className={`relative h-14 w-14 overflow-visible rounded-2xl ${preset.gradientClass}`}
                    >
                      <img
                        src={preset.image}
                        alt={preset.name}
                        referrerPolicy="no-referrer"
                        draggable={false}
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[58px] max-w-[56px] w-auto object-contain object-bottom"
                      />
                    </span>
                    <span className="mt-1.5 text-[12px] font-semibold text-[#111318] dark:text-white">
                      {preset.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {error && (
            <p className="text-[13px] font-medium text-[#DC2626] dark:text-[#FF5C6C]" role="alert">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-[44px] rounded-full px-5 text-[13.5px] font-semibold text-[#5B6270] hover:bg-black/5 dark:text-[#A8B0BF] dark:hover:bg-white/10 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="h-[44px] rounded-2xl bg-[#DC2626] px-6 text-[14px] font-bold text-white hover:bg-[#B91C1C] dark:bg-[#FACC15] dark:text-[#0D0F14] dark:hover:bg-[#FDE047] cursor-pointer"
            >
              Simpan dompet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
