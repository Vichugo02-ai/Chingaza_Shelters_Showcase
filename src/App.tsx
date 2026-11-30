import { useState, useCallback } from 'react';
import type { AppPage, RenderAsset } from './data/chingazaData';
import { Navbar } from './components/Navbar';
import { InicioView } from './components/InicioView';
import { EstandarView } from './components/EstandarView';
import { Footer } from './components/Footer';
import { RenderLightboxModal } from './components/RenderLightboxModal';
import {
  WalkthroughModal,
  type WalkthroughModalData,
} from './components/WalkthroughModal';
import { SiteCatalogModal } from './components/SiteCatalogModal';
import { CadRequestModal } from './components/CadRequestModal';

export default function App() {
  const [activePage, setActivePage] = useState<AppPage>('inicio');

  // Lightbox modal state
  const [lightboxItems, setLightboxItems] = useState<RenderAsset[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Walkthrough modal state
  const [walkthroughData, setWalkthroughData] =
    useState<WalkthroughModalData | null>(null);

  // 19-Site Catalog modal state
  const [siteCatalogOpen, setSiteCatalogOpen] = useState(false);
  const [catalogSiteCode, setCatalogSiteCode] = useState('S-04');

  // CAD / Contact modal state
  const [cadModalOpen, setCadModalOpen] = useState(false);
  const [cadSubject, setCadSubject] = useState<'planos' | 'contacto'>('planos');

  const handleNavigatePage = useCallback((page: AppPage, sectionId?: string) => {
    setActivePage(page);
    window.setTimeout(() => {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 40);
  }, []);

  const handleOpenLightbox = useCallback((items: RenderAsset[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  }, []);

  const handleOpenSiteCatalog = useCallback((siteCode?: string) => {
    if (siteCode) setCatalogSiteCode(siteCode);
    setSiteCatalogOpen(true);
  }, []);

  const handleOpenContact = useCallback((subject: 'planos' | 'contacto') => {
    setCadSubject(subject);
    setCadModalOpen(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-ink">
      <Navbar
        activePage={activePage}
        onNavigatePage={handleNavigatePage}
        onOpenSiteCatalog={() => handleOpenSiteCatalog()}
        onOpenContactModal={() => handleOpenContact('contacto')}
      />

      <main className="flex-1 w-full">
        {activePage === 'inicio' ? (
          <InicioView
            onNavigatePage={handleNavigatePage}
            onOpenLightbox={handleOpenLightbox}
            onOpenWalkthrough={setWalkthroughData}
            onOpenSiteCatalog={handleOpenSiteCatalog}
          />
        ) : (
          <EstandarView
            onNavigatePage={handleNavigatePage}
            onOpenLightbox={handleOpenLightbox}
            onOpenWalkthrough={setWalkthroughData}
            onOpenCadModal={() => handleOpenContact('planos')}
          />
        )}
      </main>

      <Footer
        onNavigatePage={handleNavigatePage}
        onOpenSiteCatalog={() => handleOpenSiteCatalog()}
        onOpenContactModal={() => handleOpenContact('contacto')}
      />

      <RenderLightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />

      <WalkthroughModal
        data={walkthroughData}
        onClose={() => setWalkthroughData(null)}
      />

      <SiteCatalogModal
        isOpen={siteCatalogOpen}
        initialSiteCode={catalogSiteCode}
        onClose={() => setSiteCatalogOpen(false)}
      />

      <CadRequestModal
        isOpen={cadModalOpen}
        defaultSubject={cadSubject}
        onClose={() => setCadModalOpen(false)}
      />
    </div>
  );
}
