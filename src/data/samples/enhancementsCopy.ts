import { SiteLanguage } from '../siteContent';

export interface EnhancementsCopy {
  allServicesTabLabel: string;
  browseAll40Cta: string;
  searchPlaceholder: string;
  clearSearchAria: string;
  styleFilterLabel: string;
  showingCountTemplate: string; // e.g. "Showing {shown} of {total}"
  noResultsTitle: string;
  noResultsBody: string;
  resetFiltersCta: string;
  inspectDetailCta: string;
  packageSuitableForLabel: string;
  packageDifferenceLabel: string;
  packageIncludesLabel: string;
  packageToggleShow: string;
  packageToggleHide: string;
  modal: {
    closeAria: string;
    categoryLabel: string;
    styleLabel: string;
    descriptionLabel: string;
    objectiveLabel: string;
    requestSimilarCta: string;
    prefillTemplate: string; // "Interested in a design similar to #{index} — {title} ({category})."
  };
}

export const ENHANCEMENTS_COPY: Record<SiteLanguage, EnhancementsCopy> = {
  ku: {
    allServicesTabLabel: 'هەموو ٤٠ نموونەکە',
    browseAll40Cta: 'گەڕان لە هەموو ٤٠ نموونەدا',
    searchPlaceholder: 'گەڕان بە ناونیشان، پیشە یان وەسف (بۆ نموونە: ATS، کافێ، Fintech)...',
    clearSearchAria: 'سڕینەوەی گەڕان',
    styleFilterLabel: 'ستایل:',
    showingCountTemplate: 'پیشاندانی {shown} لە {total}',
    noResultsTitle: 'هیچ نموونەیەک نەدۆزرایەوە',
    noResultsBody: 'وشەی گەڕان یان فلتەری ستایل بگۆڕە بۆ بینینی نموونەکان.',
    resetFiltersCta: 'پیشاندانی هەمووان',
    inspectDetailCta: 'بینینی وردەکاری',
    packageSuitableForLabel: 'گونجاوە بۆ',
    packageDifferenceLabel: 'جیاوازیی سەرەکی',
    packageIncludesLabel: 'لەخۆدەگرێت',
    packageToggleShow: 'وردەکاریی پاکێج',
    packageToggleHide: 'شاردنەوەی وردەکاری',
    modal: {
      closeAria: 'داخستنی پەنجەرەی وردەکاری',
      categoryLabel: 'جۆری خزمەتگوزاری',
      styleLabel: 'ستایل / بوار',
      descriptionLabel: 'وەسفی کۆنسێپت',
      objectiveLabel: 'ئامانجی دیزاین',
      requestSimilarCta: 'داواکردنی دیزاینی هاوشێوە',
      prefillTemplate: 'سڵاو، حەزم بە داواکردنی دیزاینێکی هاوشێوەی نموونەی #{index} ({title} — {category}) هەیە.',
    },
  },
  en: {
    allServicesTabLabel: 'All 40 Samples',
    browseAll40Cta: 'Search & Filter All 40 Samples',
    searchPlaceholder: 'Search by title, industry, or keyword (e.g., ATS, Horology, Fintech)...',
    clearSearchAria: 'Clear search query',
    styleFilterLabel: 'Style:',
    showingCountTemplate: 'Showing {shown} of {total}',
    noResultsTitle: 'No matching samples found',
    noResultsBody: 'Try another keyword or clear your active style filter to browse all 40 concept samples.',
    resetFiltersCta: 'Reset filters',
    inspectDetailCta: 'View Details',
    packageSuitableForLabel: 'Best suited for',
    packageDifferenceLabel: 'Key distinction',
    packageIncludesLabel: 'Includes',
    packageToggleShow: 'Package details',
    packageToggleHide: 'Hide details',
    modal: {
      closeAria: 'Close sample detail view',
      categoryLabel: 'Service Category',
      styleLabel: 'Style / Industry',
      descriptionLabel: 'Concept Overview',
      objectiveLabel: 'Design Objective',
      requestSimilarCta: 'Request Similar Design',
      prefillTemplate: 'I would like to request a similar design to BASLUNE Concept Sample #{index}: {title} ({category}).',
    },
  },
  ar: {
    allServicesTabLabel: 'كل الـ ٤٠ نموذجاً',
    browseAll40Cta: 'البحث وتصفية الـ ٤٠ نموذجاً',
    searchPlaceholder: 'ابحث بالعنوان، القطاع أو الوصف (مثل: ATS، عقارات، Fintech)...',
    clearSearchAria: 'مسح البحث',
    styleFilterLabel: 'الأسلوب:',
    showingCountTemplate: 'عرض {shown} من {total}',
    noResultsTitle: 'لم يتم العثور على نماذج مطابقة',
    noResultsBody: 'جرّب كلمة بحث مختلفة أو أعد ضبط الفلاتر لعرض جميع النماذج المفاهيمية.',
    resetFiltersCta: 'إعادة ضبط الفلاتر',
    inspectDetailCta: 'عرض التفاصيل',
    packageSuitableForLabel: 'مناسب لـ',
    packageDifferenceLabel: 'الفرق الأساسي',
    packageIncludesLabel: 'يشمل',
    packageToggleShow: 'تفاصيل الباقة',
    packageToggleHide: 'إخفاء التفاصيل',
    modal: {
      closeAria: 'إغلاق نافذة التفاصيل',
      categoryLabel: 'فئة الخدمة',
      styleLabel: 'النمط / القطاع',
      descriptionLabel: 'وصف النموذج',
      objectiveLabel: 'الهدف التصميمي',
      requestSimilarCta: 'طلب تصميم مشابه',
      prefillTemplate: 'مرحباً، أرغب في طلب تصميم مشابه للنموذج رقم #{index}: {title} ({category}).',
    },
  },
};
