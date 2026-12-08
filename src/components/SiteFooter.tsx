import { useLocale } from '../i18n/LocaleContext';
import { PoweredByZurely, UneedwillLogo } from './BrandLogo';

export function SiteFooter() {
  const { t } = useLocale();

  return (
    <footer className="no-print mt-auto border-t border-line bg-mist">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-7 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-ink-soft">
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left">
          <UneedwillLogo className="h-6" />
          <span>{t.landing.footerLeft}</span>
        </div>
        <span className="text-center">{t.landing.footerRight}</span>
        <PoweredByZurely />
      </div>
    </footer>
  );
}
