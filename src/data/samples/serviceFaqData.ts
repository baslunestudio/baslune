import { SiteLanguage } from '../siteContent';
import { SampleServiceCategory } from './sampleMetadata';

export type FaqTabKey = 'general' | SampleServiceCategory;

export interface ServiceFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LocalizedServiceFaqBundle {
  tabs: Record<FaqTabKey, string>;
  itemsByCategory: Record<SampleServiceCategory, ServiceFaqItem[]>;
}

export const SERVICE_FAQ_DATA: Record<SiteLanguage, LocalizedServiceFaqBundle> = {
  ku: {
    tabs: {
      general: 'پرسیارە گشتییەکان',
      cv: 'دیزاینی CV',
      social: 'سۆشیال میدیا',
      ui: 'ڕووکاری وێبسایت UI',
      content: 'ناوەڕۆک و بیرۆکە',
    },
    itemsByCategory: {
      cv: [
        {
          id: 'faq-cv-ats',
          question: 'ئایا ستایلە گرافیکییەکان بۆ سیستەمی پشکنینی خۆکار (ATS) گونجاون؟',
          answer:
            'ئەگەر بۆ کۆمپانیا گەورە و نێودەوڵەتییەکان پێشکەش دەکەیت، ئێمە پێشنیاری ستایلی ATS Standard یان Minimal دەکەین بۆ ئەوەی پێکهاتەکە بێ گرفت بخوێنرێتەوە. دەتوانیت ستایلی گونجاو هەڵبژێریت لەگەڵ گفتوگۆی سەرەتاییدا.',
        },
        {
          id: 'faq-cv-lang',
          question: 'ئایا دەکرێت CV بە کوردی، عەرەبی یان ئینگلیزی بێت؟',
          answer:
            'بەڵێ، هەموو ستایلەکان پشتگیری تەواوی تایپۆگرافیی کوردیی سۆرانی (RTL)، عەرەبی (RTL) و ئینگلیزی (LTR) دەکەن. دیزاینی زیاتر لە یەک زمان وەک داواکاریی سەربەخۆ پێداچوونەوەی بۆ دەکرێت.',
        },
        {
          id: 'faq-cv-format',
          question: 'فایلی CV بە چ شێوەیەک دەدرێتەوە؟',
          answer:
            'فایلی کۆتایی بە فۆرماتی PDF بە کوالێتی بەرز ڕادەست دەکرێت کە بۆ هەردوو ناردنی ئۆنلاین و چاپکردن ئامادەیە.',
        },
      ],
      social: [
        {
          id: 'faq-social-photos',
          question: 'ئایا پێویستە وێنەی بەرهەمەکانم خۆم بنێرم؟',
          answer:
            'بەڵێ، ناردنی وێنەی ڕاستەقینەی بەرهەم یان لۆگۆ باشترین ئەنجام دەدات. ئەگەر وێنەت ئامادە نەبوو، دەتوانرێت لە کاتی گفتوگۆدا چارەسەری گونجاو دیاری بکرێت.',
        },
        {
          id: 'faq-social-diff',
          question: 'جیاوازی نێوان ١ پۆست و پاکێجەکانی ٥ و ١٠ پۆست چییە؟',
          answer:
            'پاکێجی ١ پۆست (5,000 IQD) بۆ تاقیکردنەوە یان تاکە ئاگادارکردنەوەیە، لە کاتێکدا پاکێجەکانی ٥ پۆست (20,000 IQD) و ١٠ پۆست (35,000 IQD) هاوئاهەنگیی بینراو بۆ زنجیرەی فید دابین دەکەن بە تێچووی کەمتر بۆ هەر پۆستێک.',
        },
        {
          id: 'faq-social-video',
          question: 'ئایا ئەم پاکێجانە مۆنتاژی ڤیدیۆ و ڕیلز دەگرنەوە؟',
          answer:
            'پاکێجە دیاریکراوەکان تایبەتن بە دیزاینی پۆستی وێنەیی و گرافیکی. ئەگەر پێداویستیی ڤیدیۆت هەیە، دەتوانیت لە فۆرمەکەدا بینووسیت بۆ ئەوەی جیا هەڵسەنگێندرێت.',
        },
      ],
      ui: [
        {
          id: 'faq-ui-code',
          question: 'ئایا پاکێجی 50,000 IQD دروستکردن و کۆدکردنی وێبسایتیش دەگرێتەوە؟',
          answer:
            'نەخێر — بە ڕوونی دەینووسین کە ئەم پاکێجە تەنها بۆ دیزاینی ڕووکارە (Landing Page UI Design Only). بەرنامەنووسی، هۆستینگ و بەستنەوەی دۆمەین جیاوازن و لێرەدا ناگرێتەوە.',
        },
        {
          id: 'faq-ui-mobile',
          question: 'ئایا شاشەی مۆبایلیش لەگەڵ دیزاینی کۆمپیوتەر پیشان دەدرێت؟',
          answer:
            'بەڵێ، لە دیزاینی پەڕەی سەرەکیدا هەردوو ڕووکاری سەرەکیی دێسکتۆپ و مۆبایل لەبەرچاو دەگیرێن تا گەشەپێدەر بە ڕوونی بیبینێت.',
        },
        {
          id: 'faq-ui-handoff',
          question: 'دوای وەرگرتنی دیزاینی UI دەتوانم بیدەم بە پرۆگرامەرێک؟',
          answer:
            'بەڵێ، ئامانجی سەرەکی ئەوەیە دیزاینێکی ڕوون و ڕێکخراوت هەبێت بە فۆنت و ڕەنگ و پێکهاتەی دیاریکراو بۆ ئەوەی هەر گەشەپێدەرێک بتوانێت لەسەری کار بکات.',
        },
      ],
      content: [
        {
          id: 'faq-content-include',
          question: 'پاکێجی 10,000 IQD چی بە تەواوی تێدایە؟',
          answer:
            'پێنج بیرۆکەی پۆستی گونجاو بۆ کارەکەت لەگەڵ دەقی کەپشن و پێشنیاری بانگەوازی کۆتایی بە زمانی خوازراوت (کوردی، عەرەبی یان ئینگلیزی).',
        },
        {
          id: 'faq-content-design',
          question: 'ئایا پاکێجی ناوەڕۆک وێنە و پۆستی گرافیکیش دروست دەکات؟',
          answer:
            'نەخێر، ئەم خزمەتگوزارییە تەرکیز دەکاتە سەر نووسین، بیرۆکە و ستراتیژی ناوەڕۆک. دەتوانیت لەگەڵ پاکێجی سۆشیال میدیا پێکەوە داوایان بکەیت ئەگەر دیزاینی وێنەیشت دەوێت.',
        },
        {
          id: 'faq-content-manage',
          question: 'ئایا BASLUNE بەڕێوەبردنی ڕۆژانەی پەیج دەکات لەم پاکێجەدا؟',
          answer:
            'نەخێر، ئەم پاکێجە بۆ ئامادەکردنی ٥ بیرۆکە و کەپشنە نەک بەڕێوەبردنی مانگانەی ئەکاونت.',
        },
      ],
    },
  },
  en: {
    tabs: {
      general: 'General FAQ',
      cv: 'CV Design',
      social: 'Social Media',
      ui: 'Website UI',
      content: 'Content & Concepts',
    },
    itemsByCategory: {
      cv: [
        {
          id: 'faq-cv-ats',
          question: 'Which CV design style is safest for automated ATS screening?',
          answer:
            'For corporate and international portals, we recommend selecting the ATS-Friendly Standard or Minimal Editorial style, which preserve clean single-column machine parsing while staying visually crisp.',
        },
        {
          id: 'faq-cv-lang',
          question: 'Can my CV be designed in Kurdish Sorani, Arabic, or English?',
          answer:
            'Yes — every layout supports proper RTL typography for Kurdish Sorani and Arabic alongside LTR English formatting. Multi-language versions can be scoped separately during inquiry.',
        },
        {
          id: 'faq-cv-format',
          question: 'What format do I receive at completion?',
          answer:
            'Your CV is delivered as a clean, high-resolution PDF suitable for email applications, portals, and physical printing.',
        },
      ],
      social: [
        {
          id: 'faq-social-photos',
          question: 'Do I need to supply my own product photos and logo?',
          answer:
            'Yes — providing your actual logo and product images creates the most authentic results. If photography isn’t ready, we discuss available direction cleanly during WhatsApp review.',
        },
        {
          id: 'faq-social-diff',
          question: 'What is the difference between 1 post and the 5 or 10 post packages?',
          answer:
            'The single post (5,000 IQD) is ideal for testing a direction or one announcement. The 5-post (20,000 IQD) and 10-post packages (35,000 IQD) give unified feed cohesion at a lower unit rate per post.',
        },
        {
          id: 'faq-social-video',
          question: 'Do these social design packages include Reels or motion editing?',
          answer:
            'These approved packages cover static graphic post design. If you need video or custom work outside these bundles, describe it in the form for separate confirmation.',
        },
      ],
      ui: [
        {
          id: 'faq-ui-code',
          question: 'Does the 50,000 IQD Landing Page UI package include coding or hosting?',
          answer:
            'No — as explicitly noted, this package covers Website UI Design only (visual layout, typography, colors, and component layout). Full code development and hosting are not included.',
        },
        {
          id: 'faq-ui-mobile',
          question: 'Does Landing Page UI Design cover mobile viewports too?',
          answer:
            'Yes — both desktop and mobile layout views are factored into the visual presentation so responsive stacking is clear before any development begins.',
        },
        {
          id: 'faq-ui-handoff',
          question: 'Can a developer build directly from the delivered UI design?',
          answer:
            'Yes, the structure organizes spacing, typography hierarchy, and surface colors clearly so any front-end developer can implement it faithfully.',
        },
      ],
      content: [
        {
          id: 'faq-content-include',
          question: 'What exactly does the 10,000 IQD Content package include?',
          answer:
            'You receive 5 customized post concepts paired with written captions and suggested calls-to-action tailored to your business voice in Kurdish, English, or Arabic.',
        },
        {
          id: 'faq-content-design',
          question: 'Are graphic post visuals included inside Content & Concepts?',
          answer:
            'No — this service delivers written concepts and captions only. You can pair it with a Social Media Design package if you also need finished visual graphics.',
        },
        {
          id: 'faq-content-manage',
          question: 'Does this package include ongoing monthly account posting?',
          answer:
            'No — it is a focused bundle of 5 post concepts and captions rather than full monthly social media management.',
        },
      ],
    },
  },
  ar: {
    tabs: {
      general: 'أسئلة عامة',
      cv: 'تصميم CV',
      social: 'السوشيال ميديا',
      ui: 'واجهات المواقع UI',
      content: 'المحتوى والأفكار',
    },
    itemsByCategory: {
      cv: [
        {
          id: 'faq-cv-ats',
          question: 'ما الأسلوب الأنسب للأنظمة الآلية لقراءة السير الذاتية (ATS)؟',
          answer:
            'للشركات الكبرى والمنصات العالمية، نوصي بنمط ATS Standard أو Minimal Editorial لأنهما يحافظان على قراءة آلية واضحة مع الحفاظ على التوازن البصري.',
        },
        {
          id: 'faq-cv-lang',
          question: 'هل تتوفر التصاميم باللغات الكوردية والعربية والإنجليزية؟',
          answer:
            'نعم، جميع الأنماط مصممة لدعم اتجاه RTL للكوردية والعربية وLTR للإنجليزية بدقة. يمكن مناقشة طلب أكثر من نسخة لغوية حسب النطاق.',
        },
        {
          id: 'faq-cv-format',
          question: 'ما صيغة الملف المستلم؟',
          answer:
            'تُسلّم السيرة الذاتية بصيغة PDF عالية الدقة ومهيأة للإرسال الإلكتروني والطباعة.',
        },
      ],
      social: [
        {
          id: 'faq-social-photos',
          question: 'هل يتطلب العمل إرسال صور منتجاتي وشعاري؟',
          answer:
            'نعم، تزويدنا بشعارك وصور منتجاتك الحقيقية يضمن أفضل نتيجة متوافقة مع مشروعك. وإذا لم تكن جاهزة يمكن مناقشة البدائل قبل البدء.',
        },
        {
          id: 'faq-social-diff',
          question: 'ما الفرق بين تصميم منشور واحد وباقتي ٥ و١٠ منشورات؟',
          answer:
            'المنشور الواحد (5,000 IQD) مثالي لتجربة النمط أو إعلان سريع، بينما باقة ٥ منشورات (20,000 IQD) وباقة ١٠ منشورات (35,000 IQD) تمنحان حسابك تناسقاً بصرياً متكاملاً بتكلفة أقل للمنشور الواحد.',
        },
        {
          id: 'faq-social-video',
          question: 'هل تشمل باقات السوشيال ميديا مونتاج الفيديو والريلز؟',
          answer:
            'هذه الباقات المعتمدة تشمل تصميم المنشورات الثابتة (الجرافيك). أي أعمال فيديو أو متطلبات إضافية تُوضح في نموذج الطلب لمناقشتها بشكل مستقل.',
        },
      ],
      ui: [
        {
          id: 'faq-ui-code',
          question: 'هل تشمل باقة 50,000 IQD برمجة الموقع والاستضافة؟',
          answer:
            'لا — كما هو موضح، هذه الباقة تشمل تصميم واجهة صفحة الهبوط فقط (UI Design Only) من ناحية الشكل وتوزيع العناصر والألوان، ولا تشمل كتابة الكود أو الاستضافة.',
        },
        {
          id: 'faq-ui-mobile',
          question: 'هل يتم مراعاة شاشة الجوال ضمن تصميم الواجهة؟',
          answer:
            'نعم، تُعرض بنية الشاشة لنسختي الحاسوب والجوال معاً لتكون واضحة للمبرمج عند التنفيذ.',
        },
        {
          id: 'faq-ui-handoff',
          question: 'هل يمكن للمبرمج الاعتماد على التصميم مباشرة؟',
          answer:
            'نعم، يتم تنظيم الألوان والخطوط وتباعد البطاقات بوضوح يسهل على أي مطور واجهات تطبيقه.',
        },
      ],
      content: [
        {
          id: 'faq-content-include',
          question: 'ماذا تقدم باقة المحتوى والأفكار مقابل 10,000 IQD؟',
          answer:
            'تحصل على ٥ أفكار منشورات مخصصة لنشاطك مع نصوص (كابشن) جاهزة ومقترحات للدعوة للإجراء باللغة الكوردية أو العربية أو الإنجليزية.',
        },
        {
          id: 'faq-content-design',
          question: 'هل تتضمن هذه الباقة تصاميم الصور للمنشورات؟',
          answer:
            'لا، هذه الخدمة تختص بالمحتوى النصي والأفكار فقط، ويمكن دمجها مع إحدى باقات السوشيال ميديا إذا رغبت بتصاميم جاهزة.',
        },
        {
          id: 'faq-content-manage',
          question: 'هل تشمل الباقة إدارة ونشر الحساب شهرياً؟',
          answer:
            'لا، الباقة محددة لإعداد ٥ أفكار وكابشنات جاهزة وليست خدمة إدارة حسابات شهرية.',
        },
      ],
    },
  },
};
