import { SiteLanguage } from '../siteContent';

export interface PackageBreakdown {
  suitableFor: string;
  keyDifference: string;
  includes: string[];
}

export const PACKAGE_DETAILS: Record<
  SiteLanguage,
  Record<string, PackageBreakdown>
> = {
  ku: {
    'cv-simple': {
      suitableFor: 'دەرچووان و پێشکەشکاران بۆ کارە سەرەتایی و ناوەندەکان',
      keyDifference: 'پێکهاتەی یەک-پەڕەی پاک، خێرا و گونجاو بۆ ATS بێ گرافیکی زیادە',
      includes: ['فایلی PDF بە کوالێتی چاپ و ناردن', 'ڕێکخستنی یەک لاپەڕە بە تایپۆگرافیی پاک', 'یەک زمان (کوردی، عەرەبی یان ئینگلیزی)'],
    },
    'cv-pro': {
      suitableFor: 'بەڕێوەبەران، ئەندازیاران، پڕۆفیشناڵەکان و بواری داهێنەرانە',
      keyDifference: 'دیزاینی پێشکەوتووی دوو-ستوون یان تایبەت بە خاوەن ئەزموون و فرە-بەش',
      includes: ['فایلی PDF ئامادە + فۆرماتی دیجیتاڵی ڕێک', 'بەشی تایبەت بۆ کارامەیی، پڕۆژە یان پۆرتفۆلیۆ', 'ستایلی تایبەت بە بوارەکەت لە کوردی/ئینگلیزی/عەرەبی'],
    },
    'social-1': {
      suitableFor: 'تاقیکردنەوەی ستایل، ئاگادارکردنەوەی خێرا یان بۆنەیەکی تایبەت',
      keyDifference: 'تاکە پۆستێکی تەواو بۆ هەڵسەنگاندنی شێواز پێش پاکێجی گەورەتر',
      includes: ['١ پۆستی گرافیکی بە قەبارەی 1080×1080 یان 4:5', 'گونجاوکردنی لەگەڵ ڕەنگ و لۆگۆی هەبوو', 'ناردنی فایلی PNG/JPG ئامادە بۆ بڵاوکردنەوە'],
    },
    'social-5': {
      suitableFor: 'بۆ بزنسە چالاکەکان کە هەفتانە ناوەڕۆکی ڕێک دادەنێن',
      keyDifference: 'هەمەجۆرکردنی کۆمپۆزیشن لە پێنج پۆستدا بە تێچووی کەمتر بۆ هەر پۆستێک',
      includes: ['٥ پۆستی سۆشیال میدیا بە فۆرماتی جیاواز', 'هاوئاهەنگی تایپۆگرافی و ڕەنگی براند', 'پێشنیاری ڕیزبەندی بینراو لە فیددا'],
    },
    'social-10': {
      suitableFor: 'براندە تەواوەکان بۆ کەمپەینی مانگانە و زنجیرەی ناساندن',
      keyDifference: 'باشترین بەها بۆ هەر پۆستێک لەگەڵ زنجیرەی کامڵی براند بۆ ١٠ پۆست',
      includes: ['١٠ پۆستی سەربەخۆ بە سیستەمی گرافیکی یەکگرتوو', 'گونجاو بۆ هەڵمەتە درێژخایەنەکان و کاتالۆگی بەرهەم', 'فایلی ئامادە بە کوالێتی بڵاوکردنەوەی بەرچاو'],
    },
    'ui-landing': {
      suitableFor: 'بزنسە نوێیەکان و کۆمپانیاکان کە دەیانەوێت پێش کۆدنووسین دیزاین ببینن',
      keyDifference: 'تەنها دیزاینی ڕووکار (UI Design Only) نەک پەرەپێدانی کۆد و هۆستینگ',
      includes: ['دیزاینی یەک پەڕەی سەرەکی تەواو (دێسکتۆپ + مۆبایل)', 'سیستەمی ڕەنگ، فۆنت و پێکهاتەی دوگمە و کارتەکان', 'فایلی دیزاین ئامادە بۆ ڕادەستکردن بە گەشەپێدەر'],
    },
    'content-5': {
      suitableFor: 'پەیجە نوێ و چالاکەکان کە پێویستیان بە بیرۆکە و دەقی ئامادەیە',
      keyDifference: 'تەرکیز لەسەر ستراتیژی ناوەڕۆک، کەپشن و پلان نەک دیزاینی گرافیک',
      includes: ['٥ بیرۆکەی پۆستی گونجاو بۆ بوارەکەت', '٥ کەپشنی تەواو بە زمانی هەڵبژێردراو', 'پێشنیاری هێڵی ناوەڕۆک و بانگەوازی کۆتایی CTA'],
    },
  },
  en: {
    'cv-simple': {
      suitableFor: 'Graduates and applicants targeting clear, direct applications',
      keyDifference: 'Single-page ATS-safe editorial structure without decorative clutter',
      includes: ['Print & digital-ready PDF delivery', 'Balanced single-page typography hierarchy', 'Single chosen language (KU, EN, or AR)'],
    },
    'cv-pro': {
      suitableFor: 'Managers, engineers, specialists, and multi-section portfolios',
      keyDifference: 'Custom two-column or executive layout tailored to deeper careers',
      includes: ['Print & digital PDF with layered section hierarchy', 'Dedicated blocks for projects, stack, or languages', 'Custom aesthetic direction aligned to industry'],
    },
    'social-1': {
      suitableFor: 'Testing visual direction or launching one focused announcement',
      keyDifference: 'Single finished post ideal for evaluating style before larger packs',
      includes: ['1 graphic post formatted for square or 4:5 feeds', 'Aligned to existing brand palette and logo', 'High-resolution PNG/JPG ready to publish'],
    },
    'social-5': {
      suitableFor: 'Active businesses maintaining steady weekly feed discipline',
      keyDifference: 'Five varied compositions with lower per-post cost',
      includes: ['5 distinct social media post designs', 'Cohesive color and typography rhythm', 'Suggested visual sequence across your feed'],
    },
    'social-10': {
      suitableFor: 'Established labels running full monthly campaigns or launches',
      keyDifference: 'Lowest unit rate paired with a complete 10-post campaign system',
      includes: ['10 cohesive original post compositions', 'Balanced across product, story, and offer frames', 'Publish-ready high-resolution files'],
    },
    'ui-landing': {
      suitableFor: 'Founders and teams needing developer-ready visual UI before coding',
      keyDifference: 'UI design deliverables only — excludes code implementation and hosting',
      includes: ['Complete Desktop + Mobile landing page UI mockup', 'Structured typography, palette, and component tokens', 'Organized design presentation ready for dev handoff'],
    },
    'content-5': {
      suitableFor: 'Brands needing sharp post hooks, structured angles, and copy',
      keyDifference: 'Focuses exclusively on campaign concepts and captions, not graphic files',
      includes: ['5 tailored post concepts and hooks', '5 ready-to-publish captions in chosen language', 'Content pillar & call-to-action alignment'],
    },
  },
  ar: {
    'cv-simple': {
      suitableFor: 'حديثي التخرج والمتقدمين الباحثين عن سيرة مباشرة وواضحة',
      keyDifference: 'صفحة واحدة نظيفة متوافقة مع أنظمة ATS دون زخرفة معقدة',
      includes: ['ملف PDF جاهز للطباعة والإرسال الرقمي', 'تدرج خطي متوازن في صفحة واحدة', 'لغة واحدة من اختيارك (كوردية، عربية، أو إنجليزية)'],
    },
    'cv-pro': {
      suitableFor: 'المديرين والمهندسين وأصحاب الخبرات والأقسام المتعددة',
      keyDifference: 'تصميم تنفيذي أو بعمودين مخصص للمسارات المهنية المتقدمة',
      includes: ['ملف PDF عالي الدقة بتنسيق متقدم', 'أقسام مخصصة للمشاريع والمهارات واللغات', 'أسلوب بصري متوافق مع طبيعة مجالك'],
    },
    'social-1': {
      suitableFor: 'تجربة الأسلوب البصري أو إطلاق إعلان منفرد ومحدد',
      keyDifference: 'تصميم واحد متكامل مناسب لتقييم النمط قبل طلب باقة أكبر',
      includes: ['تصميم منشور واحد بمقاس مناسب لإنستغرام', 'تطبيق ألوانك وشعارك الحالي بدقة', 'تصدير عالي الجودة جاهز للنشر الفوري'],
    },
    'social-5': {
      suitableFor: 'المتاجر والحسابات النشطة التي تنشر بانتظام أسبوعياً',
      keyDifference: 'خمسة تكوينات متنوعة بتكلفة أقل للمنشور الواحد',
      includes: ['٥ منشورات بتصاميم وتوزيعات متجددة', 'تناغم واضح في الخطوط والألوان', 'توجيه لترتيب عرض المنشورات في الحساب'],
    },
    'social-10': {
      suitableFor: 'العلامات التجارية الباحثة عن حضور متكامل لحملة شهرية',
      keyDifference: 'أفضل قيمة للمنشور ضمن نظام متكامل من ١٠ منشورات',
      includes: ['١٠ تصاميم أصلية ضمن نظام بصري موحد', 'تنويع مدروس بين المنتجات والرسائل والعروض', 'ملفات عالية الدقة جاهزة للنشر'],
    },
    'ui-landing': {
      suitableFor: 'الشركات ورواد الأعمال قبل مرحلة البرمجة والتطوير الكامل',
      keyDifference: 'تصميم الواجهة البصرية فقط (UI Only) ولا يشمل البرمجة أو الاستضافة',
      includes: ['تصميم صفحة هبوط كاملة (حاسوب + جوال)', 'نظام ألوان وخطوط ومكونات منظمة', 'ملف تصميم جاهز للتسليم إلى المبرمج'],
    },
    'content-5': {
      suitableFor: 'الحسابات التي تحتاج إلى أفكار قوية ونصوص جاهزة للنشر',
      keyDifference: 'يركز على الأفكار والكبشن والزاوية التحريرية دون تصاميم صورية',
      includes: ['٥ أفكار منشورات مخصصة لنشاطك', '٥ نصوص (كابشن) جاهزة بلغة المشروع', 'اقتراحات الدعوة للإجراء ومحاور المحتوى'],
    },
  },
};
