import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { TRANSACTION_CATEGORIES } from '../data/mockFinanceData';
import type { CoinkuTransaction, WalletAccount } from '../types/finance';

interface AddTransactionModalProps {
  open: boolean;
  wallets: WalletAccount[];
  defaultWalletId?: string;
  onClose: () => void;
  onSubmit: (item: Omit<CoinkuTransaction, 'id'>) => void;
}

export function AddTransactionModal({
  open,
  wallets,
  defaultWalletId,
  onClose,
  onSubmit,
}: AddTransactionModalProps) {
  const [type, setType] = useState<'expense' | 'income'>('expense');
  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Lainnya');
  const [walletId, setWalletId] = useState(wallets[0]?.id ?? 'w-livin');
  const [date, setDate] = useState('2026-12-25');
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setType('expense');
      setAmount('');
      setTitle('');
      setCategory('Lainnya');
      setWalletId(defaultWalletId ?? wallets[1]?.id ?? wallets[0]?.id ?? 'w-livin');
      setDate('2026-12-25');
      setError('');
    }
  }, [open, defaultWalletId, wallets]);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(amount.replace(/\D/g, ''));
    if (!title.trim()) {
      setError('Isi catatan transaksi terlebih dahulu.');
      return;
    }
    if (!num || num <= 0) {
      setError('Masukkan nominal lebih dari Rp 0.');
      return;
    }
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}.${String(now.getMinutes()).padStart(2, '0')}`;
    onSubmit({
      date,
      time,
      title: title.trim(),
      category: type === 'income' ? 'Pemasukan' : category,
      walletId,
      type,
      amount: num,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="coinku-trx-title"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px] animate-fade-in"
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-[460px] rounded-t-[28px] sm:rounded-[26px] border border-[#E2E5EC] bg-white p-6 sm:p-7 shadow-2xl dark:border-white/15 dark:bg-[#111318] animate-modal-in">
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-[#D1D5DB] dark:bg-white/20 sm:hidden" />
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="coinku-trx-title"
              className="font-display text-[28px] font-extrabold uppercase tracking-[0.025em] leading-[0.98] text-[#111318] dark:text-white"
            >
              Catat Transaksi
            </h2>
            <p className="mt-1 text-[13px] text-[#5B6270] dark:text-[#A8B0BF]">
              Pratinjau input — siap disambungkan ke sistem Coinku.
            </p>
          </div>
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
          <div className="grid grid-cols-2 rounded-2xl bg-[#F3F4F7] p-1 dark:bg-[#1B1F29]">
            <button
              type="button"
              onClick={() => setType('expense')}
              className={`h-[40px] rounded-xl text-[13.5px] font-bold transition-colors cursor-pointer ${
                type === 'expense'
                  ? 'bg-white text-[#DC2626] shadow-sm dark:bg-[#FF2E43]/22 dark:text-[#FF5C6C]'
                  : 'text-[#5B6270] dark:text-[#A8B0BF]'
              }`}
            >
              Pengeluaran
            </button>
            <button
              type="button"
              onClick={() => setType('income')}
              className={`h-[40px] rounded-xl text-[13.5px] font-bold transition-colors cursor-pointer ${
                type === 'income'
                  ? 'bg-white text-[#A16207] shadow-sm dark:bg-[#FACC15]/20 dark:text-[#FACC15]'
                  : 'text-[#5B6270] dark:text-[#A8B0BF]'
              }`}
            >
              Pemasukan
            </button>
          </div>

          <div>
            <label htmlFor="c-amt" className="block text-[13px] font-semibold text-[#111318] dark:text-[#E5E7EB]">
              Nominal (Rp)
            </label>
            <input
              id="c-amt"
              type="number"
              min={1}
              inputMode="numeric"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setError('');
              }}
              placeholder="Contoh: 25000"
              className="mt-1.5 h-[46px] w-full rounded-xl border border-[#DCE0E8] bg-[#F7F8FA] px-4 font-mono text-[16px] font-semibold text-[#111318] tabular-nums focus:border-[#DC2626] focus:outline-none dark:border-white/15 dark:bg-[#1A1E28] dark:text-white dark:focus:border-[#FACC15]"
            />
          </div>

          <div>
            <label htmlFor="c-title" className="block text-[13px] font-semibold text-[#111318] dark:text-[#E5E7EB]">
              Catatan
            </label>
            <input
              id="c-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setError('');
              }}
              placeholder="Contoh: Kopi sore atau Shopeepay"
              className="mt-1.5 h-[44px] w-full rounded-xl border border-[#DCE0E8] bg-[#F7F8FA] px-4 text-[14px] text-[#111318] focus:border-[#DC2626] focus:outline-none dark:border-white/15 dark:bg-[#1A1E28] dark:text-white dark:focus:border-[#FACC15]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="c-wallet" className="block text-[13px] font-semibold text-[#111318] dark:text-[#E5E7EB]">
                Dompet
              </label>
              <select
                id="c-wallet"
                value={walletId}
                onChange={(e) => setWalletId(e.target.value)}
                className="mt-1.5 h-[44px] w-full rounded-xl border border-[#DCE0E8] bg-[#F7F8FA] px-3 text-[13.5px] text-[#111318] focus:border-[#DC2626] focus:outline-none dark:border-white/15 dark:bg-[#1A1E28] dark:text-white dark:focus:border-[#FACC15] cursor-pointer"
              >
                {wallets.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="c-cat" className="block text-[13px] font-semibold text-[#111318] dark:text-[#E5E7EB]">
                Kategori
              </label>
              <select
                id="c-cat"
                value={type === 'income' ? 'Pemasukan' : category}
                onChange={(e) => setCategory(e.target.value)}
                disabled={type === 'income'}
                className="mt-1.5 h-[44px] w-full rounded-xl border border-[#DCE0E8] bg-[#F7F8FA] px-3 text-[13.5px] text-[#111318] focus:border-[#DC2626] focus:outline-none disabled:opacity-60 dark:border-white/15 dark:bg-[#1A1E28] dark:text-white dark:focus:border-[#FACC15] cursor-pointer"
              >
                {TRANSACTION_CATEGORIES.filter((c) => (type === 'income' ? c === 'Pemasukan' : c !== 'Pemasukan')).map(
                  (c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ),
                )}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="c-date" className="block text-[13px] font-semibold text-[#111318] dark:text-[#E5E7EB]">
              Tanggal
            </label>
            <input
              id="c-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1.5 h-[44px] w-full rounded-xl border border-[#DCE0E8] bg-[#F7F8FA] px-3.5 text-[14px] text-[#111318] focus:border-[#DC2626] focus:outline-none dark:border-white/15 dark:bg-[#1A1E28] dark:text-white dark:focus:border-[#FACC15]"
            />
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
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
