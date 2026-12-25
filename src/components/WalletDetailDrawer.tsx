import { CreditCard, MoreHorizontal, Plus, TrendingUp, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CoinkuTransaction, WalletAccount } from '../types/finance';
import { formatIndoDayHeader, formatRupiah, formatRupiahPlain } from '../utils/format';

interface WalletDetailDrawerProps {
  wallet: WalletAccount | null;
  transactions: CoinkuTransaction[];
  onClose: () => void;
  onQuickAdd: (walletId: string) => void;
}

export function WalletDetailDrawer({
  wallet,
  transactions,
  onClose,
  onQuickAdd,
}: WalletDetailDrawerProps) {
  const [charShift, setCharShift] = useState({ x: 0, y: 0 });
  const [popKey, setPopKey] = useState(0);

  useEffect(() => {
    if (!wallet) return;
    setCharShift({ x: 0, y: 0 });
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [wallet, onClose]);

  if (!wallet) return null;

  const related = transactions
    .filter((t) => t.walletId === wallet.id)
    .sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`));

  const handleHeroMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCharShift({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 16,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 10,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={`Detail dompet ${wallet.name}`}
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px] animate-fade-in"
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-[440px] flex-col bg-[#F3F4F7] dark:bg-[#111318] shadow-2xl animate-drawer-in overflow-y-auto">
        <div
          onPointerMove={handleHeroMove}
          onPointerLeave={() => setCharShift({ x: 0, y: 0 })}
          className={`relative ${wallet.gradientClass} px-6 pb-7 pt-6 text-white overflow-hidden select-none`}
        >
          <div className="relative z-20 flex items-start justify-between">
            <div className="min-w-0 pr-3">
              <p className="text-[12px] font-medium text-white/80">
                {wallet.provider ?? 'Dompet Tunai'} · {wallet.characterName}
              </p>
              <h2 className="font-display mt-1 text-[34px] font-extrabold uppercase tracking-[0.025em] leading-[0.98] text-white">
                {wallet.name}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup panel dompet"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black/25 text-white hover:bg-black/40 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative z-20 mt-8 pr-[42%]">
            <p className="text-[12.5px] text-white/80">Saldo saat ini</p>
            <p className="mt-0.5 font-mono text-[25px] sm:text-[28px] font-bold tracking-tight tabular-nums whitespace-nowrap drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]">
              {formatRupiah(wallet.balance)}
            </p>
            <p className="mt-1 text-[12px] text-white/75">{wallet.characterRole}</p>
          </div>

          <button
            type="button"
            onClick={() => setPopKey((k) => k + 1)}
            aria-label={`Sentuh ${wallet.characterName}`}
            style={{
              transform: `translate3d(${charShift.x.toFixed(1)}px, ${charShift.y.toFixed(1)}px, 0)`,
              transition:
                charShift.x === 0 && charShift.y === 0
                  ? 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)'
                  : 'transform 100ms ease-out',
            }}
            className="absolute bottom-0 right-2 z-10 h-[168px] w-[38%] max-w-[144px] flex items-end justify-end cursor-pointer focus-visible:outline-none"
          >
            <img
              key={popKey}
              src={wallet.characterImage}
              alt={wallet.characterName}
              referrerPolicy="no-referrer"
              draggable={false}
              className={`max-h-full max-w-full w-auto h-auto object-contain object-bottom drop-shadow-[0_12px_18px_rgba(0,0,0,0.34)] ${
                popKey > 0 ? 'animate-char-pop' : ''
              }`}
            />
          </button>
        </div>

        <div className="flex-1 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-[22px] font-extrabold uppercase tracking-[0.025em] leading-[0.98] text-[#111318] dark:text-white">
              Riwayat Dompet
            </h3>
            <span className="text-[12.5px] text-[#5B6270] dark:text-[#A8B0BF] tabular-nums">
              {related.length} catatan
            </span>
          </div>

          {related.length === 0 ? (
            <p className="py-10 text-center text-[13.5px] text-[#5B6270] dark:text-[#A8B0BF]">
              Belum ada transaksi di dompet ini.
            </p>
          ) : (
            <div className="divide-y divide-[#E5E7EB] dark:divide-white/[0.08]">
              {related.map((trx) => {
                const isIncome = trx.type === 'income';
                const isAdmin = trx.category === 'Biaya admin';
                return (
                  <div key={trx.id} className="flex items-center justify-between gap-3 py-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          isIncome
                            ? 'bg-[#FEF9C3] text-[#A16207] ring-1 ring-[#FACC15]/40 dark:bg-[#FACC15]/14 dark:text-[#FACC15] dark:ring-[#FACC15]/30'
                            : 'bg-[#FEE2E2] text-[#DC2626] ring-1 ring-[#DC2626]/20 dark:bg-[#FF2E43]/16 dark:text-[#FF5C6C] dark:ring-[#FF4D5E]/30'
                        }`}
                      >
                        {isIncome ? (
                          <TrendingUp className="h-4 w-4" />
                        ) : isAdmin ? (
                          <CreditCard className="h-4 w-4" />
                        ) : (
                          <MoreHorizontal className="h-4 w-4" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-semibold text-[#111318] dark:text-white">
                          {trx.title}
                        </p>
                        <p className="truncate text-[12px] text-[#5B6270] dark:text-[#A8B0BF]">
                          {formatIndoDayHeader(trx.date)} · {trx.time} · {trx.category}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 font-mono text-[13.5px] font-bold tabular-nums whitespace-nowrap ${
                        isIncome
                          ? 'text-[#A16207] dark:text-[#FACC15]'
                          : 'text-[#DC2626] dark:text-[#FF5C6C]'
                      }`}
                    >
                      {isIncome ? '+ ' : '– '}
                      {formatRupiahPlain(trx.amount)}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="sticky bottom-0 border-t border-[#E2E5EC] bg-[#F3F4F7] px-6 py-4 dark:border-white/12 dark:bg-[#111318]">
          <button
            type="button"
            onClick={() => onQuickAdd(wallet.id)}
            className="flex h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-[#DC2626] text-[14.5px] font-bold text-white hover:bg-[#B91C1C] dark:bg-[#FACC15] dark:text-[#0D0F14] dark:hover:bg-[#FDE047] active:scale-[0.98] cursor-pointer"
          >
            <Plus className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
            Catat di {wallet.name}
          </button>
        </div>
      </aside>
    </div>
  );
}
