import { ArrowRight, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { CHARACTER_PRESETS } from '../data/mockFinanceData';
import type { CharacterKey } from '../types/finance';

interface MascotPeekProps {
  onOpenBudget: () => void;
}

const ORDERED_KEYS: CharacterKey[] = [
  'tagihan',
  'harian',
  'tabungan',
  'investasi',
  'darurat',
  'hiburan',
];

export function MascotPeek({ onOpenBudget }: MascotPeekProps) {
  const [heroIndex, setHeroIndex] = useState(0); // Start with Laras (Penjaga Budget)
  const [popKey, setPopKey] = useState(0);

  const active = CHARACTER_PRESETS[ORDERED_KEYS[heroIndex % ORDERED_KEYS.length]];

  const handleNextHero = () => {
    setPopKey((k) => k + 1);
    setHeroIndex((idx) => (idx + 1) % ORDERED_KEYS.length);
  };

  return (
    <section
      aria-label={`Tips dari ${active.name}`}
      className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-5 rounded-[20px] sm:rounded-[24px] border border-[#E2E5EC] bg-white p-4 sm:p-5 shadow-[0_14px_32px_-20px_rgba(17,19,24,0.14)] dark:border-white/14 dark:bg-[#111318]/94 dark:shadow-[0_20px_44px_-18px_rgba(0,0,0,0.68)]"
    >
      <div className="flex items-center gap-3.5 flex-1 min-w-0">
        <button
          type="button"
          onClick={handleNextHero}
          aria-label={`Sentuh karakter ${active.name} untuk ganti karakter`}
          className={`relative h-[52px] w-[52px] sm:h-[60px] sm:w-[60px] shrink-0 rounded-2xl ${active.gradientClass} ring-2 ring-[#FACC15]/80 shadow-lg transition-transform duration-150 hover:scale-105 active:scale-95 cursor-pointer overflow-visible`}
        >
          <img
            key={popKey}
            src={active.image}
            alt={active.name}
            referrerPolicy="no-referrer"
            draggable={false}
            className={`pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[60px] sm:h-[68px] w-auto max-w-[60px] sm:max-w-[68px] object-contain object-bottom drop-shadow-[0_6px_10px_rgba(0,0,0,0.38)] ${
              popKey > 0 ? 'animate-char-pop' : ''
            }`}
          />
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="font-display text-[20px] sm:text-[22px] font-extrabold uppercase tracking-[0.03em] leading-none text-[#111318] dark:text-[#FACC15]">
              {active.name}
            </span>
            <span className="text-[11px] sm:text-[12px] font-semibold text-[#5B6270] dark:text-[#A8B0BF]">
              {active.role}
            </span>
          </div>
          <p className="mt-1 text-[12.5px] sm:text-[13.5px] leading-[1.45] text-[#374151] dark:text-[#E5E7EB]">
            {active.tip}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 sm:gap-2.5 shrink-0">
        <button
          type="button"
          onClick={handleNextHero}
          className="inline-flex h-[36px] items-center gap-1.5 rounded-full border border-[#DCE0E8] bg-[#F7F8FA] px-3.5 text-[12px] font-semibold text-[#111318] hover:bg-[#ECEEF2] dark:border-white/15 dark:bg-[#1C2029] dark:text-white dark:hover:bg-[#252A36] cursor-pointer whitespace-nowrap"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Ganti karakter
        </button>
        <button
          type="button"
          onClick={onOpenBudget}
          className="inline-flex h-[36px] items-center gap-1 rounded-full bg-[#DC2626] px-4 text-[12px] font-bold text-white hover:bg-[#B91C1C] dark:bg-[#FACC15] dark:text-[#0D0F14] dark:hover:bg-[#FDE047] cursor-pointer whitespace-nowrap"
        >
          Lihat laporan
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
