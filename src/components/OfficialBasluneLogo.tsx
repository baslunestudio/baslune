import { withBase } from '../utils/assetPath';

export const OFFICIAL_BASLUNE_LOGO_SRC = withBase(
  '/assets/aistudio/file_000000002a188210abd9eaf2f17ffeac_f89bd09b.jpg'
);

export type LogoPlacement =
  | 'top-left'
  | 'top-right'
  | 'top-center'
  | 'bottom-left'
  | 'bottom-right'
  | 'bottom-center'
  | 'center-seal';

export type LogoSize = 'xs' | 'sm' | 'md' | 'lg';
export type LogoFrameStyle = 'seal' | 'corner' | 'plate' | 'badge';

interface OfficialBasluneLogoProps {
  size?: LogoSize;
  frame?: LogoFrameStyle;
  className?: string;
  alt?: string;
}

const SIZE_CLASSES: Record<LogoSize, string> = {
  xs: 'h-8 w-8 sm:h-9 sm:w-9',
  sm: 'h-10 w-10 sm:h-11 sm:w-11',
  md: 'h-12 w-12 sm:h-14 sm:w-14',
  lg: 'h-16 w-16 sm:h-20 sm:w-20',
};

const FRAME_CLASSES: Record<LogoFrameStyle, string> = {
  seal: 'rounded-lg border border-[#C2A678]/45 shadow-[0_6px_18px_-6px_rgba(12,24,18,0.55)]',
  corner: 'rounded-md border border-white/20 shadow-[0_4px_12px_-4px_rgba(0,0,0,0.45)]',
  plate: 'rounded-[4px] border border-[#C2A678]/55 shadow-[0_3px_10px_-3px_rgba(0,0,0,0.4)]',
  badge: 'rounded-md border border-[#16372E]/25 shadow-xs',
};

/**
 * Renders the exact uploaded official BASLUNE logo asset without any modification,
 * redraw, filter, crop, or distortion. Preserves exact shape, colors, proportions,
 * and typography ("BASLUNE — DIGITAL CREATIVE STUDIO").
 */
export function OfficialBasluneLogo({
  size = 'sm',
  frame = 'corner',
  className = '',
  alt = 'BASLUNE Official Brand Logo',
}: OfficialBasluneLogoProps) {
  return (
    <div
      className={`relative shrink-0 aspect-square overflow-hidden bg-[#15362D] ${SIZE_CLASSES[size]} ${FRAME_CLASSES[frame]} ${className}`}
    >
      <img
        src={OFFICIAL_BASLUNE_LOGO_SRC}
        alt={alt}
        loading="eager"
        decoding="async"
        draggable={false}
        className="h-full w-full object-contain select-none"
      />
    </div>
  );
}
