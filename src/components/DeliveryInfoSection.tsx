import { useState } from 'react';
import { Check, Clock, FileCheck2, RefreshCw } from 'lucide-react';
import { SiteLanguage } from '../data/siteContent';
import { DELIVERY_INFO_DATA } from '../data/samples/deliveryInfoData';
import { SampleServiceCategory } from '../data/samples/sampleMetadata';

interface DeliveryInfoSectionProps {
  language: SiteLanguage;
}

export function DeliveryInfoSection({ language }: DeliveryInfoSectionProps) {
  const isEnglish = language === 'en';
  const copy = DELIVERY_INFO_DATA[language];
  const [selectedService, setSelectedService] =
    useState<SampleServiceCategory>('cv');

  const activeSpec =
    copy.services.find((s) => s.id === selectedService) ?? copy.services[0];

  return (
    <div
      id="delivery-information"
      className="studio-card mt-5 rounded-[24px] border p-5 sm:p-8"
    >
      {/* Header */}
      <div
        className="flex flex-col gap-4 border-b pb-6 lg:flex-row lg:items-end lg:justify-between"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span
              className="h-0.5 w-8 shrink-0 rounded-full"
              style={{ backgroundColor: 'var(--accent-primary)' }}
              aria-hidden="true"
            />
            <span
              className="text-xs font-bold"
              style={{ color: 'var(--accent-primary)' }}
            >
              {copy.kicker}
            </span>
          </div>

          <h3
            className={`mt-3 text-balance font-semibold ${
              isEnglish
                ? 'text-xl sm:text-2xl leading-[1.25] tracking-[-0.02em]'
                : 'text-xl sm:text-2xl leading-[1.4]'
            }`}
            style={{ color: 'var(--ink-primary)' }}
          >
            {copy.title}
          </h3>

          <p
            className={`mt-2 text-xs sm:text-sm ${
              isEnglish ? 'leading-[1.65]' : 'leading-[1.85]'
            }`}
            style={{ color: 'var(--ink-secondary)' }}
          >
            {copy.subtitle}
          </p>
        </div>

        <span
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-[11px] font-semibold"
          style={{
            borderColor: 'var(--border-champagne)',
            backgroundColor: 'var(--pastel-mint-wash)',
            color: 'var(--pastel-mint-ink)',
          }}
        >
          <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{copy.confirmationBadge}</span>
        </span>
      </div>

      {/* Service Tabs */}
      <div
        role="tablist"
        aria-label={copy.title}
        className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2.5"
      >
        {copy.services.map((srv, idx) => {
          const isSelected = srv.id === activeSpec.id;
          return (
            <button
              key={srv.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedService(srv.id)}
              className="flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-start text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)] sm:px-4 sm:text-xs"
              style={{
                borderColor: isSelected
                  ? 'var(--accent-champagne)'
                  : 'var(--border-hairline)',
                backgroundColor: isSelected
                  ? 'var(--pastel-lavender)'
                  : 'var(--bg-elevated)',
                color: isSelected
                  ? 'var(--pastel-lavender-ink)'
                  : 'var(--ink-secondary)',
              }}
            >
              <span
                dir="ltr"
                className="font-mono-tech tabular-nums text-[10.5px] [unicode-bidi:isolate]"
                style={{ color: 'var(--pastel-lavender-ink)' }}
              >
                0{idx + 1}
              </span>
              <span>{srv.title}</span>
            </button>
          );
        })}
      </div>

      {/* 4 Structured Delivery Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* 1. What Is Included */}
        <div
          className="rounded-2xl border p-4 sm:p-5"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-elevated)',
          }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg"
              style={{
                backgroundColor: 'var(--pastel-mint-wash)',
                color: 'var(--pastel-mint-ink)',
              }}
            >
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            </span>
            <h4
              className="text-sm font-semibold"
              style={{ color: 'var(--ink-primary)' }}
            >
              {copy.labels.includes}
            </h4>
          </div>
          <ul
            className={`mt-3 space-y-2 text-xs sm:text-[13px] ${
              isEnglish ? 'leading-[1.6]' : 'leading-[1.82]'
            }`}
            style={{ color: 'var(--ink-secondary)' }}
          >
            {activeSpec.includes.map((line, i) => (
              <li key={i} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: 'var(--pastel-mint-ink)' }}
                />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 2. What Customer Provides */}
        <div
          className="rounded-2xl border p-4 sm:p-5"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-elevated)',
          }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg"
              style={{
                backgroundColor: 'var(--pastel-sky-wash)',
                color: 'var(--pastel-sky-ink)',
              }}
            >
              <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            </span>
            <h4
              className="text-sm font-semibold"
              style={{ color: 'var(--ink-primary)' }}
            >
              {copy.labels.clientProvides}
            </h4>
          </div>
          <ul
            className={`mt-3 space-y-2 text-xs sm:text-[13px] ${
              isEnglish ? 'leading-[1.6]' : 'leading-[1.82]'
            }`}
            style={{ color: 'var(--ink-secondary)' }}
          >
            {activeSpec.clientProvides.map((line, i) => (
              <li key={i} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: 'var(--pastel-sky-ink)' }}
                />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 3. Revision Policy */}
        <div
          className="rounded-2xl border p-4 sm:p-5"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-elevated)',
          }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg"
              style={{
                backgroundColor: 'var(--pastel-blush-wash)',
                color: 'var(--pastel-blush-ink)',
              }}
            >
              <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" />
            </span>
            <h4
              className="text-sm font-semibold"
              style={{ color: 'var(--ink-primary)' }}
            >
              {copy.labels.revisionPolicy}
            </h4>
          </div>
          <p
            className={`mt-3 text-xs sm:text-[13px] ${
              isEnglish ? 'leading-[1.65]' : 'leading-[1.85]'
            }`}
            style={{ color: 'var(--ink-secondary)' }}
          >
            {activeSpec.revisionPolicy}
          </p>
        </div>

        {/* 4. Delivery Expectations */}
        <div
          className="rounded-2xl border p-4 sm:p-5"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-elevated)',
          }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg"
              style={{
                backgroundColor: 'var(--pastel-lavender-wash)',
                color: 'var(--pastel-lavender-ink)',
              }}
            >
              <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
            </span>
            <h4
              className="text-sm font-semibold"
              style={{ color: 'var(--ink-primary)' }}
            >
              {copy.labels.deliveryExpectation}
            </h4>
          </div>
          <p
            className={`mt-3 text-xs sm:text-[13px] ${
              isEnglish ? 'leading-[1.65]' : 'leading-[1.85]'
            }`}
            style={{ color: 'var(--ink-secondary)' }}
          >
            {activeSpec.deliveryExpectation}
          </p>
        </div>
      </div>
    </div>
  );
}
