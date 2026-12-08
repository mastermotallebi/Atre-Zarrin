import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'crown'
  | 'flower'
  | 'flame'
  | 'droplets'
  | 'gift'
  | 'wind'
  | 'sparkles'
  | 'sun';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-royal-oud',
    title: 'عود و زعفران',
    icon: 'crown',
    badge: 'جدید',
    slides: [
      {
        id: 'st-oud-1',
        headline: 'رویال عود و زعفران؛ امضای مجلسی عطر زرین',
        caption: 'ترکیب عود، زعفران و کهربای طلایی با غلظت ادوپرفیوم برای شب‌های خنک و رسمی.',
        accentLabel: 'عطر مشترک',
        targetProductId: 'zarrin-royal-oud',
        gradientClass: 'from-[#1a150f] via-[#3c2808] to-[#161412]',
      },
      {
        id: 'st-oud-2',
        headline: 'انتخاب حجم ۵۰ یا ۱۰۰ میلی‌لیتر',
        caption: 'در صفحه محصول می‌توانید حجم دلخواه و موجودی نمونه هر نسخه را بررسی کنید.',
        accentLabel: 'تنوع حجم',
        targetProductId: 'zarrin-royal-oud',
        gradientClass: 'from-[#161412] via-[#4a181a] to-[#1c1612]',
      },
    ],
  },
  {
    id: 'story-women',
    title: 'عطر زنانه',
    icon: 'flower',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-women-1',
        headline: 'رز مخملی؛ رایحه‌ای لطیف و دلنشین',
        caption: 'گلبرگ رز دمشقی همراه با گلابی و وانیل پودری در شیشه کریستال تراش‌خورده.',
        accentLabel: 'مجموعه بانوان',
        targetProductId: 'zarrin-rose-velvet',
        gradientClass: 'from-[#281617] via-[#5c1d23] to-[#1b1414]',
      },
    ],
  },
  {
    id: 'story-men',
    title: 'ادکلن مردانه',
    icon: 'flame',
    slides: [
      {
        id: 'st-men-1',
        headline: 'سدر دودی و چرم؛ وقار در هر فصل سرد',
        caption: 'شیشه دودی مات با درپوش برنجی، مناسب استایل رسمی و مهمانی‌های شبانه.',
        accentLabel: 'مجموعه آقایان',
        targetProductId: 'zarrin-obsidian-cedar',
        gradientClass: 'from-[#181614] via-[#2d2720] to-[#12110f]',
      },
    ],
  },
  {
    id: 'story-oils',
    title: 'اسانس خالص',
    icon: 'droplets',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-oils-1',
        headline: 'اسانس روغنی خالص بدون الکل',
        caption: 'عرضه‌شده در شیشه‌های کریستال میل‌دار ۶ و ۱۲ میلی‌لیتری برای ماندگاری طولانی روی پوست.',
        accentLabel: 'اسانس روغنی',
        targetProductId: 'zarrin-attar-khalis',
        gradientClass: 'from-[#1a150c] via-[#4c340b] to-[#14120f]',
      },
    ],
  },
  {
    id: 'story-gift',
    title: 'پک هدیه',
    icon: 'gift',
    slides: [
      {
        id: 'st-gift-1',
        headline: 'ست هدیه کتان و طلاکوب عطر زرین',
        caption: 'یک شیشه ۵۰ میل به‌همراه ۳ اتومایزر سفری ۱۰ میل در بسته‌بندی آماده تقدیم.',
        accentLabel: 'هدیه ارزشمند',
        targetProductId: 'zarrin-gift-collection',
        gradientClass: 'from-[#201915] via-[#4a351c] to-[#171412]',
      },
    ],
  },
  {
    id: 'story-fresh',
    title: 'رایحه خنک',
    icon: 'wind',
    slides: [
      {
        id: 'st-fresh-1',
        headline: 'نسیم ترنج و وتیور برای روزهای گرم',
        caption: 'طراوت مرکباتی ترنج و لیمو در کنار خس‌خس تمیز برای استفاده روزمره.',
        accentLabel: 'روزمره و خنک',
        targetProductId: 'zarrin-citrus-breeze',
        gradientClass: 'from-[#131c24] via-[#1c3547] to-[#141618]',
      },
    ],
  },
  {
    id: 'story-amber',
    title: 'کهربا و صندل',
    icon: 'sun',
    slides: [
      {
        id: 'st-amber-1',
        headline: 'گرمای عسلی کهربا و چوب صندل',
        caption: 'اکستریت مشترک با درپوش چوب گردو و پخش بوی مخملی.',
        accentLabel: 'یونیسکس',
        targetProductId: 'zarrin-amber-honey',
        gradientClass: 'from-[#1f160c] via-[#54340a] to-[#171411]',
      },
    ],
  },
  {
    id: 'story-discovery',
    title: 'تست رایحه',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-disc-1',
        headline: 'پک تست ۵ عددی پیش از انتخاب نهایی',
        caption: 'پنج رایحه شاخص عطر زرین در ویال‌های ۱۰ میلی‌لیتری برای آزمایش روی پوست.',
        accentLabel: 'سمپل سفری',
        targetProductId: 'zarrin-discovery-set',
        gradientClass: 'from-[#191614] via-[#3f2c11] to-[#161412]',
      },
    ],
  },
];
