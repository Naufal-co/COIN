import {
  ChevronLeft,
  ChevronRight,
  CreditCard,
  MoreHorizontal,
  Search,
  Trash2,
  TrendingUp,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type { CoinkuTransaction, WalletAccount } from '../types/finance';
import {
  formatIndoDayHeader,
  formatMonthYear,
  formatRupiah,
  formatRupiahPlain,
} from '../utils/format';

interface RiwayatViewProps {
  transactions: CoinkuTransaction[];
  wallets: WalletAccount[];
  onOpenAddModal: () => void;
  onDeleteTransaction: (trxId: string) => void;
}

export function RiwayatView({
  transactions,
  wallets,
  onOpenAddModal,
  onDeleteTransaction,
}: RiwayatViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [year, setYear] = useState(2026);
  const [monthIndex, setMonthIndex] = useState(11); // December 2026
  const [walletFilter, setWalletFilter] = useState('all');

  const walletMap = useMemo(() => new Map(wallets.map((w) => [w.id, w])), [wallets]);

  const monthKey = `${year}-${String(monthIndex + 1).padStart(2, '0')}`;

  const shiftMonth = (delta: number) => {
    const next = new Date(year, monthIndex + delta, 1);
    setYear(next.getFullYear());
    setMonthIndex(next.getMonth());
  };

  const groupedByDate = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = transactions.filter((trx) => {
      if (!trx.date.startsWith(monthKey)) return false;
      if (walletFilter !== 'all' && trx.walletId !== walletFilter) return false;
      if (!q) return true;
      const wName = walletMap.get(trx.walletId)?.name.toLowerCase() ?? '';
      return (
        trx.title.toLowerCase().includes(q) ||
        trx.category.toLowerCase().includes(q) ||
        wName.includes(q)
      );
    });

    const groups = new Map<string, CoinkuTransaction[]>();
    filtered
      .sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`))
      .forEach((trx) => {
        const list = groups.get(trx.date) ?? [];
        list.push(trx);
        groups.set(trx.date, list);
      });

    return Array.from(groups.entries()).map(([date, items]) => {
      const net = items.reduce(
        (sum, item) => sum + (item.type === 'income' ? item.amount : -item.amount),
        0,
      );
      return { date, items, net };
    });
  }, [transactions, monthKey, walletFilter, searchQuery, walletMap]);

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header row with month stepper */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
        <h1 className="font-display text-[32px] sm:text-[44px] font-extrabold uppercase tracking-[0.025em] leading-[0.98] text-[#111318] dark:text-white dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]">
          Riwayat
        </h1>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => shiftMonth(-1)}
            aria-label="Bulan sebelumnya"
            className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg sm:rounded-xl border border-[#DCE0E8] bg-white text-[#111318] hover:bg-[#F3F4F7] dark:border-white/15 dark:bg-[#111318]/92 dark:text-[#FACC15] dark:hover:bg-[#1C2029] cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </button>
          <span className="min-w-[116px] sm:min-w-[144px] text-center text-[12.5px] sm:text-[14.5px] font-bold text-[#111318] dark:text-white capitalize">
            {formatMonthYear(year, monthIndex)}
          </span>
          <button
            type="button"
            onClick={() => shiftMonth(1)}
            aria-label="Bulan berikutnya"
            className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg sm:rounded-xl border border-[#DCE0E8] bg-white text-[#111318] hover:bg-[#F3F4F7] dark:border-white/15 dark:bg-[#111318]/92 dark:text-[#FACC15] dark:hover:bg-[#1C2029] cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Search bar + wallet filter */}
      <div className="flex gap-2 sm:gap-3">
        <div className="relative flex-1 min-w-0">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 -translate-y-1/2 text-[#6B7280] dark:text-[#9CA3AF]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari catatan, kategori, dompet"
            aria-label="Cari catatan, kategori, dompet"
            className="h-[38px] sm:h-[46px] w-full rounded-full border border-[#DCE0E8] bg-white pl-9 sm:pl-11 pr-8 sm:pr-10 text-[12.5px] sm:text-[14px] text-[#111318] placeholder:text-[#6B7280] focus:border-[#DC2626] focus:outline-none dark:border-white/15 dark:bg-[#111318]/92 dark:text-white dark:placeholder:text-[#8E96A6] dark:focus:border-[#FACC15]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Hapus pencarian"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#6B7280] hover:bg-black/5 dark:text-[#A8B0BF] dark:hover:bg-white/10 cursor-pointer"
            >
              <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
          )}
        </div>

        <select
          value={walletFilter}
          onChange={(e) => setWalletFilter(e.target.value)}
          aria-label="Filter dompet"
          className="h-[38px] sm:h-[46px] shrink-0 rounded-full border border-[#DCE0E8] bg-white px-3 sm:px-4 text-[12px] sm:text-[13.5px] font-semibold text-[#111318] focus:outline-none dark:border-white/15 dark:bg-[#111318]/92 dark:text-white cursor-pointer"
        >
          <option value="all">Semua</option>
          {wallets.map((w) => (
            <option key={w.id} value={w.id}>
              {w.name}
            </option>
          ))}
        </select>
      </div>

      {/* Grouped daily cards */}
      {groupedByDate.length === 0 ? (
        <div className="rounded-[24px] border border-[#E2E5EC] bg-white px-6 py-16 text-center shadow-sm dark:border-white/14 dark:bg-[#111318]/94">
          <p className="text-[15.5px] font-semibold text-[#111318] dark:text-white">
            Belum ada catatan di {formatMonthYear(year, monthIndex)}.
          </p>
          <p className="mt-1 text-[13.5px] text-[#5B6270] dark:text-[#A8B0BF]">
            Coba ganti bulan, hapus filter, atau catat transaksi baru.
          </p>
          <button
            type="button"
            onClick={onOpenAddModal}
            className="mt-5 h-[42px] rounded-full bg-[#DC2626] px-6 text-[13.5px] font-bold text-white hover:bg-[#B91C1C] dark:bg-[#FACC15] dark:text-[#0D0F14] dark:hover:bg-[#FDE047] cursor-pointer"
          >
            Catat transaksi
          </button>
        </div>
      ) : (
        <div className="space-y-4 sm:space-y-7">
          {groupedByDate.map((group) => (
            <section key={group.date} aria-label={formatIndoDayHeader(group.date)}>
              <div className="mb-1.5 sm:mb-2.5 flex items-baseline justify-between gap-3 px-1">
                <h2 className="text-[12.5px] sm:text-[14.5px] font-bold text-[#111318] dark:text-white dark:drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)]">
                  {formatIndoDayHeader(group.date)}
                </h2>
                <span
                  className={`font-mono text-[12px] sm:text-[14px] font-bold tabular-nums ${
                    group.net >= 0
                      ? 'text-[#A16207] dark:text-[#FACC15]'
                      : 'text-[#DC2626] dark:text-[#FFE4E6]'
                  }`}
                >
                  {group.net >= 0 ? '+ ' : '– '}
                  {formatRupiah(Math.abs(group.net))}
                </span>
              </div>

              <div className="overflow-hidden rounded-[18px] sm:rounded-[22px] border border-[#E2E5EC] bg-white shadow-[0_14px_32px_-20px_rgba(17,19,24,0.14)] dark:border-white/14 dark:bg-[#111318]/94 dark:shadow-[0_20px_44px_-18px_rgba(0,0,0,0.68)]">
                <div className="divide-y divide-[#ECEEF2] dark:divide-white/[0.08]">
                  {group.items.map((trx) => {
                    const wallet = walletMap.get(trx.walletId);
                    const isAdmin = trx.category === 'Biaya admin';
                    const isIncome = trx.type === 'income';
                    return (
                      <div
                        key={trx.id}
                        className="flex items-center justify-between gap-3 px-3.5 py-3 sm:px-5 sm:py-4 transition-colors hover:bg-[#F7F8FA] dark:hover:bg-[#1A1E28]"
                      >
                        <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                          <span
                            className={`flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl ${
                              isIncome
                                ? 'bg-[#FEF9C3] text-[#A16207] ring-1 ring-[#FACC15]/40 dark:bg-[#FACC15]/14 dark:text-[#FACC15] dark:ring-[#FACC15]/30'
                                : 'bg-[#FEE2E2] text-[#DC2626] ring-1 ring-[#DC2626]/20 dark:bg-[#FF2E43]/16 dark:text-[#FF5C6C] dark:ring-[#FF4D5E]/30'
                            }`}
                          >
                            {isIncome ? (
                              <TrendingUp className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
                            ) : isAdmin ? (
                              <CreditCard className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
                            ) : (
                              <MoreHorizontal className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
                            )}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-[13.5px] sm:text-[15px] font-semibold text-[#111318] dark:text-white">
                              {trx.title}
                            </p>
                            <p className="truncate text-[11px] sm:text-[12.5px] text-[#5B6270] dark:text-[#A8B0BF]">
                              {trx.time} · {trx.category} · {wallet?.name ?? 'Dompet'}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span
                            className={`font-mono text-[13px] sm:text-[15px] font-bold tabular-nums whitespace-nowrap ${
                              isIncome
                                ? 'text-[#A16207] dark:text-[#FACC15]'
                                : 'text-[#DC2626] dark:text-[#FF5C6C]'
                            }`}
                          >
                            {isIncome ? '+ ' : '– '}
                            {formatRupiahPlain(trx.amount)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onDeleteTransaction(trx.id)}
                            aria-label={`Hapus transaksi ${trx.title}`}
                            title="Hapus transaksi"
                            className="flex h-7 w-7 items-center justify-center rounded-lg text-[#6B7280] opacity-80 transition-colors hover:bg-[#FEE2E2] hover:text-[#DC2626] hover:opacity-100 dark:text-[#8E96A6] dark:hover:bg-[#FF2E43]/20 dark:hover:text-[#FF5C6C] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
