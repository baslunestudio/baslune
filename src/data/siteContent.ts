export type SiteLanguage = 'ku' | 'en' | 'ar';
export type SiteTheme = 'dark' | 'light';

export const DEFAULT_LANGUAGE: SiteLanguage = 'ku';
export const LANGUAGE_STORAGE_KEY = 'baslune-language';
export const DEFAULT_THEME: SiteTheme = 'light';
export const THEME_STORAGE_KEY = 'baslune-theme';

export const LANGUAGE_OPTIONS: { code: SiteLanguage; label: string }[] = [
  { code: 'ku', label: 'کوردی' },
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية' },
];

export const VERIFIED_CONTACT = {
  email: 'baslunestudio@gmail.com',
  whatsappDisplay: '07503868982',
  whatsappUrl: 'https://wa.me/9647503868982',
  instagramHandle: '@baslunestudio',
  instagramUrl: 'https://www.instagram.com/baslunestudio/',
  tiktokHandle: '@baslunestudio',
  tiktokUrl: 'https://www.tiktok.com/@baslunestudio',
} as const;

export interface ServiceItem {
  id: 'web' | 'mobile' | 'ai' | 'systems';
  title: string;
  description: string;
}

export interface SiteContent {
  dir: 'ltr' | 'rtl';
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    services: string;
    about: string;
    approach: string;
    contact: string;
    themeDark: string;
    themeLight: string;
    menuOpen: string;
    menuClose: string;
    navAria: string;
    languageAria: string;
  };
  hero: {
    headline: string;
    supporting: string;
    primaryAction: string;
    secondaryAction: string;
  };
  services: {
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  about: {
    title: string;
    lead: string;
    body: string;
    principles: {
      label: string;
      detail: string;
    }[];
  };
  approach: {
    title: string;
    body: string;
  };
  work: {
    title: string;
    subtitle: string;
    projects: {
      id: 'eloria' | 'real-estate';
      index: string;
      title: string;
      category: string;
      statusLabel: string;
      note?: string;
      description: string;
      highlights: string[];
      ctaLabel: string;
      url: string;
      visualCaption: string;
      clickableCard?: boolean;
    }[];
  };
  pricing: {
    title: string;
    subtitle: string;
    requestCta: string;
    selectPackageCta: string;
    selectedBadgeLabel: string;
    viewSamplesLabel: string;
    hideSamplesLabel: string;
    samplesSectionTitle: string;
    samplesSectionSubtitle: string;
    samplesDisclaimer: string;
    samplesTabAria: string;
    disclaimer: string;
    whatsappIntro: string;
    categories: {
      id: 'cv' | 'social' | 'ui' | 'content';
      index: string;
      title: string;
      description: string;
      note?: string;
      packages: {
        id: string;
        name: string;
        price: string;
        priceIqd: number;
      }[];
    }[];
    requestSection: {
      kicker: string;
      title: string;
      subtitle: string;
      summaryHeading: string;
      serviceSelectorLabel: string;
      packageSelectorLabel: string;
      selectedServiceLabel: string;
      selectedPackageLabel: string;
      exactTotalLabel: string;
      totalFootnote: string;
      previewToggleShow: string;
      previewToggleHide: string;
      previewHeading: string;
      nameLabel: string;
      namePlaceholder: string;
      nameError: string;
      phoneLabel: string;
      phonePlaceholder: string;
      phoneError: string;
      serviceSelectLabel: string;
      packageSelectLabel: string;
      descriptionLabel: string;
      descriptionPlaceholder: string;
      descriptionError: string;
      budgetLabel: string;
      budgetOptionalTag: string;
      budgetPlaceholder: string;
      preferredLanguageLabel: string;
      languageChoices: Record<SiteLanguage, string>;
      submitWhatsappCta: string;
      validationSummary: string;
      openedWhatsappNotice: string;
      messageLabels: {
        header: string;
        service: string;
        pkg: string;
        price: string;
        name: string;
        phone: string;
        description: string;
        budget: string;
        budgetNotProvided: string;
        preferredLanguage: string;
      };
    };
    workflow: {
      kicker: string;
      title: string;
      steps: {
        index: string;
        title: string;
        detail: string;
      }[];
    };
    faq: {
      kicker: string;
      title: string;
      subtitle: string;
      items: {
        id: string;
        question: string;
        answer: string;
      }[];
    };
    samples: {
      cv: {
        badgeLabel: string;
        variants: {
          id: 'minimal' | 'professional';
          styleTag: string;
          tierLabel: string;
          captionNote: string;
          fullName: string;
          role: string;
          location: string;
          email: string;
          phone: string;
          summaryTitle: string;
          summary: string;
          experienceTitle: string;
          experience: {
            role: string;
            company: string;
            period: string;
            points: string[];
          }[];
          educationTitle: string;
          education: {
            degree: string;
            school: string;
            period: string;
          };
          skillsTitle: string;
          skills: string[];
          languagesTitle?: string;
          languages?: string[];
        }[];
      };
      social: {
        badgeLabel: string;
        aspectNote: string;
        posts: {
          id: 'cosmetics' | 'restaurant' | 'technology' | 'fashion';
          industry: string;
          format: string;
          brandName: string;
          headline: string;
          subline: string;
          cta: string;
          captionNote: string;
        }[];
      };
      ui: {
        badgeLabel: string;
        desktopLabel: string;
        mobileLabel: string;
        previews: {
          id: 'corporate' | 'realestate';
          title: string;
          subtitle: string;
          domain: string;
          brand: string;
          navItems: string[];
          heroKicker: string;
          heroHeadline: string;
          heroSub: string;
          cta: string;
          metrics: {
            label: string;
            value: string;
          }[];
          captionNote: string;
        }[];
      };
      content: {
        badgeLabel: string;
        strategyBrand: string;
        strategyTitle: string;
        objectiveLabel: string;
        objective: string;
        toneLabel: string;
        tone: string;
        pillarsLabel: string;
        pillars: string[];
        examplesTitle: string;
        examples: {
          id: string;
          pillar: string;
          format: string;
          ideaTitle: string;
          caption: string;
          ctaLine: string;
        }[];
        calendarTitle: string;
        calendarColumns: {
          day: string;
          format: string;
          pillar: string;
          goal: string;
        };
        calendarRows: {
          day: string;
          format: string;
          pillar: string;
          goal: string;
        }[];
      };
    };
  };
  contact: {
    title: string;
    subtitle: string;
    emailLabel: string;
    whatsappLabel: string;
    instagramLabel: string;
    tiktokLabel: string;
  };
  footer: {
    statement: string;
    copyright: string;
    backToTopAria: string;
  };
}

export const SITE_CONTENT: Record<SiteLanguage, SiteContent> = {
  ku: {
    dir: 'rtl',
    meta: {
      title: 'عبدالباسط شوان کریم — دیزاینەری دیجیتاڵی و گەشەپێدەری وێب بە یارمەتیی AI · ستۆدیۆی BASLUNE',
      description:
        'پۆرتفۆلیۆی کەسیی عبدالباسط شوان کریم — دیزاینەری دیجیتاڵی، گەشەپێدەری وێب بە یارمەتیی AI و دامەزرێنەری ستۆدیۆی BASLUNE.',
    },
    nav: {
      home: 'سەرەتا',
      services: 'خزمەتگوزارییەکان',
      about: 'دەربارە',
      approach: 'شێوازی کارکردن',
      contact: 'پەیوەندی',
      themeDark: 'تاریک',
      themeLight: 'ڕووناک',
      menuOpen: 'کردنەوەی مێنیو',
      menuClose: 'داخستنی مێنیو',
      navAria: 'پێڕستی سەرەکی',
      languageAria: 'هەڵبژاردنی زمان',
    },
    hero: {
      headline: 'تەکنەلۆژیای داهاتوو، بە ئەندازیاریی زیرەک و دیزاینی ورد.',
      supporting:
        'چارەسەری وێب، ئەپڵیکەیشنی مۆبایل، ئامرازی ژیری دەستکرد و سیستەمەکانی بەڕێوەبردنی کار بە کوالێتیی بەرز دروست دەکەین.',
      primaryAction: 'خزمەتگوزارییەکانمان',
      secondaryAction: 'پەیوەندیمان پێوە بکە',
    },
    services: {
      title: 'خزمەتگوزارییەکان',
      subtitle:
        'چوار بواری سەرەکیی تەکنەلۆژیا کە بە وردبینی دیزاین و ئەندازیاریی سەردەمیانە بنیات نراون.',
      items: [
        {
          id: 'web',
          title: 'گەشەپێدانی وێب',
          description:
            'دروستکردنی وێبسایتی بازرگانی، پەڕەی ناساندن و فرۆشگای ئۆنلاین بە خێرایی بەرز.',
        },
        {
          id: 'mobile',
          title: 'ئەپڵیکەیشنی مۆبایل',
          description:
            'ئەپڵیکەیشنی ڕێکوپێک بۆ خزمەتگوزارییە ڕۆژانەکان و بەکارهێنەرانی مۆبایل.',
        },
        {
          id: 'ai',
          title: 'ژیری دەستکرد و ئۆتۆمەیشن',
          description:
            'ڕێکخستنی وەڵامدانەوەی زیرەک و خۆکارکردنی ئەرکە دووبارەکان بۆ کەمکردنەوەی ماندووبوون.',
        },
        {
          id: 'systems',
          title: 'سیستەمەکانی کار',
          description:
            'پانێڵ و سیستەمی کارگێڕیی تایبەت بۆ ڕێکخستنی پڕۆسە ناوخۆییەکان و چاودێریکردنی کار.',
        },
      ],
    },
    about: {
      title: 'ڕێبازی کار و ئەزموونی جێبەجێکردن',
      lead: 'لە ژێر براندی BASLUNE Studioـدا، پڕۆژە دیجیتاڵییەکان لە ئاڕاستەکردنی هونەری و بڕیارەکانی دیزاینەوە تا جێبەجێکردن، تاقیکردنەوە و وردکردنەوەی بەردەوام بە یارمەتیی AI پەرەپێدەدەم.',
      body: 'کارەکانم دیزاینی گرافیک و ناسنامە، سۆشیال میدیا، دیزاینی UI/UX و گەشەپێدانی وێب دەگرێتەوە — بە گرنگیدان بە ڕوونی، سێ زمانیی RTL/LTR و ئەنجامی تاقیکراوە لەسەر ئامێرەکان.',
      principles: [
        {
          label: 'ئاڕاستەکردن و بڕیاری دیزاین',
          detail: 'ڕوونی لە پێکهاتە، هاوسەنگیی ڕەنگ و تایپۆگرافیی سێ زمانی.',
        },
        {
          label: 'ڕەوتی خێرا بە یارمەتیی AI',
          detail: 'تێکەڵکردنی پڕۆتۆتایپینگی زیرەک لەگەڵ پشکنین و بڕیاری مرۆیی.',
        },
        {
          label: 'جێبەجێکردن و تاقیکردنەوە',
          detail: 'بنیاتنانی فرۆنت-ئێند، پشکنینی مۆبایل و وردکردنەوەی کۆتایی.',
        },
      ],
    },
    approach: {
      title: 'شێوازی کارکردنمان',
      body: 'لە یەکەم گفتوگۆوە تا گەیاندنی بەرهەم، بە ڕێبازێکی ڕوون و ڕێکوپێک کار دەکەین؛ سەرەتا ئامانج و پێداویستییەکان دەناسین و پلانێکی تەکنیکی دادەنێین، پاشان ڕووکار و سیستەمەکە بە وردبینی دیزاین و دروست دەکەین، لە کۆتاییشدا بە تاقیکردنەوەی خێرایی و گونجاوی لەسەر ئامێرە جیاوازەکان دڵنیایی لە کوالێتی دەکەین پێش گەیاندنی بەرهەم.',
    },
    work: {
      title: 'نموونەی کار',
      subtitle:
        'پڕۆژەیەکی نموونەیی هەڵبژێردراو کە ڕێبازی BASLUNE لە ئەندازیاری وێب و دیزاینی سەردەمیانە نیشان دەدات.',
      projects: [
        {
          id: 'eloria',
          index: '01',
          title: 'ÉLORIA PARIS',
          category: 'بازرگانیی ئەلیکترۆنیی لوکس / وێبسایتی چاودێریی پێست',
          statusLabel: 'پڕۆژەی کۆنسێپت · نموونە',
          note:
            'ÉLORIA PARIS پڕۆژەیەکی کۆنسێپتی خەیاڵییە کە تایبەت بۆ پۆرتفۆلیۆی BASLUNE دروست کراوە و فرۆشگایەکی ڕاستەقینەی چالاک نییە.',
          description:
            'کۆنسێپتی وێبسایتێکی بازرگانیی ئەلیکترۆنیی لوکس بۆ چاودێریی پێست، کە گەڕان بەدوای بەرهەمەکان، سەبەتەی کڕین، پڕۆسەی پارەدان، پشتگیریی فرەزمان و پانێڵی بەڕێوەبردنی نموونەیی لەخۆدەگرێت.',
          highlights: [
            'گەڕانی بەرهەمەکان',
            'سەبەتەی کڕین و پارەدان',
            'پشتگیری فرەزمان',
            'پانێڵی بەڕێوەبردنی نموونەیی',
          ],
          ctaLabel: 'بینینی نموونە',
          url: 'https://eloria-pari-s.baslunestudio.workers.dev/',
          visualCaption: 'نموونەی ڕووکاری بازرگانی ئەلیکترۆنی و چاودێری پێست',
        },
        {
          id: 'real-estate',
          index: '02',
          title: 'Real Estate',
          category: 'وێبسایتی خانووبەرە / پلاتفۆرمی موڵک',
          statusLabel: 'پڕۆژەی تەواوکراو',
          description:
            'وێبسایتێکی سەردەمیانەی خانووبەرە کە بە دیزاینی تایبەت و پەرەپێدانی ورد دروست کراوە بۆ پیشاندانی موڵکەکان بە ڕێکوپێکی و ئەزموونێکی خێرا لەسەر هەموو ئامێرەکان.',
          highlights: [
            'دیزاینی تایبەت',
            'پیشاندانی موڵکەکان',
            'گەڕانی ئاسان',
            'گونجاو لەسەر ئامێرەکان',
          ],
          ctaLabel: 'بینینی پڕۆژە',
          url: 'https://baslunestudio.github.io/baslunereal/',
          visualCaption: 'دیزاین و پەرەپێدانی وێبسایتی خانووبەرە',
          clickableCard: true,
        },
      ],
    },
    pricing: {
      title: 'خزمەتگوزاری و نرخەکان',
      subtitle:
        'پاکێج و خزمەتگوزارییە دیزاینکراوەکان بە نرخی ڕوون بە دیناری عێراقی.',
      requestCta: 'داواکردنی خزمەتگوزاری',
      selectPackageCta: 'هەڵبژاردن',
      selectedBadgeLabel: 'هەڵبژێردراو',
      viewSamplesLabel: 'بینینی نموونەکان',
      hideSamplesLabel: 'داخستنی نموونەکان',
      samplesSectionTitle: 'نموونەی کۆنسێپتەکانی BASLUNE',
      samplesSectionSubtitle:
        'نموونەی کۆنسێپتی تایبەت بە هەر خزمەتگوزارییەک بۆ پیشاندانی کوالێتی و ڕێکی دیزاین پێش داواکردن.',
      samplesDisclaimer:
        'تێبینی: هەموو ئەمانە نموونەی کۆنسێپتی BASLUNEـن (BASLUNE Concept Samples) و بە زانیاری خەیاڵی بۆ پیشاندانی ئاستی کار دروست کراون، پڕۆژەی کڕیاری ڕاستەقینە نین.',
      samplesTabAria: 'هەڵبژاردنی جۆری نموونە',
      disclaimer:
        'تێبینی: نرخی کۆتایی دەکرێت بەپێی قەبارە و وردەکاری و پێداویستییەکانی پڕۆژە گۆڕانکاری بەسەردا بێت.',
      whatsappIntro: 'سڵاو BASLUNE، دەمەوێت داوای ئەم خزمەتگوزارییە بکەم:',
      categories: [
        {
          id: 'cv',
          index: '01',
          title: 'دیزاینی CV',
          description:
            'داڕشتنەوەی CV بە تایپۆگرافی ڕێک و پێکهاتەی پیشەیی ئامادە بۆ ناردن و چاپکردن (PDF).',
          packages: [
            { id: 'cv-simple', name: 'CV سادە', price: '5,000 IQD', priceIqd: 5000 },
            { id: 'cv-pro', name: 'CV پیشەیی', price: '10,000 IQD', priceIqd: 10000 },
          ],
        },
        {
          id: 'social',
          index: '02',
          title: 'دیزاینی سۆشیال میدیا',
          description:
            'پۆستە گرافیکییەکان بە کوالێتی بەرز و قەبارەی گونجاو بۆ ئینستاگرام و سەرجەم پلاتفۆرمەکان.',
          packages: [
            { id: 'social-1', name: '1 پۆستی سۆشیال میدیا', price: '5,000 IQD', priceIqd: 5000 },
            { id: 'social-5', name: 'پاکێجی 5 پۆست', price: '20,000 IQD', priceIqd: 20000 },
            { id: 'social-10', name: 'پاکێجی 10 پۆست', price: '35,000 IQD', priceIqd: 35000 },
          ],
        },
        {
          id: 'ui',
          index: '03',
          title: 'دیزاینی ڕووکاری وێبسایت (UI)',
          description:
            'دیزاینی ڕووکاری سەردەمیانەی لاندینگ پەیج بۆ دێسکتۆپ و مۆبایل بە پێکهاتەی ڕێکوپێک.',
          note: 'تەنها دیزاینی ڕووکار (UI) لەخۆدەگرێت، گەشەپێدان و پڕۆگرامسازی تەواوی وێبسایت ناگرێتەوە.',
          packages: [
            {
              id: 'ui-landing',
              name: 'دیزاینی UI بۆ لاندینگ پەیج',
              price: '50,000 IQD',
              priceIqd: 50000,
            },
          ],
        },
        {
          id: 'content',
          index: '04',
          title: 'ناوەڕۆک و بیرۆکە',
          description:
            'ئامادەکردنی بیرۆکەی پۆست، کاپشن و ئاراستەی نووسین کە لەگەڵ تۆنی براندەکەتدا بگونجێت.',
          packages: [
            {
              id: 'content-5',
              name: '5 بیرۆکەی ناوەڕۆک / کاپشن',
              price: '10,000 IQD',
              priceIqd: 10000,
            },
          ],
        },
      ],
      requestSection: {
        kicker: 'هەڵبژاردنی پاکێج و داواکاری پڕۆژە',
        title: 'پاکێجەکەت هەڵبژێرە و داواکاری بنێرە',
        subtitle:
          'خزمەتگوزاری و پاکێجی پەسەندکراو هەڵبژێرە بۆ بینینی نرخی ورد بە دینار، پاشان زانیاری پڕۆژەکەت پڕبکەرەوە و لە ڕێگەی واتسئەپەوە بینێرە.',
        summaryHeading: 'پوختەی هەڵبژاردن و نرخ',
        serviceSelectorLabel: '١. خزمەتگوزاری هەڵبژێرە',
        packageSelectorLabel: '٢. پاکێج هەڵبژێرە',
        selectedServiceLabel: 'خزمەتگوزاری',
        selectedPackageLabel: 'پاکێج',
        exactTotalLabel: 'کۆی نرخی دیاریکراو',
        totalFootnote: 'نرخی دیاریکراوی فەرمی بۆ پاکێجی هەڵبژێردراو بە دیناری عێراقی.',
        previewToggleShow: 'پیشاندانی پەیامی واتسئەپ',
        previewToggleHide: 'شاردنەوەی پێشبینین',
        previewHeading: 'ناوەڕۆکی پەیامەکە پێش کردنەوەی واتسئەپ:',
        nameLabel: 'ناوی تەواو *',
        namePlaceholder: 'بۆ نموونە: سارا ئەحمەد',
        nameError: 'تکایە ناوی خۆت بنووسە.',
        phoneLabel: 'ژمارەی مۆبایل / واتسئەپ *',
        phonePlaceholder: '0750 000 0000',
        phoneError: 'تکایە ژمارەیەکی تەلەفۆنی دروست بنووسە.',
        serviceSelectLabel: 'خزمەتگوزاری هەڵبژێردراو',
        packageSelectLabel: 'پاکێجی هەڵبژێردراو',
        descriptionLabel: 'وردەکاری و باسی پڕۆژە *',
        descriptionPlaceholder:
          'ئامانج، ستایل، ڕەنگە دڵخوازەکان یان هەر تێبینییەکی گرنگ بنووسە...',
        descriptionError: 'تکایە بە کورتی باسی داواکارییەکەت بکە.',
        budgetLabel: 'بودجەی پێشنیارکراو',
        budgetOptionalTag: '(ئارەزوومەندانە)',
        budgetPlaceholder: 'تەنها ئەگەر داواکاری تایبەتت لە دەرەوەی پاکێج هەیە',
        preferredLanguageLabel: 'زمانی دڵخواز بۆ پەیوەندی و کار',
        languageChoices: {
          ku: 'کوردی (سۆرانی)',
          en: 'English',
          ar: 'العربية',
        },
        submitWhatsappCta: 'کردنەوەی داواکاری لە واتسئەپ',
        validationSummary: 'تکایە خانە پێویستەکان بە دروستی پڕبکەرەوە پێش کردنەوەی واتسئەپ.',
        openedWhatsappNotice:
          'واتسئەپ لە تابێکی نوێدا کرایەوە — تکایە زانیاری پەیامەکە پشکنین بکە و کلیک لە Send بکە لە ناو واتسئەپ بۆ گەیشتنی داواکارییەکەت.',
        messageLabels: {
          header: 'داواکاری پڕۆژەی نوێ — BASLUNE',
          service: 'خزمەتگوزاری',
          pkg: 'پاکێج',
          price: 'نرخ',
          name: 'ناوی کڕیار',
          phone: 'ژمارەی تەلەفۆن',
          description: 'وردەکاری پڕۆژە',
          budget: 'بودجە (ئارەزوومەندانە)',
          budgetNotProvided: 'دیاری نەکراوە (بەپێی پاکێج)',
          preferredLanguage: 'زمانی دڵخواز',
        },
      },
      workflow: {
        kicker: 'ڕێڕەوی کارکردن',
        title: 'لە یەکەم داواکارییەوە تا گەیاندنی تەواو',
        steps: [
          {
            index: '01',
            title: 'داواکاری',
            detail: 'هەڵبژاردنی پاکێج و ناردنی وردەکاری لە ڕێگەی واتسئەپەوە.',
          },
          {
            index: '02',
            title: 'گفتوگۆ',
            detail: 'ڕوونکردنەوەی ئامانج، مەرجەکان، کات و پشتڕاستکردنەوەی نرخ.',
          },
          {
            index: '03',
            title: 'دیزاین',
            detail: 'ئامادەکردنی دیزاین بە وردبینی و هاوسەنگی لەگەڵ ناسنامەی کارەکەت.',
          },
          {
            index: '04',
            title: 'پێداچوونەوە',
            detail: 'پیشاندانی کارەکە و ئەنجامدانی گۆڕانکارییە پێویستەکان.',
          },
          {
            index: '05',
            title: 'گەیاندن',
            detail: 'ناردنی فایلە کۆتاییەکان بە کوالێتی بەرز و فۆرماتی گونجاو.',
          },
        ],
      },
      faq: {
        kicker: 'پرسیارە باوەکان',
        title: 'زانیاری گرنگ پێش داواکردن',
        subtitle: 'ڕوونکردنەوەی خێرا سەبارەت بە کاتی گەیاندن، دەستکاری و شێوازی داواکردن.',
        items: [
          {
            id: 'faq-delivery',
            question: 'کاتی ئامادەکردن و گەیاندنی کارەکان چەند دەخایەنێت؟',
            answer:
              'دیزاینی CV و یەک پۆستی سۆشیال میدیا بە شێوەیەکی ئاسایی لە ماوەی ١ تا ٢ ڕۆژی کارکردندا ئامادە دەبن. پاکێجەکانی ٥ تا ١٠ پۆست، ناوەڕۆک، و دیزاینی UIـی لاندینگ پەیج ٣ تا ٥ ڕۆژی کارکردن دەخایەنن بەپێی وردەکاری و خێرایی وەڵامدانەوە.',
          },
          {
            id: 'faq-revisions',
            question: 'ئایا دەستکاری و چاککردن (Revisions) لەخۆدەگرێت؟',
            answer:
              'بەڵێ. لە قۆناغی پێداچوونەوەدا دەتوانیت تێبینی لەسەر ڕەنگ، فۆنت یان ڕێکخستنی دەق بنێریت بۆ ئەوەی پێش ناردنی کۆتایی بە وردی چاک بکرێن. گۆڕینی تەواوی بیرۆکە لە دوای قۆناغی دیزاین بە جیا ڕێککەوتنی لەسەر دەکرێت.',
          },
          {
            id: 'faq-ordering',
            question: 'شێوازی داواکردن و دڵنیابوونەوە چۆنە؟',
            answer:
              'پاکێجەکەت هەڵبژێرە، زانیاری پڕۆژە بنووسە و واتسئەپ بکەرەوە. دوای ناردنی پەیامەکە لە واتسئەپ، ئێمە زانیارییەکان پشکنین دەکەین، پێداویستییەکان لەگەڵت تاوتوێ دەکەین و پاشان دەست بە دیزاین دەکەین.',
          },
          {
            id: 'faq-ui-scope',
            question: 'ئایا دیزاینی UIـی وێبسایت کۆدکردن و هۆستینگ لەخۆدەگرێت؟',
            answer:
              'نەخێر. پاکێجی دیزاینی ڕووکاری وێبسایت (50,000 IQD) تەنها دیزاینی ڕووکار و ئەزموونی بەکارهێنەر (UI) دەگرێتەوە، گەشەپێدان و پڕۆگرامسازی وێبسایت ناگرێتەوە. بۆ پڕۆژەی گەشەپێدانی تەواو دەتوانیت لە بەشی گفتوگۆدا داوای نرخ بکەیت.',
          },
        ],
      },
      samples: {
        cv: {
          badgeLabel: 'نموونەی کۆنسێپتی BASLUNE · دیزاینی CV',
          variants: [
            {
              id: 'minimal',
              styleTag: 'نموونەی یەکەم · سادە و ڕەوان',
              tierLabel: 'CV سادە — 5,000 IQD',
              captionNote: 'ڕێکخستنێکی یەک-ستوونی خاوێن و تایپۆگرافی هاوسەنگ بۆ خوێندنەوەی خێرا.',
              fullName: 'نادیە کەریم',
              role: 'دیزاینەری بەرهەم و ڕووکار',
              location: 'هەولێر · کارکردن بە ئۆنلاین',
              email: 'nadia.k@samplemail.test',
              phone: '+964 750 000 0142',
              summaryTitle: 'پوختەی کەسی',
              summary:
                'دیزاینەری ئەزموونی بەکارهێنەر بە ٤ ساڵ ئەزموون لە دروستکردنی ڕووکاری سادە و سیستەمی دیزاین بۆ ئاپ و وێبسایتەکان.',
              experienceTitle: 'ئەزموونی کار',
              experience: [
                {
                  role: 'دیزاینەری ڕووکاری سەرەکی',
                  company: 'کۆمپانیای تەوەر دیجیتاڵ',
                  period: '2023 — ئێستا',
                  points: [
                    'دیزاینکردنەوەی پلاتفۆرمی مۆبایل و کەمکردنەوەی هەنگاوەکانی بەکارهێنان بە ڕێژەی ٣٠٪.',
                    'بنیاتنانی کتێبخانەی پێکهاتەکان بۆ یەکخستنی شێوازی وێب و ئەپ.',
                  ],
                },
                {
                  role: 'دیزاینەری گرافیک و UI',
                  company: 'ستۆدیۆی هێڵ',
                  period: '2021 — 2023',
                  points: [
                    'ئامادەکردنی لاندینگ پەیج و ناسنامەی بینراو بۆ زیاتر لە ١٥ براندی ناوخۆیی.',
                  ],
                },
              ],
              educationTitle: 'خوێندن',
              education: {
                degree: 'بەکالۆریۆس لە دیزاینی گرافیک و مالتیمیدیا',
                school: 'زانکۆی پۆلیتەکنیکی هەولێر',
                period: '2017 — 2021',
              },
              skillsTitle: 'توانا سەرەکییەکان',
              skills: ['Figma', 'UI Systems', 'Wireframing', 'Typography'],
            },
            {
              id: 'professional',
              styleTag: 'نموونەی دووەم · پڕۆفیشناڵ و دوو-ستوون',
              tierLabel: 'CV پیشەیی — 10,000 IQD',
              captionNote: 'پێکهاتەی دوو-ستوونی پڕۆفیشناڵ بە دابەشکردنی وردی ئەزموون، بڕوانامە و توانا تەکنیکییەکان.',
              fullName: 'دارین عوسمان',
              role: 'سەرپەرشتیاری سیستەم و ئۆپەرەیشن',
              location: 'سلێمانی · عێراق',
              email: 'darin.o@samplemail.test',
              phone: '+964 750 000 0289',
              summaryTitle: 'پوختەی پیشەیی',
              summary:
                'بەڕێوەبەری ئۆپەرەیشن بە ٦+ ساڵ ئەزموون لە ڕێکخستنی سیستەمەکانی کار، کەمکردنەوەی تێچوو و سەرپەرشتیکردنی تیمە تەکنیکییەکان.',
              experienceTitle: 'ڕابردووی پیشەیی',
              experience: [
                {
                  role: 'بەڕێوەبەری سیستەمی کار',
                  company: 'ناوەندی بازرگانی نۆرد',
                  period: '2022 — ئێستا',
                  points: [
                    'دامەزراندنی سیستەمی چاودێری کۆگا و فرۆش و بەرزکردنەوەی کارایی بەڕێوەبردن بە ٤٢٪.',
                    'ڕاهێنانی تیمێکی ١٢ کەسی بۆ کارپێکردنی ڕاپۆرتی ڕۆژانەی دیجیتاڵ.',
                  ],
                },
                {
                  role: 'شیکەرەوەی پڕۆسەکانی کار',
                  company: 'گرووپی کارا لۆجستیک',
                  period: '2019 — 2022',
                  points: [
                    'ئۆتۆمەیتکردنی ڕاپۆرتی مانگانە و کورتکردنەوەی کاتی ئامادەکردنی داتا لە ٣ ڕۆژەوە بۆ ٤ کاتژمێر.',
                  ],
                },
              ],
              educationTitle: 'خوێندنی ئەکادیمی',
              education: {
                degree: 'بەکالۆریۆس لە کارگێڕی کار و سیستەمی زانیاری',
                school: 'زانکۆی سلێمانی',
                period: '2015 — 2019',
              },
              skillsTitle: 'پسپۆڕییەکان',
              skills: ['ERP Systems', 'Process Mapping', 'Team Leadership', 'Data KPIs', 'Operations'],
              languagesTitle: 'زمانەکان',
              languages: ['کوردی (دایک)', 'عەرەبی (باش)', 'ئینگلیزی (پێشکەوتوو)'],
            },
          ],
        },
        social: {
          badgeLabel: 'نموونەی کۆنسێپتی BASLUNE · سۆشیال میدیا',
          aspectNote: '1080 × 1080 · 1:1',
          posts: [
            {
              id: 'cosmetics',
              industry: 'جوانکاری و چاودێری پێست',
              format: 'ناساندنی بەرهەم · 1:1',
              brandName: 'AURA BOTANICS',
              headline: 'درەوشانەوەی سروشتی',
              subline: 'سیرۆمی هایدرەیشن بە ڤیتامین C و تێکەڵەی ڕووەکی',
              cta: 'کۆلێکشنی نوێ',
              captionNote: 'دیزاینی تۆنی گەرم و لوکس کە فۆکەس دەخاتە سەر شووشە و کوالێتیی بەرهەمەکە.',
            },
            {
              id: 'restaurant',
              industry: 'چێشتخانە و کافێ',
              format: 'کەمپینی مینیوی وەرزی · 1:1',
              brandName: 'OSTERIA NERO',
              headline: 'تامی ڕەسەنی ئێوارە',
              subline: 'پاستای دەستکردی تازە بە گژوگیا و پەنیری پێگەیشتوو',
              cta: 'حجزکردنی مێز',
              captionNote: 'شێوازی تاریک و گەرم (Editorial Dark) بۆ دروستکردنی هەستی فاین داینینگ.',
            },
            {
              id: 'technology',
              industry: 'تەکنەلۆژیا و گەجێت',
              format: 'ڕاگەیاندنی ئامێری نوێ · 1:1',
              brandName: 'KRONO LABS',
              headline: 'کۆنترۆڵی دەنگ، بە وردی',
              subline: 'کۆنتڕۆڵەری ستۆدیۆیی M-01 بە کانزای برۆنز و مات',
              cta: 'زانیاری تەکنیکی',
              captionNote: 'پێکهاتەی ئەندازیاری و کۆنتراستی بەرز بۆ براندە تەکنەلۆژی و هاردوێرەکان.',
            },
            {
              id: 'fashion',
              industry: 'فاشن و جلوبەرگ',
              format: 'لوکبووکی پایز · 1:1',
              brandName: 'MAISON SOLÈNE',
              headline: 'هێڵە هێمنەکانی پایز',
              subline: 'پاڵتۆی خوری سروشتی لە کۆلێکشنی سنوورداردا',
              cta: 'بینینی کۆلێکشن',
              captionNote: 'تایپۆگرافی مۆدێرن و پانتایی هەناسەدانی فراوان هاوشێوەی گۆڤارە جیهانییەکان.',
            },
          ],
        },
        ui: {
          badgeLabel: 'نموونەی کۆنسێپتی BASLUNE · تەنها دیزاینی ڕووکار (UI)',
          desktopLabel: 'دێسکتۆپ (Desktop)',
          mobileLabel: 'مۆبایل (Mobile)',
          previews: [
            {
              id: 'corporate',
              title: 'ڕووکاری وێبسایتی کۆمپانیای لوکس',
              subtitle: 'پلاتفۆرمی ڕاوێژکاری دارایی و بەڕێوەبردنی سەرمایە — نموونەی ڕووکار',
              domain: 'velora-advisory.sample',
              brand: 'VELORA ADVISORY',
              navItems: ['دەربارە', 'خزمەتگوزاری', 'تۆمار'],
              heroKicker: 'ڕاوێژکاری ستراتیژی و دارایی',
              heroHeadline: 'پاراستن و گەشەپێدانی سەرمایە بە دیدگایەکی درێژخایەن.',
              heroSub: 'ئەندازیاریی بڕیارە داراییەکان بە ڕوونی، نهێنیپارێزی و وردبینیی تەواو.',
              cta: 'داواکردنی ڕاوێژ',
              metrics: [
                { label: 'بەڕێوەبردنی سەرمایە', value: '$1.4B+' },
                { label: 'کۆمپانیای هاوبەش', value: '38' },
                { label: 'ئاستی متمانە', value: '99.2%' },
              ],
              captionNote: 'نموونەی ڕووکاری فەرمی بۆ کۆمپانیاکان بە هاوسەنگی لە نێوان فۆنتی دیار، بۆشایی سپی و ڕەنگی شیک.',
            },
            {
              id: 'realestate',
              title: 'ڕووکاری وێبسایتی خانووبەرەی مۆدێرن',
              subtitle: 'پیشاندانی پڕۆژە نیشتەجێبوونییە تەلارسازییەکان — نموونەی ڕووکار',
              domain: 'arkana-estates.sample',
              brand: 'ARKANA ESTATES',
              navItems: ['موڵکەکان', 'نەخشە', 'پەیوەندی'],
              heroKicker: 'کۆمەڵگای نیشتەجێبوونی مۆدێرن',
              heroHeadline: 'تەلارسازی ئارام بۆ ژیانێکی هاوچەرخ و تایبەت.',
              heroSub: 'هەڵبژاردەیەکی سنووردار لە ڤێلا و شوقە دیزاینکراوەکان بە ڕووناکی سروشتی.',
              cta: 'گەڕان لە موڵکەکان',
              metrics: [
                { label: 'ڕووبەری گشتی', value: '420 m²' },
                { label: 'ژووری نوستن', value: '4 ژوور' },
                { label: 'نرخی دەستپێک', value: '$420,000' },
              ],
              captionNote: 'پیشاندانی ڕووکاری دێسکتۆپ و مۆبایل بۆ پلاتفۆرمی خانووبەرە بە کارتی ڕوون و گونجاو.',
            },
          ],
        },
        content: {
          badgeLabel: 'نموونەی کۆنسێپتی BASLUNE · ستراتیژی ناوەڕۆک',
          strategyBrand: 'ROAST & FORM CAFÉ — براندی نموونەیی قاوە و دیزاین',
          strategyTitle: 'ستراتیژی و نەخشەی هەفتانەی ناوەڕۆک',
          objectiveLabel: 'ئامانجی سەرەکی',
          objective: 'بەرزکردنەوەی متمانەی براند و ڕاکێشانی سەردانکەرانی ئێوارە بە ناوەڕۆکی بینراو و فێرکاری.',
          toneLabel: 'تۆنی نووسین',
          tone: 'گەرم، سادە، هاندەر و بێ قەرەباڵغی.',
          pillarsLabel: 'کۆڵەکەکانی ناوەڕۆک',
          pillars: ['چیرۆکی پشت بەرهەم', 'ئەزموونی ڕۆژانەی سەردانکەر', 'پەروەردە و نهێنی ئامادەکردن'],
          examplesTitle: '٣ نموونەی بیرۆکەی پۆست لەگەڵ کاپشنی ئامادە',
          examples: [
            {
              id: 'c1',
              pillar: 'نهێنی ئامادەکردن',
              format: 'کارۆسێڵ (٥ سلاید)',
              ideaTitle: 'بۆچی پلەی گەرمی ئاو تامی قاوەکەت دەگۆڕێت؟',
              caption:
                'جیاوازی نێوان قاوەیەکی تاڵ و قاوەیەکی هاوسەنگ تەنها چەند پلەیەک گەرمییە. لەم پۆستەدا پێت دەڵێین چۆن لە ماڵەوە باشترین ئەنجام بەدەست بهێنیت.',
              ctaLine: 'پۆستەکە پاشەکەوت بکە بۆ بەیانی سبەی.',
            },
            {
              id: 'c2',
              pillar: 'چیرۆکی پشت بەرهەم',
              format: 'ڕیلز / ڤیدیۆی کورت (٢٠ چرکە)',
              ideaTitle: 'یەکەم کاتژمێری بەیانی پێش کردنەوەی دەرگا',
              caption:
                'کاتژمێر ٧:١٥ـی بەیانی، پێش هاتنی یەکەم میوان: بۆنی دەنکە تازە برژاوەکان، ڕێکخستنی کوپەکان و ئارامییەکی تەواو بۆ دەستپێکی ڕۆژێکی نوێ.',
              ctaLine: 'دەرگامان لە کاتژمێر ٨:٠٠ کراوەیە.',
            },
            {
              id: 'c3',
              pillar: 'ئەزموونی سەردانکەر',
              format: 'پۆستی تاک (Single Frame)',
              ideaTitle: 'گۆشە ئارامەکەی خوێندنەوە و کارکردن',
              caption:
                'شوێنێک کە دەنگی مۆسیقای هێمن، ڕووناکی سروشتی و فنجانێک ئێسپریسۆ تێیدا یەکدەگرن بۆ ئەوەی فۆکەست لەسەر کارەکانت بپارێزیت.',
              ctaLine: 'هاوڕێیەکت تاگ بکە کە پێویستی بە شوێنێکی بێدەنگە.',
            },
          ],
          calendarTitle: 'نموونەی خشتەی بڵاوکردنەوەی هەفتانە',
          calendarColumns: {
            day: 'ڕۆژ',
            format: 'فۆرمات',
            pillar: 'جۆری ناوەڕۆک',
            goal: 'ئامانج',
          },
          calendarRows: [
            { day: 'شەممە', format: 'کارۆسێڵ', pillar: 'فێرکاری و کوالێتی', goal: 'پاشەکەوتکردن و بەشداریکردن' },
            { day: 'دووشەممە', format: 'ڕیلزی کورت', pillar: 'چیرۆکی پشت بەرهەم', goal: 'گەیشتن بە بینەری نوێ' },
            { day: 'چوارشەممە', format: 'پۆستی تاک', pillar: 'تیشک خستنە سەر بەرهەم', goal: 'ناساندنی مینیوی نوێ' },
            { day: 'هەینی', format: 'ستۆری کارلێککار', pillar: 'پرسیار و ڕاپرسی', goal: 'بەهێزکردنی پەیوەندی لەگەڵ فۆڵۆوەرز' },
          ],
        },
      },
    },
    contact: {
      title: 'پەیوەندی',
      subtitle:
        'بۆ گفتوگۆ لەسەر بیرۆکە یان پڕۆژەیەکی نوێ، ڕاستەوخۆ لە ڕێگەی کەناڵە فەرمییەکانەوە پەیوەندیمان پێوە بکە.',
      emailLabel: 'ئیمەیڵ',
      whatsappLabel: 'پەیوەندی لە واتسئەپ',
      instagramLabel: 'Instagram',
      tiktokLabel: 'TikTok',
    },
    footer: {
      statement: 'تەکنەلۆژیای داهاتوو، بە دیزاینێکی ورد.',
      copyright: '© 2026 BASLUNE. هەموو مافەکان پارێزراون.',
      backToTopAria: 'گەڕانەوە بۆ سەرەوە',
    },
  },
  en: {
    dir: 'ltr',
    meta: {
      title: 'Abdulbasit Shwan Karem — Digital Designer & AI-Assisted Web Developer · BASLUNE Studio',
      description:
        'Personal portfolio of Abdulbasit Shwan Karem, Digital Designer & AI-Assisted Web Developer and Founder of BASLUNE Studio.',
    },
    nav: {
      home: 'Home',
      services: 'Services',
      about: 'About',
      approach: 'Our Approach',
      contact: 'Contact',
      themeDark: 'Dark',
      themeLight: 'Light',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      navAria: 'Primary navigation',
      languageAria: 'Language selector',
    },
    hero: {
      headline: 'Future technology, shaped with precision engineering and quiet luxury.',
      supporting:
        'We build modern web platforms, mobile applications, intelligent AI tools, and business management systems crafted to endure.',
      primaryAction: 'Our Services',
      secondaryAction: 'Contact Us',
    },
    services: {
      title: 'Services',
      subtitle:
        'Four focused technology disciplines engineered with clarity, precision, and architectural restraint.',
      items: [
        {
          id: 'web',
          title: 'Web Development',
          description:
            'Custom company websites, showcases, and online storefronts built for fast loading and conversion.',
        },
        {
          id: 'mobile',
          title: 'Mobile Applications',
          description:
            'Focused mobile apps built for everyday utility, clear user flows, and dependable performance.',
        },
        {
          id: 'ai',
          title: 'AI & Automation',
          description:
            'Automated inquiry assistants and workflow connections that cut manual steps out of daily operations.',
        },
        {
          id: 'systems',
          title: 'Business Systems',
          description:
            'Tailored internal dashboards and management tools built around real operational workflows.',
        },
      ],
    },
    about: {
      title: 'How I Build Digital Work',
      lead: 'Through BASLUNE Studio, I develop digital projects end-to-end via creative direction, design decisions, AI-assisted workflows, implementation, testing, and refinement.',
      body: 'My practice spans graphic design, social campaigns, UI/UX interfaces, and responsive frontend builds — prioritizing multilingual RTL/LTR clarity and tested cross-device reliability.',
      principles: [
        {
          label: 'Creative Direction & Craft',
          detail: 'Intentional typography, hierarchy, and visual restraint across media.',
        },
        {
          label: 'AI-Assisted Workflows',
          detail: 'Accelerated concept iteration paired with hands-on curation and QA.',
        },
        {
          label: 'Tested Implementation',
          detail: 'Responsive frontend code verified across mobile, tablet, and desktop.',
        },
      ],
    },
    approach: {
      title: 'Our Approach',
      body: 'From the first conversation to product delivery, we work with a clear and structured approach; first, we understand your goals and requirements and create a technical plan, then we design and build the interface and system with precision, and finally, we verify speed and compatibility across different devices to ensure quality before delivery.',
    },
    work: {
      title: 'Our Work',
      subtitle:
        'A selected concept showcase reflecting BASLUNE’s direction in refined web engineering and luxury digital experiences.',
      projects: [
        {
          id: 'eloria',
          index: '01',
          title: 'ÉLORIA PARIS',
          category: 'Luxury E-commerce / Skincare Website',
          statusLabel: 'Concept Project · Demo',
          note:
            'ÉLORIA PARIS is a fictional concept project created for the BASLUNE portfolio and is not a live operating store.',
          description:
            'A luxury skincare e-commerce website concept featuring product browsing, shopping cart, checkout, multilingual support, and a demo admin dashboard.',
          highlights: [
            'Product Browsing',
            'Cart & Checkout',
            'Multilingual Support',
            'Demo Admin Dashboard',
          ],
          ctaLabel: 'View Demo',
          url: 'https://eloria-pari-s.baslunestudio.workers.dev/',
          visualCaption: 'Luxury Skincare Digital Flagship Concept',
        },
        {
          id: 'real-estate',
          index: '02',
          title: 'Real Estate',
          category: 'Real Estate Website / Property Platform',
          statusLabel: 'Completed Project',
          description:
            'A modern real estate website designed and developed with architectural clarity, curated property showcasing, intuitive navigation, and responsive performance across devices.',
          highlights: [
            'Custom UI Design',
            'Property Showcase',
            'Intuitive Navigation',
            'Responsive Experience',
          ],
          ctaLabel: 'View Project',
          url: 'https://baslunestudio.github.io/baslunereal/',
          visualCaption: 'Real Estate Website Design & Development',
          clickableCard: true,
        },
      ],
    },
    pricing: {
      title: 'Services & Pricing',
      subtitle:
        'Focused creative and UI design packages presented with clear, transparent pricing in IQD.',
      requestCta: 'Request Service',
      selectPackageCta: 'Select',
      selectedBadgeLabel: 'Selected',
      viewSamplesLabel: 'View Samples',
      hideSamplesLabel: 'Close Samples',
      samplesSectionTitle: 'BASLUNE Concept Samples',
      samplesSectionSubtitle:
        'Original visual concepts crafted for each discipline so you can evaluate layout precision and quality before requesting.',
      samplesDisclaimer:
        'Note: All previews below are BASLUNE Concept Samples created strictly with fictional sample data to demonstrate studio design quality — they are not completed client projects.',
      samplesTabAria: 'Sample category selector',
      disclaimer:
        'Note: Final pricing may vary depending on project scope and specific requirements.',
      whatsappIntro: 'Hello BASLUNE, I would like to request the following service:',
      categories: [
        {
          id: 'cv',
          index: '01',
          title: 'CV Design',
          description:
            'Structured typographic resumes tailored for clarity, readability, and clean print-ready PDF export.',
          packages: [
            { id: 'cv-simple', name: 'Simple CV', price: '5,000 IQD', priceIqd: 5000 },
            { id: 'cv-pro', name: 'Professional CV', price: '10,000 IQD', priceIqd: 10000 },
          ],
        },
        {
          id: 'social',
          index: '02',
          title: 'Social Media Design',
          description:
            'Art-directed visual post designs calibrated for product launches, campaigns, and consistent brand presence.',
          packages: [
            { id: 'social-1', name: '1 Social Media Post', price: '5,000 IQD', priceIqd: 5000 },
            { id: 'social-5', name: '5 Posts Package', price: '20,000 IQD', priceIqd: 20000 },
            { id: 'social-10', name: '10 Posts Package', price: '35,000 IQD', priceIqd: 35000 },
          ],
        },
        {
          id: 'ui',
          index: '03',
          title: 'Website UI Design',
          description:
            'Custom desktop and mobile interface layouts designed around clear hierarchy and balanced user flows.',
          note: 'UI design only — covers visual interface design and does not include full website development.',
          packages: [
            {
              id: 'ui-landing',
              name: 'Landing Page UI Design',
              price: '50,000 IQD',
              priceIqd: 50000,
            },
          ],
        },
        {
          id: 'content',
          index: '04',
          title: 'Content & Concepts',
          description:
            'Focused post concepts, captions, and brand-aligned content ideas structured for clear audience engagement.',
          packages: [
            {
              id: 'content-5',
              name: '5 Content Concepts / Captions',
              price: '10,000 IQD',
              priceIqd: 10000,
            },
          ],
        },
      ],
      requestSection: {
        kicker: 'Package Selector & Project Request',
        title: 'Select a Package & Prepare Your Request',
        subtitle:
          'Choose your service and package to confirm the exact approved price in IQD, enter your project details, and send directly via WhatsApp.',
        summaryHeading: 'Selected Package Summary',
        serviceSelectorLabel: '1. Select Service',
        packageSelectorLabel: '2. Select Package',
        selectedServiceLabel: 'Service',
        selectedPackageLabel: 'Package',
        exactTotalLabel: 'Exact Approved Total',
        totalFootnote: 'Fixed package rate in IQD for the currently selected option.',
        previewToggleShow: 'Preview WhatsApp Message',
        previewToggleHide: 'Hide Message Preview',
        previewHeading: 'Formatted WhatsApp message ready to send:',
        nameLabel: 'Full Name *',
        namePlaceholder: 'e.g., Sara Ahmed',
        nameError: 'Please enter your name.',
        phoneLabel: 'Phone / WhatsApp Number *',
        phonePlaceholder: '0750 000 0000',
        phoneError: 'Please enter a valid phone number.',
        serviceSelectLabel: 'Selected Service',
        packageSelectLabel: 'Selected Package',
        descriptionLabel: 'Project Description *',
        descriptionPlaceholder:
          'Describe your goal, brand style, preferred colors, or key details...',
        descriptionError: 'Please provide a brief description of your request.',
        budgetLabel: 'Budget',
        budgetOptionalTag: '(Optional)',
        budgetPlaceholder: 'Only if you have a custom scope note',
        preferredLanguageLabel: 'Preferred Language',
        languageChoices: {
          ku: 'کوردی (سۆرانی)',
          en: 'English',
          ar: 'العربية',
        },
        submitWhatsappCta: 'Continue to WhatsApp',
        validationSummary: 'Please complete the required fields above before continuing to WhatsApp.',
        openedWhatsappNotice:
          'WhatsApp opened in a new tab — please review the pre-filled message and press Send inside WhatsApp to complete your request.',
        messageLabels: {
          header: 'New Project Request — BASLUNE',
          service: 'Service',
          pkg: 'Package',
          price: 'Price',
          name: 'Customer Name',
          phone: 'Phone Number',
          description: 'Project Description',
          budget: 'Budget (Optional)',
          budgetNotProvided: 'Not specified (standard package)',
          preferredLanguage: 'Preferred Language',
        },
      },
      workflow: {
        kicker: 'Project Workflow',
        title: 'From Initial Request to Final Delivery',
        steps: [
          {
            index: '01',
            title: 'Request',
            detail: 'Select a package and send your brief through WhatsApp.',
          },
          {
            index: '02',
            title: 'Discussion',
            detail: 'Clarify requirements, timeline, and confirm final scope.',
          },
          {
            index: '03',
            title: 'Design',
            detail: 'Craft your visual assets or UI layouts with deliberate detail.',
          },
          {
            index: '04',
            title: 'Review',
            detail: 'Inspect previews and refine typography, layout, or copy.',
          },
          {
            index: '05',
            title: 'Delivery',
            detail: 'Receive clean, high-resolution final files ready for use.',
          },
        ],
      },
      faq: {
        kicker: 'FAQ',
        title: 'Common Questions Before Ordering',
        subtitle: 'Clear answers regarding turnaround times, revisions, and how requests work.',
        items: [
          {
            id: 'faq-delivery',
            question: 'How long does delivery typically take?',
            answer:
              'CV designs and single social media posts are typically delivered within 1–2 business days. Multi-post packages (5–10 posts), content concepts, and Landing Page UI designs usually take 3–5 business days depending on scope and feedback speed.',
          },
          {
            id: 'faq-revisions',
            question: 'Are revisions included before final delivery?',
            answer:
              'Yes. During the Review stage you can request adjustments to typography, alignment, colors, or copy before final files are exported. Complete concept restarts after design approval are scoped separately.',
          },
          {
            id: 'faq-ordering',
            question: 'How does ordering through WhatsApp work?',
            answer:
              'Select your service package above, complete the request form, and click Continue to WhatsApp. Once you press Send inside WhatsApp, we review your brief and confirm availability and requirements directly before work begins.',
          },
          {
            id: 'faq-ui-scope',
            question: 'Does Website UI Design include development or hosting?',
            answer:
              'No. The Landing Page UI Design package (50,000 IQD) covers visual interface and layout design only and does not include full website coding or hosting. Full web development can be discussed separately if needed.',
          },
        ],
      },
      samples: {
        cv: {
          badgeLabel: 'BASLUNE Concept Sample · CV Design',
          variants: [
            {
              id: 'minimal',
              styleTag: 'Sample 01 · Minimal & Elegant',
              tierLabel: 'Simple CV — 5,000 IQD',
              captionNote: 'Clean single-column hierarchy with generous whitespace and clear typographic contrast.',
              fullName: 'Nadia Kareem',
              role: 'Product & Interface Designer',
              location: 'Erbil · Remote',
              email: 'nadia.k@samplemail.test',
              phone: '+964 750 000 0142',
              summaryTitle: 'Profile',
              summary:
                'Interface designer with 4 years of experience crafting clear web journeys, structured component libraries, and mobile product flows.',
              experienceTitle: 'Experience',
              experience: [
                {
                  role: 'Product Designer',
                  company: 'Tawar Digital Studio',
                  period: '2023 — Present',
                  points: [
                    'Redesigned core onboarding screens, reducing drop-off steps by 30%.',
                    'Built unified design tokens shared across web and mobile surfaces.',
                  ],
                },
                {
                  role: 'Visual & UI Designer',
                  company: 'Hel Studio',
                  period: '2021 — 2023',
                  points: [
                    'Delivered responsive landing pages and brand visuals for 15+ regional businesses.',
                  ],
                },
              ],
              educationTitle: 'Education',
              education: {
                degree: 'B.Sc. in Graphic & Digital Design',
                school: 'Erbil Polytechnic University',
                period: '2017 — 2021',
              },
              skillsTitle: 'Core Skills',
              skills: ['Figma', 'UI Systems', 'Wireframing', 'Typography'],
            },
            {
              id: 'professional',
              styleTag: 'Sample 02 · Structured Executive Layout',
              tierLabel: 'Professional CV — 10,000 IQD',
              captionNote: 'Two-column executive sheet organizing leadership outcomes, technical tools, and languages.',
              fullName: 'Darin Othman',
              role: 'Senior Operations & Systems Lead',
              location: 'Sulaymaniyah, Iraq',
              email: 'darin.o@samplemail.test',
              phone: '+964 750 000 0289',
              summaryTitle: 'Executive Summary',
              summary:
                'Operations lead with 6+ years guiding workflow automation, inventory clarity, and cross-functional technical delivery teams.',
              experienceTitle: 'Career History',
              experience: [
                {
                  role: 'Business Systems Manager',
                  company: 'Nord Commerce Center',
                  period: '2022 — Present',
                  points: [
                    'Implemented live stock and order tracking, improving fulfillment clarity by 42%.',
                    'Mentored a 12-person operations team on daily digital reporting.',
                  ],
                },
                {
                  role: 'Operations Analyst',
                  company: 'Kara Logistics Group',
                  period: '2019 — 2022',
                  points: [
                    'Automated monthly reconciliation workflows, cutting reporting cycles from 3 days to 4 hours.',
                  ],
                },
              ],
              educationTitle: 'Education',
              education: {
                degree: 'B.A. in Business & Information Systems',
                school: 'University of Sulaimani',
                period: '2015 — 2019',
              },
              skillsTitle: 'Competencies',
              skills: ['ERP Systems', 'Process Mapping', 'Team Leadership', 'KPI Dashboards', 'Operations'],
              languagesTitle: 'Languages',
              languages: ['Kurdish (Native)', 'Arabic (Fluent)', 'English (Professional)'],
            },
          ],
        },
        social: {
          badgeLabel: 'BASLUNE Concept Sample · Social Media',
          aspectNote: '1080 × 1080 · 1:1',
          posts: [
            {
              id: 'cosmetics',
              industry: 'Cosmetics & Skincare',
              format: 'Product Launch · 1:1',
              brandName: 'AURA BOTANICS',
              headline: 'Radiant Daily Ritual',
              subline: 'Vitamin C Hydrating Serum with Pure Botanical Extracts',
              cta: 'New Collection',
              captionNote: 'Warm linen and travertine art direction highlighting product glass texture and clarity.',
            },
            {
              id: 'restaurant',
              industry: 'Restaurant & Dining',
              format: 'Seasonal Menu · 1:1',
              brandName: 'OSTERIA NERO',
              headline: 'Crafted After Dusk',
              subline: 'Hand-rolled tagliolini with roasted herbs and aged pecorino',
              cta: 'Reserve a Table',
              captionNote: 'Moody candlelit framing paired with editorial gold typography for hospitality campaigns.',
            },
            {
              id: 'technology',
              industry: 'Technology & Hardware',
              format: 'Hardware Release · 1:1',
              brandName: 'KRONO LABS',
              headline: 'Precision In Every Turn',
              subline: 'Studio Dial M-01 machined from anodized matte aluminum and brass',
              cta: 'Explore Specs',
              captionNote: 'High-contrast industrial layout engineered for electronics, audio, and SaaS announcements.',
            },
            {
              id: 'fashion',
              industry: 'Fashion & Apparel',
              format: 'Autumn Lookbook · 1:1',
              brandName: 'MAISON SOLÈNE',
              headline: 'Quiet Architectural Tailoring',
              subline: 'Double-breasted camel wool coat from the limited capsule edition',
              cta: 'View Lookbook',
              captionNote: 'Gallery-inspired spacing and editorial typography tailored for modern fashion labels.',
            },
          ],
        },
        ui: {
          badgeLabel: 'BASLUNE Concept Sample · UI Design Only',
          desktopLabel: 'Desktop',
          mobileLabel: 'Mobile',
          previews: [
            {
              id: 'corporate',
              title: 'Luxury Corporate Website UI',
              subtitle: 'Private Advisory & Capital Management Concept (Desktop + Mobile UI)',
              domain: 'velora-advisory.sample',
              brand: 'VELORA ADVISORY',
              navItems: ['Firm', 'Practice', 'Contact'],
              heroKicker: 'Strategic Capital & Advisory',
              heroHeadline: 'Preserving long-horizon capital with measured discipline.',
              heroSub: 'Architectural clarity, discreet counsel, and structured oversight for institutional partners.',
              cta: 'Private Consultation',
              metrics: [
                { label: 'Assets Advised', value: '$1.4B+' },
                { label: 'Partner Mandates', value: '38' },
                { label: 'Retention Rate', value: '99.2%' },
              ],
              captionNote: 'Editorial corporate landing UI demonstrating grid rhythm, contrast discipline, and mobile menu balance.',
            },
            {
              id: 'realestate',
              title: 'Modern Real Estate Website UI',
              subtitle: 'Architectural Residence Showcase Concept (Desktop + Mobile UI)',
              domain: 'arkana-estates.sample',
              brand: 'ARKANA ESTATES',
              navItems: ['Residences', 'Floorplans', 'Inquire'],
              heroKicker: 'Curated Living Spaces',
              heroHeadline: 'Calm architectural homes shaped around natural light.',
              heroSub: 'A private collection of courtyard villas and panoramic penthouses crafted for modern living.',
              cta: 'Browse Residences',
              metrics: [
                { label: 'Living Area', value: '420 m²' },
                { label: 'Bedrooms', value: '4 Suites' },
                { label: 'Starting At', value: '$420,000' },
              ],
              captionNote: 'Synchronized desktop and mobile UI layout showing property cards, key specs, and booking CTA.',
            },
          ],
        },
        content: {
          badgeLabel: 'BASLUNE Concept Sample · Content Strategy',
          strategyBrand: 'ROAST & FORM CAFÉ — Sample Specialty Coffee Brand',
          strategyTitle: 'Content Direction & Weekly Schedule',
          objectiveLabel: 'Core Objective',
          objective: 'Build daily brand affinity and drive evening foot traffic through tactile storytelling and brewing education.',
          toneLabel: 'Brand Voice',
          tone: 'Warm, grounded, observant — never noisy or overly promotional.',
          pillarsLabel: 'Content Pillars',
          pillars: ['Craft Behind the Bar', 'Daily Space Atmosphere', 'Brewing Education'],
          examplesTitle: '3 Example Post Concepts & Ready Captions',
          examples: [
            {
              id: 'c1',
              pillar: 'Brewing Education',
              format: 'Carousel (5 Slides)',
              ideaTitle: 'Why Water Temperature Changes Your Morning Cup',
              caption:
                'The line between bitter and balanced pour-over is often just four degrees. Swipe through our dial-in guide to bring cafe clarity to your kitchen.',
              ctaLine: 'Save this guide for tomorrow’s brew.',
            },
            {
              id: 'c2',
              pillar: 'Craft Behind the Bar',
              format: 'Short Reel (20s)',
              ideaTitle: 'The Quiet Hour Before Opening Doors',
              caption:
                '7:15 AM before the first guest arrives: fresh single-origin roast calibration, warm ceramic cups, and calm preparation for the day ahead.',
              ctaLine: 'Doors open daily at 8:00 AM.',
            },
            {
              id: 'c3',
              pillar: 'Daily Atmosphere',
              format: 'Single Editorial Post',
              ideaTitle: 'Your Afternoon Corner for Deep Focus',
              caption:
                'Soft daylight, understated acoustics, and a slow-poured flat white built for unhurried reading and focused work.',
              ctaLine: 'Tag a friend who loves quiet coffee corners.',
            },
          ],
          calendarTitle: 'Sample Weekly Content Calendar',
          calendarColumns: {
            day: 'Day',
            format: 'Format',
            pillar: 'Content Pillar',
            goal: 'Primary Goal',
          },
          calendarRows: [
            { day: 'Saturday', format: 'Carousel', pillar: 'Brewing Education', goal: 'Saves & Shares' },
            { day: 'Monday', format: 'Short Reel', pillar: 'Craft Behind the Bar', goal: 'Organic Discovery' },
            { day: 'Wednesday', format: 'Single Post', pillar: 'Menu Spotlight', goal: 'Walk-in Visits' },
            { day: 'Friday', format: 'Interactive Story', pillar: 'Community Q&A', goal: 'Audience Engagement' },
          ],
        },
      },
    },
    contact: {
      title: 'Contact',
      subtitle:
        'To discuss an idea or upcoming project, get in touch directly through any of our official channels.',
      emailLabel: 'Email',
      whatsappLabel: 'Contact on WhatsApp',
      instagramLabel: 'Instagram',
      tiktokLabel: 'TikTok',
    },
    footer: {
      statement: 'Future technology with understated luxury.',
      copyright: '© 2026 BASLUNE. All rights reserved.',
      backToTopAria: 'Back to top',
    },
  },
  ar: {
    dir: 'rtl',
    meta: {
      title: 'عبدالباسط شوان كريم — مصمم رقمي ومطور ويب بمساعدة AI · استوديو BASLUNE',
      description:
        'معرض الأعمال الشخصي لعبدالباسط شوان كريم — مصمم رقمي ومطور ويب بمساعدة الذكاء الاصطناعي ومؤسس استوديو BASLUNE.',
    },
    nav: {
      home: 'الرئيسية',
      services: 'الخدمات',
      about: 'عن الشركة',
      approach: 'منهجية العمل',
      contact: 'تواصل معنا',
      themeDark: 'داكن',
      themeLight: 'فاتح',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
      navAria: 'التنقل الرئيسي',
      languageAria: 'اختيار اللغة',
    },
    hero: {
      headline: 'تكنولوجيا المستقبل، بهندسة ذكية وتصميم دقيق.',
      supporting:
        'نطوّر منصات الويب وتطبيقات الجوال وأدوات الذكاء الاصطناعي وأنظمة إدارة الأعمال بجودة عالية واعتمادية مستدامة.',
      primaryAction: 'خدماتنا',
      secondaryAction: 'تواصل معنا',
    },
    services: {
      title: 'الخدمات',
      subtitle:
        'أربعة مجالات تقنية متكاملة مصممة بدقة ووضوح لبناء منتجات رقمية موثوقة.',
      items: [
        {
          id: 'web',
          title: 'تطوير الويب',
          description:
            'تطوير مواقع الشركات والمعارض والمتاجر الإلكترونية بسرعة تحميل عالية وبنية واضحة.',
        },
        {
          id: 'mobile',
          title: 'تطبيقات الجوال',
          description:
            'تطبيقات جوال عملية مصممة لمسارات استخدام سلسة وأداء مستقر في المهام اليومية.',
        },
        {
          id: 'ai',
          title: 'الذكاء الاصطناعي والأتمتة',
          description:
            'مساعدات استقبال ذكية وأتمتة للمهام المتكررة لتقليل الخطوات اليدوية في سير العمل.',
        },
        {
          id: 'systems',
          title: 'أنظمة الأعمال',
          description:
            'لوحات تحكم وأدوات إدارة مخصصة لتنظيم العمليات الداخلية ومتابعة العمل بوضوح.',
        },
      ],
    },
    about: {
      title: 'منهجية التصميم والتنفيذ',
      lead: 'من خلال علامة BASLUNE Studio، أطور المشاريع الرقمية عبر التوجيه الإبداعي والقرارات التصميمية وسير العمل المدعوم بالذكاء الاصطناعي والتنفيذ والاختبار والتحسين المستمر.',
      body: 'يرتكز عملي على التصميم الجرافيكي والسوشيال ميديا وتجربة المستخدم UI/UX وتطوير الواجهات المتجاوبة — مع التزام تام بوضوح اللغات الثلاث (RTL/LTR) وجودة التجربة العملية.',
      principles: [
        {
          label: 'التوجيه والقرار التصميمي',
          detail: 'وضوح البنية والتسلسل البصري وتناسق الخطوط عبر اللغات الثلاث.',
        },
        {
          label: 'سير عمل مدعوم بالذكاء الاصطناعي',
          detail: 'تسريع استكشاف المفاهيم والنماذج الأولية مع الانتقاء والمراجعة الدقيقة.',
        },
        {
          label: 'تنفيذ واختبار عملي',
          detail: 'برمجة واجهات متجاوبة مختبرة على الهاتف والتابلت وسطح المكتب.',
        },
      ],
    },
    approach: {
      title: 'منهجية العمل',
      body: 'من النقاش الأول حتى تسليم المنتج، نعمل وفق نهج واضح ومنظم؛ نبدأ بفهم الأهداف والاحتياجات ووضع خطة تقنية، ثم نصمم ونطوّر الواجهة والنظام بدقة، وفي الختام نتحقق من السرعة والتوافق عبر مختلف الأجهزة لضمان الجودة قبل تسليم المنتج.',
    },
    work: {
      title: 'أعمالنا',
      subtitle:
        'نموذج عمل مختار يعكس توجه BASLUNE في هندسة الويب الدقيقة وتصميم التجارب الرقمية المتقنة.',
      projects: [
        {
          id: 'eloria',
          index: '01',
          title: 'ÉLORIA PARIS',
          category: 'متجر إلكتروني فاخر / موقع العناية بالبشرة',
          statusLabel: 'مشروع مفهومي · نموذج عرض',
          note:
            'ÉLORIA PARIS هو مشروع مفهومي خيالي أُنشئ لمعرض أعمال BASLUNE، وليس متجراً إلكترونياً حقيقياً قيد التشغيل.',
          description:
            'نموذج لموقع تجارة إلكترونية فاخر للعناية بالبشرة يضم تصفح المنتجات، سلة التسوق، إتمام الطلب، دعم تعدد اللغات، ولوحة تحكم تجريبية للإدارة.',
          highlights: [
            'تصفح المنتجات',
            'سلة التسوق وإتمام الطلب',
            'دعم متعدد اللغات',
            'لوحة إدارة تجريبية',
          ],
          ctaLabel: 'عرض النموذج',
          url: 'https://eloria-pari-s.baslunestudio.workers.dev/',
          visualCaption: 'نموذج متجر رقمي فاخر للعناية بالبشرة',
        },
        {
          id: 'real-estate',
          index: '02',
          title: 'Real Estate',
          category: 'موقع عقارات / منصة عقارية',
          statusLabel: 'مشروع مكتمل',
          description:
            'موقع عقارات حديث صُمّم وطُوّر بعناية هندسية لعرض العقارات بوضوح وأناقة، مع تجربة تصفح سلسة وأداء سريع ومتجاوب عبر جميع الأجهزة.',
          highlights: [
            'تصميم واجهات مخصص',
            'عرض العقارات',
            'تصفح سلس ومنظم',
            'تجربة متجاوبة',
          ],
          ctaLabel: 'عرض المشروع',
          url: 'https://baslunestudio.github.io/baslunereal/',
          visualCaption: 'تصميم وتطوير موقع عقارات احترافي',
          clickableCard: true,
        },
      ],
    },
    pricing: {
      title: 'الخدمات والأسعار',
      subtitle:
        'باقات وخدمات تصميم مختارة بأسعار واضحة ومحددة بالدينار العراقي.',
      requestCta: 'طلب الخدمة',
      selectPackageCta: 'اختيار',
      selectedBadgeLabel: 'محدد',
      viewSamplesLabel: 'عرض النماذج',
      hideSamplesLabel: 'إغلاق النماذج',
      samplesSectionTitle: 'نماذج BASLUNE المفاهيمية',
      samplesSectionSubtitle:
        'نماذج مفاهيمية أصلية مخصصة لكل فئة لتوضيح مستوى الجودة وبنية التخطيط قبل طلب الخدمة.',
      samplesDisclaimer:
        'ملاحظة: جميع النماذج أدناه هي نماذج مفاهيمية من BASLUNE (BASLUNE Concept Samples) تستخدم بيانات خيالية لعرض جودة التصميم فقط، وليست مشاريع عملاء حقيقية.',
      samplesTabAria: 'اختيار تصنيف النماذج',
      disclaimer:
        'ملاحظة: قد يختلف السعر النهائي تبعاً لنطاق المشروع ومتطلباته الخاصة.',
      whatsappIntro: 'مرحباً BASLUNE، أرغب في طلب الخدمة التالية:',
      categories: [
        {
          id: 'cv',
          index: '01',
          title: 'تصميم السيرة الذاتية (CV)',
          description:
            'تنسيق السيرة الذاتية بتدرج بصري واضح وهيكلة منظمة جاهزة للطباعة والإرسال بصيغة PDF.',
          packages: [
            { id: 'cv-simple', name: 'سيرة ذاتية بسيطة (Simple CV)', price: '5,000 IQD', priceIqd: 5000 },
            {
              id: 'cv-pro',
              name: 'سيرة ذاتية احترافية (Professional CV)',
              price: '10,000 IQD',
              priceIqd: 10000,
            },
          ],
        },
        {
          id: 'social',
          index: '02',
          title: 'تصميم السوشيال ميديا',
          description:
            'تصاميم بصرية متكاملة لإطلاق المنتجات والحملات الإعلانية بما يضمن هوية متناسقة.',
          packages: [
            { id: 'social-1', name: 'تصميم منشور واحد', price: '5,000 IQD', priceIqd: 5000 },
            { id: 'social-5', name: 'باقة 5 منشورات', price: '20,000 IQD', priceIqd: 20000 },
            { id: 'social-10', name: 'باقة 10 منشورات', price: '35,000 IQD', priceIqd: 35000 },
          ],
        },
        {
          id: 'ui',
          index: '03',
          title: 'تصميم واجهات المواقع (UI)',
          description:
            'تصميم واجهات صفحات الهبوط لسطح المكتب والجوال بتوزيع مدروس وتجربة استخدام سلسة.',
          note: 'يشمل تصميم واجهة المستخدم (UI) فقط، ولا يتضمن التطوير والبرمجة الكاملة للموقع.',
          packages: [
            {
              id: 'ui-landing',
              name: 'تصميم واجهة صفحة هبوط (Landing Page UI)',
              price: '50,000 IQD',
              priceIqd: 50000,
            },
          ],
        },
        {
          id: 'content',
          index: '04',
          title: 'المحتوى والأفكار',
          description:
            'إعداد أفكار منشورات ونصوص إعلانية متوافقة مع نبرة العلامة التجارية وأهدافها.',
          packages: [
            {
              id: 'content-5',
              name: '5 أفكار محتوى / نصوص (Captions)',
              price: '10,000 IQD',
              priceIqd: 10000,
            },
          ],
        },
      ],
      requestSection: {
        kicker: 'اختيار الباقة وطلب المشروع',
        title: 'اختر باقتك وأكمل تفاصيل الطلب',
        subtitle:
          'حدد الخدمة والباقة لعرض السعر المعتمد بالدينار العراقي، ثم أدخل تفاصيل مشروعك للمتابعة عبر واتساب.',
        summaryHeading: 'ملخص الباقة والسعر',
        serviceSelectorLabel: '١. اختر الخدمة',
        packageSelectorLabel: '٢. اختر الباقة',
        selectedServiceLabel: 'الخدمة',
        selectedPackageLabel: 'الباقة',
        exactTotalLabel: 'السعر الإجمالي المعتمد',
        totalFootnote: 'السعر الثابت المعتمد بالدينار العراقي للباقة المختارة.',
        previewToggleShow: 'معاينة رسالة واتساب',
        previewToggleHide: 'إخفاء المعاينة',
        previewHeading: 'نص الرسالة الجاهزة للإرسال عبر واتساب:',
        nameLabel: 'الاسم الكامل *',
        namePlaceholder: 'مثال: سارة أحمد',
        nameError: 'يرجى إدخال الاسم الكامل.',
        phoneLabel: 'رقم الهاتف / واتساب *',
        phonePlaceholder: '0750 000 0000',
        phoneError: 'يرجى إدخال رقم هاتف صحيح.',
        serviceSelectLabel: 'الخدمة المختارة',
        packageSelectLabel: 'الباقة المختارة',
        descriptionLabel: 'وصف المشروع *',
        descriptionPlaceholder:
          'اشرح فكرة المشروع، الأسلوب المفضل، الألوان أو أي تفاصيل مهمة...',
        descriptionError: 'يرجى كتابة وصف مختصر للمشروع.',
        budgetLabel: 'الميزانية',
        budgetOptionalTag: '(اختياري)',
        budgetPlaceholder: 'اختياري — في حال وجود متطلبات إضافية خارج الباقة',
        preferredLanguageLabel: 'اللغة المفضلة للتواصل',
        languageChoices: {
          ku: 'کوردی (سۆرانی)',
          en: 'English',
          ar: 'العربية',
        },
        submitWhatsappCta: 'المتابعة إلى واتساب',
        validationSummary: 'يرجى إكمال الحقول المطلوبة أعلاه قبل المتابعة إلى واتساب.',
        openedWhatsappNotice:
          'تم فتح رابط واتساب في تبويب جديد — يرجى مراجعة تفاصيل الرسالة والضغط على إرسال (Send) داخل واتساب لإتمام الطلب.',
        messageLabels: {
          header: 'طلب مشروع جديد — BASLUNE',
          service: 'الخدمة',
          pkg: 'الباقة',
          price: 'السعر',
          name: 'اسم العميل',
          phone: 'رقم الهاتف',
          description: 'وصف المشروع',
          budget: 'الميزانية (اختياري)',
          budgetNotProvided: 'غير محدد (حسب الباقة)',
          preferredLanguage: 'اللغة المفضلة',
        },
      },
      workflow: {
        kicker: 'مراحل العمل',
        title: 'من إرسال الطلب حتى التسليم النهائي',
        steps: [
          {
            index: '01',
            title: 'الطلب',
            detail: 'اختيار الباقة وتجهيز تفاصيل المشروع عبر واتساب.',
          },
          {
            index: '02',
            title: 'المناقشة',
            detail: 'مراجعة الأهداف والجدول الزمني وتأكيد النطاق النهائي.',
          },
          {
            index: '03',
            title: 'التصميم',
            detail: 'تنفيذ التصاميم أو الواجهات بدقة وتناسق بصري.',
          },
          {
            index: '04',
            title: 'المراجعة',
            detail: 'معاينة العمل وإجراء التعديلات المطلوبة قبل الاعتماد.',
          },
          {
            index: '05',
            title: 'التسليم',
            detail: 'تسليم الملفات النهائية بدقة عالية وجاهزة للاستخدام.',
          },
        ],
      },
      faq: {
        kicker: 'الأسئلة الشائعة',
        title: 'توضيحات قبل بدء الطلب',
        subtitle: 'إجابات مباشرة حول مدة التنفيذ والتعديلات وآلية الطلب عبر واتساب.',
        items: [
          {
            id: 'faq-delivery',
            question: 'كم تستغرق مدة تنفيذ وتسليم العمل؟',
            answer:
              'تستغرق تصاميم السيرة الذاتية أو المنشور الواحد عادةً من ١ إلى ٢ يوم عمل. أما باقات ٥ إلى ١٠ منشورات وباقة المحتوى وتصميم واجهة صفحة الهبوط فتستغرق من ٣ إلى ٥ أيام عمل حسب التفاصيل وسرعة الملاحظات.',
          },
          {
            id: 'faq-revisions',
            question: 'هل يشمل العمل تعديلات قبل التسليم النهائي؟',
            answer:
              'نعم. خلال مرحلة المراجعة يمكنك طلب تعديلات على الخطوط أو الترتيب أو الألوان أو النصوص قبل التصدير النهائي. أما تغيير الفكرة بالكامل بعد الاعتماد الأولي فيتم الاتفاق عليه بشكل مستقل.',
          },
          {
            id: 'faq-ordering',
            question: 'كيف تتم عملية الطلب والتأكيد عبر واتساب؟',
            answer:
              'اختر الباقة المناسبة، واملأ نموذج الطلب، ثم اضغط على المتابعة إلى واتساب. بعد إرسال الرسالة داخل واتساب، نراجع تفاصيل مشروعك ونؤكد الموعد والمتطلبات معك مباشرة قبل بدء التنفيذ.',
          },
          {
            id: 'faq-ui-scope',
            question: 'هل تشمل باقة تصميم واجهات المواقع (UI) البرمجة والاستضافة؟',
            answer:
              'لا. باقة تصميم واجهة صفحة الهبوط (50,000 IQD) تشمل التصميم البصري للواجهة فقط ولا تتضمن البرمجة الكاملة أو الاستضافة. ويمكن مناقشة التطوير البرمجي بشكل منفصل عند الحاجة.',
          },
        ],
      },
      samples: {
        cv: {
          badgeLabel: 'نموذج مفهومي من BASLUNE · السيرة الذاتية',
          variants: [
            {
              id: 'minimal',
              styleTag: 'النموذج الأول · تصميم بسيط وأنيق',
              tierLabel: 'Simple CV — 5,000 IQD',
              captionNote: 'تخطيط من عمود واحد بتدرج بصري واضح ومساحات مريحة لسهولة القراءة السريعة.',
              fullName: 'نادية كريم',
              role: 'مصممة منتجات وواجهات رقمية',
              location: 'أربيل · عمل عن بُعد',
              email: 'nadia.k@samplemail.test',
              phone: '+964 750 000 0142',
              summaryTitle: 'نبذة مهنية',
              summary:
                'مصممة واجهات مستخدم بخبرة ٤ سنوات في بناء تجارب ويب واضحة وأنظمة مكونات منظمة وتطبيقات جوال سلسة.',
              experienceTitle: 'الخبرة العملية',
              experience: [
                {
                  role: 'مصممة منتجات أولى',
                  company: 'استوديو تاور الرقمي',
                  period: '2023 — الآن',
                  points: [
                    'إعادة تصميم خطوات التسجيل في التطبيق وتقليل خطوات المستخدم بنسبة ٣٠٪.',
                    'توحيد مكتبة التصميم عبر منصات الويب والجوال.',
                  ],
                },
                {
                  role: 'مصممة واجهات وهوية',
                  company: 'استوديو هيل',
                  period: '2021 — 2023',
                  points: [
                    'تصميم صفحات هبوط متجاوبة وهويات بصرية لأكثر من ١٥ علامة محلية.',
                  ],
                },
              ],
              educationTitle: 'التعليم',
              education: {
                degree: 'بكالوريوس في التصميم الجرافيكي والرقمي',
                school: 'جامعة أربيل التقنية',
                period: '2017 — 2021',
              },
              skillsTitle: 'المهارات الأساسية',
              skills: ['Figma', 'UI Systems', 'Wireframing', 'Typography'],
            },
            {
              id: 'professional',
              styleTag: 'النموذج الثاني · تصميم احترافي من عمودين',
              tierLabel: 'Professional CV — 10,000 IQD',
              captionNote: 'هيكل تنفيذي من عمودين ينظم الإنجازات المهنية والمهارات التقنية واللغات بدقة.',
              fullName: 'دارين عثمان',
              role: 'قائد العمليات والأنظمة الرقمية',
              location: 'السليمانية · العراق',
              email: 'darin.o@samplemail.test',
              phone: '+964 750 000 0289',
              summaryTitle: 'الملخص التنفيذي',
              summary:
                'مدير عمليات بخبرة تزيد عن ٦ سنوات في أتمتة سير العمل وإدارة المخزون وقيادة الفرق التقنية متعددة التخصصات.',
              experienceTitle: 'المسيرة المهنية',
              experience: [
                {
                  role: 'مدير أنظمة الأعمال',
                  company: 'مركز نورد التجاري',
                  period: '2022 — الآن',
                  points: [
                    'تطبيق نظام متكامل لمتابعة الطلبات والمخزون مما رفع دقة التنفيذ بنسبة ٤٢٪.',
                    'تدريب فريق من ١٢ موظفاً على استخدام تقارير الأداء الرقمية اليومية.',
                  ],
                },
                {
                  role: 'محلل عمليات تشغيلية',
                  company: 'مجموعة كارا اللوجستية',
                  period: '2019 — 2022',
                  points: [
                    'أتمتة تقارير المطابقة الشهرية وتقليص وقت إعداد البيانات من ٣ أيام إلى ٤ ساعات.',
                  ],
                },
              ],
              educationTitle: 'المؤهل الأكاديمي',
              education: {
                degree: 'بكالوريوس في إدارة الأعمال ونظم المعلومات',
                school: 'جامعة السليمانية',
                period: '2015 — 2019',
              },
              skillsTitle: 'الكفاءات',
              skills: ['ERP Systems', 'Process Mapping', 'Team Leadership', 'KPI Dashboards', 'Operations'],
              languagesTitle: 'اللغات',
              languages: ['الكردية (اللغة الأم)', 'العربية (طلاقة)', 'الإنجليزية (متقدم)'],
            },
          ],
        },
        social: {
          badgeLabel: 'نموذج مفهومي من BASLUNE · سوشيال ميديا',
          aspectNote: '1080 × 1080 · 1:1',
          posts: [
            {
              id: 'cosmetics',
              industry: 'التجميل والعناية بالبشرة',
              format: 'إطلاق منتج · 1:1',
              brandName: 'AURA BOTANICS',
              headline: 'إشراقة يومية طبيعية',
              subline: 'سيروم فيتامين C للترطيب العميق بخلاصات نباتية نقية',
              cta: 'المجموعة الجديدة',
              captionNote: 'إخراج بصري دافئ بألوان الحجر والكتان لإبراز نقاء العبوة وتفاصيل الزجاج.',
            },
            {
              id: 'restaurant',
              industry: 'المطاعم والضيافة',
              format: 'قائمة موسمية · 1:1',
              brandName: 'OSTERIA NERO',
              headline: 'مذاق المساء الأصيل',
              subline: 'باستا طازجة محضّرة يدوياً مع الأعشاب والجبن المعتّق',
              cta: 'احجز طاولتك',
              captionNote: 'إضاءة دافئة وتكوين داكن أنيق يعكس أجواء المطاعم الراقية.',
            },
            {
              id: 'technology',
              industry: 'التكنولوجيا والأجهزة',
              format: 'إعلان منتج تقني · 1:1',
              brandName: 'KRONO LABS',
              headline: 'دقة هندسية في كل حركة',
              subline: 'وحدة التحكم M-01 المصنوعة من الألمنيوم المؤكسد والنحاس',
              cta: 'اكتشف المواصفات',
              captionNote: 'تصميم صناعي بتباين عالٍ مناسب لإطلاق المنتجات التقنية والصوتية.',
            },
            {
              id: 'fashion',
              industry: 'الأزياء والموضة',
              format: 'كتالوج الخريف · 1:1',
              brandName: 'MAISON SOLÈNE',
              headline: 'خطوط هادئة بتفصيل معماري',
              subline: 'معطف صوف طبيعي من الإصدار المحدود لموسم الخريف',
              cta: 'استعرض الكتالوج',
              captionNote: 'مساحات مفتوحة وخطوط تحريرية متوازنة على طراز مجلات الأزياء العالمية.',
            },
          ],
        },
        ui: {
          badgeLabel: 'نموذج مفهومي من BASLUNE · تصميم واجهة فقط (UI)',
          desktopLabel: 'سطح المكتب (Desktop)',
          mobileLabel: 'الجوال (Mobile)',
          previews: [
            {
              id: 'corporate',
              title: 'تصميم واجهة شركة فاخرة',
              subtitle: 'نموذج موقع استشارات مالية وإدارة أصول (سطح المكتب + الجوال)',
              domain: 'velora-advisory.sample',
              brand: 'VELORA ADVISORY',
              navItems: ['عن الشركة', 'الخدمات', 'التواصل'],
              heroKicker: 'استشارات مالية واستراتيجية',
              heroHeadline: 'حماية وتنمية رأس المال برؤية بعيدة المدى.',
              heroSub: 'وضوح مؤسسي وتوجيه استثماري دقيق يعتمد على الخصوصية والانضباط المالي.',
              cta: 'استشارة خاصة',
              metrics: [
                { label: 'أصول مُدارة', value: '$1.4B+' },
                { label: 'شركاء مؤسسيون', value: '38' },
                { label: 'معدل الاستمرارية', value: '99.2%' },
              ],
              captionNote: 'نموذج واجهة مؤسسية يوضح توزيع الشبكة البصرية والتباين وتوافق قائمة الجوال.',
            },
            {
              id: 'realestate',
              title: 'تصميم واجهة موقع عقارات حديث',
              subtitle: 'نموذج منصة عرض المشاريع السكنية الفاخرة (سطح المكتب + الجوال)',
              domain: 'arkana-estates.sample',
              brand: 'ARKANA ESTATES',
              navItems: ['العقارات', 'المخططات', 'استفسار'],
              heroKicker: 'مجمعات سكنية منتقاة',
              heroHeadline: 'عمارة هادئة مصممة لتتناغم مع الضوء الطبيعي.',
              heroSub: 'مجموعة محدودة من الفلل السكنية والشقق البانورامية بمعايير حياة عصرية.',
              cta: 'تصفح العقارات',
              metrics: [
                { label: 'المساحة الكلية', value: '420 m²' },
                { label: 'غرف النوم', value: '4 أجنحة' },
                { label: 'السعر الابتدائي', value: '$420,000' },
              ],
              captionNote: 'تصميم متزامن لسطح المكتب والجوال يعرض تفاصيل العقار والمواصفات وزر المعاينة.',
            },
          ],
        },
        content: {
          badgeLabel: 'نموذج مفهومي من BASLUNE · استراتيجية المحتوى',
          strategyBrand: 'ROAST & FORM CAFÉ — علامة مقهى مختص تجريبية',
          strategyTitle: 'خطة المحتوى والنشر الأسبوعية',
          objectiveLabel: 'الهدف الأساسي',
          objective: 'تعزيز ارتباط الجمهور بالعلامة وزيادة الزيارات المسائية عبر محتوى بصري وتعليمي هادئ.',
          toneLabel: 'نبرة الكتابة',
          tone: 'دافئة، بسيطة، ملهمة وبعيدة عن الضجيج الدعائي.',
          pillarsLabel: 'ركائز المحتوى',
          pillars: ['تفاصيل التحضير اليدوي', 'أجواء المكان اليومية', 'تثقيف محبي القهوة'],
          examplesTitle: '٣ أمثلة لأفكار منشورات مع نصوص جاهزة',
          examples: [
            {
              id: 'c1',
              pillar: 'تثقيف محبي القهوة',
              format: 'كاروسيل (٥ شرائح)',
              ideaTitle: 'لماذا تغيّر حرارة الماء مذاق كوبك الصباحي؟',
              caption:
                'الفارق بين كوب قهوة مرّ وكوب متوازن لا يتجاوز أربع درجات مئوية. تصفّح الدليل السريع لضبط تحضيرك المنزلي بدقة المقهى.',
              ctaLine: 'احفظ المنشور لتجربته صباح الغد.',
            },
            {
              id: 'c2',
              pillar: 'تفاصيل التحضير اليدوي',
              format: 'فيديو قصير / ريلز (٢٠ ثانية)',
              ideaTitle: 'الساعة الهادئة قبل فتح الأبواب',
              caption:
                'السابعة والربع صباحاً قبل وصول أول ضيف: معايرة الطحن الطازج، تدفئة الأكواب الخزفية، وبداية يوم متأنية.',
              ctaLine: 'نستقبلكم يومياً من الساعة ٨:٠٠ صباحاً.',
            },
            {
              id: 'c3',
              pillar: 'أجواء المكان اليومية',
              format: 'منشور صورة مفردة',
              ideaTitle: 'زاويتك الهادئة للقراءة والعمل المركّز',
              caption:
                'إضاءة نهارية ناعمة، موسيقى غير صاخبة، وفنجان فلات وايت محضّر بعناية لساعات عملك أو قراءتك المفضلة.',
              ctaLine: 'أشر إلى صديق يبحث عن مكان هادئ.',
            },
          ],
          calendarTitle: 'نموذج جدول المحتوى الأسبوعي',
          calendarColumns: {
            day: 'اليوم',
            format: 'الصيغة',
            pillar: 'ركيزة المحتوى',
            goal: 'الهدف',
          },
          calendarRows: [
            { day: 'السبت', format: 'كاروسيل', pillar: 'تثقيف محبي القهوة', goal: 'الحفظ والمشاركة' },
            { day: 'الإثنين', format: 'فيديو قصير', pillar: 'تفاصيل التحضير', goal: 'الوصول لجمهور جديد' },
            { day: 'الأربعاء', format: 'منشور مفرد', pillar: 'إبراز منتج من القائمة', goal: 'تحفيز الزيارة' },
            { day: 'الجمعة', format: 'ستوري تفاعلي', pillar: 'تصويت وسؤال للجمهور', goal: 'تعزيز التفاعل' },
          ],
        },
      },
    },
    contact: {
      title: 'تواصل معنا',
      subtitle:
        'لمناقشة فكرة أو مشروع جديد، يسعدنا تواصلك معنا مباشرة عبر قنواتنا الرسمية.',
      emailLabel: 'البريد الإلكتروني',
      whatsappLabel: 'تواصل عبر واتساب',
      instagramLabel: 'Instagram',
      tiktokLabel: 'TikTok',
    },
    footer: {
      statement: 'تكنولوجيا المستقبل بتصميم متقن.',
      copyright: '© 2026 BASLUNE. جميع الحقوق محفوظة.',
      backToTopAria: 'العودة إلى الأعلى',
    },
  },
};
