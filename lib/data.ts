export type Venture = {
  slug: string;
  name: string;
  domain: string;
  url: string;
  /** Persian + English period labels, as written on the résumé. */
  years: { fa: string; en: string };
  /** Sorting key: Jalali start year, newest first. */
  startYear: number;
  desc: { fa: string; en: string };
  role: "founder" | "product";
  roleLabel: { fa: string; en: string };
};

export const ventures: Venture[] = [
  {
    slug: "d-q",
    name: "دیکو",
    domain: "D-Q.shop",
    url: "https://d-q.shop",
    years: { fa: "۱۳۹۹", en: "2020" },
    startYear: 1399,
    desc: {
      fa: "بازیابی و ریبرندینگ نرم‌افزار فرزفود و توسعه در تمام محصولات",
      en: "Recovered and rebranded the FerzFood software, expanding it across all product lines",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس", en: "Founder" },
  },
  {
    slug: "09iran",
    name: "ایران ۰۹",
    domain: "09iran.ir",
    url: "https://09iran.ir",
    years: { fa: "۱۳۹۹", en: "2020" },
    startYear: 1399,
    desc: {
      fa: "پلتفرم فروش آنلاین شارژ",
      en: "Online mobile-top-up marketplace",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس", en: "Founder" },
  },
  {
    slug: "compsms",
    name: "کمپ اسمس",
    domain: "CompSMS.ir",
    url: "https://compsms.ir",
    years: { fa: "۱۳۹۹", en: "2020" },
    startYear: 1399,
    desc: {
      fa: "پلتفرم ارسال خدمات پیامک و کمپین انبوه محصولات",
      en: "Bulk SMS delivery and campaign platform for products",
    },
    role: "product",
    roleLabel: { fa: "مدیر محصول", en: "Product Manager" },
  },
  {
    slug: "asacart",
    name: "اساکارت",
    domain: "Asacart.ir",
    url: "https://asacart.ir",
    years: { fa: "۱۳۹۶", en: "2017" },
    startYear: 1396,
    desc: {
      fa: "پلتفرم دریافت تخفیف آنی از فروشگاه‌های طرف قرارداد",
      en: "Instant-discount platform across partner stores",
    },
    role: "product",
    roleLabel: { fa: "مدیر محصول", en: "Product Manager" },
  },
  {
    slug: "ferzmarket",
    name: "فرزمارکت",
    domain: "Ferzmarket.ir",
    url: "https://ferzmarket.ir",
    years: { fa: "۱۳۹۵", en: "2016" },
    startYear: 1395,
    desc: {
      fa: "راهکار B2B در زنجیره تأمین؛ ارتباط با خرده‌فروش‌ها",
      en: "B2B supply-chain solution connecting brands with retailers",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس", en: "Founder" },
  },
  {
    slug: "ferzfood",
    name: "فرزفود",
    domain: "FerzFood.com",
    url: "https://ferzfood.com",
    years: { fa: "۱۳۹۴–۱۳۹۹", en: "2015–2020" },
    startYear: 1394,
    desc: {
      fa: "نرم‌افزار فروش آنلاین غذا",
      en: "Online food-ordering software",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس و مدیر محصول", en: "Founder & Product Lead" },
  },
  {
    slug: "patoghdl",
    name: "پاتوق دانلود",
    domain: "PatoghDL.com",
    url: "https://patoghdl.com",
    years: { fa: "۱۳۹۱–۱۴۰۲", en: "2012–2023" },
    startYear: 1391,
    desc: {
      fa: "راه‌اندازی و ارائه محتوای دیجیتال",
      en: "Digital content platform, built and run end to end",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس و مدیر محصول", en: "Founder & Product Lead" },
  },
  {
    slug: "ziryab",
    name: "زیریاب",
    domain: "Ziryab",
    url: "#",
    years: { fa: "۱۳۹۰–۱۳۹۵", en: "2011–2016" },
    startYear: 1390,
    desc: {
      fa: "نرم‌افزار جمع‌آوری و مدیریت زیرنویس‌ها از سطح اینترنت",
      en: "Software for aggregating and managing subtitles across the web",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس", en: "Founder" },
  },
  {
    slug: "patoghbux",
    name: "پاتوق باکس",
    domain: "PatoghBux.com",
    url: "https://patoghbux.com",
    years: { fa: "۱۳۸۹–۱۳۹۱", en: "2010–2012" },
    startYear: 1389,
    desc: {
      fa: "پلتفرم تبلیغات مبتنی بر تعامل کاربر",
      en: "User-engagement-based advertising platform",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس و مدیر محصول", en: "Founder & Product Lead" },
  },
  {
    slug: "bia2yes",
    name: "بیاتوییس",
    domain: "Bia2Yes.ir",
    url: "https://bia2yes.ir",
    years: { fa: "۱۳۸۸–۱۳۹۵", en: "2009–2016" },
    startYear: 1388,
    desc: {
      fa: "ارائه محتوای سرگرمی و موسیقی",
      en: "Entertainment and music content platform",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس و مدیر محتوا", en: "Founder & Content Lead" },
  },
];

export type SkillGroup = {
  key: string;
  title: { fa: string; en: string };
  items: { fa: string[]; en: string[] };
};

export const skillGroups: SkillGroup[] = [
  {
    key: "strategy",
    title: { fa: "مدیریت استراتژیک کسب‌وکار", en: "Strategic business management" },
    items: {
      fa: [
        "تدوین برنامه‌های پنج‌ساله کسب‌وکار",
        "تحلیل شکاف بازار",
        "مدیریت ریسک و خروج استراتژیک",
        "مدیریت مدل‌های درآمدی",
      ],
      en: [
        "Five-year business planning",
        "Market-gap analysis",
        "Risk management & strategic exit",
        "Revenue-model management",
      ],
    },
  },
  {
    key: "operations",
    title: { fa: "عملیات و مدیریت اجرایی", en: "Operations & execution" },
    items: {
      fa: [
        "مدیریت تیم‌های اجرایی",
        "تدوین فرآیندهای عملیاتی استارتاپ",
        "مدیریت تولید محتوا",
        "مدیریت زنجیره ارزش",
      ],
      en: [
        "Leading delivery teams",
        "Startup operating processes",
        "Content production management",
        "Value-chain management",
      ],
    },
  },
  {
    key: "product",
    title: { fa: "فنی و طراحی محصول", en: "Technical & product design" },
    items: {
      fa: [
        "طراحی وایرفریم اولیه اپلیکیشن",
        "مدیریت توسعه وب‌سایت",
        "ابزارهای تحلیل داده و اتوماسیون",
      ],
      en: [
        "First-draft app wireframing",
        "Website development management",
        "Data-analysis and automation tools",
      ],
    },
  },
];

export const contact = {
  phoneDisplay: { fa: "۰۹۳۵ ۸۴۲ ۴۴۰۲", en: "+98 935 842 4402" },
  phoneHref: "tel:+989358424402",
  email: "Yahyapour128@gmail.com",
  emailHref: "mailto:Yahyapour128@gmail.com",
};

/** Monogram used wherever a photo is not available. */
export const monogram = { initials: { fa: "ح‌ی", en: "HY" } };
