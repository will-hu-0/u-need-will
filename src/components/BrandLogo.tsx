export const BRAND = {
  product: 'UNEEDWILL',
  tagline: 'The Legacy Of Love®',
  platform: 'Zurely',
} as const;

export const BRAND_ASSETS = {
  // Original logo from uneedwill.com (1359×361 PNG); black only, no white version yet.
  uneedwillLogo: '/brand/uneedwill-logo.png',
  zurelyIcon: '/brand/zurely-icon.png',
  zurelyWordmark: '/brand/zurely-wordmark.png',
} as const;

interface UneedwillLogoProps {
  className?: string;
}

export function UneedwillLogo({ className = 'h-8' }: UneedwillLogoProps) {
  return (
    <img
      src={BRAND_ASSETS.uneedwillLogo}
      alt={BRAND.product}
      draggable={false}
      className={`${className} w-auto select-none shrink-0`}
    />
  );
}

interface ZurelyLogoProps {
  /** Wordmark height in px (the "y" descender is included). */
  height?: number;
}

// The wordmark's capital height is 78% of the image (the rest is the "y" descender).
const ZURELY_CAP_RATIO = 0.78;

/** Horizontal Zurely lockup built from the official icon and wordmark. */
export function ZurelyLogo({ height = 16 }: ZurelyLogoProps) {
  const cap = height * ZURELY_CAP_RATIO;
  const iconHeight = Math.round(cap * 1.5);
  return (
    <span className="inline-flex items-start shrink-0" style={{ gap: Math.round(height * 0.28) }}>
      <img
        src={BRAND_ASSETS.zurelyIcon}
        alt=""
        aria-hidden="true"
        draggable={false}
        style={{ height: iconHeight, marginTop: (cap - iconHeight) / 2 }}
        className="w-auto"
      />
      <img
        src={BRAND_ASSETS.zurelyWordmark}
        alt={BRAND.platform}
        draggable={false}
        style={{ height }}
        className="w-auto"
      />
    </span>
  );
}

export function PoweredByZurely({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 text-xs font-medium text-muted ${className}`}>
      <span className="whitespace-nowrap">Powered by</span>
      <ZurelyLogo height={13} />
    </div>
  );
}
