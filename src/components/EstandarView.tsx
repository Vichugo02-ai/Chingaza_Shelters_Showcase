import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  IMAGES,
  CENITAL_MARKERS,
  TECHNICAL_SPECS,
  CROSS_SECTIONS,
  STANDARD_VIDEOS,
  type AppPage,
  type RenderAsset,
} from '../data/chingazaData';
import { TechnicalImage } from './TechnicalImage';
import { MediaVideo } from './MediaVideo';

interface EstandarViewProps {
  onNavigatePage: (page: AppPage, sectionId?: string) => void;
  onOpenLightbox: (items: RenderAsset[], index: number) => void;
  onOpenCadModal: () => void;
}

const CROSS_SECTION_ASSETS: RenderAsset[] = CROSS_SECTIONS.map((c) => ({
  id: c.id,
  fig: `${c.cutCode} // ${c.shortSpec}`,
  title: c.title,
  subtitle: c.shortSpec,
  src: c.src,
  alt: c.alt,
  notes: c.description,
}));

export function EstandarView({
  onNavigatePage,
  onOpenLightbox,
  onOpenCadModal,
}: EstandarViewProps) {
  const [activeMarkerId, setActiveMarkerId] = useState<string>('01');

  const leftSpecs = TECHNICAL_SPECS.filter((s) => s.column === 'left');
  const rightSpecs = TECHNICAL_SPECS.filter((s) => s.column === 'right');

  return (
    <div className="flex flex-col w-full bg-white">
      {/* SECTION 1: HEADER & HERO INTRO */}
      <section className="w-full bg-white pt-24 md:pt-28 pb-12 px-6 md:px-12 border-b border-borderLine">
        <div className="max-w-[1320px] mx-auto">
          <div className="mb-6">
            <button
              type="button"
              onClick={() => onNavigatePage('inicio', 'hero')}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase text-secondaryTxt hover:text-ink transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver al programa</span>
            </button>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-4">
            <div className="space-y-4 max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-accentYellow inline-block" />
                <span className="font-mono text-xs text-secondaryTxt tracking-widest uppercase">
                  02 / EL ESTÁNDAR TÉCNICO
                </span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-ink tracking-tight uppercase leading-none text-balance">
                Un estándar. Todas sus caras.
              </h1>
              <p className="font-sans text-base md:text-lg text-secondaryTxt max-w-2xl leading-relaxed">
                Un único diseño modular de shelter eléctrico para los 19 sitios del Páramo de Chingaza. Eficiencia estructural, montaje en seco y mínima afectación al ecosistema.
              </p>
            </div>

            <div className="flex flex-col items-start md:items-end gap-2 font-mono text-xs text-secondaryTxt shrink-0">
              <span className="bg-surfaceContainer px-3 py-1 text-ink font-semibold">
                NORMATIVA PNN CHINGAZA
              </span>
              <span className="tabular-nums">
                ESTRUCTURA MODULAR ELEVADA // 8.00 × 3.00 M
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: VISTA CENITAL EXPLOTADA CON MARCADORES TÉCNICOS */}
      <section className="w-full bg-white py-14 md:py-20 px-6 md:px-12">
        <div className="max-w-[1320px] mx-auto space-y-6">
          <div className="relative w-full bg-surfaceContainer border border-borderLine overflow-hidden group select-none">
            <TechnicalImage
              src={IMAGES.cenital}
              alt="Vista cenital sin cubierta del shelter modular de 8 por 3 metros en el Páramo de Chingaza"
              className="w-full h-auto aspect-[16/9] object-cover block"
            />

            <div className="absolute top-4 left-4 z-20">
              <span className="technical-chip">
                <span className="w-1.5 h-1.5 bg-accentYellow inline-block" />
                RENDER CONCEPTUAL
              </span>
            </div>

            <div className="absolute top-4 right-4 z-20 hidden md:block">
              <span className="technical-chip tabular-nums">
                ELEV: +3.480 M.S.N.M. · LAT: 04°31&apos;N
              </span>
            </div>

            {CENITAL_MARKERS.map((marker) => {
              const isActive = marker.id === activeMarkerId;
              return (
                <button
                  key={marker.id}
                  type="button"
                  onClick={() => setActiveMarkerId(marker.id)}
                  style={{ top: marker.top, left: marker.left }}
                  className="absolute z-30 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 cursor-pointer group/m"
                >
                  <span
                    className={`w-7 h-7 rounded-full bg-accentYellow text-ink font-mono text-xs flex items-center justify-center font-bold border border-ink transition-transform ${
                      isActive ? 'scale-125 ring-4 ring-white/80' : 'pin-pulse group-hover/m:scale-110'
                    }`}
                  >
                    {marker.id}
                  </span>
                  <div
                    className={`hidden sm:flex flex-col text-left px-3 py-1.5 shadow-md transition-colors ${
                      isActive
                        ? 'bg-ink text-white border border-accentYellow'
                        : 'bg-ink/85 backdrop-blur-md text-white border border-white/15'
                    }`}
                  >
                    <span className="font-mono text-[10px] tracking-wider text-accentYellow uppercase font-bold">
                      {marker.tag}
                    </span>
                    <span className="font-mono text-xs font-medium whitespace-nowrap">
                      {marker.title}
                    </span>
                  </div>
                </button>
              );
            })}

            <div className="hidden sm:flex absolute bottom-4 left-4 right-4 z-20 flex-wrap items-center justify-between gap-4 bg-ink/85 backdrop-blur-md px-5 py-3 text-white">
              <div className="flex items-center gap-6 font-mono text-xs tracking-wider uppercase">
                <span className="text-accentYellow font-bold">DISTRIBUCIÓN TRIPARTITA</span>
                <span className="hidden md:inline text-white/30">|</span>
                <span className="hidden md:inline tabular-nums">
                  PLANTA INTEGRAL: 24,00 M² NETA
                </span>
                <span className="hidden md:inline text-white/30">|</span>
                <span className="hidden md:inline">MONTAJE 100% EN SECO</span>
              </div>
              <span className="font-mono text-xs text-white/75">
                SECCIÓN CENITAL // REF: ARCH-01
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {CENITAL_MARKERS.map((marker) => {
              const isActive = marker.id === activeMarkerId;
              return (
                <button
                  key={marker.id}
                  type="button"
                  onClick={() => setActiveMarkerId(marker.id)}
                  className={`text-left p-6 space-y-2 border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-ink text-white border-ink'
                      : 'bg-surfaceLow text-ink border-borderLine hover:border-ink'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-bold uppercase ${
                        isActive ? 'text-accentYellow' : 'text-secondaryTxt'
                      }`}
                    >
                      {marker.moduleLabel}
                    </span>
                    <span
                      className={`w-2 h-2 ${
                        marker.accentSquare === 'yellow' || isActive
                          ? 'bg-accentYellow'
                          : 'bg-ink'
                      }`}
                    />
                  </div>
                  <h2 className="font-display text-xl font-medium uppercase">
                    {marker.moduleTitle}
                  </h2>
                  <p
                    className={`font-sans text-sm leading-relaxed ${
                      isActive ? 'text-white/80' : 'text-secondaryTxt'
                    }`}
                  >
                    {marker.moduleDescription}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: FICHA TÉCNICA GENERAL EN TABLA ARQUITECTÓNICA */}
      <section className="w-full bg-surfaceLow py-20 px-6 md:px-12 border-y border-borderLine">
        <div className="max-w-[1320px] mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4">
            <div>
              <span className="font-mono text-xs text-secondaryTxt tracking-widest uppercase block pb-2">
                ESPECIFICACIONES DEL SISTEMA
              </span>
              <h2 className="font-display text-3xl md:text-5xl font-semibold text-ink uppercase tracking-tight">
                Ficha Técnica General.
              </h2>
            </div>
            <div className="font-mono text-xs text-secondaryTxt uppercase">
              <span>PARÁMETROS HOMOLOGADOS // 19 UNIDADES</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-1">
            <div className="flex flex-col divide-y divide-borderLine">
              {leftSpecs.map((row) => (
                <div
                  key={row.label}
                  className="py-4 flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 sm:gap-4"
                >
                  <span className="font-mono text-xs text-secondaryTxt uppercase shrink-0">
                    {row.label}
                  </span>
                  <span className="font-sans text-sm md:text-base font-semibold text-ink sm:text-right tabular-nums">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col divide-y divide-borderLine">
              {rightSpecs.map((row) => (
                <div
                  key={row.label}
                  className="py-4 flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 sm:gap-4"
                >
                  <span className="font-mono text-xs text-secondaryTxt uppercase shrink-0">
                    {row.label}
                  </span>
                  <span className="font-sans text-sm md:text-base font-semibold text-ink sm:text-right tabular-nums">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: TRES CORTES TRANSVERSALES EN FILA */}
      <section className="w-full bg-white py-20 px-6 md:px-12 border-b border-borderLine">
        <div className="max-w-[1320px] mx-auto space-y-12">
          <div className="space-y-2">
            <span className="font-mono text-xs text-secondaryTxt tracking-widest uppercase block">
              SECCIONES / CORTES TRANSVERSALES
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-ink uppercase tracking-tight">
              Tres compartimentos estancos.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CROSS_SECTIONS.map((cut, idx) => (
              <article key={cut.id} className="flex flex-col space-y-4">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(CROSS_SECTION_ASSETS, idx)}
                  className="relative bg-surfaceContainer border border-borderLine overflow-hidden group cursor-pointer block text-left"
                >
                  <TechnicalImage
                    src={cut.src}
                    alt={cut.alt}
                    className="w-full h-auto aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 left-3 z-10">
                    <span className="technical-chip">RENDER CONCEPTUAL</span>
                  </div>
                  <div className="absolute bottom-3 left-3 z-10">
                    <span className="font-mono text-xs text-white bg-ink/85 px-2.5 py-1">
                      {cut.cutCode}
                    </span>
                  </div>
                </button>
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-medium text-ink uppercase">
                      {cut.title}
                    </h3>
                    <span className="font-mono text-[11px] text-secondaryTxt uppercase">
                      {cut.shortSpec}
                    </span>
                  </div>
                  <p className="font-sans text-sm text-secondaryTxt leading-relaxed">
                    {cut.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: DOS VIDEOS REALES LADO A LADO */}
      <section className="w-full bg-surfaceLow py-20 px-6 md:px-12 border-b border-borderLine">
        <div className="max-w-[1320px] mx-auto space-y-12">
          <div className="space-y-2">
            <span className="font-mono text-xs text-secondaryTxt tracking-widest uppercase block">
              REGISTRO / DINÁMICA DE ACCESO
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-ink uppercase tracking-tight">
              Inspección Funcional y Circulación.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {STANDARD_VIDEOS.map((vid) => (
              <div key={vid.id} className="flex flex-col space-y-4">
                <div className="relative aspect-[16/9] bg-ink overflow-hidden border border-borderLine">
                  <MediaVideo
                    src={vid.videoSrc}
                    poster={vid.posterSrc}
                    ariaLabel={vid.alt}
                    buttonPositionClass="bottom-3 right-3"
                  />
                  <div className="absolute top-4 left-4 z-10 pointer-events-none">
                    <span className="technical-chip">RENDER CONCEPTUAL</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="font-display text-xl font-medium text-ink uppercase">
                    {vid.title}
                  </h3>
                  <p className="font-sans text-sm text-secondaryTxt leading-relaxed">
                    {vid.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: DESCARGA DE PLANOS / ACCIÓN TÉCNICA */}
      <section className="w-full bg-white py-16 px-6 md:px-12">
        <div className="max-w-[1320px] mx-auto p-8 md:p-10 bg-surfaceContainer border border-borderLine flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-accentYellow" />
              <span className="font-mono text-xs text-secondaryTxt uppercase font-bold">
                EXPEDIENTE COMPLETO EN CAD &amp; PDF
              </span>
            </div>
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-ink uppercase">
              Paquete de Planos Constructivos Estándar.
            </h3>
            <p className="font-sans text-sm md:text-base text-secondaryTxt max-w-xl leading-relaxed">
              Descargue la documentación técnica con detalle de cimentación sobre pedestales, cálculo estructural para vientos de 120 km/h y diagramas unifilares.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0">
            <button
              type="button"
              onClick={onOpenCadModal}
              className="px-6 py-4 bg-ink text-white font-mono text-xs uppercase tracking-wider text-center hover:bg-accentYellow hover:text-ink transition-colors cursor-pointer font-semibold whitespace-nowrap"
            >
              [ 01 ] SOLICITAR PLANOS DWG →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
