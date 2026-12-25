import { useEffect, useMemo, useState } from 'react';
import { AddTransactionModal } from './components/AddTransactionModal';
import { AddWalletModal } from './components/AddWalletModal';
import { AppHeader } from './components/AppHeader';
import { AturView } from './components/AturView';
import { BerandaView } from './components/BerandaView';
import { BottomNav } from './components/BottomNav';
import { BudgetEditorModal } from './components/BudgetEditorModal';
import { LaporanView } from './components/LaporanView';
import { MascotPeek } from './components/MascotPeek';
import { RiwayatView } from './components/RiwayatView';
import { Toast } from './components/Toast';
import { WalletDetailDrawer } from './components/WalletDetailDrawer';
import {
  INITIAL_BUDGETS,
  INITIAL_TRANSACTIONS,
  INITIAL_WALLETS,
  LOGO_OPTIONS,
  USER_PROFILE,
} from './data/mockFinanceData';
import type { LogoOption } from './data/mockFinanceData';
import type {
  CategoryBudget,
  CoinkuTab,
  CoinkuTransaction,
  WalletAccount,
} from './types/finance';
import { formatRupiah } from './utils/format';

export default function App() {
  const [activeTab, setActiveTab] = useState<CoinkuTab>('beranda');
  const [isDark, setIsDark] = useState(true);
  const [hideBalance, setHideBalance] = useState(false);
  const [activeLogoId, setActiveLogoId] = useState<LogoOption['id']>('hero');

  const [wallets, setWallets] = useState<WalletAccount[]>(INITIAL_WALLETS);
  const [transactions, setTransactions] = useState<CoinkuTransaction[]>(INITIAL_TRANSACTIONS);
  const [budgets, setBudgets] = useState<CategoryBudget[]>(INITIAL_BUDGETS);

  const [selectedWalletId, setSelectedWalletId] = useState<string | null>(null);
  const [addTrxOpen, setAddTrxOpen] = useState(false);
  const [addTrxWalletId, setAddTrxWalletId] = useState<string | undefined>(undefined);
  const [addWalletOpen, setAddWalletOpen] = useState(false);
  const [budgetEditorOpen, setBudgetEditorOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const activeLogo = useMemo(
    () => LOGO_OPTIONS.find((opt) => opt.id === activeLogoId) ?? LOGO_OPTIONS[0],
    [activeLogoId],
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    if (!activeLogo.image) return;
    const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (link) {
      link.href = activeLogo.image;
    }
  }, [activeLogo]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const selectedWallet = useMemo(
    () => wallets.find((w) => w.id === selectedWalletId) ?? null,
    [wallets, selectedWalletId],
  );

  const totalBalance = useMemo(
    () => wallets.reduce((sum, w) => sum + w.balance, 0),
    [wallets],
  );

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

  const budgetUsed = useMemo(
    () =>
      transactions
        .filter((t) => t.type === 'expense' && t.category !== 'Biaya admin')
        .reduce((sum, t) => sum + t.amount, 0),
    [transactions],
  );

  const budgetLimit = useMemo(
    () => budgets.reduce((sum, b) => sum + b.budget, 0),
    [budgets],
  );

  const handleOpenAddTrx = (defaultWalletId?: string) => {
    setAddTrxWalletId(defaultWalletId);
    setAddTrxOpen(true);
  };

  const handleAddTransaction = (draft: Omit<CoinkuTransaction, 'id'>) => {
    const newTrx: CoinkuTransaction = {
      ...draft,
      id: `trx-${Date.now()}`,
    };
    setTransactions((prev) => [newTrx, ...prev]);

    setWallets((prev) =>
      prev.map((w) => {
        if (w.id !== draft.walletId) return w;
        const delta = draft.type === 'income' ? draft.amount : -draft.amount;
        return { ...w, balance: w.balance + delta };
      }),
    );

    setToastMessage(`Tercatat: ${draft.title} (${formatRupiah(draft.amount)})`);
  };

  const handleAddWallet = (draft: Omit<WalletAccount, 'id'>) => {
    const newWallet: WalletAccount = {
      ...draft,
      id: `w-${Date.now()}`,
    };
    setWallets((prev) => [...prev, newWallet]);
    setToastMessage(`Dompet ${draft.name} berhasil ditambahkan`);
  };

  const handleDeleteTransaction = (trxId: string) => {
    const target = transactions.find((t) => t.id === trxId);
    if (!target) return;
    setTransactions((prev) => prev.filter((t) => t.id !== trxId));
    setWallets((prev) =>
      prev.map((w) => {
        if (w.id !== target.walletId) return w;
        const delta = target.type === 'income' ? -target.amount : target.amount;
        return { ...w, balance: w.balance + delta };
      }),
    );
    setToastMessage(`Transaksi dihapus: ${target.title}`);
  };

  const handleSelectLogo = (id: LogoOption['id']) => {
    setActiveLogoId(id);
    const chosen = LOGO_OPTIONS.find((opt) => opt.id === id);
    if (chosen) {
      setToastMessage(`Logo diubah ke ${chosen.label}`);
    }
  };

  const handleSaveBudgets = (updated: CategoryBudget[]) => {
    setBudgets(updated);
    setToastMessage('Budget bulanan berhasil diperbarui');
  };

  return (
    <div className="coinku-canvas min-h-screen flex flex-col text-[#111318] dark:text-[#F8FAFC] transition-colors duration-200">
      <AppHeader
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
        onOpenAddModal={() => handleOpenAddTrx()}
        activeLogo={activeLogo}
      />

      <main className="mx-auto w-full max-w-[1160px] flex-1 px-3.5 sm:px-8 pb-22 md:pb-16 pt-4 sm:pt-9">
        {activeTab === 'beranda' && (
          <BerandaView
            userName={USER_PROFILE.name}
            syncStatus={USER_PROFILE.syncStatus}
            wallets={wallets}
            transactions={transactions}
            totalBalance={totalBalance}
            monthlyIncome={monthlyIncome}
            monthlyExpense={monthlyExpense}
            budgetUsed={budgetUsed}
            budgetLimit={budgetLimit}
            hideBalance={hideBalance}
            onToggleHideBalance={() => setHideBalance((prev) => !prev)}
            onSelectWallet={(w) => setSelectedWalletId(w.id)}
            onGoToRiwayat={() => setActiveTab('riwayat')}
            onGoToLaporan={() => setActiveTab('laporan')}
            onOpenAddWallet={() => setAddWalletOpen(true)}
          />
        )}

        {activeTab === 'riwayat' && (
          <RiwayatView
            transactions={transactions}
            wallets={wallets}
            onOpenAddModal={() => handleOpenAddTrx()}
            onDeleteTransaction={handleDeleteTransaction}
          />
        )}

        {activeTab === 'laporan' && (
          <LaporanView
            transactions={transactions}
            budgets={budgets}
            onOpenBudgetEditor={() => setBudgetEditorOpen(true)}
          />
        )}

        {activeTab === 'atur' && (
          <AturView
            profile={USER_PROFILE}
            wallets={wallets}
            logoOptions={LOGO_OPTIONS}
            activeLogoId={activeLogoId}
            onSelectLogo={handleSelectLogo}
            onSelectWallet={(w) => setSelectedWalletId(w.id)}
            onOpenAddWallet={() => setAddWalletOpen(true)}
            onOpenBudgetEditor={() => setBudgetEditorOpen(true)}
            onNotify={setToastMessage}
          />
        )}
        <div className="mt-6 sm:mt-10">
          <MascotPeek onOpenBudget={() => setActiveTab('laporan')} />
        </div>
      </main>

      <footer className="hidden md:block border-t border-black/10 dark:border-white/12 bg-white/75 dark:bg-[#0F1116]/82 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between px-8 py-5 text-[12.5px] text-[#5B6270] dark:text-[#A8B0BF]">
          <span>Coinku · Antarmuka manajemen keuangan</span>
          <span>Siap dihubungkan ke data akun Anda</span>
        </div>
      </footer>

      <BottomNav
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        onOpenAddModal={() => handleOpenAddTrx()}
      />

      <WalletDetailDrawer
        wallet={selectedWallet}
        transactions={transactions}
        onClose={() => setSelectedWalletId(null)}
        onQuickAdd={(walletId) => {
          setSelectedWalletId(null);
          handleOpenAddTrx(walletId);
        }}
      />

      <AddTransactionModal
        open={addTrxOpen}
        wallets={wallets}
        defaultWalletId={addTrxWalletId}
        onClose={() => setAddTrxOpen(false)}
        onSubmit={handleAddTransaction}
      />

      <AddWalletModal
        open={addWalletOpen}
        onClose={() => setAddWalletOpen(false)}
        onSubmit={handleAddWallet}
      />

      <BudgetEditorModal
        open={budgetEditorOpen}
        budgets={budgets}
        onClose={() => setBudgetEditorOpen(false)}
        onSave={handleSaveBudgets}
      />

      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  );
}
