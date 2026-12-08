import type { CategoryId } from './categories';

import heroZarrinOudImg from '../assets/images/hero_zarrin_oud_1796718217620.jpg';
import perfumeWomenFloraImg from '../assets/images/perfume_women_flora_1796718218279.jpg';
import perfumeMenWoodImg from '../assets/images/perfume_men_wood_1796718217716.jpg';
import perfumeUnisexAmberImg from '../assets/images/perfume_unisex_amber_1796718218578.jpg';
import perfumeOilEssenceImg from '../assets/images/perfume_oil_essence_1796718218630.jpg';
import perfumeGiftDiscoveryImg from '../assets/images/perfume_gift_discovery_1796718218832.jpg';
import perfumeCitrusVetiverSvg from '../assets/images/perfume_citrus_vetiver.svg';
import perfumeJasmineSilkSvg from '../assets/images/perfume_jasmine_silk.svg';
import perfumeMuskRollonSvg from '../assets/images/perfume_musk_rollon.svg';
import perfumeDiscoverySetSvg from '../assets/images/perfume_discovery_set.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  styleGroupLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'zarrin-royal-oud',
    title: 'عطر مشترک عطر زرین مدل رویال عود و زعفران (نمونه)',
    englishModel: 'Atre Zarrin Royal Oud Saffron',
    brandName: 'Atre Zarrin',
    categoryId: 'unisex',
    categoryLabel: 'عطر مشترک (یونیسکس)',
    styleGroupLabel: 'طراحی بطری و غلظت',
    image: heroZarrinOudImg,
    gallery: [heroZarrinOudImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'عطر نمونه گرم و مجلسی با ترکیب زعفران، عود طبیعی و کهربا مناسب شب‌های خنک و هدیه‌های خاص.',
    fullDescription:
      'نسخه نمونه رویال عود و زعفران در مجموعه عطر زرین برای نمایش انتخاب حجم و غلظت طراحی شده است. نت آغازین زعفران و هل به‌تدریج جای خود را به عود چوبی، رز شرقی و کهربای گرم می‌دهد تا برای استفاده در مجالس رسمی و مهمانی‌ها انتخابی چشمگیر باشد.',
    variants: [
      {
        id: 'oud-100-gold',
        label: 'بطری طلایی عقیق · ۱۰۰ میلی‌لیتر ادوپرفیوم',
        colorName: 'طلایی عقیق',
        colorHex: '#b47d00',
        optionGroupLabel: 'حجم و غلظت',
        optionValue: '۱۰۰ میلی‌لیتر · ادوپرفیوم',
        price: 3850000,
        originalPrice: 4350000,
        stock: 9,
        image: heroZarrinOudImg,
      },
      {
        id: 'oud-50-gold',
        label: 'بطری طلایی عقیق · ۵۰ میلی‌لیتر ادوپرفیوم',
        colorName: 'طلایی عقیق',
        colorHex: '#b47d00',
        optionGroupLabel: 'حجم و غلظت',
        optionValue: '۵۰ میلی‌لیتر · ادوپرفیوم',
        price: 2290000,
        originalPrice: 2550000,
        stock: 6,
        image: heroZarrinOudImg,
      },
      {
        id: 'oud-200-dark',
        label: 'نسخه کلکسیونی · ۲۰۰ میلی‌لیتر اکستریت',
        colorName: 'شیشه کهربایی تیره',
        colorHex: '#5c3a11',
        optionGroupLabel: 'حجم و غلظت',
        optionValue: '۲۰۰ میلی‌لیتر · اکستریت',
        price: 6900000,
        stock: 0,
        image: heroZarrinOudImg,
      },
    ],
    specs: [
      { label: 'گروه بویایی (نمونه)', value: 'شرقی، چوبی و عودی' },
      { label: 'طبع و فصل مناسب', value: 'گرم و کمی تند · مناسب پاییز و زمستان' },
      { label: 'نت آغازین', value: 'زعفران، هل سبز و جوز هندی' },
      { label: 'نت میانی', value: 'عود آسام، رز دمشقی و چوب سدر' },
      { label: 'نت پایانی', value: 'کهربا، مشک سفید و صمغ لابدانوم' },
      { label: 'کاربرد پیشنهادی', value: 'مجالس رسمی، مهمانی‌های شبانه و هدیه' },
    ],
    faqs: [
      {
        question: 'این عطر بیشتر مناسب چه موقعیتی است؟',
        answer:
          'در اطلاعات نمونه این محصول، رایحه عود و زعفران برای مهمانی‌های رسمی، شب‌های خنک و هدیه دادن به علاقه‌مندان عطرهای گرم پیشنهاد شده است.',
      },
      {
        question: 'تفاوت نسخه ۵۰ و ۱۰۰ میلی‌لیتری در چیست؟',
        answer:
          'فرمولاسیون و رایحه در هر دو حجم یکسان است و تفاوت تنها در حجم شیشه و وضعیت موجودی نمونه است.',
      },
    ],
  },
  {
    id: 'zarrin-rose-velvet',
    title: 'ادوپرفیوم زنانه عطر زرین مدل رز مخملی (نمونه)',
    englishModel: 'Atre Zarrin Velvet Rose EDP',
    brandName: 'Atre Zarrin',
    categoryId: 'women',
    categoryLabel: 'عطر زنانه',
    styleGroupLabel: 'ظاهر بطری و سری',
    image: perfumeWomenFloraImg,
    gallery: [perfumeWomenFloraImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'عطر زنانه لطیف با ترکیب گل رز محمدی، گلابی تازه و وانیل پودری برای استفاده روزانه و مهمانی.',
    fullDescription:
      'رز مخملی با الهام از طراوت گلبرگ‌های رز و شیرینی متعادل وانیل طراحی شده است. این رایحه نمونه هم برای استفاده روزمره در محیط کار و هم برای قرارهای دوستانه و مجالس مناسب است.',
    variants: [
      {
        id: 'rose-100-champagne',
        label: 'بطری رز شامپاینی · ۱۰۰ میلی‌لیتر',
        colorName: 'رز شامپاینی',
        colorHex: '#d49b87',
        optionGroupLabel: 'حجم و غلظت',
        optionValue: '۱۰۰ میلی‌لیتر · ادوپرفیوم',
        price: 2950000,
        originalPrice: 3400000,
        stock: 12,
        image: perfumeWomenFloraImg,
      },
      {
        id: 'rose-50-champagne',
        label: 'بطری رز شامپاینی · ۵۰ میلی‌لیتر',
        colorName: 'رز شامپاینی',
        colorHex: '#d49b87',
        optionGroupLabel: 'حجم و غلظت',
        optionValue: '۵۰ میلی‌لیتر · ادوپرفیوم',
        price: 1780000,
        stock: 7,
        image: perfumeWomenFloraImg,
      },
    ],
    specs: [
      { label: 'گروه بویایی (نمونه)', value: 'گلی و میوه‌ای ملایم' },
      { label: 'طبع و فصل مناسب', value: 'معتدل و لطیف · مناسب چهار فصل' },
      { label: 'نت آغازین', value: 'گلابی تازه، ترنج و فلفل صورتی' },
      { label: 'نت میانی', value: 'رز دمشقی، شکوفه پرتقال و صدتومانی' },
      { label: 'نت پایانی', value: 'وانیل ماداگاسکار، مشک تمیز و چوب کشمیر' },
    ],
    faqs: [
      {
        question: 'آیا رایحه این عطر برای استفاده روزانه سنگین نیست؟',
        answer:
          'بر اساس مشخصات نمونه، نت‌های گلی و میوه‌ای آن طبع معتدلی دارند و برای استفاده روزمره نیز متعادل هستند.',
      },
    ],
  },
  {
    id: 'zarrin-obsidian-cedar',
    title: 'ادکلن مردانه عطر زرین مدل سدر دودی و چرم (نمونه)',
    englishModel: 'Atre Zarrin Smoked Cedar',
    brandName: 'Atre Zarrin',
    categoryId: 'men',
    categoryLabel: 'عطر مردانه',
    styleGroupLabel: 'طراحی بطری',
    image: perfumeMenWoodImg,
    gallery: [perfumeMenWoodImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'ادکلن مردانه رسمی با نت‌های چوب سدر، فلفل سیاه و چرم نرم در شیشه دودی مدرن.',
    fullDescription:
      'سدر دودی و چرم ترکیبی باوقار برای آقایانی است که رایحه‌های چوبی و ادویه‌ای جدی را می‌پسندند. بطری شیشه‌ای دودی با درپوش برنجی مات جلوه‌ای رسمی روی میز آرایش یا هنگام هدیه دادن ایجاد می‌کند.',
    variants: [
      {
        id: 'cedar-100-smoke',
        label: 'شیشه دودی مات · ۱۰۰ میلی‌لیتر',
        colorName: 'دودی و برنجی',
        colorHex: '#2c2925',
        optionGroupLabel: 'حجم و غلظت',
        optionValue: '۱۰۰ میلی‌لیتر · ادوپرفیوم',
        price: 3250000,
        originalPrice: 3680000,
        stock: 10,
        image: perfumeMenWoodImg,
      },
      {
        id: 'cedar-50-smoke',
        label: 'شیشه دودی مات · ۵۰ میلی‌لیتر',
        colorName: 'دودی و برنجی',
        colorHex: '#2c2925',
        optionGroupLabel: 'حجم و غلظت',
        optionValue: '۵۰ میلی‌لیتر · ادوپرفیوم',
        price: 1980000,
        stock: 5,
        image: perfumeMenWoodImg,
      },
    ],
    specs: [
      { label: 'گروه بویایی (نمونه)', value: 'چوبی، ادویه‌ای و چرمی' },
      { label: 'طبع و فصل مناسب', value: 'گرم و تلخ · مناسب پاییز، زمستان و شب' },
      { label: 'نت آغازین', value: 'فلفل سیاه، گریپ‌فروت و هل' },
      { label: 'نت میانی', value: 'چوب سدر اطلسی، اسطوخودوس و بخور' },
      { label: 'نت پایانی', value: 'چرم نرم، نعناع هندی و خس‌خس' },
    ],
    faqs: [
      {
        question: 'آیا برای استایل رسمی و کت‌وشلوار مناسب است؟',
        answer:
          'بله، نت‌های چوبی و چرمی در مشخصات نمونه این عطر برای پوشش رسمی و جلسات عصرانه طراحی شده‌اند.',
      },
    ],
  },
  {
    id: 'zarrin-amber-honey',
    title: 'عطر مشترک عطر زرین مدل کهربا و چوب صندل (نمونه)',
    englishModel: 'Atre Zarrin Golden Amber',
    brandName: 'Atre Zarrin',
    categoryId: 'unisex',
    categoryLabel: 'عطر مشترک (یونیسکس)',
    styleGroupLabel: 'ظاهر بطری',
    image: perfumeUnisexAmberImg,
    gallery: [perfumeUnisexAmberImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'عطر عسلی-کهربایی غنی با درپوش چوب گردو و رایحه دنج وانیل، صندل و دارچین.',
    fullDescription:
      'کهربا و چوب صندل با تمرکز بر تعادل بین شیرینی طبیعی کهربا و آرامش چوب صندل ساخته شده است. مناسب بانوان و آقایانی که رایحه‌های گرم، صمیمی و خاص را ترجیح می‌دهند.',
    variants: [
      {
        id: 'amber-100-walnut',
        label: 'بطری کلاسیک چوبی · ۱۰۰ میلی‌لیتر',
        colorName: 'کهربایی طلایی',
        colorHex: '#d97706',
        optionGroupLabel: 'حجم و غلظت',
        optionValue: '۱۰۰ میلی‌لیتر · اکستریت',
        price: 3480000,
        originalPrice: 3900000,
        stock: 8,
        image: perfumeUnisexAmberImg,
      },
      {
        id: 'amber-50-walnut',
        label: 'بطری کلاسیک چوبی · ۵۰ میلی‌لیتر',
        colorName: 'کهربایی طلایی',
        colorHex: '#d97706',
        optionGroupLabel: 'حجم و غلظت',
        optionValue: '۵۰ میلی‌لیتر · اکستریت',
        price: 2150000,
        stock: 6,
        image: perfumeUnisexAmberImg,
      },
    ],
    specs: [
      { label: 'گروه بویایی (نمونه)', value: 'کهربایی، چوبی و بالزامیک' },
      { label: 'طبع و فصل مناسب', value: 'گرم و شیرین متعادل · پاییز و زمستان' },
      { label: 'نت آغازین', value: 'نارنگی خونی و دارچین سیلان' },
      { label: 'نت میانی', value: 'کهربای طلایی، دانه تونکا و عسل وحشی' },
      { label: 'نت پایانی', value: 'چوب صندل، بنزوئین و وانیل' },
    ],
    faqs: [
      {
        question: 'آیا رایحه آن برای هر دو گروه بانوان و آقایان مناسب است؟',
        answer:
          'بله، این مدل نمونه در دسته عطرهای مشترک (یونیسکس) قرار دارد و تعادل چوب و کهربا در آن برای هر دو سلیقه سازگار است.',
      },
    ],
  },
  {
    id: 'zarrin-attar-khalis',
    title: 'اسانس روغنی خالص عطر زرین مدل عود و مشک عنبر (نمونه)',
    englishModel: 'Atre Zarrin Pure Oil Essence',
    brandName: 'Atre Zarrin',
    categoryId: 'oils',
    categoryLabel: 'اسانس روغنی خالص',
    styleGroupLabel: 'نوع بطری اسانس',
    image: perfumeOilEssenceImg,
    gallery: [perfumeOilEssenceImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'اسانس روغنی غلیظ و بدون الکل با بطری کریستال میل‌دار، مناسب نقاط نبض و ماندگاری طولانی.',
    fullDescription:
      'اسانس‌های روغنی خالص قلب تخصص عطر زرین هستند. این محصول نمونه بدون الکل، با غلظت روغنی بالا در شیشه کریستال با میله شیشه‌ای عرضه می‌شود تا با چند قطره روی مچ دست یا پشت گوش، رایحه‌ای آرام و پیوسته ایجاد کند.',
    variants: [
      {
        id: 'oil-12-crystal',
        label: 'شیشه کریستال میل‌دار · ۱۲ میلی‌لیتر',
        colorName: 'عسل طلایی خالص',
        colorHex: '#ca8a04',
        optionGroupLabel: 'حجم اسانس',
        optionValue: '۱۲ میلی‌لیتر · خالص بدون الکل',
        price: 1450000,
        originalPrice: 1690000,
        stock: 15,
        image: perfumeOilEssenceImg,
      },
      {
        id: 'oil-6-crystal',
        label: 'شیشه کریستال میل‌دار · ۶ میلی‌لیتر',
        colorName: 'عسل طلایی خالص',
        colorHex: '#ca8a04',
        optionGroupLabel: 'حجم اسانس',
        optionValue: '۶ میلی‌لیتر · خالص بدون الکل',
        price: 820000,
        stock: 18,
        image: perfumeOilEssenceImg,
      },
    ],
    specs: [
      { label: 'نوع محصول (نمونه)', value: 'اسانس روغنی خالص (بدون الکل)' },
      { label: 'طبع رایحه', value: 'گرم، عودی و مشک‌دار' },
      { label: 'روش استفاده', value: 'یک تا دو قطره روی نقاط نبض پوست' },
      { label: 'بسته‌بندی', value: 'شیشه کریستال تراش‌خورده با درپوش میل‌دار' },
    ],
    faqs: [
      {
        question: 'اسانس روغنی خالص چه تفاوتی با ادکلن اسپری دارد؟',
        answer:
          'اسانس روغنی بدون الکل است، به پوست نزدیک‌تر می‌ماند و معمولاً با مقدار بسیار کم دوام بالایی روی پوست دارد، در حالی که ادکلن اسپری پخش بوی محیطی سریع‌تری ایجاد می‌کند.',
      },
    ],
  },
  {
    id: 'zarrin-gift-collection',
    title: 'ست هدیه لوکس عطر زرین شامل ادوپرفیوم و ۳ سمپل (نمونه)',
    englishModel: 'Atre Zarrin Signature Gift Box',
    brandName: 'Atre Zarrin',
    categoryId: 'giftsets',
    categoryLabel: 'پک هدیه و سمپل',
    styleGroupLabel: 'انتخاب ترکیب ست',
    image: perfumeGiftDiscoveryImg,
    gallery: [perfumeGiftDiscoveryImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 6,
    shortDescription:
      'جعبه هدیه کتان و طلاکوب شامل یک شیشه ۵۰ میل ادوپرفیوم و ۳ اتومایزر جیبی ۱۰ میل.',
    fullDescription:
      'اگر به دنبال یک هدیه ارزشمند و آماده تقدیم هستید، ست هدیه نمونه عطر زرین با جعبه پارچه‌ای کرم و نوار طلایی، شامل بطری اصلی و سه شیشه همراه کیف است تا در هر موقعیتی بتوانید رایحه دلخواه را همراه داشته باشید.',
    variants: [
      {
        id: 'gift-unisex-set',
        label: 'چیدمان مشترک (عود، کهربا و رز)',
        colorName: 'کرم و طلایی (مشترک)',
        colorHex: '#c5962c',
        optionGroupLabel: 'محتویات ست',
        optionValue: '۱ عدد ۵۰ میل + ۳ عدد ۱۰ میل',
        price: 3650000,
        originalPrice: 4100000,
        stock: 7,
        image: perfumeGiftDiscoveryImg,
      },
      {
        id: 'gift-women-set',
        label: 'چیدمان زنانه (گلی، وانیل و مشک)',
        colorName: 'رزگلد و کرم (زنانه)',
        colorHex: '#d49b87',
        optionGroupLabel: 'محتویات ست',
        optionValue: '۱ عدد ۵۰ میل + ۳ عدد ۱۰ میل',
        price: 3450000,
        stock: 9,
        image: perfumeGiftDiscoveryImg,
      },
      {
        id: 'gift-men-set',
        label: 'چیدمان مردانه (چوبی، ترنج و چرم)',
        colorName: 'برنجی تیره (مردانه)',
        colorHex: '#3f3a34',
        optionGroupLabel: 'محتویات ست',
        optionValue: '۱ عدد ۵۰ میل + ۳ عدد ۱۰ میل',
        price: 3550000,
        stock: 5,
        image: perfumeGiftDiscoveryImg,
      },
    ],
    specs: [
      { label: 'اقلام داخل جعبه (نمونه)', value: '۱ ادوپرفیوم ۵۰ میل + ۳ اتومایزر سفری ۱۰ میل' },
      { label: 'مناسبت پیشنهادی', value: 'هدیه تولد، سالگرد و هدیه‌های رسمی' },
      { label: 'جنس جعبه', value: 'جعبه سخت با روکش کتان و قاب داخلی مخملی' },
    ],
    faqs: [
      {
        question: 'آیا اتومایزرهای ۱۰ میلی‌لیتری داخل ست قابلیت حمل در کیف دارند؟',
        answer:
          'بله، هر سه بطری کوچک طراحی قلمی و سبک دارند و برای حمل روزانه و سفر مناسب هستند.',
      },
    ],
  },
  {
    id: 'zarrin-citrus-breeze',
    title: 'ادکلن مردانه عطر زرین مدل نسیم ترنج و وتیور (نمونه)',
    englishModel: 'Atre Zarrin Bergamot Vetiver',
    brandName: 'Atre Zarrin',
    categoryId: 'men',
    categoryLabel: 'عطر مردانه',
    styleGroupLabel: 'بطری شیشه‌ای',
    image: perfumeCitrusVetiverSvg,
    gallery: [perfumeCitrusVetiverSvg],
    hasVariants: false,
    bestSellerRank: 7,
    shortDescription:
      'ادکلن خنک و باطراوت مردانه با نت‌های ترنج، لیمو ترش، مریم‌گلی و خس‌خس برای استفاده روزمره.',
    fullDescription:
      'نسیم ترنج و وتیور یک انتخاب سبک، تمیز و پرانرژی برای روزهای گرم سال و استفاده روزانه در محل کار یا باشگاه است.',
    variants: [
      {
        id: 'citrus-100-std',
        label: 'نسخه استاندارد · ۱۰۰ میلی‌لیتر',
        colorName: 'آبی شفاف',
        colorHex: '#0284c7',
        optionGroupLabel: 'حجم و غلظت',
        optionValue: '۱۰۰ میلی‌لیتر · ادوپرفیوم',
        price: 2380000,
        originalPrice: 2680000,
        stock: 14,
        image: perfumeCitrusVetiverSvg,
      },
    ],
    specs: [
      { label: 'گروه بویایی (نمونه)', value: 'مرکباتی، معطر و چوبی خنک' },
      { label: 'طبع و فصل مناسب', value: 'خنک و تمیز · بهار و تابستان' },
      { label: 'نت آغازین', value: 'ترنج کالابریا و پوست لیمو' },
      { label: 'نت میانی و پایانی', value: 'مریم‌گلی، خس‌خس (وتیور) و مشک سفید' },
    ],
    faqs: [
      {
        question: 'این مدل برای استفاده روزانه در فصل گرم مناسب است؟',
        answer:
          'بله، ترکیب مرکبات و وتیور در این مدل نمونه حس خنکی و شادابی روزمره ایجاد می‌کند.',
      },
    ],
  },
  {
    id: 'zarrin-jasmine-silk',
    title: 'عطر زنانه عطر زرین مدل یاس سفید و وانیل (نمونه)',
    englishModel: 'Atre Zarrin White Jasmine Silk',
    brandName: 'Atre Zarrin',
    categoryId: 'women',
    categoryLabel: 'عطر زنانه',
    styleGroupLabel: 'طراحی بطری',
    image: perfumeJasmineSilkSvg,
    gallery: [perfumeJasmineSilkSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'عطر زنانه درخشان با رایحه گل یاس رازقی، شکوفه پرتقال و پایه نرم وانیل و مشک.',
    fullDescription:
      'یاس سفید و وانیل رایحه‌ای تمیز، زنانه و دلنشین دارد که از صبح تا شب طراوت ملایم گل‌های سفید را همراه شما نگه می‌دارد.',
    variants: [
      {
        id: 'jasmine-100-std',
        label: 'بطری مدالیون طلایی · ۱۰۰ میلی‌لیتر',
        colorName: 'طلایی روشن',
        colorHex: '#d4af37',
        optionGroupLabel: 'حجم و غلظت',
        optionValue: '۱۰۰ میلی‌لیتر · ادوپرفیوم',
        price: 2650000,
        stock: 11,
        image: perfumeJasmineSilkSvg,
      },
    ],
    specs: [
      { label: 'گروه بویایی (نمونه)', value: 'گل‌های سفید و وانیلی' },
      { label: 'طبع و فصل مناسب', value: 'معتدل و لطیف · تمام فصول' },
      { label: 'نت آغازین', value: 'شکوفه پرتقال و نارنگی شیرین' },
      { label: 'نت میانی و پایانی', value: 'یاس سفید، گل مریم و وانیل ملایم' },
    ],
    faqs: [],
  },
  {
    id: 'zarrin-musk-oil',
    title: 'اسانس روغنی خالص عطر زرین مدل مشک سفید و گلاب (نمونه)',
    englishModel: 'Atre Zarrin White Musk Oil',
    brandName: 'Atre Zarrin',
    categoryId: 'oils',
    categoryLabel: 'اسانس روغنی خالص',
    styleGroupLabel: 'بسته‌بندی',
    image: perfumeMuskRollonSvg,
    gallery: [perfumeMuskRollonSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'اسانس خالص روغنی با رایحه تمیز مشک سفید، گلاب ملایم و چوب کشمیر بدون الکل.',
    fullDescription:
      'انتخابی آرامش‌بخش برای افرادی که عطرهای تمیز، پودری و غیرتهاجمی می‌پسندند و ترجیح می‌دهند از اسانس روغنی بدون الکل استفاده کنند.',
    variants: [
      {
        id: 'musk-12-std',
        label: 'بطری کریستال قلمی · ۱۲ میلی‌لیتر',
        colorName: 'طلایی روشن',
        colorHex: '#eab308',
        optionGroupLabel: 'حجم اسانس',
        optionValue: '۱۲ میلی‌لیتر · بدون الکل',
        price: 980000,
        originalPrice: 1150000,
        stock: 22,
        image: perfumeMuskRollonSvg,
      },
    ],
    specs: [
      { label: 'نوع محصول (نمونه)', value: 'اسانس روغنی خالص (بدون الکل)' },
      { label: 'نت‌های شاخص', value: 'مشک سفید، گلاب کاشان و صندل ملایم' },
      { label: 'حجم بطری', value: '۱۲ میلی‌لیتر' },
    ],
    faqs: [],
  },
  {
    id: 'zarrin-discovery-set',
    title: 'مجموعه تست ۵ عددی رایحه‌های منتخب عطر زرین (نمونه)',
    englishModel: 'Atre Zarrin Discovery Set 5x10ml',
    brandName: 'Atre Zarrin',
    categoryId: 'giftsets',
    categoryLabel: 'پک هدیه و سمپل',
    styleGroupLabel: 'جعبه تست',
    image: perfumeDiscoverySetSvg,
    gallery: [perfumeDiscoverySetSvg],
    hasVariants: false,
    shortDescription:
      'پک ۵ عددی سمپل ۱۰ میلی‌لیتری برای آزمایش رایحه‌های گلی، چوبی، خنک و عودی پیش از خرید بطری کامل.',
    fullDescription:
      'مجموعه تست ۵ عددی این امکان را می‌دهد که پیش از انتخاب شیشه ۱۰۰ میلی‌لیتری یا هنگام سفر، ۵ رایحه پرفروش عطر زرین را روی پوست خود تجربه کنید.',
    variants: [
      {
        id: 'disc-5x10',
        label: 'ست ۵ عددی · هر ویال ۱۰ میلی‌لیتر',
        colorName: 'جعبه مشکی و طلایی',
        colorHex: '#1c1917',
        optionGroupLabel: 'تعداد و حجم',
        optionValue: '۵ ویال × ۱۰ میلی‌لیتر',
        price: 1290000,
        stock: 16,
        image: perfumeDiscoverySetSvg,
      },
    ],
    specs: [
      { label: 'محتویات (نمونه)', value: '۵ عدد سمپل اسپری ۱۰ میلی‌لیتری' },
      { label: 'تنوع رایحه', value: 'شامل عود زعفران، رز مخملی، سدر دودی، کهربا و نسیم ترنج' },
      { label: 'کاربرد', value: 'تست تخصصی رایحه، کیف دستی و هدیه' },
    ],
    faqs: [
      {
        question: 'هر ویال ۱۰ میلی‌لیتری برای چند بار اسپری کافی است؟',
        answer:
          'هر شیشه ۱۰ میلی‌لیتری به‌طور تقریبی حدود ۱۰۰ تا ۱۲۰ پاف اسپری دارد و برای چند هفته تست رایحه کافی است.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
