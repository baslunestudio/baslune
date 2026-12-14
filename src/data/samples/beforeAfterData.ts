import { SiteLanguage } from '../siteContent';
import { SampleServiceCategory } from './sampleMetadata';

export interface BeforeAfterCase {
  id: SampleServiceCategory;
  index: string;
  categoryLabel: string;
  title: string;
  contextNote: string;
  beforeTitle: string;
  beforeBullets: string[];
  afterTitle: string;
  afterBullets: string[];
}

export interface LocalizedBeforeAfterContent {
  kicker: string;
  title: string;
  subtitle: string;
  disclaimerBadge: string;
  beforeLabel: string;
  afterLabel: string;
  bothModeLabel: string;
  requestSimilarLabel: string;
  cases: BeforeAfterCase[];
}

export const BEFORE_AFTER_DATA: Record<SiteLanguage, LocalizedBeforeAfterContent> = {
  ku: {
    kicker: 'بەراوردی کۆنسێپتی دیزاین',
    title: 'پێش و دوای (Before & After)',
    subtitle:
      'کاریگەریی دیزاینی ڕێک لە کۆنسێپتدا — بەراوردێکی بینراوی نێوان پێکهاتەی سەرەتایی و دیزاینی ڕێکخراوی BASLUNE.',
    disclaimerBadge: 'بەراوردی کۆنسێپت · پڕۆژەی کڕیاری ڕاستەقینە نییە',
    beforeLabel: 'پێش · کۆنسێپتی سەرەتایی',
    afterLabel: 'دوای · دیزاینی BASLUNE',
    bothModeLabel: 'هەردووک',
    requestSimilarLabel: 'داواکردنی ئەم ئاستە',
    cases: [
      {
        id: 'cv',
        index: '01',
        categoryLabel: 'دیزاینی CV',
        title: 'ڕێکخستنی پەڕەی زانیاری و تایپۆگرافی',
        contextNote: 'گۆڕینی دەقێکی قەرەباڵغ و بێ فۆرمات بۆ پێکهاتەیەکی خوێنراو و ئامادە بۆ هەڵسەنگاندن.',
        beforeTitle: 'دەقی تێکەڵ و بێ پێشینە',
        beforeBullets: [
          'هەموو زانیارییەکان بە یەک قەبارە و بێ جیاکاریی سەردێڕ',
          'بوونی بۆشایی تەنگ و ناهاوسەنگ لە نێوان ڕۆڵەکان',
          'بەروار و ناونیشانەکان تێکەڵ دەبن لە کاتی خوێندنەوەی خێرادا',
        ],
        afterTitle: 'ستوونی هێمن و پێوانەیی BASLUNE',
        afterBullets: [
          'سەردێڕی ڕوون و هێڵی ناسکی شامپەین بۆ جیاکردنەوەی بەشەکان',
          'ڕیزبەندیی خوێندنەوەی ٥ چرکەیی بۆ بەرپرسانی دامەزراندن',
          'پاراستنی ئاراستەی ژمارە و ئیمەیڵ بە وردی لە RTL و LTR',
        ],
      },
      {
        id: 'social',
        index: '02',
        categoryLabel: 'دیزاینی سۆشیال میدیا',
        title: 'بەهادان بە وێنە و پەیامی ڕێکلام',
        contextNote: 'گۆڕینی پۆستێکی ئاسایی بە دەقی داپۆشراو بۆ پۆستێکی گرافیکیی هاوسەنگ لە قەبارەی ١:١.',
        beforeTitle: 'فۆنتی زۆر و پەراوێزی تێکەڵ',
        beforeBullets: [
          'قەرەباڵغکردنی ناوەڕاستی وێنەکە بە نووسینی گەورە',
          'نەبوونی کۆنتراستی گونجاو لە نێوان تێکست و باکگراوند',
          'نەبوونی پێکهاتەیەکی یەکگرتوو بۆ براندەکە لە فیددا',
        ],
        afterTitle: 'ئاڕاستەکردنی هونەری ١:١',
        afterBullets: [
          'پاراستنی وێنەی بەرهەم و سێبەری نەرمی خوێندنەوە',
          'جیاکردنەوەی ناونیشان، پەیام و بانگەوازی کۆتایی بە ڕێکی',
          'ناسنامەیەکی یەکگرتوو کە لە یەک نیگادا دەناسرێتەوە',
        ],
      },
      {
        id: 'ui',
        index: '03',
        categoryLabel: 'دیزاینی ڕووکاری وێبسایت UI',
        title: 'پێکهاتەی شاشەی سەرەکی پێش دروستکردن',
        contextNote: 'بەراوردی دیزاینی ڕووکار تەنها — جیاوازیی نێوان شاشەیەکی پڕ زانیاری و ڕووکارێکی ئامانجدار.',
        beforeTitle: 'ڕووکاری بێ ئاراستە و تێکچڕژاو',
        beforeBullets: [
          'زیاد لە یەک دوگمەی سەرەکی کە سەردانکەر سەرلێدەشێوێنێت',
          'دابەشبوونی ناڕێک لە نێوان شاشەی کۆمپیوتەر و مۆبایل',
          'تیتر و دوگمەکان یەک ئاستی کۆنتراستیان هەیە',
        ],
        afterTitle: 'پەڕەی ڕوون بۆ UI Design Only',
        afterBullets: [
          'سەردێڕی سەرەکی دیار و یەک هەنگاوی سەرەکیی داواکردن',
          'دابەشبوونی هاوسەنگ لە دێسکتۆپ و مۆبایلدا بێ تەسکبوونەوە',
          'تۆنی ڕەنگ و سپەیسی ئارام گونجاو لەگەڵ براندەکە',
        ],
      },
      {
        id: 'content',
        index: '04',
        categoryLabel: 'ناوەڕۆک و بیرۆکە',
        title: 'لە کەپشنی هەڕەمەکییەوە بۆ پلانی ناوەڕۆک',
        contextNote: 'چۆن بیرۆکەی پۆستێکی ئاسایی دەگۆڕدرێت بۆ کەپشنێکی ئامانجدار لە ناو خشتەیەکدا.',
        beforeTitle: 'نووسینی گشتی و بێ پلان',
        beforeBullets: [
          '«باشترین بەرهەم لامانە، ئێستا نامە بنێرن!» بێ جیاکاری',
          'نەبوونی هۆکارێک بۆ ئەوەی بینەر پۆستەکە هەڵبگرێت',
          'دووبارەبوونەوەی هەمان شێواز لە هەموو ڕۆژەکانی هەفتە',
        ],
        afterTitle: 'ستراتیژی پایەدار و کەپشنی کورت',
        afterBullets: [
          'سەرەتایەک کە سەرنج ڕابکێشێت و کێشەیەکی ڕاستەقینە باس بکات',
          'دابەشکردنی ناوەڕۆک بەسەر فێرکاری، متمانە و ئۆفەردا',
          'دەنگێکی جێگیر بە کوردی، عەرەبی یان ئینگلیزی',
        ],
      },
    ],
  },
  en: {
    kicker: 'Visual Concept Comparison',
    title: 'Before & After',
    subtitle:
      'How measured structure transforms visual clarity — side-by-side conceptual comparisons showing raw baseline layouts next to refined BASLUNE studio composition.',
    disclaimerBadge: 'Fictional Concept Comparison · Not a Real Client Claim',
    beforeLabel: 'Before · Raw Baseline',
    afterLabel: 'After · BASLUNE Concept',
    bothModeLabel: 'Both',
    requestSimilarLabel: 'Request this standard',
    cases: [
      {
        id: 'cv',
        index: '01',
        categoryLabel: 'CV Design',
        title: 'Typographic Hierarchy & Scannability',
        contextNote: 'Comparing an unformatted text block against a calm editorial hierarchy built for rapid hiring review.',
        beforeTitle: 'Dense text with flat visual priority',
        beforeBullets: [
          'Uniform font weights that blur job titles and dates together',
          'Cramped margins leaving zero visual breathing room',
          'Inconsistent alignment between roles and metadata',
        ],
        afterTitle: 'Editorial grid & clean contrast',
        afterBullets: [
          'Instant 5-second visual hierarchy via ruled section breaks',
          'Clear separation of role titles, periods, and impact points',
          'Isolated LTR numbers and contact strings inside RTL/LTR sheets',
        ],
      },
      {
        id: 'social',
        index: '02',
        categoryLabel: 'Social Media Design',
        title: 'Campaign Framing & Scroll Readability',
        contextNote: 'Moving from crowded promotional text over raw photos to disciplined 1:1 art direction.',
        beforeTitle: 'Cluttered type obscuring imagery',
        beforeBullets: [
          'Oversized stickers covering core product details',
          'Low contrast text competing with bright background textures',
          'No repeatable grid tying posts into one brand voice',
        ],
        afterTitle: 'Art-directed 1:1 square system',
        afterBullets: [
          'Measured gradient scrims keeping photography unobstructed',
          'Crisp brand badge, headline, and clear single call-to-action',
          'Consistent proportions ready for Instagram & grid cohesion',
        ],
      },
      {
        id: 'ui',
        index: '03',
        categoryLabel: 'Website UI Design',
        title: 'Landing Page Focus (UI Design Only)',
        contextNote: 'UI layout comparison only — transforming scattered navigation into calm visual flow.',
        beforeTitle: 'Unclear primary action & crowding',
        beforeBullets: [
          'Multiple competing buttons fighting for user attention',
          'Weak mobile stacking where key metrics collapse unevenly',
          'Flat surfaces offering no trust separation',
        ],
        afterTitle: 'Disciplined UI Architecture',
        afterBullets: [
          'Single decisive above-the-fold headline and call-to-action',
          'Purposeful desktop + mobile responsive grid alignment',
          'Calibrated contrast surfaces matched to sector tone',
        ],
      },
      {
        id: 'content',
        index: '04',
        categoryLabel: 'Content & Concepts',
        title: 'Generic Promo vs. Pillar Strategy',
        contextNote: 'Replacing generic sales lines with structured hooks, brand tone, and repeatable weekly cadence.',
        beforeTitle: 'Ad-hoc generic sales captions',
        beforeBullets: [
          'Repetitive "Best quality, DM now" copy without context',
          'Zero educational or trust-building angle for saves',
          'No cohesive rhythm across formats and days',
        ],
        afterTitle: 'Pillar-led editorial brief',
        afterBullets: [
          'Scroll-stopping hook grounded in specific audience insight',
          'Balanced weekly rotation across education, craft, and action',
          'Natural voice tailored for Kurdish, Arabic, or English',
        ],
      },
    ],
  },
  ar: {
    kicker: 'مقارنة بصرية للتصميم',
    title: 'قبل وبعد (Before & After)',
    subtitle:
      'أثر التنظيم البصري في وضوح الرسالة — مقارنات مفاهيمية توضح الفارق بين العرض العشوائي الخام والتكوين الهندسي الهادئ بأسلوب BASLUNE.',
    disclaimerBadge: 'مقارنة مفاهيمية افتراضية · وليست حالة عميل حقيقي',
    beforeLabel: 'قبل · نموذج أولي خام',
    afterLabel: 'بعد · تصميم BASLUNE',
    bothModeLabel: 'كلاهما',
    requestSimilarLabel: 'اطلب هذا المستوى',
    cases: [
      {
        id: 'cv',
        index: '01',
        categoryLabel: 'تصميم CV',
        title: 'ترتيب التدرج البصري وسهولة القراءة',
        contextNote: 'مقارنة نص مزدحم بدون تنسيق مع ورقة منظمة لقراءة سريعة من مسؤولي التوظيف.',
        beforeTitle: 'كتلة نصية متشابكة بلا أولوية',
        beforeBullets: [
          'تساوي أحجام الخطوط يضيع العناوين والمناصب',
          'هوامش ضيقة تمنح إحساساً بالازدحام والملل',
          'عدم ثبات اتجاه الأرقام والتواريخ داخل النص',
        ],
        afterTitle: 'تنسيق تحريري متوازن من BASLUNE',
        afterBullets: [
          'تدرج بصري واضح يبرز الخبرة والإنجازات خلال ثوانٍ',
          'فواصل دقيقة بين الأقسام تحافظ على راحة العين',
          'ضبط مثالي للغة العربية والكوردية والإنجليزية',
        ],
      },
      {
        id: 'social',
        index: '02',
        categoryLabel: 'تصميم السوشيال ميديا',
        title: 'حماية الصورة وتنظيم رسالة المنشور',
        contextNote: 'الانتقال من كتابة عشوائية فوق الصورة إلى تصميم ١:١ متزن وواضح الهوية.',
        beforeTitle: 'تداخل النصوص مع تفاصيل الصورة',
        beforeBullets: [
          'نصوص كبيرة تحجب المنتج الرئيسي في الكادر',
          'ضعف التباين اللوني يصعّب قراءة العنوان',
          'غياب خط بصري موحد يربط منشورات الحساب',
        ],
        afterTitle: 'تكوين غرافيكي متزن ١:١',
        afterBullets: [
          'تدرجات لونية ذكية تحافظ على إبراز المنتج بنقاء',
          'توزيع متناغم للشعار، العنوان الرئيسي، والدعوة للإجراء',
          'هوية بصرية قابلة للتكرار عبر سلسلة المنشورات',
        ],
      },
      {
        id: 'ui',
        index: '03',
        categoryLabel: 'تصميم واجهات المواقع UI',
        title: 'تنظيم الشاشة الأولى (UI فقط)',
        contextNote: 'مقارنة تصميم واجهة فقط — تحويل التشتت إلى مسار تصفح واضح في الحاسوب والجوال.',
        beforeTitle: 'تشتت الانتباه وضعف الاستجابة',
        beforeBullets: [
          'أزرار كثيرة متنافسة دون مسار واضح للزائر',
          'تكدس البطاقات عند التحويل إلى شاشة الجوال',
          'غياب الفصل الواضح بين العناوين والمؤشرات',
        ],
        afterTitle: 'هندسة واجهة مدروسة UI Only',
        afterBullets: [
          'عنوان محوري واضح وزر إجراء أساسي واحد',
          'تخطيط مدروس يجمع معاينة الحاسوب والجوال بتناغم',
          'تباين مريح ومساحات فارغة ترفع ثقة الزائر',
        ],
      },
      {
        id: 'content',
        index: '04',
        categoryLabel: 'المحتوى والأفكار',
        title: 'من النصوص العامة إلى خطة محتوى متماسكة',
        contextNote: 'تحويل العبارات الترويجية المتكررة إلى أفكار منشورات مترابطة وجدول نشر عملي.',
        beforeTitle: 'عبارات بيع تقليدية بلا سياق',
        beforeBullets: [
          'نصوص مكررة مثل "أفضل جودة تواصل معنا" دون قيمة مضافة',
          'غياب الفكرة الافتتاحية التي تشجع على الحفظ أو التفاعل',
          'عشوائية في تنويع صيغ النشر خلال الأسبوع',
        ],
        afterTitle: 'استراتيجية محاور ونبرة واضحة',
        afterBullets: [
          'خطاف افتتاحي يعالج اهتمام العميل بأسلوب ذكي',
          'توزيع متوازن بين التثقيف وبناء الثقة والبيع',
          'صياغة متناسقة بالكوردية أو العربية أو الإنجليزية',
        ],
      },
    ],
  },
};
