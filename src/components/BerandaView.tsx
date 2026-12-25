import {
  ArrowRight,
  Check,
  CreditCard,
  Eye,
  EyeOff,
  MoreHorizontal,
  Plus,
} from 'lucide-react';
import { useMemo } from 'react';
import type { CoinkuTransaction, WalletAccount } from '../types/finance';
import { formatIndoDayHeader, formatRupiah, formatRupiahCompact } from '../utils/format';
import { WalletCard } from './WalletCard';

interface BerandaViewProps {
  userName: string;
  syncStatus: string;
  wallets: WalletAccount[];
  transactions: CoinkuTransaction[];
  totalBalance: number;
  monthlyIncome: number;
  monthlyExpense: number;
  budgetUsed: number;
  budgetLimit: number;
  hideBalance: boolean;
  onToggleHideBalance: () => void;
  onSelectWallet: (wallet: WalletAccount) => void;
  onGoToRiwayat: () => void;
  onGoToLaporan: () => void;
  onOpenAddWallet: () => void;
}

export function BerandaView({
  userName,
  syncStatus,
  wallets,
  transactions,
  totalBalance,
  monthlyIncome,
  monthlyExpense,
  budgetUsed,
  budgetLimit,
  hideBalance,
  onToggleHideBalance,
  onSelectWallet,
  onGoToRiwayat,
  onGoToLaporan,
  onOpenAddWallet,
}: BerandaViewProps) {
  const walletMap = useMemo(
    () => new Map(wallets.map((w) => [w.id, w])),
    [wallets],
  );

  const budgetPct = budgetLimit > 0 ? Math.min(100, (budgetUsed / budgetLimit) * 100) : 0;

  // Group latest transactions by date (show top 4 entries for compact Beranda preview)
  const latestTransactions = useMemo(() => {
    return [...transactions]
      .sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`))
      .slice(0, 4);
  }, [transactions]);

  const latestDay = latestTransactions[0]?.date;

  return (
    <div className="space-y-5 sm:space-y-9">
      {/* Greeting + Account Sync Status */}
      <div className="flex items-end justify-between gap-2">
        <div>
          <p className="text-[11px] sm:text-[12.5px] font-medium text-[#5B6270] dark:text-white/80">
            Jum, 25 Des · 16.17
          </p>
          <h1 className="font-display mt-0.5 text-[28px] sm:text-[42px] font-extrabold uppercase tracking-[0.025em] leading-[0.98] text-[#111318] dark:text-white dark:drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
            Halo, {userName}
          </h1>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#DCE0E8] bg-white px-2.5 py-1 text-[11px] sm:text-[12.5px] font-semibold text-[#DC2626] dark:border-[#FACC15]/45 dark:bg-[#111318]/85 dark:text-[#FACC15] shadow-sm whitespace-nowrap">
          <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          {syncStatus}
        </span>
      </div>

      {/* Total Saldo Card — razor-sharp carbon obsidian floating on crimson canvas */}
      <section
        aria-label="Total saldo dan arus kas"
        className="relative overflow-hidden rounded-[22px] sm:rounded-[28px] border border-[#E2E5EC] bg-white p-4 sm:p-8 shadow-[0_18px_40px_-20px_rgba(17,19,24,0.16)] dark:border-white/15 dark:bg-[#111318]/94 dark:shadow-[0_24px_54px_-18px_rgba(0,0,0,0.72)]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-14 h-52 w-52 rounded-full bg-[#DC2626]/12 blur-3xl dark:bg-[#FF2E43]/22"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-12 h-44 w-44 rounded-full bg-[#FACC15]/18 blur-3xl dark:bg-[#FACC15]/12"
        />
        <div className="relative z-10 flex items-start justify-between gap-3">
          <div>
            <p className="text-[12px] sm:text-[14px] font-medium text-[#5B6270] dark:text-[#A8B0BF]">
              Total saldo
            </p>
            <p className="mt-0.5 sm:mt-1 font-mono text-[25px] sm:text-[42px] font-bold tracking-tight text-[#111318] dark:text-white tabular-nums leading-tight">
              {hideBalance ? 'Rp •••••••••' : formatRupiah(totalBalance)}
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleHideBalance}
            aria-label={hideBalance ? 'Tampilkan saldo' : 'Sembunyikan saldo'}
            className="flex h-9 w-9 sm:h-[44px] sm:w-[44px] shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-[#F3F4F7] text-[#111318] ring-1 ring-black/5 transition-transform duration-150 hover:scale-105 active:scale-95 dark:bg-[#1C2029] dark:text-[#FACC15] dark:ring-white/10 cursor-pointer"
          >
            {hideBalance ? (
              <EyeOff className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="relative z-10 mt-3.5 sm:mt-6 grid grid-cols-2 gap-2.5 sm:gap-4">
          <div className="metric-tactile rounded-xl sm:rounded-2xl border border-[#FDE68A] bg-[#FEFCE8] px-3 py-2.5 sm:px-5 sm:py-4 dark:border-[#FACC15]/30 dark:bg-[#FACC15]/[0.08]">
            <p className="text-[10.5px] sm:text-[13px] font-medium text-[#854D0E] dark:text-[#FDE68A]">
              Pemasukan Des
            </p>
            <p className="mt-0.5 sm:mt-1 font-mono text-[13.5px] sm:text-[21px] font-bold text-[#A16207] dark:text-[#FACC15] tabular-nums whitespace-nowrap">
              {hideBalance ? '+ Rp ••••' : `+ ${formatRupiah(monthlyIncome)}`}
            </p>
          </div>
          <div className="metric-tactile rounded-xl sm:rounded-2xl border border-[#FECACA] bg-[#FEF2F2] px-3 py-2.5 sm:px-5 sm:py-4 dark:border-[#FF4D5E]/32 dark:bg-[#FF2E43]/[0.10]">
            <p className="text-[10.5px] sm:text-[13px] font-medium text-[#991B1B] dark:text-[#FCA5A5]">
              Pengeluaran Des
            </p>
            <p className="mt-0.5 sm:mt-1 font-mono text-[13.5px] sm:text-[21px] font-bold text-[#DC2626] dark:text-[#FF5C6C] tabular-nums whitespace-nowrap">
              {hideBalance ? '– Rp ••••' : `– ${formatRupiah(monthlyExpense)}`}
            </p>
          </div>
        </div>
      </section>

      {/* THE 3D POP-OUT CHARACTER WALLET CARDS */}
      <section aria-label="Daftar dompet">
        <div className="mb-3.5 sm:mb-6 flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-[26px] sm:text-[36px] font-extrabold uppercase tracking-[0.025em] leading-[0.98] text-[#111318] dark:text-white dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]">
              Dompet Kamu
            </h2>
            <p className="mt-0.5 text-[11px] sm:text-[13px] text-[#5B6270] dark:text-white/80">
              Sentuh kartu untuk menggerakkan karakter.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAddWallet}
            className="inline-flex items-center gap-1 rounded-full border border-[#DCE0E8] bg-white px-3 py-1 text-[12px] sm:text-[13px] font-bold text-[#DC2626] hover:bg-[#FEF2F2] dark:border-[#FACC15]/50 dark:bg-[#111318]/90 dark:text-[#FACC15] dark:hover:bg-[#1A1E26] shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            Tambah
          </button>
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-5 pt-2 sm:gap-x-6 sm:gap-y-10 sm:pt-4">
          {wallets.map((wallet, idx) => (
            <WalletCard
              key={wallet.id}
              wallet={wallet}
              index={idx}
              hideBalance={hideBalance}
              onSelect={onSelectWallet}
            />
          ))}
        </div>
      </section>

      {/* Budget Desember strip */}
      <section aria-label="Budget Desember">
        <button
          type="button"
          onClick={onGoToLaporan}
          className="metric-tactile w-full rounded-[18px] sm:rounded-[24px] border border-[#E2E5EC] bg-white p-3.5 sm:p-6 text-left shadow-[0_14px_32px_-20px_rgba(17,19,24,0.14)] transition-colors hover:border-[#DC2626]/60 dark:border-white/14 dark:bg-[#111318]/94 dark:hover:border-[#FACC15]/60 cursor-pointer"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-[13.5px] sm:text-[16px] font-semibold text-[#111318] dark:text-white">
              Budget Desember
            </span>
            <span className="font-mono text-[12px] sm:text-[14px] text-[#5B6270] dark:text-[#A8B0BF] tabular-nums">
              <strong className="text-[#111318] dark:text-[#FACC15]">
                {formatRupiahCompact(budgetUsed)}
              </strong>{' '}
              / {formatRupiahCompact(budgetLimit)}
            </span>
          </div>
          <div className="mt-2.5 sm:mt-3.5 h-2.5 sm:h-3 w-full overflow-hidden rounded-full bg-[#E5E7EB] dark:bg-[#242936]">
            <div
              style={{ width: `${budgetPct}%` }}
              className="h-full rounded-full bg-gradient-to-r from-[#FF2E43] via-[#F97316] to-[#FACC15] transition-all duration-300"
            />
          </div>
          <p className="mt-2 text-[11px] sm:text-[12.5px] text-[#5B6270] dark:text-[#A8B0BF]">
            {Math.round(budgetPct)}% terpakai · Ketuk untuk lihat rincian
          </p>
        </button>
      </section>

      {/* Transaksi terbaru preview */}
      <section aria-label="Transaksi terbaru">
        <div className="mb-2.5 sm:mb-4 flex items-center justify-between gap-3">
          <h2 className="font-display text-[24px] sm:text-[32px] font-extrabold uppercase tracking-[0.025em] leading-none text-[#111318] dark:text-white dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]">
            Transaksi terbaru
          </h2>
          <button
            type="button"
            onClick={onGoToRiwayat}
            className="inline-flex items-center gap-1 text-[12px] sm:text-[13.5px] font-bold text-[#DC2626] hover:underline dark:text-[#FACC15] cursor-pointer whitespace-nowrap"
          >
            Lihat semua
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="rounded-[18px] sm:rounded-[24px] border border-[#E2E5EC] bg-white overflow-hidden shadow-[0_14px_32px_-20px_rgba(17,19,24,0.14)] dark:border-white/14 dark:bg-[#111318]/94 dark:shadow-[0_20px_44px_-18px_rgba(0,0,0,0.68)]">
          {latestDay && (
            <div className="border-b border-[#E5E7EB] bg-[#F7F8FA] px-3.5 py-2 sm:px-5 sm:py-2.5 text-[10.5px] sm:text-[12px] font-semibold uppercase tracking-[0.05em] text-[#5B6270] dark:border-white/10 dark:bg-[#1A1E28] dark:text-[#C5CDDC]">
              Hari ini · {formatIndoDayHeader(latestDay)}
            </div>
          )}
          <div className="divide-y divide-[#ECEEF2] dark:divide-white/[0.08]">
            {latestTransactions.map((trx) => {
              const w = walletMap.get(trx.walletId);
              const isAdmin = trx.category === 'Biaya admin';
              const isIncome = trx.type === 'income';
              return (
                <div
                  key={trx.id}
                  className="flex items-center justify-between gap-3 px-3.5 py-3 sm:px-5 sm:py-3.5 hover:bg-[#F7F8FA] dark:hover:bg-[#1A1E28] transition-colors"
                >
                  <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                    <span
                      className={`flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl ${
                        isIncome
                          ? 'bg-[#FEF9C3] text-[#A16207] ring-1 ring-[#FACC15]/40 dark:bg-[#FACC15]/14 dark:text-[#FACC15] dark:ring-[#FACC15]/30'
                          : 'bg-[#FEE2E2] text-[#DC2626] ring-1 ring-[#DC2626]/20 dark:bg-[#FF2E43]/16 dark:text-[#FF5C6C] dark:ring-[#FF4D5E]/30'
                      }`}
                    >
                      {isAdmin ? (
                        <CreditCard className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <MoreHorizontal className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[13.5px] sm:text-[14.5px] font-semibold text-[#111318] dark:text-white">
                        {trx.title}
                      </p>
                      <p className="truncate text-[11px] sm:text-[12.5px] text-[#5B6270] dark:text-[#A8B0BF]">
                        {trx.time} · {trx.category} · {w?.name ?? 'Dompet'}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 font-mono text-[13px] sm:text-[14.5px] font-bold tabular-nums whitespace-nowrap ${
                      isIncome
                        ? 'text-[#A16207] dark:text-[#FACC15]'
                        : 'text-[#DC2626] dark:text-[#FF5C6C]'
                    }`}
                  >
                    {isIncome ? '+ ' : '– '}
                    {formatRupiah(trx.amount)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
