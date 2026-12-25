export type CoinkuTab = 'beranda' | 'riwayat' | 'laporan' | 'atur';

export type CharacterKey =
  | 'harian'
  | 'tabungan'
  | 'investasi'
  | 'tagihan'
  | 'darurat'
  | 'hiburan';

export interface WalletAccount {
  id: string;
  name: string;
  provider?: string;
  balance: number;
  icon: 'cash' | 'bank' | 'savings';
  characterKey: CharacterKey;
  characterName: string;
  characterRole: string;
  characterImage: string;
  gradientClass: string;
  accentHex: string;
  shadowRgba: string;
}

export interface CoinkuTransaction {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH.mm
  title: string;
  category: string;
  walletId: string;
  type: 'income' | 'expense';
  amount: number;
}

export interface CategoryBudget {
  id: string;
  name: string;
  budget: number; // 0 means non-budget tracking (e.g. Biaya admin)
  colorHex: string;
  icon: 'utensils' | 'car' | 'film' | 'dots' | 'card' | 'bag';
}

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  syncStatus: string;
  registeredUsersCount: number;
  totalCategoriesCount: number;
}
