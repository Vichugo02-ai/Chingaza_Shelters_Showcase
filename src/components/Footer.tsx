import { Phone, MapPin, Mail, Globe } from 'lucide-react';
import { LOGOS, type AppPage } from '../data/chingazaData';
import { CONTACTO } from '../data/contacto';
import { RevealBlock } from './motion/RevealBlock';

interface FooterProps {
  onNavigatePage: (page: AppPage, sectionId?: string) => void;
  onOpenContactModal: () => void;
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function Footer({
  onNavigatePage,
  onOpenContactModal,
}: FooterProps) {
  return (
    <footer
      className="w-full bg-white border-t border-borderLine py-20 pb-28 md:pb-20 px-6"
      id="contacto"
    >
      <RevealBlock y={24} blur={6} className="max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-borderLine">
          {/* Identidad */}
          <div className="md:col-span-3 space-y-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePage('inicio', 'hero');
              }}
              className="inline-block"
            >
              <img
                src={LOGOS.onLight}
                alt={CONTACTO.empresa}
                className="h-12 w-auto object-contain block"
              />
            </a>
            <p className="font-display text-xl text-ink font-light max-w-xs">
              Ingeniería a la altura del páramo.
            </p>
            <div className="pt-2 space-y-2">
              <span className="font-mono text-[10px] text-secondaryTxt uppercase block">
                ESTÁNDAR MODULAR DE ALTA MONTAÑA
              </span>
              <a
                href={CONTACTO.sitioWebHref}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-ink underline underline-offset-4 hover:text-secondaryTxt transition-colors"
              >
                <Globe className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                <span>{CONTACTO.sitioWebDisplay}</span>
              </a>
            </div>
          </div>

          {/* Columna 1: Programa */}
          <div className="md:col-span-3 space-y-3 font-mono text-xs">
            <span className="font-bold text-ink uppercase tracking-wider block">Programa</span>
            <ul className="space-y-2 text-secondaryTxt">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigatePage('inicio', 'despliegue')}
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
          <div className="md:col-span-2 space-y-3 font-mono text-xs">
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

          {/* Columna 3: Contacto + Síguenos */}
          <div className="md:col-span-4 space-y-5 font-mono text-xs">
            <div className="space-y-3">
              <span className="font-bold text-ink uppercase tracking-wider block">Contacto</span>
              <ul className="space-y-2.5 text-ink">
                <li>
                  <a
                    href={CONTACTO.telefonoHref}
                    className="inline-flex items-start gap-2.5 text-ink hover:underline underline-offset-4 transition-colors tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0 mt-0.5 text-ink" strokeWidth={1.75} />
                    <span>{CONTACTO.telefonoDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACTO.mapaHref}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-start gap-2.5 text-ink hover:underline underline-offset-4 transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-ink" strokeWidth={1.75} />
                    <span>{CONTACTO.direccion}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACTO.correoHref}
                    className="inline-flex items-start gap-2.5 text-ink hover:underline underline-offset-4 transition-colors break-all"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0 mt-0.5 text-ink" strokeWidth={1.75} />
                    <span>{CONTACTO.correo}</span>
                  </a>
                </li>
              </ul>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={onOpenContactModal}
                  className="font-mono text-[11px] uppercase px-3 py-1.5 border border-ink text-ink hover:bg-ink hover:text-white transition-colors cursor-pointer"
                >
                  Solicitar dossier →
                </button>
              </div>
            </div>

            {/* Síguenos: tres botones cuadrados de ícono (correo, LinkedIn y mapa) */}
            <div className="space-y-2.5 pt-2 border-t border-borderLine">
              <span className="font-bold text-ink uppercase tracking-wider block">Síguenos</span>
              <div className="flex items-center gap-2">
                <a
                  href={CONTACTO.correoHref}
                  aria-label="Escribir por correo a SEM Ingeniería"
                  title={CONTACTO.correo}
                  className="w-9 h-9 border border-ink bg-white text-ink hover:bg-ink hover:text-white flex items-center justify-center transition-colors"
                >
                  <Mail className="w-4 h-4" strokeWidth={1.75} />
                </a>
                <a
                  href={CONTACTO.linkedinHref}
                  target="_blank"
                  rel="noopener"
                  aria-label="LinkedIn de SEM Ingeniería S.A.S."
                  title="LinkedIn"
                  className="w-9 h-9 border border-ink bg-white text-ink hover:bg-ink hover:text-white flex items-center justify-center transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
                <a
                  href={CONTACTO.mapaHref}
                  target="_blank"
                  rel="noopener"
                  aria-label="Ubicación en Google Maps de SEM Ingeniería"
                  title={CONTACTO.direccion}
                  className="w-9 h-9 border border-ink bg-white text-ink hover:bg-ink hover:text-white flex items-center justify-center transition-colors"
                >
                  <MapPin className="w-4 h-4" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-pie inferior */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-secondaryTxt">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© 2026 {CONTACTO.empresa} Todos los derechos reservados.</span>
            <a
              href={CONTACTO.sitioWebHref}
              target="_blank"
              rel="noopener"
              className="text-ink underline underline-offset-4 hover:text-secondaryTxt transition-colors"
            >
              {CONTACTO.sitioWebDisplay}
            </a>
          </div>
          <div className="tracking-widest uppercase text-ink font-semibold">
            PARQUE NACIONAL NATURAL CHINGAZA
          </div>
        </div>
      </RevealBlock>
    </footer>
  );
}
