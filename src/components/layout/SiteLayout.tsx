import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { useI18n } from '../../i18n';
import { PageLoader } from '../common/PageLoader';
import { Footer } from './Footer';
import { Header } from './Header';
import { ScrollManager } from './ScrollManager';
import { SeoManager } from './SeoManager';
import { WhatsAppFloatingButton } from './WhatsAppFloatingButton';

export function SiteLayout() {
  const { t } = useI18n();
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-amber-500 focus:px-5 focus:py-3 focus:font-display focus:text-sm focus:font-extrabold focus:text-navy-950"
      >
        {t.common.skipLink}
      </a>
      <ScrollManager />
      <SeoManager />
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}
