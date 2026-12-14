import { ArrowUp } from 'lucide-react';
import { SiteContent } from '../data/siteContent';
import { BasluneMark } from './BasluneLogo';

interface FooterProps {
  copy: SiteContent['footer'];
  viewMode?: 'home' | 'samples';
  onNavigateHome?: (hash?: string) => void;
}

export function Footer({
  copy,
  viewMode = 'home',
  onNavigateHome,
}: FooterProps) {
  const handleBackTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (viewMode === 'samples' && onNavigateHome) {
      e.preventDefault();
      onNavigateHome('#top');
    }
  };

  return (
    <footer
      className="relative border-t py-8 sm:py-10"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto flex max-w-[1140px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-3">
          <span
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--ink-primary)',
            }}
          >
            <BasluneMark className="h-4 w-4" />
          </span>
          <span
            dir="ltr"
            className="font-ltr text-sm font-extrabold tracking-[0.2em] [unicode-bidi:isolate]"
            style={{ color: 'var(--ink-primary)' }}
          >
            BASLUNE
          </span>
        </div>

        <p className="text-xs" style={{ color: 'var(--ink-muted)' }}>
          {copy.copyright}
        </p>

        <a
          href="#top"
          onClick={handleBackTop}
          aria-label={copy.backToTopAria}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] sm:h-9 sm:w-9"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
            color: 'var(--ink-primary)',
          }}
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <div
        className="mx-auto mt-6 max-w-[1140px] border-t px-4 pt-5 text-center sm:px-8"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <p
          dir="rtl"
          className="font-rtl text-[11px] font-medium leading-relaxed [unicode-bidi:isolate]"
          style={{ color: 'var(--ink-muted)' }}
        >
          دروستکراوە لەلایەن
        </p>
        <p
          dir="rtl"
          className="font-rtl mt-0.5 text-xs font-bold [unicode-bidi:isolate]"
          style={{ color: 'var(--ink-secondary)' }}
        >
          عبدالباسط شوان کریم
        </p>
        <p
          dir="ltr"
          className="font-ltr mt-0.5 text-[11px] font-medium tracking-[0.02em] [unicode-bidi:isolate]"
          style={{ color: 'var(--ink-muted)' }}
        >
          Created by Abdulbasit Shwan Karem
        </p>
      </div>
    </footer>
  );
}
