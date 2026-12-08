import type { CategoryId } from './categories';

import heroZarrinOudImg from '../assets/images/hero_zarrin_oud_1796718217620.jpg';
import perfumeWomenFloraImg from '../assets/images/perfume_women_flora_1796718218279.jpg';
import perfumeMenWoodImg from '../assets/images/perfume_men_wood_1796718217716.jpg';
import perfumeUnisexAmberImg from '../assets/images/perfume_unisex_amber_1796718218578.jpg';
import perfumeOilEssenceImg from '../assets/images/perfume_oil_essence_1796718218630.jpg';
import perfumeGiftDiscoveryImg from '../assets/images/perfume_gift_discovery_1796718218832.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface OlfactoryFamilyCard {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-royal-oud',
    eyebrow: 'کلکسیون منتخب عطر زرین',
    title: 'رایحه‌های عود، کهربا و زعفران',
    subtitle:
      'عطرهای زنانه، مردانه و مشترک با اسانس‌های غنی برای استفاده روزمره، مجالس و هدیه‌های ماندگار',
    ctaLabel: 'مشاهده کلکسیون عود',
    targetProductId: 'zarrin-royal-oud',
    image: heroZarrinOudImg,
    gradientBg: 'from-[#14110e] via-[#1f1a14] to-[#2c2112]',
  },
  {
    id: 'slide-pure-oils',
    eyebrow: 'تخصص اسانس‌های روغنی خالص',
    title: 'عطرهای روغنی بدون الکل با دوام بالا',
    subtitle:
      'شیشه‌های کریستال میل‌دار با اسانس خالص عود، مشک سفید و عنبر در حجم‌های ۶ و ۱۲ میلی‌لیتر',
    ctaLabel: 'مشاهده اسانس‌های خالص',
    targetCategory: 'oils',
    image: perfumeOilEssenceImg,
    gradientBg: 'from-[#161310] via-[#2b1e12] to-[#1a1510]',
  },
  {
    id: 'slide-gift-box',
    eyebrow: 'هدیه‌ای ارزشمند و شکیل',
    title: 'ست‌های هدیه و مجموعه تست رایحه',
    subtitle:
      'بسته‌بندی لوکس همراه با اتومایزرهای سفری ۱۰ میلی‌لیتری برای انتخاب مطمئن و هدیه‌دادن',
    ctaLabel: 'مشاهده پک‌های هدیه',
    targetCategory: 'giftsets',
    image: perfumeGiftDiscoveryImg,
    gradientBg: 'from-[#1c1614] via-[#3a1618] to-[#191512]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-women',
    tag: 'عطر زنانه',
    title: 'رایحه‌های گلی و لطیف',
    subtitle: 'رز، یاس و وانیل پودری',
    categoryId: 'women',
    image: perfumeWomenFloraImg,
    surfaceGradient: 'from-[#221a18] via-[#4a1c20] to-[#261b18]',
  },
  {
    id: 'quad-men',
    tag: 'عطر مردانه',
    title: 'نت‌های چوبی و رسمی',
    subtitle: 'سدر، چرم، ترنج و وتیور',
    categoryId: 'men',
    image: perfumeMenWoodImg,
    surfaceGradient: 'from-[#161513] via-[#29241e] to-[#1b1916]',
  },
  {
    id: 'quad-unisex',
    tag: 'عطر مشترک',
    title: 'عود، کهربا و زعفران',
    subtitle: 'رایحه‌های خاص و ماندگار',
    categoryId: 'unisex',
    image: perfumeUnisexAmberImg,
    surfaceGradient: 'from-[#1b150e] via-[#47310d] to-[#1a1611]',
  },
  {
    id: 'quad-oils',
    tag: 'اسانس خالص',
    title: 'اسانس‌های روغنی',
    subtitle: 'غلیظ، بدون الکل و ماندگار',
    categoryId: 'oils',
    image: perfumeOilEssenceImg,
    surfaceGradient: 'from-[#1d1710] via-[#3a2a12] to-[#161412]',
  },
];

export const OLFACTORY_FAMILIES_ROW_1: OlfactoryFamilyCard[] = [
  { id: 'of-oud', name: 'Oud & Saffron', subtitle: 'عود اصیل، زعفران و کهربا' },
  { id: 'of-floral', name: 'Velvet Floral', subtitle: 'رز دمشقی، یاس و صدتومانی' },
  { id: 'of-woody', name: 'Woody Cedar', subtitle: 'چوب سدر، صندل و خس‌خس' },
  { id: 'of-citrus', name: 'Fresh Citrus', subtitle: 'ترنج، لیمو و شکوفه پرتقال' },
  { id: 'of-attar', name: 'Pure Attar', subtitle: 'اسانس‌های روغنی خالص بدون الکل' },
  { id: 'of-musk', name: 'White Musk', subtitle: 'مشک تمیز، وانیل و تونکا' },
];

export const OLFACTORY_FAMILIES_ROW_2: OlfactoryFamilyCard[] = [
  { id: 'of-edp', name: 'Eau de Parfum', subtitle: 'تعادل ماندگاری و پخش بو' },
  { id: 'of-extrait', name: 'Extrait de Parfum', subtitle: 'غلظت بالا برای مجالس' },
  { id: 'of-leather', name: 'Leather & Spice', subtitle: 'چرم نرم، هل و فلفل سیاه' },
  { id: 'of-amber', name: 'Golden Amber', subtitle: 'گرمای عسلی و صمغ‌های شرقی' },
  { id: 'of-discovery', name: 'Discovery Set', subtitle: 'ست‌های تست ۵ عددی رایحه' },
  { id: 'of-gift', name: 'Signature Gift', subtitle: 'جعبه‌های کتان و طلاکوب هدیه' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-women-men',
    title: 'کلکسیون عطر زنانه و مجلسی',
    subtitle: 'از لطافت رز مخملی تا طراوت یاس سفید و وانیل',
    categoryId: 'women',
    image: perfumeWomenFloraImg,
  },
  {
    id: 'spot-men-wood',
    title: 'ادکلن‌های مردانه و رسمی',
    subtitle: 'ترکیب چوب سدر دودی، چرم نرم و ترنج خنک',
    categoryId: 'men',
    image: perfumeMenWoodImg,
  },
];
