export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  gold: string;
  crimson: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'atre_zarrin',
  persianName: 'عطر زرین',
  latinName: 'Atre Zarrin',
  domainTitle: 'عطر و ادکلن زنانه، مردانه و مشترک',
  slogan: 'رایحه‌ای ماندگار، هم‌تراز با استایل و سلیقه تو',
  description:
    'فروشگاه عطر زرین مجموعه‌ای متنوع از عطر و ادکلن زنانه، مردانه و مشترک، اسانس‌های روغنی خالص و ست‌های هدیه را برای استفاده روزمره، مجالس و هدیه‌های ارزشمند گردآوری کرده است.',
  previewNotice:
    'پیش‌نمایش طراحی فروشگاه عطر زرین؛ محصولات، قیمت‌ها، موجودی و مشخصات ارائه‌شده صرفاً نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/476377142_590172237339962_1158558381235678561_n_b577ae0f.jpg`,
  palette: {
    primary: '#9e6b00',
    primaryHover: '#825700',
    primarySoft: 'rgba(158, 107, 0, 0.11)',
    secondary: '#157347',
    gold: '#f2b705',
    crimson: '#9e1b1e',
    background: '#faf8f5',
    surface: '#ffffff',
    surfaceAlt: '#f3efe9',
    text: '#181613',
    muted: '#686259',
    border: '#e6e0d6',
    dark: '#161412',
    darkElevated: '#221f1b',
  },
  searchKeywords: [
    'عود و زعفران',
    'عطر زنانه رز',
    'ادکلن مردانه چوبی',
    'اسانس روغنی خالص',
    'پک هدیه عطر',
    'رایحه کهربا و مشک',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-gold', palette.gold);
  root.style.setProperty('--brand-crimson', palette.crimson);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
