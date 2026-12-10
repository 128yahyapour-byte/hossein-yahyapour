export type Venture = {
  slug: string;
  name: string;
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
    domain: "D-Q.shop",
    years: { fa: "۱۳۹۹", en: "2020" },
    startYear: 1399,
    metrics: { fa: "بازیابی و ریبرند کامل محصول", en: "Full product recovery & rebrand" },
    desc: {
      fa: "ریبرندینگ و بازیابی نرم‌افزار فرزفود و توسعه در تمام محصولات",
      en: "Recovered and rebranded the FerzFood software, expanding it across all product lines",
    },
    story: {
      fa: "پس از توقف فرزفود، محصول با هویت تازه بازیابی شد: ریبرندینگ کامل، بازطراحی زیرساخت و آماده‌سازی برای توسعه‌ی همه‌ی محصولات.",
      en: "After FerzFood wound down, the product was recovered under a fresh identity: a full rebrand, rebuilt infrastructure and preparation to expand across all products.",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس", en: "Founder" },
  },
  {
    slug: "asacart",
    name: "اساکارت",
    domain: "Asacart.ir",
    years: { fa: "۱۳۹۶", en: "2017" },
    startYear: 1396,
    metrics: { fa: "تخفیف لحظه‌ای خرید", en: "Real-time purchase discounts" },
    desc: {
      fa: "پلتفرم دریافت تخفیف آنی از فروشگاه‌های طرف قرارداد",
      en: "Instant-discount platform across partner stores",
    },
    story: {
      fa: "اساکارت از پنل‌های پیامک اردوگاه پیامک به‌صورت یکپارچه استفاده می‌کرد و تخفیف لحظه‌ای خرید را به مشتریان فروشگاه‌های طرف قرارداد می‌رساند.",
      en: "Asacart ran on the CampSMS bulk-SMS panel and delivered instant purchase discounts to customers of partner stores.",
    },
    role: "product",
    roleLabel: { fa: "مدیر محصول", en: "Product Manager" },
  },
  {
    slug: "ferzmarket",
    name: "فرزمارکت",
    domain: "Ferzmarket.com",
    years: { fa: "۱۳۹۵", en: "2016" },
    startYear: 1395,
    metrics: { fa: "تحقیقات میدانی + نسخه اولیه", en: "Field research + MVP" },
    desc: {
      fa: "سامانه فروش محصولات از مراکز پخش به سوپرمارکت‌ها (B2B)",
      en: "B2B system moving goods from distribution centers to supermarkets",
    },
    story: {
      fa: "برای فرزمارکت تحقیقات میدانی کامل، تحلیل داده، توافق با شرکت‌های پخش و پلن اجرایی تهیه شد و نسخه اولیه نرم‌افزار طراحی گردید. به‌دلیل نبود نقدینگی فعلاً متوقف مانده و برای اجرا آماده است.",
      en: "Ferzmarket included complete field research, data analysis, agreements with distribution companies, an execution plan and a working MVP. It is currently paused for lack of liquidity and ready to launch.",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس", en: "Founder" },
  },
  {
    slug: "ferzfood",
    name: "فرزفود",
    domain: "FerzFooD.com",
    years: { fa: "۱۳۹۴–۱۳۹۹", en: "2015–2020" },
    startYear: 1394,
    metrics: { fa: "۱۲ هزار+ کاربر", en: "12K+ users" },
    desc: {
      fa: "سامانه فروش آنلاین غذا در مشهد و کاشمر، با نمایندگی در سه شهر دیگر",
      en: "Online food-ordering platform for Mashhad and Kashmar, franchised to three more cities",
    },
    story: {
      fa: "فرزفود در قالب شرکت تراشه‌پردازان آسمان (شماره ثبت ۵۷۲۰۴) با مدیریت بنده آغاز شد و در مشهد و کاشمر فعال بود؛ به قشم، بجنورد و یزد هم نمایندگی ارائه شد. در آغاز هیچ رقیب مستقیمی در مشهد نداشتیم، اما با ورود بازیگران بزرگ (زودفود، چیلیوری، ریحون) و محدودیت نقدینگی، دفتر مشهد جمع و نیروها تعدیل شد؛ سامانه همچنان توسط نمایندگان استفاده می‌شود.",
      en: "FerzFood launched under Trisheh Pardazan Aseman Co. (reg. no. 57204) under my management, operating in Mashhad and Kashmar with franchises in Qeshm, Bojnord and Yazd. It had no direct competitor in Mashhad at launch; when bigger players (ZoodFood, Chilivery, Reyhoon) entered and liquidity tightened, the Mashhad office closed and staff were downsized — the platform is still used by franchisees.",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس و مدیر محصول", en: "Founder & Product Lead" },
  },
  {
    slug: "campsms",
    name: "اردوگاه پیامک",
    domain: "Campsms.com",
    years: { fa: "۱۳۹۳", en: "2014" },
    startYear: 1393,
    metrics: { fa: "۵۰ کاربر پنل", en: "50 panel users" },
    desc: {
      fa: "نمایندگی پنل ارسال پیامک انبوه (شرکت فراداده)",
      en: "Bulk-SMS panel franchise (Faradade Co.)",
    },
    story: {
      fa: "در نمایشگاه تهران ۱۳۹۲ نمایندگی پنل پیامک انبوه شرکت فراداده را دریافت کردم و دو سال در فروش فعال بودم. سپس فروش مستقل متوقف و تمام کاربران به خود شرکت منتقل شد؛ نمایندگی برای کسب‌وکارهای شخصی تمدید شده و اساکارت نیز از همین پنل‌ها استفاده می‌کند.",
      en: "At the 2013 Tehran exhibition I took the bulk-SMS panel franchise of Faradade Co. and sold actively for two years. Independent sales then stopped and all users moved to the company; the franchise remains renewed for my own businesses, and Asacart runs on these same panels.",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس", en: "Founder" },
  },
  {
    slug: "ziryab",
    name: "زیریاب",
    years: { fa: "۱۳۹۱–۱۳۹۵", en: "2012–2016" },
    startYear: 1391,
    metrics: { fa: "۵۰ هزار+ کاربر", en: "50K+ users" },
    desc: {
      fa: "نرم‌افزار جمع‌آوری و مدیریت زیرنویس‌های فارسی (ویندوز و اندروید)",
      en: "Windows & Android app aggregating Persian subtitles across the web",
    },
    story: {
      fa: "زیریاب برای تکمیل امکانات وب‌سایت‌های محتوا طراحی شد: چند ربات قدرتمند تمام زیرنویس‌های فارسی اینترنت را جمع‌آوری و روی سرور ذخیره می‌کردند تا کاربر با چند کلیک به زیرنویس موردنظر برسد. امروز توسط یکی از همکاران پشتیبانی می‌شود و کاربران داوطلبانه هزینه‌ی نگهداری را می‌پردازند.",
      en: "Ziryab completed the content sites' toolset: powerful bots aggregated every Persian subtitle on the web into one server so users could reach theirs in a few clicks. It is now maintained by a collaborator, with users voluntarily funding its upkeep.",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس", en: "Founder" },
  },
  {
    slug: "09iran",
    name: "ایران ۰۹",
    domain: "09iran.ir",
    years: { fa: "۱۳۹۰–۱۳۹۲", en: "2011–2013" },
    startYear: 1390,
    metrics: { fa: "۲۰۰۰ شارژ در ماه", en: "2K top-ups/month" },
    desc: {
      fa: "فروش آنلاین کد شارژ اپراتورهای تلفن همراه",
      en: "Online top-up codes for mobile operators",
    },
    story: {
      fa: "ایران ۰۹ صرفاً برای تکمیل و ارائه خدمات بیشتر در دیگر وب‌سایت‌ها ساخته شد؛ به‌دلیل استقبال پایین و سودآوری بسیار کم، پس از دو سال آگاهانه جمع‌آوری شد.",
      en: "Iran 09 existed purely to extend the other sites' services; with weak uptake and thin margins it was deliberately wound down after two years.",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس", en: "Founder" },
  },
  {
    slug: "patoghbux",
    name: "پاتوق باکس",
    domain: "Patoghbux.com",
    years: { fa: "۱۳۹۰–۱۳۹۱", en: "2011–2012" },
    startYear: 1390,
    metrics: { fa: "۴ هزار کاربر فعال", en: "4K active users" },
    desc: {
      fa: "پلتفرم افزایش ترافیک وب‌سایت‌ها با مدل درآمد اشتراکی",
      en: "Traffic-boost platform with a shared-revenue model",
    },
    story: {
      fa: "پاتوق باکس با تضمین افزایش بازدید، هزینه دریافت می‌کرد و ۷۰٪ مبلغ را میان کاربرانی که روی آگهی‌ها کلیک می‌کردند تقسیم می‌کرد. سودآوری چشمگیری داشت تا آن‌که با قانون‌گذاری جدید ستاد ساماندهی، این مدل ممنوع و سایت جمع‌آوری شد.",
      en: "PatoghBux charged sites for guaranteed traffic and paid 70% of it back to users clicking the ads. It was highly profitable until new regulations by the national content-oversight body outlawed the model and the site was shut down.",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس و مدیر محصول", en: "Founder & Product Lead" },
  },
  {
    slug: "vpn",
    name: "سرویس VIP",
    years: { fa: "۱۳۸۸–۱۳۹۱", en: "2009–2012" },
    startYear: 1388,
    metrics: { fa: "۲ هزار+ مشتری در ماه", en: "2K+ customers/month" },
    desc: {
      fa: "فروش آنلاین اکانت‌های VPN با پرداخت و تحویل خودکار",
      en: "Online VPN sales with automatic payment and delivery",
    },
    story: {
      fa: "از یک راه‌اندازی اتفاقی شروع شد و به کسب‌وکاری کاملاً جدی تبدیل شد. نکته‌ی مهم: جزو نخستین سایت‌هایی بود که هزینه را آنلاین دریافت و اکانت تولیدشده را به‌صورت خودکار به مشتری تحویل می‌داد. در سال ۱۳۹۱ و پس از مستندسازی، فعالیت جمع‌آوری شد.",
      en: "It started almost by accident and turned into a fully serious business — among the first Iranian sites to take online payment and deliver generated accounts automatically. In 2012, after documentation was compiled, the operation was wound down.",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس", en: "Founder" },
  },
  {
    slug: "patoghdl",
    name: "پاتوق دانلود",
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
      fa: "پاتوق دانلود به‌سرعت مطرح شد و به یکی از پر مخاطب‌ترین سایت‌های دانلود تبدیل شد: اشتراک ماهانه، تیم هفت‌نفره برای برنامه‌نویسی، تولید محتوا و طراحی، سرورهای ۶۰ ترابایتی با بکاپ مجزا و بیش از ۳۰۰ دامنه. در سال ۱۳۹۳ — هم‌زمان با دستور جمع‌آوری فتا — موفق شدم کسب‌وکار را بفروشم و با خروج استراتژیک از آن خارج شوم.",
      en: "Patogh-DL rose fast to become one of the most-visited download sites: monthly subscriptions, a seven-person team across development, content and design, 60-terabyte servers with separate backups and 300+ domains. In 2014 — just as the cyber-police ordered it collected — I sold the business and exited strategically.",
    },
    role: "founder",
    roleLabel: { fa: "مؤسس و مدیر محصول", en: "Founder & Product Lead" },
  },
  {
    slug: "bia2yes",
    name: "بیاتویس",
    domain: "Bia2Yes.ir",
    years: { fa: "۱۳۸۷–۱۳۸۹", en: "2008–2010" },
    startYear: 1387,
    metrics: { fa: "۵ هزار+ کاربر فعال", en: "5K+ active users" },
    desc: {
      fa: "اشتراک‌گذاری کلیپ، موزیک و نرم‌افزار برای گوشی‌های تازه‌وارد هوشمند",
      en: "Sharing clips, music and apps for the first smartphone generation",
    },
    story: {
      fa: "زمانی که گوشی‌های هوشمند تازه وارد بازار شده بودند، کلیپ، موزیک و نرم‌افزار داغ‌ترین نیاز جامعه بود؛ بیاتویس با هدف همین نیاز ساخته شد. نخستین تجربه‌ی من بود و بیشتر جنبه تفریح داشت، اما درآمد قابل توجهی از تبلیغات ساخت و پس از دو سال فعالیت واگذار شد.",
      en: "As smartphones first hit the market, clips, music and apps were the hottest need; Bia2Yes was built for exactly that. It was my first venture and mostly recreational, yet it earned considerable ad revenue and was handed over after two years.",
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
        "شناسایی بازارهای بالقوه در اینترنت",
        "ایده‌پردازی برای تبدیل تهدیدها به فرصت",
        "تحلیل شکاف بازار و مدل درآمدی",
        "مدیریت ریسک و خروج استراتژیک",
      ],
      en: [
        "Spotting latent internet markets",
        "Turning threats into opportunities",
        "Market-gap analysis & revenue models",
        "Risk management & strategic exit",
      ],
    },
  },
  {
    key: "operations",
    title: { fa: "اجرا و تیم", en: "Operations & team" },
    items: {
      fa: [
        "گردآوری فرآیندهای اجرایی استارتاپ",
        "مدیریت نحوه‌ی اجرا و به‌کارگیری ایده‌ها",
        "مدیریت تیم اجرایی",
        "مدیریت تولید محتوا و زنجیره ارزش",
      ],
      en: [
        "Building startup operating processes",
        "Directing execution across ideas",
        "Leading delivery teams",
        "Content production & value chain",
      ],
    },
  },
  {
    key: "product",
    title: { fa: "محصول و دیجیتال", en: "Product & digital" },
    items: {
      fa: [
        "طراحی نسخه اولیه رابط کاربری (وایرفریم)",
        "مدیریت توسعه وب‌سایت",
        "استفاده‌ی هدفمند از رسانه‌های اجتماعی برای ایده‌ها",
        "ابزارهای تحلیل داده و اتوماسیون",
      ],
      en: [
        "First-draft UI / wireframing",
        "Website development management",
        "Social media strategy for ideas",
        "Data-analysis & automation tools",
      ],
    },
  },
];

export const contact = {
  phoneDisplay: { fa: "۰۹۳۵ ۸۴۲ ۴۴۰۲", en: "+98 935 842 4402" },
  phoneHref: "tel:+989358424402",
  email: "Ferzfood@gmail.com",
  emailHref: "mailto:Ferzfood@gmail.com",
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
