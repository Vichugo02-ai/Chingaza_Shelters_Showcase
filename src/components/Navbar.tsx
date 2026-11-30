import { useState } from 'react';
import { Home, Compass, Menu, X } from 'lucide-react';
import { LOGOS, type AppPage } from '../data/chingazaData';

interface NavbarProps {
  activePage: AppPage;
  onNavigatePage: (page: AppPage, sectionId?: string) => void;
  onOpenContactModal: () => void;
}

export function Navbar({
  activePage,
  onNavigatePage,
  onOpenContactModal,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: AppPage, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigatePage(page, sectionId);
  };

  return (
    <>
      {/* Desktop Floating Pill Header */}
      <header className="hidden md:flex fixed top-6 left-0 right-0 z-50 justify-center px-4 pointer-events-none">
        <nav
          aria-label="Navegación Principal"
          className="pointer-events-auto flex items-center px-6 py-3 bg-white/92 backdrop-blur-md border border-borderLine rounded-full transition-all"
        >
          {/* Color SEM Logo: 96px wide, auto height, vertically centered, 24px gap before Programa */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('inicio', 'hero');
            }}
            className="flex items-center shrink-0 mr-6 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            <img
              src={LOGOS.onLight}
              alt="SEM Ingeniería S.A.S."
              className="w-[96px] h-auto object-contain block"
            />
          </a>

          {/* Navigation Links */}
          <ul className="flex items-center gap-6 font-mono text-xs text-secondaryTxt uppercase">
            <li>
              <button
                type="button"
                onClick={() => handleNavClick('inicio', 'proyecto')}
                className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-ink ${
                  activePage === 'inicio' ? 'text-ink font-semibold' : ''
                }`}
              >
                Programa
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNavClick('estandar')}
                className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-ink ${
                  activePage === 'estandar'
                    ? 'text-ink font-semibold underline decoration-accentYellow decoration-2 underline-offset-4'
                    : ''
                }`}
              >
                Estándar
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNavClick('inicio', 'conexiones')}
                className="whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-ink"
              >
                Conexiones
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => handleNavClick('inicio', 'entorno')}
                className="whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-ink"
              >
                Entorno
              </button>
            </li>
          </ul>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={onOpenContactModal}
            className="ml-6 font-mono text-xs uppercase px-4 py-2 bg-ink text-white rounded-full hover:bg-black transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            Contacto
          </button>
        </nav>
      </header>

      {/* Mobile Floating Pill Header (72px color logo left of menu button, floating cleanly over content) */}
      <header className="md:hidden fixed top-4 left-4 right-4 z-50 pointer-events-none">
        <div className="pointer-events-auto flex items-center justify-between gap-4 px-5 py-2.5 bg-white/92 backdrop-blur-md border border-borderLine rounded-full">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('inicio', 'hero');
            }}
            className="flex items-center shrink-0 cursor-pointer"
          >
            <img
              src={LOGOS.onLight}
              alt="SEM Ingeniería S.A.S."
              className="w-[72px] h-auto object-contain block"
            />
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="w-10 h-10 rounded-full flex items-center justify-center text-ink hover:bg-ink hover:text-white transition-colors cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto mt-2 bg-white/95 backdrop-blur-md border border-borderLine rounded-2xl shadow-lg px-4 py-4 space-y-2">
            <button
              type="button"
              onClick={() => handleNavClick('inicio', 'proyecto')}
              className="w-full text-left py-2.5 px-3 font-mono text-xs uppercase text-ink hover:bg-surfaceLow flex justify-between items-center"
            >
              <span>01 / Programa</span>
              <span className="text-secondaryTxt">→</span>
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('estandar')}
              className="w-full text-left py-2.5 px-3 font-mono text-xs uppercase text-ink hover:bg-surfaceLow flex justify-between items-center"
            >
              <span>02 / El estándar técnico</span>
              <span className="text-secondaryTxt">→</span>
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('inicio', 'conexiones')}
              className="w-full text-left py-2.5 px-3 font-mono text-xs uppercase text-ink hover:bg-surfaceLow flex justify-between items-center"
            >
              <span>03 / Conexiones</span>
              <span className="text-secondaryTxt">→</span>
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('inicio', 'entorno')}
              className="w-full text-left py-2.5 px-3 font-mono text-xs uppercase text-ink hover:bg-surfaceLow flex justify-between items-center"
            >
              <span>04 / Entorno Páramo</span>
              <span className="text-secondaryTxt">→</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContactModal();
              }}
              className="w-full mt-2 py-3 px-4 bg-ink text-white font-mono text-xs uppercase tracking-wider text-center"
            >
              Contacto &amp; Solicitar Planos
            </button>
          </div>
        )}
      </header>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Navegación móvil"
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-t border-borderLine"
      >
        <div className="flex justify-around items-center h-14 px-5">
          <button
            type="button"
            onClick={() => handleNavClick('inicio', 'hero')}
            aria-current={activePage === 'inicio' ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-0.5 min-w-[64px] min-h-[44px] transition-colors cursor-pointer ${
              activePage === 'inicio'
                ? 'text-ink font-bold'
                : 'text-secondaryTxt hover:text-ink'
            }`}
          >
            <Home className="w-[18px] h-[18px]" strokeWidth={activePage === 'inicio' ? 2.2 : 1.75} />
            <span className="font-mono text-[10px] uppercase tracking-wider">Inicio</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('estandar')}
            aria-current={activePage === 'estandar' ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-0.5 min-w-[64px] min-h-[44px] transition-colors cursor-pointer ${
              activePage === 'estandar'
                ? 'text-ink font-bold'
                : 'text-secondaryTxt hover:text-ink'
            }`}
          >
            <Compass className="w-[18px] h-[18px]" strokeWidth={activePage === 'estandar' ? 2.2 : 1.75} />
            <span className="font-mono text-[10px] uppercase tracking-wider">El estándar</span>
          </button>
        </div>
      </nav>
    </>
  );
}
