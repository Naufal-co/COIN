import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CategoryBudget } from '../types/finance';

interface BudgetEditorModalProps {
  open: boolean;
  budgets: CategoryBudget[];
  onClose: () => void;
  onSave: (updated: CategoryBudget[]) => void;
}

export function BudgetEditorModal({ open, budgets, onClose, onSave }: BudgetEditorModalProps) {
  const [draft, setDraft] = useState<CategoryBudget[]>(budgets);

  useEffect(() => {
    if (open) setDraft(budgets);
  }, [open, budgets]);

  if (!open) return null;

  const updateValue = (id: string, value: number) => {
    setDraft((prev) => prev.map((b) => (b.id === id ? { ...b, budget: Math.max(0, value) } : b)));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Atur budget kategori"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px] animate-fade-in"
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-[440px] rounded-t-[28px] sm:rounded-[26px] border border-[#E2E5EC] bg-white p-6 sm:p-7 shadow-2xl dark:border-white/15 dark:bg-[#111318] animate-modal-in">
        <div className="flex items-start justify-between gap-4">
          <h2 className="font-display text-[28px] font-extrabold uppercase tracking-[0.025em] leading-[0.98] text-[#111318] dark:text-white">
            Atur Budget
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#5B6270] hover:bg-black/5 dark:text-[#A8B0BF] dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(draft);
            onClose();
          }}
          className="mt-5 space-y-4"
        >
          {draft
            .filter((b) => b.name !== 'Biaya admin')
            .map((item) => (
              <div key={item.id}>
                <label
                  htmlFor={`bud-${item.id}`}
                  className="block text-[13px] font-semibold text-[#111318] dark:text-[#E5E7EB]"
                >
                  {item.name}
                </label>
                <input
                  id={`bud-${item.id}`}
                  type="number"
                  min={0}
                  step={50000}
                  value={item.budget}
                  onChange={(e) => updateValue(item.id, Number(e.target.value))}
                  className="mt-1.5 h-[42px] w-full rounded-xl border border-[#DCE0E8] bg-[#F7F8FA] px-4 font-mono text-[14.5px] font-semibold text-[#111318] tabular-nums focus:border-[#DC2626] focus:outline-none dark:border-white/15 dark:bg-[#1A1E28] dark:text-white dark:focus:border-[#FACC15]"
                />
              </div>
            ))}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-[42px] rounded-full px-5 text-[13.5px] font-semibold text-[#5B6270] hover:bg-black/5 dark:text-[#A8B0BF] dark:hover:bg-white/10 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="h-[42px] rounded-2xl bg-[#DC2626] px-6 text-[14px] font-bold text-white hover:bg-[#B91C1C] dark:bg-[#FACC15] dark:text-[#0D0F14] dark:hover:bg-[#FDE047] cursor-pointer"
            >
              Simpan budget
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
