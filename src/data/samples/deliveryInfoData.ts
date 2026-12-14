import { SiteLanguage } from '../siteContent';
import { SampleServiceCategory } from './sampleMetadata';

export interface ServiceDeliverySpec {
  id: SampleServiceCategory;
  title: string;
  includes: string[];
  clientProvides: string[];
  revisionPolicy: string;
  deliveryExpectation: string;
}

export interface LocalizedDeliveryContent {
  kicker: string;
  title: string;
  subtitle: string;
  confirmationBadge: string;
  labels: {
    includes: string;
    clientProvides: string;
    revisionPolicy: string;
    deliveryExpectation: string;
  };
  services: ServiceDeliverySpec[];
}

export const DELIVERY_INFO_DATA: Record<SiteLanguage, LocalizedDeliveryContent> = {
  ku: {
    kicker: 'ڕوونیی گەیاندن و مەرجەکان',
    title: 'چۆنیەتی ئامادەکردن و ڕادەستکردنی کارەکان',
    subtitle:
      'پێش دەستپێکردنی هەر پڕۆژەیەک لە ڕێگەی WhatsApp، وردەکاریی تەواو، کات و گۆڕانکارییەکان پشتڕاست دەکرێنەوە.',
    confirmationBadge: 'کات و ژمارەی پێداچوونەوە بەپێی قەبارەی پڕۆژە پشتڕاست دەکرێنەوە',
    labels: {
      includes: 'چی لە خزمەتگوزارییەکەدایە',
      clientProvides: 'ئەوەی کڕیار دەبێت بینێرێت',
      revisionPolicy: 'سیاسەتی پێداچوونەوە و گۆڕانکاری',
      deliveryExpectation: 'چاوەڕوانیی کاتی گەیاندن',
    },
    services: [
      {
        id: 'cv',
        title: 'دیزاینی CV',
        includes: [
          'ڕێکخستنی تایپۆگرافی و پێکهاتەی ستوونەکان بە ستانداردی هەڵبژێردراو',
          'ناردنی فایلی کۆتایی بە فۆرماتی PDF ئامادە بۆ چاپ و ناردنی ئۆنلاین',
        ],
        clientProvides: [
          'دەقی تەواوی زانیارییەکان (ناو، ئەزموون، خوێندن، کارامەیی)',
          'ناونیشانی کار و زمانە خوازراوەکان (کوردی، عەرەبی یان ئینگلیزی)',
          'ستایلی پەسەندکراو لە نموونەکان و وێنە ئەگەر پێویست بێت',
        ],
        revisionPolicy:
          'پێداچوونەوەی دەق و ڕێکخستنی بچووک لە قۆناغی پێش گەیاندنی کۆتایی ئەنجام دەدرێت؛ سنووری پێداچوونەوە لەسەر بنەمای پاکێج و کاتی گفتوگۆ دیاری دەکرێت (Subject to confirmation).',
        deliveryExpectation:
          'کاتی تەواوکردن جێگیر نییە بۆ هەموو دۆخێک و پێش دەستپێکردن لە WhatsApp دوای پشکنینی زانیارییەکان دیاری و پشتڕاست دەکرێتەوە.',
      },
      {
        id: 'social',
        title: 'دیزاینی سۆشیال میدیا',
        includes: [
          'دیزاینی گرافیکیی پۆستەکان بە قەبارەی ستاندارد (1080×1080 یان 4:5)',
          'ناردنی فایل بە کوالێتی بەرزی PNG/JPG ئامادە بۆ بڵاوکردنەوە',
        ],
        clientProvides: [
          'لۆگۆ (ئەگەر هەبێت)، ڕەنگە خوازراوەکان و ناونیشانی پۆستەکان',
          'وێنەی بەرهەم یان مەبەستی سەرەکی بۆ هەر پۆستێک',
          'زانیاریی ئۆفەر، نرخ یان پەیامی بانگەواز',
        ],
        revisionPolicy:
          'هەر گۆڕانکارییەکی ڕەنگ، فۆنت یان جێگەی تێکست پێش ناردنی کۆتایی هاوئاهەنگ دەکرێت؛ وردەکاریی ژمارەی پێداچوونەوە بەپێی ژمارەی پۆستەکان لە کاتی پشتڕاستکردنەوەدا دیاری دەکرێت.',
        deliveryExpectation:
          'کاتی ئامادەبوون پشت دەبەستێت بە ژمارەی پۆستە داواکراوەکان و ئامادەبوونی وێنە و دەق، و پێش دەستپێک لە WhatsApp پشتڕاست دەکرێتەوە.',
      },
      {
        id: 'ui',
        title: 'دیزاینی ڕووکاری وێبسایت (UI Design Only)',
        includes: [
          'دیزاینی بینراوی پەڕەی سەرەکی بۆ کۆمپیوتەر و مۆبایل',
          'پیشاندانی پێکهاتەی ڕەنگ، تایپۆگرافی، کارتەکان و بەشە سەرەکییەکان (تەنها UI)',
        ],
        clientProvides: [
          'ئامانجی وێبسایت، جۆری کار و ناوەڕۆکی بەشە سەرەکییەکان',
          'ناسنامەی براند یان نموونەی ئەو ڕووکارانەی کە سەرسامیانن',
          'تێبینی لەسەر ئەوەی کۆدکردن لە دەرەوەی ئەم پاکێجەیە',
        ],
        revisionPolicy:
          'پێداچوونەوەی پێکهاتە و تایپۆگرافی لە نێوان قۆناغی دیزاینی سەرەتایی و ڕادەستکردن ئەنجام دەدرێت؛ مەودای گۆڕانکاری بەپێی ڕێککەوتنی سەرەتا پشتڕاست دەکرێتەوە.',
        deliveryExpectation:
          'کاتی پێشکەشکردنی یەکەم کۆنسێپت و ڕادەستکردنی فایلی UI دوای ناسینی قەبارەی پەڕەکە لە گفتوگۆی WhatsApp دیاری دەکرێت.',
      },
      {
        id: 'content',
        title: 'ناوەڕۆک و بیرۆکە',
        includes: [
          'پێشکەشکردنی ٥ بیرۆکەی پۆست لەگەڵ کەپشنی ئامادە و CTA',
          'پێشنیاری هێڵی گشتیی ناوەڕۆک بە زمانی کوردی، عەرەبی یان ئینگلیزی',
        ],
        clientProvides: [
          'ناوی براند، جۆری بەرهەم/خزمەتگوزاری و کڕیاری ئامانجدار',
          'هەر ئۆفەرێک، زانیارییەکی تایبەت یان شێوازی قسەکردنی براندەکە',
        ],
        revisionPolicy:
          'هەموارکردنی دەستەواژە و تۆنی کەپشنەکان پێش پەسەندکردنی کۆتایی ئەنجام دەدرێت و بەپێی داواکاری سەرەتا پشتڕاست دەکرێتەوە.',
        deliveryExpectation:
          'بەروار و کاتی ناردنی فایلی ناوەڕۆک بە فەرمی لە کاتی وەرگرتنی زانیارییەکاندا لە WhatsApp پشتڕاست دەکرێتەوە.',
      },
    ],
  },
  en: {
    kicker: 'Clear Delivery & Expectations',
    title: 'Scope, Client Inputs & Delivery Terms',
    subtitle:
      'Every project is reviewed directly on WhatsApp before work starts so deliverables, timelines, and revision rounds are clearly confirmed upfront.',
    confirmationBadge: 'Timelines & revision rounds are subject to confirmation before start',
    labels: {
      includes: 'What Is Included',
      clientProvides: 'What You Need to Provide',
      revisionPolicy: 'Revision Policy',
      deliveryExpectation: 'Delivery Expectations',
    },
    services: [
      {
        id: 'cv',
        title: 'CV Design',
        includes: [
          'Custom layout and structured typography aligned to your chosen style',
          'Print-safe and digital-ready PDF document ready for sending',
        ],
        clientProvides: [
          'Complete CV text (contact info, career history, education, skills)',
          'Target job title and chosen language (Kurdish, Arabic, or English)',
          'Preferred sample reference from the gallery',
        ],
        revisionPolicy:
          'Layout balancing and copy adjustments are handled prior to final PDF release; exact revision scope is confirmed during WhatsApp intake (subject to confirmation).',
        deliveryExpectation:
          'Turnaround depends on content completeness and language formatting; an accurate delivery window is confirmed in WhatsApp prior to starting.',
      },
      {
        id: 'social',
        title: 'Social Media Design',
        includes: [
          'High-resolution graphic posts sized cleanly (1080×1080 or 4:5)',
          'Publish-ready PNG/JPG deliverables aligned to your brand tone',
        ],
        clientProvides: [
          'Logo (if available), preferred colors, and exact post headlines/offers',
          'Product photos or visual direction for each requested frame',
        ],
        revisionPolicy:
          'Copy tweaks, typography sizing, and alignment adjustments are coordinated before final export; revision rounds depend on package volume and are confirmed upfront.',
        deliveryExpectation:
          'Timeline scales with package size (1, 5, or 10 posts) and readiness of supplied text/photos — confirmed transparently before starting.',
      },
      {
        id: 'ui',
        title: 'Website UI Design (UI Only)',
        includes: [
          'Complete visual landing page UI for Desktop and Mobile viewports',
          'Defined palette, typography scale, and section hierarchy (UI design only)',
        ],
        clientProvides: [
          'Business overview, primary goal, and key section copy',
          'Brand logo/colors or aesthetic sample references',
        ],
        revisionPolicy:
          'Visual alignment and section refinements happen between concept draft and final UI handoff; exact revision count is agreed upon before start.',
        deliveryExpectation:
          'Initial UI concept and final handoff schedule are reviewed and confirmed directly on WhatsApp after confirming page scope.',
      },
      {
        id: 'content',
        title: 'Content & Concepts',
        includes: [
          '5 tailored post concepts accompanied by ready captions and CTAs',
          'Cohesive content angles written in Kurdish Sorani, English, or Arabic',
        ],
        clientProvides: [
          'Business category, core audience, and key products or promotions',
          'Preferred tone of voice and content language',
        ],
        revisionPolicy:
          'Wording adjustments and tone refinements are coordinated prior to final approval according to confirmed brief scope.',
        deliveryExpectation:
          'Exact delivery time for the written strategy sheet is confirmed on WhatsApp once your business brief is reviewed.',
      },
    ],
  },
  ar: {
    kicker: 'سياسة التسليم والمتطلبات',
    title: 'تفاصيل التنفيذ وما يحتاجه المشروع',
    subtitle:
      'يتم تأكيد تفاصيل المخرجات وعدد التعديلات والجدول الزمني بوضوح عبر واتساب قبل بدء العمل وفق نطاق طلبك.',
    confirmationBadge: 'المدة الزمنية وحدود التعديلات تخضع للتأكيد المسبق حسب النطاق',
    labels: {
      includes: 'ماذا تشمل الخدمة',
      clientProvides: 'ما يقدمه العميل',
      revisionPolicy: 'سياسة المراجعة والتعديل',
      deliveryExpectation: 'توقعات التسليم والمدة',
    },
    services: [
      {
        id: 'cv',
        title: 'تصميم CV',
        includes: [
          'تنظيم احترافي للنصوص والخطوط وفق الأسلوب المختار',
          'ملف PDF عالي الدقة جاهز للطباعة والتقديم الإلكتروني',
        ],
        clientProvides: [
          'كامل بيانات السيرة الذاتية (الخبرات، الدراسة، المهارات، التواصل)',
          'المسمى الوظيفي المستهدف واللغة المطلوبة',
          'الإشارة إلى النموذج المفضل من المعرض إن وجد',
        ],
        revisionPolicy:
          'يتم إجراء التعديلات التنسيقية وتصحيح النصوص قبل الاعتماد النهائي، ويُؤكد نطاق التعديلات المحدد عند الاتفاق الأولي عبر واتساب.',
        deliveryExpectation:
          'تعتمد المدة على اكتمال البيانات واللغة المختارة، ويتم تأكيد موعد التسليم المتوقع قبل البدء رسمياً.',
      },
      {
        id: 'social',
        title: 'تصميم السوشيال ميديا',
        includes: [
          'تصاميم جرافيكية بدقة عالية ومقاسات قياسية (1080×1080 أو 4:5)',
          'ملفات PNG/JPG جاهزة للنشر الفوري متناسقة مع هويتك',
        ],
        clientProvides: [
          'الشعار (إن وجد)، الألوان المفضلة، ونصوص العروض لكل منشور',
          'صور المنتجات أو المرجع البصري المطلوب اعتماده',
        ],
        revisionPolicy:
          'تنسق تعديلات النصوص والألوان والتموضع قبل التصدير النهائي، مع تحديد جولات المراجعة وفق حجم الباقة بالاتفاق المسبق.',
        deliveryExpectation:
          'يُحدد وقت التسليم بناءً على عدد المنشورات (١، ٥، أو ١٠) وجاهزية المحتوى، ويُؤكد عبر واتساب قبل التنفيذ.',
      },
      {
        id: 'ui',
        title: 'تصميم واجهات المواقع (UI فقط)',
        includes: [
          'تصميم بصري لصفحة الهبوط متجاوب لشاشتي الحاسوب والجوال',
          'نظام الألوان والخطوط وتوزيع الأقسام (تصميم واجهة فقط بدون برمجة)',
        ],
        clientProvides: [
          'وصف النشاط التجاري، الهدف من الصفحة، ومحتوى الأقسام الأساسية',
          'الهوية البصرية أو نماذج الأسلوب المفضل',
        ],
        revisionPolicy:
          'تتم مراجعة التوزيع البصري وتنقيح العناصر بين المسودة الأولى والتسليم وفق الحدود المتفق عليها قبل بدء التصميم.',
        deliveryExpectation:
          'يتم تحديد جدول تسليم المفهوم الأولي والملف النهائي بعد مراجعة متطلبات الصفحة عبر واتساب.',
      },
      {
        id: 'content',
        title: 'المحتوى والأفكار',
        includes: [
          '٥ أفكار منشورات مخصصة مع كابشن جاهز ودعوة للإجراء CTA',
          'صياغة متماسكة باللغة الكوردية السورانية أو العربية أو الإنجليزية',
        ],
        clientProvides: [
          'طبيعة النشاط، الجمهور المستهدف، والمنتجات أو العروض الحالية',
          'النبرة المفضلة ولغة النشر المعتمدة',
        ],
        revisionPolicy:
          'تعدل الصياغة والنبرة التحريرية قبل الاعتماد النهائي ضمن النطاق المتفق عليه عند استلام الطلب.',
        deliveryExpectation:
          'يؤكد موعد إرسال ملف الأفكار والنصوص فور مراجعة تفاصيل مشروعك في محادثة واتساب.',
      },
    ],
  },
};
