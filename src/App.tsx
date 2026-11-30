import { useState, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import type { AppPage, RenderAsset } from './data/chingazaData';
import { useMotionCapabilities } from './hooks/useMotionConfig';
import { Navbar } from './components/Navbar';
import { InicioView } from './components/InicioView';
import { EstandarView } from './components/EstandarView';
import { Footer } from './components/Footer';
import { RenderLightboxModal } from './components/RenderLightboxModal';
import { CadRequestModal } from './components/CadRequestModal';

export default function App() {
  const [activePage, setActivePage] = useState<AppPage>('inicio');

  // Lightbox modal state
  const [lightboxItems, setLightboxItems] = useState<RenderAsset[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // CAD / Contact modal state
  const [cadModalOpen, setCadModalOpen] = useState(false);
  const [cadSubject, setCadSubject] = useState<'planos' | 'contacto'>('planos');

  const { prefersReducedMotion } = useMotionCapabilities();

  const handleNavigatePage = useCallback(
    (page: AppPage, sectionId?: string) => {
      const scrollBehavior: ScrollBehavior = prefersReducedMotion
        ? 'auto'
        : 'smooth';

      const scrollToSection = (behavior: ScrollBehavior) => {
        if (!sectionId || sectionId === 'hero') {
          window.scrollTo({ top: 0, behavior });
          return;
        }
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior, block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior });
        }
      };

      if (page === activePage) {
        scrollToSection(scrollBehavior);
        return;
      }

      setActivePage(page);

      // Wait for React to commit the new view before scrolling natively
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (sectionId && sectionId !== 'hero') {
            scrollToSection(scrollBehavior);
          } else {
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
        });
      });
    },
    [activePage, prefersReducedMotion]
  );

  const handleOpenLightbox = useCallback((items: RenderAsset[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  }, []);

  const handleOpenContact = useCallback((subject: 'planos' | 'contacto') => {
    setCadSubject(subject);
    setCadModalOpen(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-ink">
        <Navbar
          activePage={activePage}
          onNavigatePage={handleNavigatePage}
          onOpenContactModal={() => handleOpenContact('contacto')}
        />

        <main className="flex-1 w-full">
          {activePage === 'inicio' ? (
            <InicioView
              onNavigatePage={handleNavigatePage}
              onOpenLightbox={handleOpenLightbox}
            />
          ) : (
            <EstandarView
              onNavigatePage={handleNavigatePage}
              onOpenLightbox={handleOpenLightbox}
              onOpenCadModal={() => handleOpenContact('planos')}
            />
          )}
        </main>

        <Footer
          onNavigatePage={handleNavigatePage}
          onOpenContactModal={() => handleOpenContact('contacto')}
        />

        <RenderLightboxModal
          items={lightboxItems}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />

        <CadRequestModal
          isOpen={cadModalOpen}
          defaultSubject={cadSubject}
          onClose={() => setCadModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
