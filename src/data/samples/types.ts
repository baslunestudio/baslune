import { SiteLanguage } from '../siteContent';

export type CvLayoutStyle =
  | 'minimal'
  | 'executive'
  | 'modern'
  | 'creative'
  | 'corporate'
  | 'academic'
  | 'ats'
  | 'graduate'
  | 'technical'
  | 'elegant';

export interface CvExperienceEntry {
  role: string;
  company: string;
  period: string;
  points: string[];
}

export interface CvSampleItem {
  id: CvLayoutStyle;
  index: string;
  styleTag: string;
  shortLabel: string;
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
  experience: CvExperienceEntry[];
  educationTitle: string;
  education: {
    degree: string;
    school: string;
    period: string;
  };
  skillsTitle: string;
  skills: string[];
  extraTitle?: string;
  extraItems?: string[];
}

export type SocialIndustryId =
  | 'cosmetics'
  | 'restaurant'
  | 'technology'
  | 'fashion'
  | 'realestate'
  | 'healthcare'
  | 'education'
  | 'fitness'
  | 'luxury'
  | 'business';

export interface SocialSampleItem {
  id: SocialIndustryId;
  index: string;
  industry: string;
  shortLabel: string;
  format: string;
  brandName: string;
  tagText: string;
  headline: string;
  subline: string;
  cta: string;
  captionNote: string;
}

export type UiIndustryId =
  | 'corporate'
  | 'realestate'
  | 'skincare'
  | 'fintech'
  | 'hospitality'
  | 'architecture'
  | 'horology'
  | 'academy'
  | 'clinic'
  | 'audio';

export interface UiSampleItem {
  id: UiIndustryId;
  index: string;
  shortLabel: string;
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
}

export interface ContentPostConcept {
  type: string;
  hook: string;
  caption: string;
}

export interface ContentCalendarRow {
  day: string;
  format: string;
  pillar: string;
  goal: string;
}

export interface ContentSampleItem {
  id: string;
  index: string;
  shortLabel: string;
  industry: string;
  brandName: string;
  campaignTitle: string;
  objectiveLabel: string;
  objective: string;
  toneLabel: string;
  tone: string;
  pillarsTitle: string;
  pillars: string[];
  conceptsTitle: string;
  concepts: ContentPostConcept[];
  calendarTitle: string;
  calendarColumns: {
    day: string;
    format: string;
    pillar: string;
    goal: string;
  };
  calendarRows: ContentCalendarRow[];
}

export interface LocalizedSampleGalleryCopy {
  conceptBadge: string;
  filterAllLabel: string;
  filterCountSuffix: string;
  uiOnlyBanner: string;
  desktopLabel: string;
  mobileLabel: string;
}

export type LocalizedRecords<T> = Record<SiteLanguage, T>;
