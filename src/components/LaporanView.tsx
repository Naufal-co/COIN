import { ArrowUp } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CHARACTER_PRESETS, NOVEMBER_EXPENSE_BASELINE } from '../data/mockFinanceData';
import type { CategoryBudget, CoinkuTransaction } from '../types/finance';
import { formatRupiah, formatShortCompactNoPrefix } from '../utils/format';

interface LaporanViewProps {
  transactions: CoinkuTransaction[];
  budgets: CategoryBudget[];
  onOpenBudgetEditor: () => void;
}

export function LaporanView({
  transactions,
  budgets,
  onOpenBudgetEditor,
}: LaporanViewProps) {
  const [activeWeek, setActiveWeek] = useState<string>('22–31');

  const monthlyIncome = useMemo(
    () =>
      transactions
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0),
    [transactions],
  );

  const monthlyExpense = useMemo(
    () =>
      transactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0),
    [transactions],
  );

  const changePct =
    NOVEMBER_EXPENSE_BASELINE > 0
      ? Math.round(((monthlyExpense - NOVEMBER_EXPENSE_BASELINE) / NOVEMBER_EXPENSE_BASELINE) * 100)
      : 0;

  const weeklyBars = useMemo(() => {
    const buckets = [
      { label: '1–7', total: 0 },
      { label: '8–14', total: 0 },
      { label: '15–21', total: 0 },
      { label: '22–31', total: 0 },
    ];
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        const day = Number(t.date.split('-')[2] ?? 1);
        if (day <= 7) buckets[0].total += t.amount;
        else if (day <= 14) buckets[1].total += t.amount;
        else if (day <= 21) buckets[2].total += t.amount;
        else buckets[3].total += t.amount;
      });
    return buckets;
  }, [transactions]);

  const maxWeekTotal = Math.max(...weeklyBars.map((w) => w.total), 1);

  const categorySpendMap = useMemo(() => {
    const map = new Map<string, number>();
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        map.set(t.category, (map.get(t.category) ?? 0) + t.amount);
      });
    return map;
  }, [transactions]);

  const laras = CHARACTER_PRESETS.tagihan;

  return (
    <div className="space-y-4 sm:space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="font-display text-[32px] sm:text-[44px] font-extrabold uppercase tracking-[0.025em] leading-[0.98] text-[#111318] dark:text-white dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]">
            Laporan
          </h1>
          <p className="mt-0.5 text-[11.5px] sm:text-[13.5px] text-[#5B6270] dark:text-white/80">
            Desember 2026 · Ringkasan mingguan dan budget.
          </p>
        </div>
      </div>

      {/* Pemasukan & Pengeluaran Summary Pair */}
      <section className="grid grid-cols-2 gap-2.5 sm:gap-4">
        <div className="metric-tactile rounded-[18px] sm:rounded-[22px] border border-[#FDE68A] bg-white px-4 py-3 sm:px-6 sm:py-5 shadow-sm dark:border-[#FACC15]/35 dark:bg-[#111318]/94">
          <p className="text-[11px] sm:text-[13px] font-medium text-[#854D0E] dark:text-[#FDE68A]">Pemasukan</p>
          <p className="mt-0.5 sm:mt-1.5 font-mono text-[16px] sm:text-[25px] font-bold text-[#A16207] dark:text-[#FACC15] tabular-nums whitespace-nowrap">
            {formatRupiah(monthlyIncome)}
          </p>
        </div>
        <div className="metric-tactile rounded-[18px] sm:rounded-[22px] border border-[#FECACA] bg-white px-4 py-3 sm:px-6 sm:py-5 shadow-sm dark:border-[#FF4D5E]/35 dark:bg-[#111318]/94">
          <p className="text-[11px] sm:text-[13px] font-medium text-[#991B1B] dark:text-[#FCA5A5]">Pengeluaran</p>
          <p className="mt-0.5 sm:mt-1.5 font-mono text-[16px] sm:text-[25px] font-bold text-[#DC2626] dark:text-[#FF5C6C] tabular-nums whitespace-nowrap">
            {formatRupiah(monthlyExpense)}
          </p>
        </div>
      </section>

      {/* Comparison Callout Banner */}
      <section
        aria-label="Perbandingan bulan lalu"
        className="flex items-center gap-3 sm:gap-4 rounded-[18px] sm:rounded-[22px] border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 sm:px-5 sm:py-4 dark:border-[#FACC15]/35 dark:bg-[#111318]/94"
      >
        <span className="flex h-9 w-9 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-[#DC2626] text-white dark:bg-[#FACC15] dark:text-[#0D0F14]">
          <ArrowUp className="h-4 w-4 sm:h-5 sm:w-5 stroke-[2.5]" aria-hidden="true" />
        </span>
        <div>
          <p className="text-[13.5px] sm:text-[15.5px] font-bold text-[#991B1B] dark:text-[#FACC15] tabular-nums">
            Pengeluaran naik {changePct}%
          </p>
          <p className="text-[11.5px] sm:text-[13px] text-[#5B6270] dark:text-[#B4BCCB] tabular-nums">
            dibanding November ({formatRupiah(NOVEMBER_EXPENSE_BASELINE)})
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-7 items-stretch">
        {/* Pengeluaran per minggu vertical bar chart */}
        <section className="lg:col-span-6 relative rounded-[20px] sm:rounded-[26px] border border-[#E2E5EC] bg-white p-4 sm:p-7 overflow-visible shadow-[0_14px_32px_-20px_rgba(17,19,24,0.14)] dark:border-white/14 dark:bg-[#111318]/94 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-[15px] sm:text-[17px] font-bold text-[#111318] dark:text-white">
                Pengeluaran per minggu
              </h2>
              <p className="mt-0.5 text-[11px] sm:text-[12.5px] text-[#5B6270] dark:text-[#A8B0BF]">
                Sentuh batang minggu untuk menyorot total.
              </p>
            </div>
            <img
              src={laras.image}
              alt={laras.name}
              referrerPolicy="no-referrer"
              draggable={false}
              className="char-float -mt-5 -mr-1 sm:-mt-8 sm:-mr-1 h-[54px] sm:h-[74px] w-auto max-w-[68px] object-contain drop-shadow-[0_8px_12px_rgba(0,0,0,0.45)] select-none shrink-0"
            />
          </div>

          <div className="mt-4 sm:mt-8 grid grid-cols-4 gap-2.5 sm:gap-5 items-end h-[132px] sm:h-[180px]">
            {weeklyBars.map((bar) => {
              const heightPct = bar.total > 0 ? Math.max(14, (bar.total / maxWeekTotal) * 100) : 4;
              const isSelected = activeWeek === bar.label;
              const isHighest = bar.total === maxWeekTotal && bar.total > 0;
              return (
                <button
                  key={bar.label}
                  type="button"
                  onClick={() => setActiveWeek(bar.label)}
                  onMouseEnter={() => setActiveWeek(bar.label)}
                  className="group flex h-full flex-col items-center justify-end gap-1.5 sm:gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FACC15] rounded-xl"
                >
                  <span
                    className={`font-mono text-[11px] sm:text-[13px] font-bold tabular-nums ${
                      isSelected || isHighest
                        ? 'text-[#DC2626] dark:text-[#FACC15]'
                        : 'text-[#5B6270] dark:text-[#A8B0BF]'
                    }`}
                  >
                    {formatShortCompactNoPrefix(bar.total)}
                  </span>
                  <span
                    style={{ height: `${heightPct}%` }}
                    className={`w-full rounded-[12px] sm:rounded-[16px] transition-all duration-200 ${
                      isHighest
                        ? 'bg-gradient-to-t from-[#DC2626] to-[#FF4D5E] dark:from-[#FF2E43] dark:to-[#FACC15]'
                        : bar.total > 0
                          ? 'bg-[#D1D5DB] group-hover:bg-[#DC2626]/80 dark:bg-[#2F3545] dark:group-hover:bg-[#FACC15]/80'
                          : 'bg-[#E5E7EB] dark:bg-[#1E232E]'
                    } ${isSelected ? 'scale-y-105 origin-bottom' : ''}`}
                  />
                  <span
                    className={`text-[11px] sm:text-[12.5px] font-semibold tabular-nums ${
                      isSelected
                        ? 'text-[#111318] dark:text-white'
                        : 'text-[#5B6270] dark:text-[#A8B0BF]'
                    }`}
                  >
                    {bar.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Budget per kategori card */}
        <section className="lg:col-span-6 rounded-[20px] sm:rounded-[26px] border border-[#E2E5EC] bg-white p-4 sm:p-7 shadow-[0_14px_32px_-20px_rgba(17,19,24,0.14)] dark:border-white/14 dark:bg-[#111318]/94">
          <div className="mb-3.5 sm:mb-5 flex items-center justify-between gap-3">
            <h2 className="text-[15px] sm:text-[17px] font-bold text-[#111318] dark:text-white">
              Budget per kategori
            </h2>
            <button
              type="button"
              onClick={onOpenBudgetEditor}
              className="text-[12px] sm:text-[13.5px] font-bold text-[#DC2626] hover:underline dark:text-[#FACC15] cursor-pointer whitespace-nowrap"
            >
              Atur budget
            </button>
          </div>

          <div className="space-y-3.5 sm:space-y-5">
            {budgets.map((item) => {
              const spent = categorySpendMap.get(item.name) ?? 0;
              const isTrackedOnly = item.budget === 0;
              const pct = isTrackedOnly
                ? monthlyExpense > 0
                  ? Math.round((spent / monthlyExpense) * 100)
                  : 0
                : Math.min(100, (spent / item.budget) * 100);

              return (
                <div key={item.id} className="space-y-2">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[14.5px] font-medium text-[#111318] dark:text-white">
                      {item.name}
                    </span>
                    <span className="font-mono text-[13.5px] text-[#5B6270] dark:text-[#A8B0BF] tabular-nums">
                      {isTrackedOnly ? (
                        <>
                          <strong className="text-[#111318] dark:text-[#FACC15]">
                            {formatRupiah(spent)}
                          </strong>{' '}
                          · {pct}%
                        </>
                      ) : (
                        <>
                          <strong className="text-[#111318] dark:text-white">
                            {formatShortCompactNoPrefix(spent)}
                          </strong>{' '}
                          / {formatShortCompactNoPrefix(item.budget)}
                        </>
                      )}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E5E7EB] dark:bg-[#242936]">
                    <div
                      style={{
                        width: `${spent > 0 ? Math.max(2, pct) : 0}%`,
                        backgroundColor: item.colorHex,
                      }}
                      className="h-full rounded-full transition-all duration-300"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
