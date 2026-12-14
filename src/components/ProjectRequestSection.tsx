import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  SiteContent,
  SiteLanguage,
  VERIFIED_CONTACT,
} from '../data/siteContent';

interface ProjectRequestSectionProps {
  servicesCopy: SiteContent['services'];
  pricingCopy: SiteContent['pricing'];
  language: SiteLanguage;
  nameInputRef?: React.RefObject<HTMLInputElement | null>;
  prefillRequest?: { note: string; version: number } | null;
}

interface FieldErrors {
  name?: string;
  phone?: string;
}

const FORM_COPY: Record<
  SiteLanguage,
  {
    title: string;
    nameLabel: string;
    namePlaceholder: string;
    nameError: string;
    phoneLabel: string;
    phonePlaceholder: string;
    phoneError: string;
    serviceLabel: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    submitCta: string;
    sentNotice: string;
    msgHeader: string;
    msgName: string;
    msgPhone: string;
    msgService: string;
    msgDetails: string;
  }
> = {
  ku: {
    title: 'ناردنی داواکاری',
    nameLabel: 'ناو',
    namePlaceholder: 'ناوی تەواو',
    nameError: 'تکایە ناوی تەواو بنووسە.',
    phoneLabel: 'واتسئەپ',
    phonePlaceholder: '0750 000 0000',
    phoneError: 'تکایە ژمارەی واتسئەپ بە دروستی بنووسە.',
    serviceLabel: 'خزمەتگوزاری',
    detailsLabel: 'تێبینیی پڕۆژە',
    detailsPlaceholder: 'پوختەیەکی کورت لە پێداویستییەکەت بنووسە (ئارەزوومەندانە)...',
    submitCta: 'ناردن لە واتسئەپ',
    sentNotice: 'پەیامی داواکارییەکەت ئامادەکرا و واتسئەپ کرایەوە.',
    msgHeader: 'سڵاو BASLUNE، داواکارییەکی نوێم هەیە:',
    msgName: 'ناو',
    msgPhone: 'واتسئەپ',
    msgService: 'خزمەتگوزاری',
    msgDetails: 'وردەکاری',
  },
  en: {
    title: 'Project Inquiry',
    nameLabel: 'Name',
    namePlaceholder: 'Your full name',
    nameError: 'Please enter your full name.',
    phoneLabel: 'WhatsApp',
    phonePlaceholder: '+964 750 000 0000',
    phoneError: 'Please enter a valid WhatsApp number.',
    serviceLabel: 'Service',
    detailsLabel: 'Project Note',
    detailsPlaceholder: 'Short note about your project or inquiry (optional)...',
    submitCta: 'Send on WhatsApp',
    sentNotice: 'Your inquiry message has been prepared in WhatsApp.',
    msgHeader: 'Hello BASLUNE, I would like to inquire about a project:',
    msgName: 'Name',
    msgPhone: 'WhatsApp',
    msgService: 'Service',
    msgDetails: 'Details',
  },
  ar: {
    title: 'إرسال طلب',
    nameLabel: 'الاسم',
    namePlaceholder: 'الاسم الكامل',
    nameError: 'يرجى إدخال الاسم الكامل.',
    phoneLabel: 'واتساب',
    phonePlaceholder: '0750 000 0000',
    phoneError: 'يرجى إدخال رقم واتساب صحيح.',
    serviceLabel: 'الخدمة',
    detailsLabel: 'ملاحظة المشروع',
    detailsPlaceholder: 'نبذة مختصرة عن مشروعك أو طلبك (اختياري)...',
    submitCta: 'إرسال عبر واتساب',
    sentNotice: 'تم تجهيز رسالة الطلب وفتح واتساب.',
    msgHeader: 'مرحباً BASLUNE، لدي استفسار جديد:',
    msgName: 'الاسم',
    msgPhone: 'واتساب',
    msgService: 'الخدمة',
    msgDetails: 'التفاصيل',
  },
};

export function ProjectRequestSection({
  servicesCopy,
  pricingCopy,
  language,
  nameInputRef,
  prefillRequest,
}: ProjectRequestSectionProps) {
  const isEnglish = language === 'en';
  const copy = FORM_COPY[language];

  const serviceOptions = useMemo(() => {
    const tech = servicesCopy.items.map((s) => s.title);
    const design = pricingCopy.categories
      .filter((c) => c.id !== 'cv')
      .map((c) => c.title);
    return Array.from(new Set([...tech, ...design]));
  }, [servicesCopy.items, pricingCopy.categories]);

  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedService, setSelectedService] = useState(
    serviceOptions[0] ?? ''
  );
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [hasOpenedWhatsapp, setHasOpenedWhatsapp] = useState(false);

  const fallbackNameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const activeNameRef = nameInputRef ?? fallbackNameRef;

  useEffect(() => {
    if (!serviceOptions.includes(selectedService) && serviceOptions[0]) {
      setSelectedService(serviceOptions[0]);
    }
  }, [serviceOptions, selectedService]);

  useEffect(() => {
    if (prefillRequest?.note) {
      setDetails(prefillRequest.note);
      setHasOpenedWhatsapp(false);
    }
  }, [prefillRequest]);

  const formattedMessage = useMemo(() => {
    const lines = [
      copy.msgHeader,
      '',
      `${copy.msgName}: ${customerName.trim() || '—'}`,
      `${copy.msgPhone}: ${phoneNumber.trim() || '—'}`,
      `${copy.msgService}: ${selectedService || '—'}`,
    ];

    if (details.trim()) {
      lines.push(`${copy.msgDetails}: ${details.trim()}`);
    }

    return lines.join('\n');
  }, [copy, customerName, phoneNumber, selectedService, details]);

  const whatsappUrl = useMemo(
    () =>
      `${VERIFIED_CONTACT.whatsappUrl}?text=${encodeURIComponent(
        formattedMessage
      )}`,
    [formattedMessage]
  );

  const handleWhatsAppAction = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const nextErrors: FieldErrors = {};
    if (customerName.trim().length < 2) {
      nextErrors.name = copy.nameError;
    }
    const digits = phoneNumber.replace(/\D/g, '').length;
    if (digits < 7) {
      nextErrors.phone = copy.phoneError;
    }

    if (Object.keys(nextErrors).length > 0) {
      e.preventDefault();
      setErrors(nextErrors);
      setHasOpenedWhatsapp(false);

      if (nextErrors.name) {
        activeNameRef.current?.focus();
      } else if (nextErrors.phone) {
        phoneRef.current?.focus();
      }
      return;
    }

    setErrors({});
    setHasOpenedWhatsapp(true);
  };

  const clearError = (field: keyof FieldErrors) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  return (
    <div
      id="project-request"
      className="studio-card scroll-mt-24 rounded-[24px] border p-5 sm:p-7"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <h3
        className="text-lg font-extrabold sm:text-xl"
        style={{ color: 'var(--ink-primary)' }}
      >
        {copy.title}
      </h3>

      <div className="mt-4 space-y-3.5">
        {/* Name + WhatsApp Row */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="request-customer-name"
              className="mb-1.5 block text-xs font-semibold"
              style={{ color: 'var(--ink-primary)' }}
            >
              {copy.nameLabel}
            </label>
            <input
              ref={activeNameRef}
              id="request-customer-name"
              type="text"
              value={customerName}
              onChange={(e) => {
                setCustomerName(e.target.value);
                clearError('name');
                setHasOpenedWhatsapp(false);
              }}
              placeholder={copy.namePlaceholder}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'error-customer-name' : undefined}
              className="min-h-[44px] w-full rounded-xl border px-3.5 py-2 text-sm outline-none transition-colors focus:border-[var(--accent-primary)]"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: errors.name ? '#E4524C' : 'var(--border-hairline)',
                color: 'var(--ink-primary)',
              }}
            />
            {errors.name && (
              <p
                id="error-customer-name"
                role="alert"
                className="mt-1 text-xs font-medium"
                style={{ color: '#E4524C' }}
              >
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="request-phone"
              className="mb-1.5 block text-xs font-semibold"
              style={{ color: 'var(--ink-primary)' }}
            >
              {copy.phoneLabel}
            </label>
            <input
              ref={phoneRef}
              id="request-phone"
              type="tel"
              dir="ltr"
              value={phoneNumber}
              onChange={(e) => {
                setPhoneNumber(e.target.value);
                clearError('phone');
                setHasOpenedWhatsapp(false);
              }}
              placeholder={copy.phonePlaceholder}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'error-customer-phone' : undefined}
              className={`min-h-[44px] w-full rounded-xl border px-3.5 py-2 text-sm font-mono-tech outline-none transition-colors focus:border-[var(--accent-primary)] ${
                isEnglish ? 'text-left' : 'text-right'
              }`}
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: errors.phone ? '#E4524C' : 'var(--border-hairline)',
                color: 'var(--ink-primary)',
              }}
            />
            {errors.phone && (
              <p
                id="error-customer-phone"
                role="alert"
                className="mt-1 text-xs font-medium"
                style={{ color: '#E4524C' }}
              >
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        {/* Service */}
        <div>
          <label
            htmlFor="request-service-select"
            className="mb-1.5 block text-xs font-semibold"
            style={{ color: 'var(--ink-primary)' }}
          >
            {copy.serviceLabel}
          </label>
          <select
            id="request-service-select"
            value={selectedService}
            onChange={(e) => {
              setSelectedService(e.target.value);
              setHasOpenedWhatsapp(false);
            }}
            className="min-h-[44px] w-full rounded-xl border px-3.5 py-2 text-sm outline-none transition-colors focus:border-[var(--accent-primary)]"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--ink-primary)',
            }}
          >
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Project Note */}
        <div>
          <label
            htmlFor="request-description"
            className="mb-1.5 block text-xs font-semibold"
            style={{ color: 'var(--ink-primary)' }}
          >
            {copy.detailsLabel}
          </label>
          <textarea
            id="request-description"
            rows={2}
            value={details}
            onChange={(e) => {
              setDetails(e.target.value);
              setHasOpenedWhatsapp(false);
            }}
            placeholder={copy.detailsPlaceholder}
            className="w-full rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed outline-none transition-colors focus:border-[var(--accent-primary)]"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--ink-primary)',
            }}
          />
        </div>
      </div>

      {hasOpenedWhatsapp && (
        <div
          role="status"
          className="mt-3.5 flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium"
          style={{
            borderColor: 'var(--border-accent)',
            backgroundColor: 'var(--sage-surface)',
            color: 'var(--sage-surface-ink)',
          }}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{copy.sentNotice}</span>
        </div>
      )}

      <div className="mt-5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleWhatsAppAction}
          className="studio-btn inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-2.5 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
          style={{
            backgroundColor: 'var(--accent-primary)',
            color: 'var(--accent-primary-ink)',
            boxShadow: 'var(--shadow-soft)',
          }}
        >
          <span>{copy.submitCta}</span>
          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
