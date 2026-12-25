import type {
  CategoryBudget,
  CharacterKey,
  CoinkuTransaction,
  UserProfile,
  WalletAccount,
} from '../types/finance';

export const USER_PROFILE: UserProfile = {
  name: 'Nuafal Danang',
  email: 'naufaldanang16@gmail.com',
  role: 'Admin',
  syncStatus: 'Tersimpan di akun',
  registeredUsersCount: 4,
  totalCategoriesCount: 13,
};

export interface LogoOption {
  id: 'growth' | 'minimal' | 'wallet' | 'hero' | 'badge';
  label: string;
  desc: string;
  image?: string;
}

export const LOGO_OPTIONS: LogoOption[] = [
  {
    id: 'growth',
    label: 'Grafik Naik',
    desc: 'Koin lime + panah tumbuh',
    image: '/src/assets/images/coinku_logo_growth_1798192114871.jpg',
  },
  {
    id: 'minimal',
    label: 'Minimalis',
    desc: 'Koin huruf C geometris',
    image: '/src/assets/images/coinku_logo_minimal_1798192113271.jpg',
  },
  {
    id: 'wallet',
    label: 'Celengan 3D',
    desc: 'Celengan + koin plus',
    image: '/src/assets/images/coinku_logo_wallet_1798192111698.jpg',
  },
  {
    id: 'hero',
    label: 'Pop-Art 3D',
    desc: 'Lencana C aksen merah',
    image: '/src/assets/images/coinku_logo_hero_1798192111945.jpg',
  },
  {
    id: 'badge',
    label: 'Badge Asli',
    desc: 'Kotak hijau huruf C',
  },
];

export interface CharacterPreset {
  key: CharacterKey;
  name: string;
  role: string;
  image: string;
  gradientClass: string;
  accentHex: string;
  shadowRgba: string;
  tip: string;
}

export const CHARACTER_PRESETS: Record<CharacterKey, CharacterPreset> = {
  harian: {
    key: 'harian',
    name: 'Raka',
    role: 'Kurir Kas Cepat',
    image: '/src/assets/images/char_harian.png',
    gradientClass: 'bg-gradient-to-br from-[#F02D3A] via-[#C2101F] to-[#4A0810]',
    accentHex: '#EF4444',
    shadowRgba: 'rgba(239, 68, 68, 0.45)',
    tip: 'Dompet Cash praktis untuk pengeluaran kecil cepat tanpa biaya admin.',
  },
  tabungan: {
    key: 'tabungan',
    name: 'Bima',
    role: 'Penjaga Rekening',
    image: '/src/assets/images/char_tabungan.png',
    gradientClass: 'bg-gradient-to-br from-[#2563EB] via-[#1D4ED8] to-[#0F1E4A]',
    accentHex: '#3B82F6',
    shadowRgba: 'rgba(37, 99, 235, 0.48)',
    tip: 'Pantau terus biaya admin Livin agar saldo harian tetap optimal.',
  },
  investasi: {
    key: 'investasi',
    name: 'Dito',
    role: 'Penjaga Tabungan',
    image: '/src/assets/images/char_investasi.png',
    gradientClass: 'bg-gradient-to-br from-[#22C55E] via-[#15803D] to-[#0A2E1A]',
    accentHex: '#22C55E',
    shadowRgba: 'rgba(34, 197, 94, 0.42)',
    tip: 'Tabungan BSI Rp 4jt aman terjaga! Pertahankan untuk target jangka panjang.',
  },
  darurat: {
    key: 'darurat',
    name: 'Kael',
    role: 'Pelindung Kartu',
    image: '/src/assets/images/char_darurat.png',
    gradientClass: 'bg-gradient-to-br from-[#4B5563] via-[#272B36] to-[#111318]',
    accentHex: '#64748B',
    shadowRgba: 'rgba(15, 23, 42, 0.60)',
    tip: 'Saldo BCA sedang minus Rp 60,5rb. Segera top-up agar bebas biaya tambahan.',
  },
  tagihan: {
    key: 'tagihan',
    name: 'Laras',
    role: 'Penjaga Budget',
    image: '/src/assets/images/char_tagihan.png',
    gradientClass: 'bg-gradient-to-br from-[#E11D74] via-[#9D174D] to-[#3B0721]',
    accentHex: '#EC4899',
    shadowRgba: 'rgba(225, 29, 116, 0.45)',
    tip: 'Budget Desember baru terpakai 18%. Masih sangat aman sampai akhir bulan!',
  },
  hiburan: {
    key: 'hiburan',
    name: 'Niko',
    role: 'Kreator Santai',
    image: '/src/assets/images/char_hiburan.png',
    gradientClass: 'bg-gradient-to-br from-[#F59E0B] via-[#D97706] to-[#451A03]',
    accentHex: '#F59E0B',
    shadowRgba: 'rgba(245, 158, 11, 0.45)',
    tip: 'Pos hiburan bulan ini masih utuh Rp 450rb, bisa diatur sesuai rencana akhir tahun.',
  },
};

export const INITIAL_WALLETS: WalletAccount[] = [
  {
    id: 'w-cash',
    name: 'Cash',
    balance: 0,
    icon: 'cash',
    characterKey: 'harian',
    characterName: CHARACTER_PRESETS.harian.name,
    characterRole: CHARACTER_PRESETS.harian.role,
    characterImage: CHARACTER_PRESETS.harian.image,
    gradientClass: CHARACTER_PRESETS.harian.gradientClass,
    accentHex: CHARACTER_PRESETS.harian.accentHex,
    shadowRgba: CHARACTER_PRESETS.harian.shadowRgba,
  },
  {
    id: 'w-livin',
    name: 'Livin',
    provider: 'Livin/Mandiri',
    balance: 750_800,
    icon: 'bank',
    characterKey: 'tabungan',
    characterName: CHARACTER_PRESETS.tabungan.name,
    characterRole: CHARACTER_PRESETS.tabungan.role,
    characterImage: CHARACTER_PRESETS.tabungan.image,
    gradientClass: CHARACTER_PRESETS.tabungan.gradientClass,
    accentHex: CHARACTER_PRESETS.tabungan.accentHex,
    shadowRgba: CHARACTER_PRESETS.tabungan.shadowRgba,
  },
  {
    id: 'w-tabungan',
    name: 'tabungan',
    provider: 'BSI',
    balance: 4_000_000,
    icon: 'savings',
    characterKey: 'investasi',
    characterName: CHARACTER_PRESETS.investasi.name,
    characterRole: CHARACTER_PRESETS.investasi.role,
    characterImage: CHARACTER_PRESETS.investasi.image,
    gradientClass: CHARACTER_PRESETS.investasi.gradientClass,
    accentHex: CHARACTER_PRESETS.investasi.accentHex,
    shadowRgba: CHARACTER_PRESETS.investasi.shadowRgba,
  },
  {
    id: 'w-bca',
    name: 'BCA',
    provider: 'BCA',
    balance: -60_500,
    icon: 'bank',
    characterKey: 'darurat',
    characterName: CHARACTER_PRESETS.darurat.name,
    characterRole: CHARACTER_PRESETS.darurat.role,
    characterImage: CHARACTER_PRESETS.darurat.image,
    gradientClass: CHARACTER_PRESETS.darurat.gradientClass,
    accentHex: CHARACTER_PRESETS.darurat.accentHex,
    shadowRgba: CHARACTER_PRESETS.darurat.shadowRgba,
  },
];

// Totals match Coinku screenshots exactly:
// Pemasukan Des: Rp 1.000.000
// Pengeluaran Des: Rp 309.700 (Lainnya 306.200 + Biaya admin 3.500)
// Minggu 15-21: Rp 70.000 | Minggu 22-31: Rp 239.700
// Jum 25 Des: -Rp 50.700 | Kam 24 Des: -Rp 186.000
export const INITIAL_TRANSACTIONS: CoinkuTransaction[] = [
  {
    id: 'trx-1',
    date: '2026-12-25',
    time: '16.13',
    title: "Biaya transaksi Livin'",
    category: 'Biaya admin',
    walletId: 'w-livin',
    type: 'expense',
    amount: 1_000,
  },
  {
    id: 'trx-2',
    date: '2026-12-25',
    time: '16.13',
    title: 'Shopeepay',
    category: 'Lainnya',
    walletId: 'w-livin',
    type: 'expense',
    amount: 25_000,
  },
  {
    id: 'trx-3',
    date: '2026-12-25',
    time: '12.28',
    title: 'Gipastel Indoapril 2 Shop',
    category: 'Lainnya',
    walletId: 'w-livin',
    type: 'expense',
    amount: 6_000,
  },
  {
    id: 'trx-4',
    date: '2026-12-25',
    time: '10.16',
    title: 'Jumpstart 2',
    category: 'Lainnya',
    walletId: 'w-livin',
    type: 'expense',
    amount: 8_700,
  },
  {
    id: 'trx-5',
    date: '2026-12-25',
    time: '09.01',
    title: 'Xaxa',
    category: 'Lainnya',
    walletId: 'w-livin',
    type: 'expense',
    amount: 10_000,
  },
  {
    id: 'trx-6',
    date: '2026-12-24',
    time: '20.47',
    title: 'Tenggara Eat And Coffee',
    category: 'Lainnya',
    walletId: 'w-livin',
    type: 'expense',
    amount: 21_000,
  },
  {
    id: 'trx-7',
    date: '2026-12-24',
    time: '16.20',
    title: 'Cgv Cinemas-Tm Solo',
    category: 'Lainnya',
    walletId: 'w-livin',
    type: 'expense',
    amount: 63_000,
  },
  {
    id: 'trx-8',
    date: '2026-12-24',
    time: '15.22',
    title: 'Rm Ombak Piaman I',
    category: 'Lainnya',
    walletId: 'w-livin',
    type: 'expense',
    amount: 28_500,
  },
  {
    id: 'trx-9',
    date: '2026-12-24',
    time: '11.00',
    title: 'Biaya transaksi BCA',
    category: 'Biaya admin',
    walletId: 'w-bca',
    type: 'expense',
    amount: 2_500,
  },
  {
    id: 'trx-10',
    date: '2026-12-24',
    time: '09.40',
    title: 'Belanja Harian & Top-up',
    category: 'Lainnya',
    walletId: 'w-livin',
    type: 'expense',
    amount: 71_000,
  },
  {
    id: 'trx-11',
    date: '2026-12-23',
    time: '18.12',
    title: 'Parkir & Kebutuhan Kecil',
    category: 'Lainnya',
    walletId: 'w-livin',
    type: 'expense',
    amount: 3_000,
  },
  {
    id: 'trx-12',
    date: '2026-12-21',
    time: '14.05',
    title: 'Pengeluaran Mingguan',
    category: 'Lainnya',
    walletId: 'w-livin',
    type: 'expense',
    amount: 70_000,
  },
  {
    id: 'trx-13',
    date: '2026-12-08',
    time: '08.30',
    title: 'Transfer Masuk Bulanan',
    category: 'Pemasukan',
    walletId: 'w-livin',
    type: 'income',
    amount: 1_000_000,
  },
];

export const INITIAL_BUDGETS: CategoryBudget[] = [
  { id: 'b-makanan', name: 'Makanan', budget: 500_000, colorHex: '#22C55E', icon: 'utensils' },
  { id: 'b-transport', name: 'Transport', budget: 250_000, colorHex: '#3B82F6', icon: 'car' },
  { id: 'b-hiburan', name: 'Hiburan', budget: 450_000, colorHex: '#EC4899', icon: 'film' },
  { id: 'b-lainnya', name: 'Lainnya', budget: 500_000, colorHex: '#FF2E43', icon: 'dots' },
  { id: 'b-admin', name: 'Biaya admin', budget: 0, colorHex: '#FACC15', icon: 'card' },
];

export const TRANSACTION_CATEGORIES = [
  'Makanan',
  'Transport',
  'Hiburan',
  'Lainnya',
  'Biaya admin',
  'Pemasukan',
];

export const NOVEMBER_EXPENSE_BASELINE = 10_000;
