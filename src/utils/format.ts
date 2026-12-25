export function formatRupiah(amount: number): string {
  const abs = Math.abs(amount);
  const formatted = new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: 0,
  }).format(abs);
  return amount < 0 ? `-Rp ${formatted}` : `Rp ${formatted}`;
}

export function formatRupiahPlain(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: 0,
  }).format(Math.abs(amount));
}

export function formatRupiahCompact(amount: number): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';
  if (abs === 0) return 'Rp 0';
  if (abs >= 1_000_000) {
    const val = (abs / 1_000_000).toFixed(abs % 1_000_000 === 0 ? 0 : 1).replace('.', ',');
    return `${sign}Rp ${val}jt`;
  }
  if (abs >= 1_000) {
    const val =
      abs % 1_000 === 0
        ? String(abs / 1_000)
        : (abs / 1_000).toFixed(1).replace('.', ',');
    return `${sign}Rp ${val}rb`;
  }
  return `${sign}Rp ${abs}`;
}

export function formatShortCompactNoPrefix(amount: number): string {
  const abs = Math.abs(amount);
  if (abs === 0) return '0';
  if (abs >= 1_000_000) {
    return `${(abs / 1_000_000).toFixed(abs % 1_000_000 === 0 ? 0 : 1).replace('.', ',')}jt`;
  }
  if (abs >= 1_000) {
    return `${abs % 1_000 === 0 ? abs / 1_000 : (abs / 1_000).toFixed(1).replace('.', ',')}rb`;
  }
  return String(abs);
}

export function formatIndoDayHeader(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
    .format(date)
    .replace('.', '');
}

export function formatMonthYear(year: number, monthIndex: number): string {
  const date = new Date(year, monthIndex, 1);
  return new Intl.DateTimeFormat('id-ID', {
    month: 'long',
    year: 'numeric',
  }).format(date);
}
