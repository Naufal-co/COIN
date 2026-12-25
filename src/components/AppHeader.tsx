import { Moon, Plus, Sun } from 'lucide-react';
import { useRef, useState } from 'react';
import type { LogoOption } from '../data/mockFinanceData';
import type { CoinkuTab } from '../types/finance';

interface AppHeaderProps {
  activeTab: CoinkuTab;
  onChangeTab: (tab: CoinkuTab) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenAddModal: () => void;
  activeLogo: LogoOption;
}

const NAV_ITEMS: { id: CoinkuTab; label: string }[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'riwayat', label: 'Riwayat' },
  { id: 'laporan', label: 'Laporan' },
  { id: 'atur', label: 'Atur' },
];

export function AppHeader({
  activeTab,
  onChangeTab,
  isDark,
  onToggleTheme,
  onOpenAddModal,
  activeLogo,
}: AppHeaderProps) {
  const ctaRef = useRef<HTMLButtonElement>(null);
  const [ctaOffset, setCtaOffset] = useState({ x: 0, y: 0 });

  const handleCtaMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = ctaRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setCtaOffset({
      x: (e.clientX - (rect.left + rect.width / 2)) * 0.2,
      y: (e.clientY - (rect.top + rect.height / 2)) * 0.24,
    });
  };

  return (
    <header className="sticky top-0 z-30 border-b border-black/10 bg-white/88 backdrop-blur-lg dark:border-white/12 dark:bg-[#0F1116]/88">
      <div className="mx-auto flex h-[54px] md:h-[74px] max-w-[1160px] items-center justify-between gap-3 sm:gap-8 px-3.5 sm:px-8">
        {/* Zone 1: Coinku Brand Mark with crisp framed graphic wordmark */}
        <button
          type="button"
          onClick={() => onChangeTab('beranda')}
          className="logo-spring flex items-center gap-2 sm:gap-3 shrink-0 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FACC15]"
          aria-label="Coinku — Beranda"
        >
          {activeLogo.image ? (
            <span className="flex h-8 w-8 md:h-10 md:w-10 overflow-hidden rounded-[9px] md:rounded-[11px] bg-[#111318] ring-1 ring-black/15 dark:ring-white/25 shadow-[0_6px_18px_-6px_rgba(220,38,38,0.65)]">
              <img
                src={activeLogo.image}
                alt={`Logo Coinku ${activeLogo.label}`}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover ${
                  activeLogo.id === 'hero' ? 'scale-[1.18]' : ''
                }`}
              />
            </span>
          ) : (
            <span className="flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-[9px] md:rounded-[11px] bg-[#DC2626] text-[16px] md:text-[20px] font-bold text-white ring-1 ring-[#FACC15]/60 shadow-[0_6px_16px_-6px_rgba(220,38,38,0.75)]">
              C
            </span>
          )}
          <span className="font-display rounded-[4px] bg-[#DC2626] px-2 py-0.5 text-[21px] md:text-[25px] font-extrabold uppercase leading-none tracking-[0.06em] text-white shadow-[0_4px_12px_-4px_rgba(220,38,38,0.65)]">
            Coinku
          </span>
        </button>

        {/* Zone 2: Desktop 4 clean single-line nav links */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-7 shrink-0">
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeTab(item.id)}
                className={`font-display relative py-1 text-[20px] uppercase tracking-[0.04em] leading-none whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-[1px] cursor-pointer ${
                  active
                    ? 'font-extrabold text-[#DC2626] dark:text-[#FACC15]'
                    : 'font-semibold text-[#5B6270] hover:text-[#111318] dark:text-[#B4BCCB] dark:hover:text-white'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1.5 h-[3px] rounded-full bg-[#DC2626] dark:bg-[#FACC15]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme Switch + Desktop quick-add CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
            title={isDark ? 'Mode Terang' : 'Mode Gelap'}
            className="flex h-9 w-9 md:h-[42px] md:w-[42px] items-center justify-center rounded-xl md:rounded-2xl border border-[#DCE0E8] bg-white text-[#111318] transition-transform duration-150 hover:scale-105 active:scale-95 dark:border-white/15 dark:bg-[#191C24] dark:text-[#FACC15] cursor-pointer"
          >
            {isDark ? (
              <Sun className="h-[17px] w-[17px] md:h-[19px] md:w-[19px]" aria-hidden="true" />
            ) : (
              <Moon className="h-[16px] w-[16px] md:h-[18px] md:w-[18px]" aria-hidden="true" />
            )}
          </button>

          <button
            ref={ctaRef}
            type="button"
            onClick={onOpenAddModal}
            onPointerMove={handleCtaMove}
            onPointerLeave={() => setCtaOffset({ x: 0, y: 0 })}
            style={{
              transform: `translate3d(${ctaOffset.x.toFixed(1)}px, ${ctaOffset.y.toFixed(1)}px, 0)`,
              transition:
                ctaOffset.x === 0 && ctaOffset.y === 0
                  ? 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)'
                  : 'transform 80ms ease-out',
            }}
            className="hidden md:inline-flex h-[42px] items-center gap-1.5 rounded-full rounded-br-[6px] bg-[#DC2626] px-5 text-[14px] font-bold text-white shadow-[0_10px_24px_-8px_rgba(220,38,38,0.75)] hover:bg-[#B91C1C] dark:bg-[#FACC15] dark:text-[#0D0F14] dark:shadow-[0_10px_24px_-8px_rgba(250,204,21,0.55)] dark:hover:bg-[#FDE047] active:scale-[0.95] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
            Catat
          </button>
        </div>
      </div>
    </header>
  );
}
