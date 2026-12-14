import { SiteLanguage } from '../siteContent';
import {
  ContentSampleItem,
  CvSampleItem,
  SocialSampleItem,
  UiSampleItem,
} from './types';

export type SampleStyleGroup =
  | 'minimal'
  | 'luxury'
  | 'corporate'
  | 'creative'
  | 'technical';

export type SampleServiceCategory = 'cv' | 'social' | 'ui' | 'content';

export interface UnifiedSampleReference {
  key: string;
  category: SampleServiceCategory;
  index: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  objective: string;
  styleGroup: SampleStyleGroup;
  rawItem: CvSampleItem | SocialSampleItem | UiSampleItem | ContentSampleItem;
}

export const SAMPLE_STYLE_LABELS: Record<
  SiteLanguage,
  Record<'all' | SampleStyleGroup, string>
> = {
  ku: {
    all: 'هەموو ستایلەکان',
    minimal: 'سادە و پاک',
    luxury: 'لوکس و ئیدیتۆریاڵ',
    corporate: 'فەرمی و کۆمپانیا',
    creative: 'داهێنەرانە',
    technical: 'تەکنیکی و مۆدێرن',
  },
  en: {
    all: 'All Styles',
    minimal: 'Minimal & Clean',
    luxury: 'Luxury & Editorial',
    corporate: 'Corporate & Structured',
    creative: 'Creative & Visual',
    technical: 'Technical & Modern',
  },
  ar: {
    all: 'كل الأساليب',
    minimal: 'بسيط ونظيف',
    luxury: 'فاخر وتحريري',
    corporate: 'مؤسسي ومنظم',
    creative: 'إبداعي وبصري',
    technical: 'تقني وعصري',
  },
};

export const CV_STYLE_GROUP_MAP: Record<CvSampleItem['id'], SampleStyleGroup> = {
  minimal: 'minimal',
  executive: 'corporate',
  modern: 'technical',
  creative: 'creative',
  corporate: 'corporate',
  academic: 'corporate',
  ats: 'minimal',
  graduate: 'minimal',
  technical: 'technical',
  elegant: 'luxury',
};

export const SOCIAL_STYLE_GROUP_MAP: Record<
  SocialSampleItem['id'],
  SampleStyleGroup
> = {
  cosmetics: 'luxury',
  restaurant: 'luxury',
  technology: 'technical',
  fashion: 'creative',
  realestate: 'corporate',
  healthcare: 'minimal',
  education: 'creative',
  fitness: 'technical',
  luxury: 'luxury',
  business: 'corporate',
};

export const UI_STYLE_GROUP_MAP: Record<UiSampleItem['id'], SampleStyleGroup> = {
  corporate: 'corporate',
  realestate: 'minimal',
  skincare: 'luxury',
  fintech: 'technical',
  hospitality: 'luxury',
  architecture: 'creative',
  horology: 'luxury',
  academy: 'minimal',
  clinic: 'minimal',
  audio: 'technical',
};

export const CONTENT_STYLE_GROUP_MAP: Record<string, SampleStyleGroup> = {
  cafe: 'minimal',
  skincare: 'luxury',
  tech: 'technical',
  fashion: 'creative',
  realestate: 'corporate',
  fitness: 'technical',
  healthcare: 'minimal',
  education: 'creative',
  restaurant: 'luxury',
  corporate: 'corporate',
};

export const DESIGN_OBJECTIVES: Record<
  SiteLanguage,
  Record<SampleServiceCategory, Record<string, string>>
> = {
  ku: {
    cv: {
      minimal: 'پێشکەشکردنی پاشخانی پیشەیی بە خوێندنەوەی خێرا و نەبوونی هیچ شتێکی زیادە.',
      executive: 'جیاکردنەوەی دەستکەوتی بەڕێوەبردن لە زانیارییە گشتییەکان بۆ بڕیاردەرانی باڵا.',
      modern: 'دەرخستنی خێرایی گەشەی کار و ئامرازە تەکنیکییەکان لە سەرپەڕێکی کارادا.',
      creative: 'هاوسەنگکردنی کارە داهێنەرانەکان لەگەڵ ڕێکخستنی پڕۆفیشناڵ بێ قەرەباڵغی.',
      corporate: 'گونجاندن لەگەڵ چاوەڕوانیی بانک، وردبینی و دامەزراوە فەرمییەکان.',
      academic: 'ڕێکخستنی پلەی زانستی، وانەوتنەوە و بڵاوکراوەکان لە پێکهاتەیەکی فەرمی.',
      ats: 'مسۆگەرکردنی خوێندنەوەی ١٠٠٪ لەلایەن نەرمەکاڵاکانی پشکنینی سیڤییەوە.',
      graduate: 'بەرزکردنەوەی بەهای خوێندن، ڕاهێنان و پڕۆژەی دەرچوون پێش ئەزموونی درێژ.',
      technical: 'پێشاندانی ستاکی تەکنەلۆژی و ئەنجامی ئەندازیاری بە زمانێکی تەکنیکی ڕوون.',
      elegant: 'دروستکردنی یەکەم هەستی لوکس و متمانە بۆ بوارەکانی میوانداری و مۆدە.',
    },
    social: {
      cosmetics: 'پاراستنی پاکێتی وێنەی بەرهەم و ڕاکێشانی سەرنج بۆ تێکست بە چوارچێوەیەکی ناسک.',
      restaurant: 'گواستنەوەی کەشوهەوای گەرم و تامە تایبەتەکان بە تەنها یەک نیگا لە فیددا.',
      technology: 'نیشاندانی وردەکاریی تەکنیکی و ڕەنگی مەت بە ستایلی ئەندازیاریی مۆدێرن.',
      fashion: 'پاراستنی دەرکەوتنی قوماش و پۆشاک بێ ئەوەی دەقەکان سەرنج ببەن.',
      realestate: 'گەیاندنی زانیاریی یەکە و قەبارە لە شریتێکی خوارەوەی پاک و جێمتمانە.',
      healthcare: 'دروستکردنی هەستی ئارامی، پاکژی و متمانەی کلینیکی لە سۆشیال میدیا.',
      education: 'پێشاندانی ناونووسین و خولی نوێ بە ڕوونی و ئاراستەکردنی خێرا.',
      fitness: 'دەربڕینی هێز و دیسپلین بە کۆنتراستی بەرز و پەیامی ڕاستەوخۆ.',
      luxury: 'جێگیرکردنی سەرنج لە ناوەند بۆ پاراستنی وردەکاریی کاتژمێر و بەرهەمی بەنرخ.',
      business: 'پێشکەشکردنی ئۆفەری B2B بە پەناڵی ڕێک و متمانەپێکراو بۆ خاوەنکاران.',
    },
    ui: {
      corporate: 'گەیاندنی متمانەی دارایی و کۆکردنەوەی ژمارە سەرەکییەکان لە یەکەم شاشەدا.',
      realestate: 'ئاوێتەکردنی وێنەی تەلارسازی لەگەڵ داتای ڕووبەر بە ڕێژەی هاوسەنگ.',
      skincare: 'دابینکردنی ئەزموونی گەڕانی ئارام بۆ فرۆشگای جوانکاری و ڕۆتینەکان.',
      fintech: 'ڕێکخستنی میتریک و هێڵکاریی دارایی لە داشبۆردێکی ڕوون و بێ ماندووکردن.',
      hospitality: 'ئاسانکردنی دۆزینەوەی مێنو و حیجزکردنی مێز لە مۆبایل و کۆمپیوتەردا.',
      architecture: 'بەجێهێشتنی مەودای فراوان بۆ وێنەی بینا و ڕێژەی ئەندازەیی.',
      horology: 'پێشاندانی کالیبەر و چاپی سنووردار لە کەشێکی تاریکی ئارام و بەرزدا.',
      academy: 'پۆلێنکردنی کۆرسەکان و ڕێژەی تەواوکردن بۆ خوێندکارانی نوێ.',
      clinic: 'سادەکردنی ناسینی پزیشکان و دیاریکردنی کات بێ دڵەڕاوکێ.',
      audio: 'جەختکردنەوە لە تایبەتمەندیی دەنگی و دیزاینی کانزایی ئامێرەکە.',
    },
    content: {
      cafe: 'دروستکردنی پەیوەندیی سۆزداری و خووە ڕۆژانەییەکان بێ ڕێکلامی ڕەق.',
      skincare: 'بونیادنانی متمانە لە ڕێگەی فێرکاری پێکهاتەکان پێش فرۆشتنی پاکێج.',
      tech: 'سەلماندنی کوالیتیی دروستکردن و ڕێکخستنی ژینگەی کار بە ڤیدیۆی کورت.',
      fashion: 'پێشفرۆشتنی کۆمەڵەی سنووردار بە گێڕانەوەی چیرۆکی دوورین و قوماش.',
      realestate: 'هاندانی سەردانی مەیدانی بە پیشاندانی ڕووناکی و پلانی ناوەوە.',
      fitness: 'زیادکردنی ناونووسینی پۆلەکان بە فێرکاری تەکنیکی ڕاستەقینە.',
      healthcare: 'کەمکردنەوەی ترسی کلینیک بە وەڵامدانەوەی پرسیارە باوەکانی نەخۆش.',
      education: 'پیشاندانی پڕۆژەی خوێندکاران وەک باشترین بەڵگە بۆ ناونووسین.',
      restaurant: 'پڕکردنەوەی حەجزی پێنجشەممە و هەینی پێش هاتنی کۆتایی هەفتە.',
      corporate: 'دەرکەوتنی بەڕێوەبەران وەک سەرچاوەی زانیاریی بازرگانی لە LinkedIn و سۆشیال.',
    },
  },
  en: {
    cv: {
      minimal: 'Deliver instant readability of roles and metrics with disciplined whitespace.',
      executive: 'Separate strategic governance achievements from contact metadata for senior hiring boards.',
      modern: 'Spotlight growth track record and core tools within a structured architectural banner.',
      creative: 'Present visual direction work alongside readable editorial hierarchy.',
      corporate: 'Meet audit, banking, and institutional expectations with tabular rigor.',
      academic: 'Elevate research output, grants, and degrees in a formal scholarly cadence.',
      ats: 'Ensure clean machine parsing across corporate recruitment software without losing clarity.',
      graduate: 'Lead with academic honors, capstones, and internships before long work history.',
      technical: 'Surface cloud architecture metrics and system stack tokens concisely.',
      elegant: 'Establish refined poise for luxury hospitality, salons, and private client roles.',
    },
    social: {
      cosmetics: 'Frame botanical glass silhouettes cleanly inside a quiet editorial hairline border.',
      restaurant: 'Convey evening warmth and chef craftsmanship in a single scroll-stopping post.',
      technology: 'Pair studio hardware lighting with crisp monospace spec framing.',
      fashion: 'Respect textile drape and silhouette while grounding campaign copy cleanly.',
      realestate: 'Deliver unit area and architectural clarity through a structured base ledger.',
      healthcare: 'Project sterile calm and approachable medical trust across patient feeds.',
      education: 'Announce upcoming cohorts with scannable admissions hierarchy.',
      fitness: 'Communicate disciplined training intensity through high-contrast framing.',
      luxury: 'Preserve unobstructed focus on heirloom dial details within a museum-grade frame.',
      business: 'Package B2B advisory offers cleanly without noisy discount badges.',
    },
    ui: {
      corporate: 'Establish institutional credibility and direct briefing routing above the fold.',
      realestate: 'Balance architectural photography with scannable residence floorplan metrics.',
      skincare: 'Support calm product exploration and ritual bundles across desktop and mobile.',
      fintech: 'Organize dense cashflow telemetry and approval triggers without visual fatigue.',
      hospitality: 'Turn tasting menus and seating availability into effortless reservation actions.',
      architecture: 'Give generous room to studio stonework, light studies, and archive metrics.',
      horology: 'Showcase limited-run calibers against deep obsidian contrast and gold accents.',
      academy: 'Clarify learning tracks, mentor support, and outcomes for prospective cohorts.',
      clinic: 'Reduce patient friction by pairing specialist trust with instant visit triggers.',
      audio: 'Present milled acoustic hardware alongside measurable frequency specifications.',
    },
    content: {
      cafe: 'Cultivate morning sanctuary habits without loud promotional urgency.',
      skincare: 'Build formulation trust through concise ingredient education before bundle offers.',
      tech: 'Demonstrate build durability and workspace calm through short tactile clips.',
      fashion: 'Drive numbered pre-orders through fabric provenance and tailoring notes.',
      realestate: 'Convert serious buyers by spotlighting natural light and spatial flow.',
      fitness: 'Fill early morning coaching cohorts using practical biomechanics proof.',
      healthcare: 'Lower patient hesitation via empathetic diagnostic FAQ posts.',
      education: 'Prove curriculum rigor using real graduate redesigns and roadmaps.',
      restaurant: 'Fill Thursday and Friday tasting tables ahead of the weekend.',
      corporate: 'Position advisory partners as analytical voices for executive decision makers.',
    },
  },
  ar: {
    cv: {
      minimal: 'تقديم المسار المهني بوضوح فوري وهندسة فراغات مريحة للعين.',
      executive: 'فصل الإنجازات القيادية عن البيانات الشخصية لإقناع لجان التوظيف العليا.',
      modern: 'إبراز مؤشرات النمو والأدوات الرقمية ضمن رأس معماري واضح.',
      creative: 'موازنة الحس الفني والمعارض مع تسلسل نصي منظم وسهل القراءة.',
      corporate: 'تلبية معايير البنوك ومؤسسات التدقيق بتنسيق جدولي صارم.',
      academic: 'ترتيب الدرجات العلمية والأبحاث المحكمة بأسلوب أكاديمي رصين.',
      ats: 'ضمان قراءة آلية دقيقة عبر أنظمة التوظيف الدولية دون تعقيد بصري.',
      graduate: 'تقديم التفوق الدراسي ومشاريع التخرج في صدارة الصفحة.',
      technical: 'عرض البنية التقنية ومؤشرات الأداء الهندسي بلغة واضحة للمختصين.',
      elegant: 'منح انطباع أولي راقٍ يلائم قطاعات الضيافة الفاخرة والأزياء.',
    },
    social: {
      cosmetics: 'تأطير عبوات العناية ببشرة نقية داخل خطوط هادئة تحفظ جمال الصورة.',
      restaurant: 'نقل دفء الضيافة المسائية وفن الطهي من النظرة الأولى.',
      technology: 'مزاوجة إضاءة الاستوديو الداكنة مع مواصفات تقنية منظمة.',
      fashion: 'الحفاظ على حضور القصة والأقمشة دون حجب عناصر الإطلالة.',
      realestate: 'عرض المساحات والبيانات المعمارية في شريط سفلي منظم وموثوق.',
      healthcare: 'بث الطمأنينة والنظافة الطبية في منشورات العيادة اليومية.',
      education: 'إعلان الدفعات التدريبية الجديدة بتسلسل واضح يشجع على التسجيل.',
      fitness: 'عكس طاقة الانضباط والتدريب بتباين لوني قوي ورسالة مباشرة.',
      luxury: 'حماية مركزية الساعة وتفاصيل المعدن داخل إطار متحفي هادئ.',
      business: 'تقديم عروض الشركات بأسلوب احترافي خالٍ من الضجيج البصري.',
    },
    ui: {
      corporate: 'ترسيخ الثقة المؤسسية وتسهيل حجز الاجتماعات من الشاشة الأولى.',
      realestate: 'الموازنة بين التصوير المعماري وبطاقات المساحات والمخططات.',
      skincare: 'توفير تصفح هادئ ومريح لمنتجات العناية وروتين البشرة.',
      fintech: 'تنظيم المؤشرات المالية والتدفقات النقدية في لوحة تحكم مريحة.',
      hospitality: 'تحويل قائمة التذوق وتوافر الطاولات إلى خطوات حجز فورية.',
      architecture: 'منح مساحة واسعة لصور المشاريع والنسب المكانية الهادئة.',
      horology: 'إبراز الإصدارات المحدودة على خلفية سوداء مطفية ولمسات ذهبية.',
      academy: 'توضيح المسارات الدراسية ونسب الإتمام لطلبة الدفعات الجديدة.',
      clinic: 'تبسيط التعرف على الأطباء وحجز المواعيد في تجربة هادئة.',
      audio: 'عرض الأجهزة الصوتية الدقيقة مع جدول المواصفات الهندسية.',
    },
    content: {
      cafe: 'بناء ارتباط يومي مع طقوس الصباح دون أسلوب ترويجي صاخب.',
      skincare: 'بناء الثقة عبر التثقيف بالمكونات قبل طرح المجموعات الكاملة.',
      tech: 'إثبات متانة التصنيع وجمال ترتيب المكتب بمقاطع قصيرة.',
      fashion: 'تحفيز الحجز المسبق للقطع المرقمة عبر إبراز الأقمشة والخياطة.',
      realestate: 'تحويل المهتمين إلى زيارات ميدانية بإبراز الإضاءة والممرات.',
      fitness: 'إشغال حصص الصباح الجماعية بمحتوى تدريبي عملي واقعي.',
      healthcare: 'تبديد قلق المراجعين عبر منشورات واضحة عن الفحص المبكر.',
      education: 'إبراز أعمال الطلبة كأقوى دليل على جودة المنهج العملي.',
      restaurant: 'تعبئة حجوزات الخميس والجمعة قبل حلول عطلة نهاية الأسبوع.',
      corporate: 'ترسيخ صوت المستشارين كمرجع تحليلي لمتخذي القرار.',
    },
  },
};
