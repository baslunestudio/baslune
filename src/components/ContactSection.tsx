import { ArrowUpRight, Mail } from 'lucide-react';
import {
  SiteContent,
  SiteLanguage,
  VERIFIED_CONTACT,
} from '../data/siteContent';
import { CONTACT_UPGRADE_COPY } from '../data/portfolioProfileData';
import { ProjectRequestSection } from './ProjectRequestSection';

interface ContactSectionProps {
  copy: SiteContent['contact'];
  servicesCopy: SiteContent['services'];
  pricingCopy: SiteContent['pricing'];
  language: SiteLanguage;
  nameInputRef?: React.RefObject<HTMLInputElement | null>;
  prefillRequest?: { note: string; version: number } | null;
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.2c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.4.5c-.1.1-.2.3-.1.5.4.7 1 1.3 1.7 1.7.2.1.4 0 .5-.1l.5-.4c.2-.1.4-.1.6 0l1.6.7c.3.1.4.3.4.5v.5c0 .2 0 .4-.4.6-.5.3-1.4.5-2.4.2-1.5-.4-3.1-1.9-3.9-3.4-.5-.9-.6-1.8-.4-2.5z" />
    </svg>
  );
}

export function ContactSection({
  copy,
  servicesCopy,
  pricingCopy,
  language,
  nameInputRef,
  prefillRequest,
}: ContactSectionProps) {
  const isEnglish = language === 'en';
  const upgradeCopy = CONTACT_UPGRADE_COPY[language];

  const channels = [
    {
      id: 'email',
      label: copy.emailLabel,
      labelLtr: false,
      value: VERIFIED_CONTACT.email,
      href: `mailto:${VERIFIED_CONTACT.email}`,
      external: false,
      icon: 'mail' as const,
    },
    {
      id: 'whatsapp',
      label: copy.whatsappLabel,
      labelLtr: false,
      value: VERIFIED_CONTACT.whatsappDisplay,
      href: VERIFIED_CONTACT.whatsappUrl,
      external: true,
      icon: 'whatsapp' as const,
    },
    {
      id: 'instagram',
      label: copy.instagramLabel,
      labelLtr: true,
      value: VERIFIED_CONTACT.instagramHandle,
      href: VERIFIED_CONTACT.instagramUrl,
      external: true,
      icon: 'arrow' as const,
    },
    {
      id: 'tiktok',
      label: copy.tiktokLabel,
      labelLtr: true,
      value: VERIFIED_CONTACT.tiktokHandle,
      href: VERIFIED_CONTACT.tiktokUrl,
      external: true,
      icon: 'arrow' as const,
    },
  ];

  return (
    <section
      id="contact"
      className="py-14 sm:py-20"
      style={{ backgroundColor: 'var(--band-contact)' }}
    >
      <div className="mx-auto max-w-[1140px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Verified Contact Channels */}
          <div className="lg:col-span-5">
            <h2
              className={`text-balance font-extrabold ${
                isEnglish
                  ? 'text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.15] tracking-[-0.02em]'
                  : 'text-[clamp(1.65rem,2.9vw,2.25rem)] leading-[1.3]'
              }`}
              style={{ color: 'var(--ink-primary)' }}
            >
              {upgradeCopy.heading}
            </h2>

            <p
              className={`mt-3 text-sm sm:text-base ${
                isEnglish ? 'leading-[1.65]' : 'leading-[1.82]'
              }`}
              style={{ color: 'var(--ink-secondary)' }}
            >
              {upgradeCopy.subtitle}
            </p>

            <div
              className="mt-7 divide-y border-t border-b"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              {channels.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  className="group flex items-center justify-between gap-4 py-3.5 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <div className="min-w-0">
                    <span
                      dir={channel.labelLtr ? 'ltr' : undefined}
                      className={`block text-xs font-semibold ${
                        channel.labelLtr ? 'font-ltr [unicode-bidi:isolate]' : ''
                      }`}
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {channel.label}
                    </span>
                    <span
                      dir="ltr"
                      className="font-mono-tech mt-0.5 block truncate text-sm font-bold transition-colors group-hover:text-[var(--accent-primary)] [unicode-bidi:isolate]"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {channel.value}
                    </span>
                  </div>

                  <span
                    className="shrink-0"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {channel.icon === 'mail' && (
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    )}
                    {channel.icon === 'whatsapp' && <WhatsAppIcon />}
                    {channel.icon === 'arrow' && (
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Employer / Client Direct WhatsApp Inquiry Form */}
          <div className="lg:col-span-7">
            <ProjectRequestSection
              servicesCopy={servicesCopy}
              pricingCopy={pricingCopy}
              language={language}
              nameInputRef={nameInputRef}
              prefillRequest={prefillRequest}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
