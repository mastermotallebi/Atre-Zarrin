export type CategoryId =
  | 'all'
  | 'women'
  | 'men'
  | 'unisex'
  | 'oils'
  | 'giftsets';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام عطرها، ادکلن‌ها، اسانس‌های روغنی و پک‌های هدیه در عطر زرین',
  },
  {
    id: 'women',
    title: 'عطر زنانه',
    shortTitle: 'زنانه',
    description: 'رایحه‌های گلی، میوه‌ای و شرقی لطیف مناسب استفاده روزانه و مجالس',
  },
  {
    id: 'men',
    title: 'عطر مردانه',
    shortTitle: 'مردانه',
    description: 'ادکلن‌های چوبی، چرمی، ادویه‌ای و خنک با ماندگاری متعادل',
  },
  {
    id: 'unisex',
    title: 'عطر مشترک (یونیسکس)',
    shortTitle: 'مشترک',
    description: 'عطرهای خاص نیش بر پایه عود، زعفران، کهربا و چوب صندل',
  },
  {
    id: 'oils',
    title: 'اسانس روغنی خالص',
    shortTitle: 'اسانس خالص',
    description: 'اسانس‌های روغنی بدون الکل و عطرهای غلیظ مناسب ماندگاری بالا',
  },
  {
    id: 'giftsets',
    title: 'پک هدیه و سمپل',
    shortTitle: 'پک هدیه',
    description: 'ست‌های هدیه شکیل و مجموعه‌های تست رایحه مناسب هدیه دادن',
  },
];
