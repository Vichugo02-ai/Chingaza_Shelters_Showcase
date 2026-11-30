import type { AppPage } from '../data/chingazaData';

interface FooterProps {
  onNavigatePage: (page: AppPage, sectionId?: string) => void;
  onOpenSiteCatalog: () => void;
  onOpenContactModal: () => void;
}

export function Footer({
  onNavigatePage,
  onOpenSiteCatalog,
  onOpenContactModal,
}: FooterProps) {
  return (
    <footer className="w-full bg-white border-t border-borderLine py-20 pb-28 md:pb-20 px-6" id="contacto">
      <div className="max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-borderLine">
          {/* Identidad */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-ink inline-block" />
              <span className="font-mono text-sm font-bold tracking-widest text-ink uppercase">
                SEM INGENIERÍA S.A.S.
              </span>
            </div>
            <p className="font-display text-xl text-ink font-light max-w-xs">
              Ingeniería a la altura del páramo.
            </p>
            <div className="pt-2">
              <span className="font-mono text-[10px] text-secondaryTxt uppercase block">
                ESTÁNDAR MODULAR DE ALTA MONTAÑA
              </span>
            </div>
          </div>

          {/* Columna 1: Programa */}
          <div className="md:col-span-3 space-y-3 font-mono text-xs">
            <span className="font-bold text-ink uppercase tracking-wider block">Programa</span>
            <ul className="space-y-2 text-secondaryTxt">
              <li>
                <button
                  type="button"
                  onClick={onOpenSiteCatalog}
                  className="hover:text-ink transition-colors cursor-pointer text-left"
                >
                  Shelters S-01 a S-19
                </button>
              </li>
              <li>Capacidad 11,97 MVA</li>
              <li>Chingaza (Cundinamarca - Meta)</li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('inicio', 'conexiones')}
                  className="hover:text-ink transition-colors cursor-pointer text-left"
                >
                  Monitoreo &amp; Telecontrol
                </button>
              </li>
            </ul>
          </div>

          {/* Columna 2: Estándar */}
          <div className="md:col-span-3 space-y-3 font-mono text-xs">
            <span className="font-bold text-ink uppercase tracking-wider block">Estándar</span>
            <ul className="space-y-2 text-secondaryTxt">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('estandar')}
                  className="hover:text-ink transition-colors cursor-pointer text-left"
                >
                  Arquitectura modular 8 × 3 m
                </button>
              </li>
              <li>Media tensión 12 kV AIS</li>
              <li>Transformación 630 kVA</li>
              <li>Baja tensión &amp; Tableros</li>
            </ul>
          </div>

          {/* Columna 3: Contacto */}
          <div className="md:col-span-2 space-y-3 font-mono text-xs">
            <span className="font-bold text-ink uppercase tracking-wider block">Contacto</span>
            <div className="space-y-2 text-secondaryTxt">
              <p>SEM Ingeniería S.A.S.</p>
              <p>Bogotá D.C., Colombia</p>
              <p>
                <a className="text-ink underline hover:text-secondaryTxt" href="mailto:info@sem.com.co">
                  info@sem.com.co
                </a>
              </p>
              <p className="pt-2">
                <button
                  type="button"
                  onClick={onOpenContactModal}
                  className="font-mono text-[11px] uppercase px-3 py-1.5 border border-ink text-ink hover:bg-ink hover:text-white transition-colors cursor-pointer"
                >
                  Solicitar dossier →
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* Sub-pie inferior */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-secondaryTxt">
          <div>© 2026 SEM Ingeniería S.A.S. Todos los derechos reservados.</div>
          <div className="tracking-widest uppercase text-ink font-semibold">
            PARQUE NACIONAL NATURAL CHINGAZA
          </div>
        </div>
      </div>
    </footer>
  );
}
