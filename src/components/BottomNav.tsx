import { BarChart3, Clock, Home, Plus, Settings2 } from 'lucide-react';
import type { CoinkuTab } from '../types/finance';

interface BottomNavProps {
  activeTab: CoinkuTab;
  onChangeTab: (tab: CoinkuTab) => void;
  onOpenAddModal: () => void;
}

export function BottomNav({ activeTab, onChangeTab, onOpenAddModal }: BottomNavProps) {
  const itemClass = (tab: CoinkuTab) =>
    `flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-transform active:scale-95 cursor-pointer ${
      activeTab === tab
        ? 'text-[#DC2626] dark:text-[#FACC15]'
        : 'text-[#5B6270] dark:text-[#A8B0BF]'
    }`;

  return (
    <nav
      aria-label="Navigasi bawah"
      className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white/92 backdrop-blur-lg dark:border-white/12 dark:bg-[#0F1116]/94 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="mx-auto grid h-[54px] max-w-[460px] grid-cols-5 items-center px-1.5">
        <button type="button" onClick={() => onChangeTab('beranda')} className={itemClass('beranda')}>
          <Home className="h-[18px] w-[18px]" strokeWidth={activeTab === 'beranda' ? 2.3 : 1.9} />
          <span>Beranda</span>
        </button>

        <button type="button" onClick={() => onChangeTab('riwayat')} className={itemClass('riwayat')}>
          <Clock className="h-[18px] w-[18px]" strokeWidth={activeTab === 'riwayat' ? 2.3 : 1.9} />
          <span>Riwayat</span>
        </button>

        {/* Compact raised center crimson/gold + button */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={onOpenAddModal}
            aria-label="Catat transaksi baru"
            className="-mt-4 flex h-[44px] w-[44px] items-center justify-center rounded-[14px] bg-[#DC2626] text-white dark:bg-[#FACC15] dark:text-[#0D0F14] shadow-[0_10px_22px_-6px_rgba(220,38,38,0.75)] dark:shadow-[0_10px_22px_-6px_rgba(250,204,21,0.55)] ring-[3px] ring-white dark:ring-[#0F1116] transition-transform duration-150 active:scale-90 cursor-pointer"
          >
            <Plus className="h-6 w-6 stroke-[2.5]" aria-hidden="true" />
          </button>
        </div>

        <button type="button" onClick={() => onChangeTab('laporan')} className={itemClass('laporan')}>
          <BarChart3 className="h-[18px] w-[18px]" strokeWidth={activeTab === 'laporan' ? 2.3 : 1.9} />
          <span>Laporan</span>
        </button>

        <button type="button" onClick={() => onChangeTab('atur')} className={itemClass('atur')}>
          <Settings2 className="h-[18px] w-[18px]" strokeWidth={activeTab === 'atur' ? 2.3 : 1.9} />
          <span>Atur</span>
        </button>
      </div>
    </nav>
  );
}
