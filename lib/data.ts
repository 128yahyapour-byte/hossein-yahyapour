export type Venture = {
  slug: string;
  /** Persian brand name (fa) and Latin brand name (en). */
  name: string;
  nameEn: string;
  /** Internet address, shown as plain text (no links, per owner's request). */
  domain?: string;
  /** Jalali period label, as on the résumé. */
  years: { fa: string; en: string };
  /** Sorting key: Jalali start year, newest first. */
  startYear: number;
  /** Headline metric, e.g. user counts. */
  metrics: { fa: string; en: string };
  desc: { fa: string; en: string };
  /** Full narrative shown on demand ("click for details"). */
  story: { fa: string; en: string };
  role: "founder" | "product";
  roleLabel: { fa: string; en: string };
};

export const ventures: Venture[] = [
  {
    slug: "d-q",
    name: "دیکو",
    nameEn: "D-Q",
    domain: "D-Q.shop",
    years: { fa: "۱۳۹۹", en: "2020" },
    startYear: 1399,
    metrics: { fa: "بازیابی و ریبرند کامل محصول", en: "Full product recovery & rebrand" },
    desc: {
      fa: "ریبرندینگ و بازیابی نرم‌افزار فرزفود و توسعه در تمام محصولات",
      en: "Recovered and rebranded the FerzFood software, expanding it across all product lines",
    },
    story: {
      fa: "پس از توقف فعالیت فرزفود، محصول با هویت تازه احیا شد: ریبرندینگ کامل، بازطراحی زیرساخت و آماده‌سازی برای توسعه‌ی تمامی محصولات.",
      en: "Following the wind-down of FerzFood, the product was revived under a new identity: a complete rebrand, redesigned infrastructure and readiness to expand across all products.",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس", en: "Founder" },
  },
  {
    slug: "asacart",
    name: "اساکارت",
    nameEn: "Asacart",
    domain: "Asacart.ir",
    years: { fa: "۱۳۹۶", en: "2017" },
    startYear: 1396,
    metrics: { fa: "تخفیف لحظه‌ای خرید", en: "Real-time purchase discounts" },
    desc: {
      fa: "پلتفرم دریافت تخفیف آنی از فروشگاه‌های طرف قرارداد",
      en: "Instant-discount platform across partner stores",
    },
    story: {
      fa: "اساکارت از پنل‌های پیامک اردوگاه پیامک به‌صورت یکپارچه بهره می‌برد و امکان دریافت تخفیف لحظه‌ای خرید را برای مشتریان فروشگاه‌های طرف قرارداد فراهم می‌کرد.",
      en: "Asacart operated on the CampSMS bulk-SMS panel, enabling real-time purchase discounts for customers of partner stores.",
    },
    role: "product",
    roleLabel: { fa: "مدیر محصول", en: "Product Manager" },
  },
  {
    slug: "ferzmarket",
    name: "فرزمارکت",
    nameEn: "FerzMarket",
    domain: "Ferzmarket.com",
    years: { fa: "۱۳۹۵", en: "2016" },
    startYear: 1395,
    metrics: { fa: "تحقیقات میدانی + نسخه اولیه", en: "Field research + MVP" },
    desc: {
      fa: "سامانه فروش محصولات از مراکز پخش به سوپرمارکت‌ها (B2B)",
      en: "B2B system moving goods from distribution centers to supermarkets",
    },
    story: {
      fa: "برای پروژه فرزمارکت، تمامی مراحل تحقیقات میدانی، تحلیل داده، توافق با شرکت‌های پخش و تدوین پلن اجرایی به‌انجام رسید و نسخه اولیه نرم‌افزار نیز طراحی گردید. به‌دلیل نبود نقدینگی، این طرح در حال حاضر متوقف است اما برای اجرا آمادگی کامل دارد.",
      en: "For Ferzmarket, all stages were completed: field research, data analysis, agreements with distribution companies and an execution plan, alongside a working MVP. Owing to liquidity constraints the project is currently paused, yet fully ready to launch.",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس", en: "Founder" },
  },
  {
    slug: "ferzfood",
    name: "فرزفود",
    nameEn: "FerzFood",
    domain: "FerzFooD.com",
    years: { fa: "۱۳۹۴–۱۳۹۹", en: "2015–2020" },
    startYear: 1394,
    metrics: { fa: "۱۲ هزار+ کاربر", en: "12K+ users" },
    desc: {
      fa: "سامانه فروش آنلاین غذا در مشهد و کاشمر، با نمایندگی در سه شهر دیگر",
      en: "Online food-ordering platform for Mashhad and Kashmar, franchised to three more cities",
    },
    story: {
      fa: "سامانه فرزفود در قالب شرکت تراشه‌پردازان آسمان (شماره ثبت ۵۷۲۰۴) با مدیریت بنده در شهرهای مشهد و کاشمر آغاز به کار کرد و به شهرهای قشم، بجنورد و یزد نیز نمایندگی ارائه شد. در آغاز فعالیت، رقیب مستقیمی در مشهد وجود نداشت؛ اما با ورود سامانه‌های بزرگ (زودفود، چیلیوری و ریحون) و محدودیت نقدینگی، دفتر مشهد جمع‌آوری و نیروها تعدیل شدند. سامانه همچنان توسط نمایندگان در حال استفاده است.",
      en: "FerzFood launched under Trisheh Pardazan Aseman Co. (reg. no. 57204) under my management, operating in Mashhad and Kashmar with franchises in Qeshm, Bojnord and Yazd. At launch it had no direct competitor in Mashhad; as larger platforms (ZoodFood, Chilivery, Reyhoon) entered and liquidity tightened, the Mashhad office was closed and staff downsized. The platform remains in use by franchisees.",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس و مدیر محصول", en: "Founder & Product Lead" },
  },
  {
    slug: "campsms",
    name: "اردوگاه پیامک",
    nameEn: "CampSMS",
    domain: "Campsms.com",
    years: { fa: "۱۳۹۳", en: "2014" },
    startYear: 1393,
    metrics: { fa: "۵۰ کاربر پنل", en: "50 panel users" },
    desc: {
      fa: "نمایندگی پنل ارسال پیامک انبوه (شرکت فراداده)",
      en: "Bulk-SMS panel franchise (Faradade Co.)",
    },
    story: {
      fa: "در سال ۱۳۹۲ و در جریان نمایشگاه تهران، نمایندگی پنل ارسال پیامک انبوه شرکت فراداده به بنده اعطا شد و طی دو سال در حوزه فروش این پنل فعال بودم. سپس به‌دلیل عدم تمایل به ارائه پشتیبانی حضوری، فروش مستقل متوقف و تمامی کاربران به شرکت مادر منتقل شدند. نمایندگی برای کسب‌وکارهای شخصی تمدید شده و وب‌سایت اساکارت نیز از همین پنل‌ها بهره می‌برد.",
      en: "In 2013, at the Tehran exhibition, I was granted the bulk-SMS panel franchise of Faradade Co. and worked in sales for two years. Independent sales then ceased and all users were transferred to the parent company. The franchise remains renewed for my own businesses, and Asacart also runs on these same panels.",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس", en: "Founder" },
  },
  {
    slug: "ziryab",
    name: "زیریاب",
    nameEn: "Ziryab",
    years: { fa: "۱۳۹۱–۱۳۹۵", en: "2012–2016" },
    startYear: 1391,
    metrics: { fa: "۵۰ هزار+ کاربر", en: "50K+ users" },
    desc: {
      fa: "نرم‌افزار جمع‌آوری و مدیریت زیرنویس‌های فارسی (ویندوز و اندروید)",
      en: "Windows & Android app aggregating Persian subtitles across the web",
    },
    story: {
      fa: "نرم‌افزار زیریاب (نسخه‌ی ویندوز و اندروید) برای تکمیل امکانات وب‌سایت‌های مرتبط طراحی شد. چندین ربات قدرتمند، تمامی زیرنویس‌های فارسی موجود در سطح اینترنت را جمع‌آوری و روی سرور ذخیره می‌کردند تا کاربر با چند کلیک به زیرنویس موردنظر دسترسی یابد. در حال حاضر پشتیبانی این نرم‌افزار بر عهده یکی از همکاران است و کاربران به‌صورت داوطلبانه هزینه نگهداری آن را تأمین می‌کنند.",
      en: "Ziryab (Windows and Android editions) was designed to complete the content sites' toolset. Several powerful bots aggregated all Persian subtitles available on the web and stored them on a dedicated server, letting users reach their subtitle within a few clicks. Maintenance is currently handled by a collaborator, with users voluntarily funding its upkeep.",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس", en: "Founder" },
  },
  {
    slug: "09iran",
    name: "ایران ۰۹",
    nameEn: "09 Iran",
    domain: "09iran.ir",
    years: { fa: "۱۳۹۰–۱۳۹۲", en: "2011–2013" },
    startYear: 1390,
    metrics: { fa: "۲۰۰۰ شارژ در ماه", en: "2K top-ups/month" },
    desc: {
      fa: "فروش آنلاین کد شارژ اپراتورهای تلفن همراه",
      en: "Online top-up codes for mobile operators",
    },
    story: {
      fa: "این وب‌سایت صرفاً با هدف تکمیل و گسترش سبد خدمات سایر وب‌سایت‌ها راه‌اندازی شد. با توجه به استقبال محدود و سودآوری پایین، پس از دو سال فعالیت، تصمیم به جمع‌آوری آن گرفته شد.",
      en: "This site was launched solely to extend the service portfolio of the other websites. Given limited uptake and low profitability, it was deliberately wound down after two years.",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس", en: "Founder" },
  },
  {
    slug: "patoghbux",
    name: "پاتوق باکس",
    nameEn: "PatoghBux",
    domain: "Patoghbux.com",
    years: { fa: "۱۳۹۰–۱۳۹۱", en: "2011–2012" },
    startYear: 1390,
    metrics: { fa: "۴ هزار کاربر فعال", en: "4K active users" },
    desc: {
      fa: "پلتفرم افزایش ترافیک وب‌سایت‌ها با مدل درآمد اشتراکی",
      en: "Traffic-boost platform with a shared-revenue model",
    },
    story: {
      fa: "پاتوق باکس با تضمین افزایش بازدید وب‌سایت‌ها، هزینه دریافت می‌کرد و ۷۰ درصد از مبلغ دریافتی را میان کاربران کلیک‌کننده بر روی آگهی‌ها تقسیم می‌کرد. این مدل از سودآوری قابل توجهی برخوردار بود تا آن‌که در پی قانون‌گذاری جدید ستاد ساماندهی، این نوع کسب‌وکار غیرمجاز اعلام و وب‌سایت جمع‌آوری شد.",
      en: "PatoghBux charged websites for guaranteed traffic and redistributed 70% of the collected amount to users clicking the ads. The model was considerably profitable until new regulations by the national content-oversight body outlawed it and the site was shut down.",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس و مدیر محصول", en: "Founder & Product Lead" },
  },
  {
    slug: "vpn",
    name: "سرویس VIP",
    nameEn: "VIP Service",
    years: { fa: "۱۳۸۸–۱۳۹۱", en: "2009–2012" },
    startYear: 1388,
    metrics: { fa: "۲ هزار+ مشتری در ماه", en: "2K+ customers/month" },
    desc: {
      fa: "فروش آنلاین اکانت‌های VPN با پرداخت و تحویل خودکار",
      en: "Online VPN sales with automatic payment and delivery",
    },
    story: {
      fa: "این سرویس به‌صورت تجربی آغاز شد و در ادامه به کسب‌وکاری کاملاً جدی تبدیل گردید. نکته‌ی قابل توجه آن بود که این وب‌سایت جزو نخستین نمونه‌های ایرانی بود که هزینه را به‌صورت آنلاین دریافت و اکانت تولیدشده را به‌طور خودکار به مشتری تحویل می‌داد. فعالیت این کسب‌وکار در سال ۱۳۹۱ و پس از مستندسازی کامل، جمع‌آوری شد.",
      en: "The service began as an experiment and developed into a fully serious business. Notably, it was among the first Iranian websites to accept online payment and deliver generated accounts to customers automatically. The operation was wound down in 2012, after complete documentation.",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس", en: "Founder" },
  },
  {
    slug: "patoghdl",
    name: "پاتوق دانلود",
    nameEn: "Patogh-DL",
    domain: "Patogh-DL.com",
    years: { fa: "۱۳۸۸–۱۳۹۳", en: "2009–2014" },
    startYear: 1388,
    metrics: {
      fa: "۳۰۰ هزار کاربر ثبت‌شده · ۱۰ هزار کاربر وفادار",
      en: "300K registered · 10K loyal users",
    },
    desc: {
      fa: "از پر مخاطب‌ترین مراجع دانلود فایل‌های سمعی و بصری، با اشتراک ماهانه",
      en: "One of the era's most-visited download destinations, run on monthly subscriptions",
    },
    story: {
      fa: "پاتوق دانلود در بازه‌ای کوتاه به یکی از شناخته‌شده‌ترین و پر مخاطب‌ترین وب‌سایت‌های دانلود کشور تبدیل شد. ساختار این کسب‌وکار شامل اشتراک ماهانه، تیمی هفت‌نفره در حوزه‌های برنامه‌نویسی، تولید محتوا و طراحی، زیرساخت سروری با ظرفیت ۶۰ ترابایت به‌همراه سرور بکاپ مجزا و بیش از ۳۰۰ دامنه بود. در سال ۱۳۹۳ و هم‌زمان با صدور دستور جمع‌آوری از سوی پلیس فتا، موفق شدم این کسب‌وکار را به فروش برسانم و با یک خروج استراتژیک از آن خارج شوم.",
      en: "Within a short period, Patogh-DL became one of the most recognized and visited download destinations in the country. The business ran on monthly subscriptions with a seven-person team across development, content and design, 60-terabyte server infrastructure with dedicated backups, and more than 300 domains. In 2014 — concurrently with a takedown order from the cyber-police — I succeeded in selling the business and exiting through a strategic divestiture.",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس و مدیر محصول", en: "Founder & Product Lead" },
  },
  {
    slug: "bia2yes",
    name: "بیاتویس",
    nameEn: "Bia2Yes",
    domain: "Bia2Yes.ir",
    years: { fa: "۱۳۸۷–۱۳۸۹", en: "2008–2010" },
    startYear: 1387,
    metrics: { fa: "۵ هزار+ کاربر فعال", en: "5K+ active users" },
    desc: {
      fa: "اشتراک‌گذاری کلیپ، موزیک و نرم‌افزار برای گوشی‌های تازه‌وارد هوشمند",
      en: "Sharing clips, music and apps for the first smartphone generation",
    },
    story: {
      fa: "هم‌زمان با ورود نخستین گوشی‌های هوشمند به بازار، تقاضای بالایی برای دسترسی به کلیپ، موسیقی و نرم‌افزار وجود داشت؛ بیاتویس دقیقاً برای پاسخ به همین نیاز راه‌اندازی شد. این نخستین تجربه‌ی کارآفرینی بنده بود و اگرچه ماهیتی تفریحی داشت، از محل تبلیغات درآمد قابل توجهی ایجاد کرد و پس از دو سال فعالیت، واگذار شد.",
      en: "As the first smartphones entered the market, demand for clips, music and apps was exceptionally high; Bia2Yes was launched to address precisely that need. It was my first entrepreneurial experience — recreational in nature, yet it generated considerable advertising revenue and was handed over after two years.",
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
    title: { fa: "استراتژی و بازار", en: "Strategy & market" },
    items: {
      fa: [
        "شناسایی، ارزیابی و اولویت‌بندی بازارهای بالقوه در بستر اینترنت",
        "تبدیل تهدیدهای محیط کسب‌وکار به فرصت‌های رقابتی",
        "طراحی مدل‌های درآمدی و تحلیل شکاف بازار",
        "مدیریت ریسک و برنامه‌ریزی خروج استراتژیک",
      ],
      en: [
        "Identifying, assessing & prioritizing latent online markets",
        "Converting market threats into competitive opportunities",
        "Revenue-model design & market-gap analysis",
        "Risk management & strategic exit planning",
      ],
    },
  },
  {
    key: "operations",
    title: { fa: "اجرا و تیم", en: "Operations & team" },
    items: {
      fa: [
        "طراحی، مستندسازی و استقرار فرآیندهای اجرایی استارتاپ",
        "هدایت چرخه‌ی ایده از مفهوم‌سازی تا عرضه به بازار",
        "ساخت، رهبری و مدیریت تیم‌های اجرایی",
        "هدایت تولید محتوا و مدیریت زنجیره ارزش",
      ],
      en: [
        "Designing, documenting & deploying startup processes",
        "Driving ideas from concept to market launch",
        "Building, leading & managing delivery teams",
        "Directing content production & value-chain management",
      ],
    },
  },
  {
    key: "product",
    title: { fa: "محصول و دیجیتال", en: "Product & digital" },
    items: {
      fa: [
        "طراحی وایرفریم و نسخه اولیه رابط کاربری",
        "مدیریت چرخه توسعه وب‌سایت",
        "طراحی راهبرد حضور در رسانه‌های اجتماعی",
        "به‌کارگیری ابزارهای تحلیل داده و اتوماسیون",
      ],
      en: [
        "Wireframing & first-draft UI design",
        "Managing the website development lifecycle",
        "Social-media presence strategy",
        "Data-analysis & automation tooling",
      ],
    },
  },
];

export const contact = {
  phoneDisplay: { fa: "۰۹۳۵ ۸۴۲ ۴۴۰۲", en: "+98 935 842 4402" },
  phoneHref: "tel:+989358424402",
  email: "Yahyapour128@gmail.com",
  emailHref: "mailto:Yahyapour128@gmail.com",
  telegramHandle: "Yahyapour128",
  telegramHref: "https://t.me/Yahyapour128",
  instagramHandle: "128yahyapour",
  instagramHref: "https://instagram.com/128yahyapour",
};

/** Personal facts for the About page. */
export const personal = {
  born: { fa: "متولد ۱۳۶۷ — کاشمر", en: "Born 1988 — Kashmar" },
  based: { fa: "ساکن مشهد", en: "Based in Mashhad" },
};

/** Monogram used wherever a photo is not available. */
export const monogram = { initials: { fa: "ح‌ی", en: "HY" } };
