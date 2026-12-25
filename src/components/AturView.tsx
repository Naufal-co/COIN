import {
  Banknote,
  Check,
  ChevronRight,
  Landmark,
  LayoutGrid,
  LogOut,
  PiggyBank,
  Plus,
  Users,
} from 'lucide-react';
import type { LogoOption } from '../data/mockFinanceData';
import type { UserProfile, WalletAccount } from '../types/finance';
import { formatRupiah } from '../utils/format';

interface AturViewProps {
  profile: UserProfile;
  wallets: WalletAccount[];
  logoOptions: LogoOption[];
  activeLogoId: LogoOption['id'];
  onSelectLogo: (id: LogoOption['id']) => void;
  onSelectWallet: (wallet: WalletAccount) => void;
  onOpenAddWallet: () => void;
  onOpenBudgetEditor: () => void;
  onNotify: (msg: string) => void;
}

function SmallWalletIcon({ icon }: { icon: WalletAccount['icon'] }) {
  if (icon === 'cash') return <Banknote className="h-5 w-5" aria-hidden="true" />;
  if (icon === 'savings') return <PiggyBank className="h-5 w-5" aria-hidden="true" />;
  return <Landmark className="h-5 w-5" aria-hidden="true" />;
}

export function AturView({
  profile,
  wallets,
  logoOptions,
  activeLogoId,
  onSelectLogo,
  onSelectWallet,
  onOpenAddWallet,
  onOpenBudgetEditor,
  onNotify,
}: AturViewProps) {
  return (
    <div className="space-y-5 sm:space-y-8 max-w-[780px]">
      <h1 className="font-display text-[32px] sm:text-[44px] font-extrabold uppercase tracking-[0.025em] leading-[0.98] text-[#111318] dark:text-white dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]">
        Pengaturan
      </h1>

      {/* AKUN Section */}
      <section aria-label="Akun">
        <p className="mb-1.5 sm:mb-2.5 px-1 text-[11px] sm:text-[12.5px] font-bold uppercase tracking-[0.06em] text-[#5B6270] dark:text-white/80">
          Akun
        </p>
        <div className="overflow-hidden rounded-[18px] sm:rounded-[24px] border border-[#E2E5EC] bg-white shadow-[0_14px_32px_-20px_rgba(17,19,24,0.14)] dark:border-white/14 dark:bg-[#111318]/94">
          <div className="flex items-center justify-between gap-3 border-b border-[#ECEEF2] p-3.5 sm:p-5 dark:border-white/[0.08]">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <span className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-[#DC2626] text-[17px] sm:text-[20px] font-bold text-white dark:bg-[#FACC15] dark:text-[#0D0F14]">
                {profile.name.charAt(0).toUpperCase()}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[14.5px] sm:text-[16px] font-bold text-[#111318] dark:text-white">
                  {profile.name}
                </p>
                <p className="truncate text-[11.5px] sm:text-[13px] text-[#5B6270] dark:text-[#A8B0BF]">
                  {profile.email}
                </p>
              </div>
            </div>
            <span className="text-[11.5px] sm:text-[12.5px] font-bold text-[#DC2626] dark:text-[#FACC15] shrink-0">
              {profile.role}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 border-b border-[#ECEEF2] px-3.5 py-3 sm:px-5 sm:py-4 dark:border-white/[0.08]">
            <span className="text-[13px] sm:text-[14.5px] text-[#111318] dark:text-white">Status data</span>
            <span className="inline-flex items-center gap-1 text-[12px] sm:text-[13.5px] font-semibold text-[#DC2626] dark:text-[#FACC15]">
              <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              {profile.syncStatus}
            </span>
          </div>

          <button
            type="button"
            onClick={() =>
              onNotify(`${profile.registeredUsersCount} pengguna terdaftar di sistem Coinku (pratinjau UI).`)
            }
            className="flex w-full items-center justify-between gap-3 border-b border-[#ECEEF2] px-3.5 py-3 sm:px-5 sm:py-4 text-left transition-colors hover:bg-[#F7F8FA] dark:border-white/[0.08] dark:hover:bg-[#1A1E28] cursor-pointer"
          >
            <span className="inline-flex items-center gap-2.5 sm:gap-3 text-[13px] sm:text-[14.5px] font-medium text-[#111318] dark:text-white">
              <Users className="h-4 w-4 sm:h-5 sm:w-5 text-[#DC2626] dark:text-[#FACC15]" aria-hidden="true" />
              Pengguna terdaftar
            </span>
            <ChevronRight className="h-4 w-4 text-[#6B7280] dark:text-[#8E96A6]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNotify('Aksi Keluar siap dihubungkan ke autentikasi Coinku Anda.')}
            className="flex w-full items-center gap-2.5 sm:gap-3 px-3.5 py-3 sm:px-5 sm:py-4 text-left text-[13px] sm:text-[14.5px] font-bold text-[#DC2626] transition-colors hover:bg-[#FEF2F2] dark:text-[#FF5C6C] dark:hover:bg-[#FF2E43]/14 cursor-pointer"
          >
            <LogOut className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            Keluar
          </button>
        </div>
      </section>

      {/* DOMPET Section */}
      <section aria-label="Dompet">
        <p className="mb-1.5 sm:mb-2.5 px-1 text-[11px] sm:text-[12.5px] font-bold uppercase tracking-[0.06em] text-[#5B6270] dark:text-white/80">
          Dompet
        </p>
        <div className="overflow-hidden rounded-[18px] sm:rounded-[24px] border border-[#E2E5EC] bg-white shadow-[0_14px_32px_-20px_rgba(17,19,24,0.14)] dark:border-white/14 dark:bg-[#111318]/94">
          <div className="divide-y divide-[#ECEEF2] dark:divide-white/[0.08]">
            {wallets.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => onSelectWallet(w)}
                className="flex w-full items-center justify-between gap-3 px-3.5 py-3 sm:px-5 sm:py-4 text-left transition-colors hover:bg-[#F7F8FA] dark:hover:bg-[#1A1E28] cursor-pointer"
              >
                <span className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                  <span className="text-[#DC2626] dark:text-[#FACC15]">
                    <SmallWalletIcon icon={w.icon} />
                  </span>
                  <span className="truncate text-[13.5px] sm:text-[15px] font-semibold text-[#111318] dark:text-white">
                    {w.name}
                  </span>
                  {w.provider && (
                    <span className="text-[11px] sm:text-[12.5px] font-medium text-[#5B6270] dark:text-[#A8B0BF] truncate">
                      {w.provider}
                    </span>
                  )}
                </span>
                <span className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  <span className="font-mono text-[13px] sm:text-[14.5px] font-semibold text-[#111318] dark:text-white tabular-nums">
                    {formatRupiah(w.balance)}
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#6B7280] dark:text-[#8E96A6]" aria-hidden="true" />
                </span>
              </button>
            ))}

            <button
              type="button"
              onClick={onOpenAddWallet}
              className="flex w-full items-center gap-2.5 sm:gap-3 px-3.5 py-3 sm:px-5 sm:py-4 text-left text-[13px] sm:text-[14.5px] font-bold text-[#DC2626] transition-colors hover:bg-[#F7F8FA] dark:text-[#FACC15] dark:hover:bg-[#1A1E28] cursor-pointer"
            >
              <Plus className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              Tambah dompet
            </button>
          </div>
        </div>
      </section>

      {/* KATEGORI & BUDGET Section */}
      <section aria-label="Kategori dan budget">
        <p className="mb-1.5 sm:mb-2.5 px-1 text-[11px] sm:text-[12.5px] font-bold uppercase tracking-[0.06em] text-[#5B6270] dark:text-white/80">
          Kategori &amp; Budget
        </p>
        <div className="overflow-hidden rounded-[18px] sm:rounded-[24px] border border-[#E2E5EC] bg-white shadow-[0_14px_32px_-20px_rgba(17,19,24,0.14)] dark:border-white/14 dark:bg-[#111318]/94">
          <button
            type="button"
            onClick={onOpenBudgetEditor}
            className="flex w-full items-center justify-between gap-3 px-3.5 py-3 sm:px-5 sm:py-4 text-left transition-colors hover:bg-[#F7F8FA] dark:hover:bg-[#1A1E28] cursor-pointer"
          >
            <span className="inline-flex items-center gap-2.5 sm:gap-3.5 text-[13.5px] sm:text-[15px] font-semibold text-[#111318] dark:text-white">
              <LayoutGrid className="h-4 w-4 sm:h-5 sm:w-5 text-[#DC2626] dark:text-[#FACC15]" aria-hidden="true" />
              Kelola kategori
            </span>
            <span className="flex items-center gap-1.5 sm:gap-2 text-[12px] sm:text-[13.5px] text-[#5B6270] dark:text-[#A8B0BF]">
              {profile.totalCategoriesCount} kategori
              <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </span>
          </button>
        </div>
      </section>

      {/* LOGO APLIKASI Section */}
      <section aria-label="Logo aplikasi">
        <p className="mb-1.5 sm:mb-2.5 px-1 text-[11px] sm:text-[12.5px] font-bold uppercase tracking-[0.06em] text-[#5B6270] dark:text-white/80">
          Logo Aplikasi
        </p>
        <div className="rounded-[18px] sm:rounded-[24px] border border-[#E2E5EC] bg-white p-3.5 sm:p-5 shadow-[0_14px_32px_-20px_rgba(17,19,24,0.14)] dark:border-white/14 dark:bg-[#111318]/94">
          <p className="mb-3 text-[12px] sm:text-[13px] text-[#5B6270] dark:text-[#A8B0BF]">
            Pilih logo untuk langsung diterapkan ke header dan ikon tab browser.
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 sm:gap-3">
            {logoOptions.map((opt) => {
              const active = activeLogoId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectLogo(opt.id)}
                  className={`flex flex-col items-center rounded-2xl border-2 p-2 sm:p-2.5 text-center transition-transform active:scale-95 cursor-pointer ${
                    active
                      ? 'border-[#DC2626] bg-[#FEF2F2] dark:border-[#FACC15] dark:bg-[#FACC15]/14'
                      : 'border-transparent hover:border-[#DCE0E8] dark:hover:border-white/20'
                  }`}
                >
                  {opt.image ? (
                    <span className="flex h-12 w-12 sm:h-14 sm:w-14 overflow-hidden rounded-2xl bg-[#111318] shadow-sm">
                      <img
                        src={opt.image}
                        alt={opt.label}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover ${
                          opt.id === 'hero' ? 'scale-[1.18]' : ''
                        }`}
                      />
                    </span>
                  ) : (
                    <span className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-[#DC2626] text-[24px] font-bold text-white shadow-sm">
                      C
                    </span>
                  )}
                  <span className="mt-2 text-[11.5px] sm:text-[12px] font-semibold text-[#111318] dark:text-white leading-tight">
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
