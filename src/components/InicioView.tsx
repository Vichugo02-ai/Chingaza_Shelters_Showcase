import { useEffect, useState } from 'react';
import { Play, Pause, Maximize2, ArrowRight } from 'lucide-react';
import {
  IMAGES,
  TRANSITION_RENDERS,
  COMPARTMENTS,
  PROGRAM_METRICS,
  CONNECTION_PINS,
  WALKTHROUGH_CARDS,
  SHELTER_SITES,
  ENVIRONMENT_POINTS,
  type AppPage,
  type RenderAsset,
} from '../data/chingazaData';
import type { WalkthroughModalData } from './WalkthroughModal';
import { TechnicalImage } from './TechnicalImage';

interface InicioViewProps {
  onNavigatePage: (page: AppPage, sectionId?: string) => void;
  onOpenLightbox: (items: RenderAsset[], index: number) => void;
  onOpenWalkthrough: (data: WalkthroughModalData) => void;
  onOpenSiteCatalog: (siteCode?: string) => void;
}

const BENTO_RENDERS: RenderAsset[] = [
  {
    id: 'bento-longitudinal',
    fig: 'CORTE LONGITUDINAL',
    title: 'Corte Longitudinal Arquitectónico',
    subtitle: 'Escala S/E interna · Equipamiento completo visible',
    src: IMAGES.corteLongitudinal,
    alt: 'Corte longitudinal del shelter con salas interiores',
    notes: 'Visualización continua de Media Tensión, Transformador 630 kVA y Baja Tensión en un mismo volumen.',
  },
  {
    id: 'bento-cenital',
    fig: 'PLANTA CENITAL',
    title: 'Planta Cenital sin Cubierta',
    subtitle: 'Distribución 3 módulos · Área neta 24 m²',
    src: IMAGES.cenital,
    alt: 'Vista cenital sin techo de distribución interior',
    notes: 'Módulo de 8,00 × 3,00 m con pasarela frontal continua de 8 metros.',
  },
  {
    id: 'bento-conjunto',
    fig: 'CORTE DE CONJUNTO',
    title: 'Corte Longitudinal Arquitectónico del Conjunto con Cimentación',
    subtitle: 'Subsuelo, pedestales de concreto y acometidas enterradas',
    src: IMAGES.corteConjunto,
    alt: 'Corte de conjunto mostrando subsuelo, pedestales y acometidas',
    notes: 'Ductos subterráneos desde caja CS276-1 izquierda y bajante vertical hacia caja derecha.',
  },
  {
    id: 'bento-mt',
    fig: "CORTE A-A'",
    title: 'Sec. Transversal: Media Tensión',
    subtitle: 'Ductos y celdas 12 kV AIS',
    src: IMAGES.corteMT,
    alt: 'Corte transversal sala de media tensión',
    notes: '4 celdas CHINT 12 kV aisladas en aire con acometida subterránea protegida.',
  },
  {
    id: 'bento-tr',
    fig: "CORTE B-B'",
    title: 'Sec. Transversal: Transformador',
    subtitle: 'Unidad trifásica 630 kVA',
    src: IMAGES.corteTR,
    alt: 'Corte transversal cámara del transformador',
    notes: 'Cámara ventilada con mamparas cortafuego y bancada antivibratoria.',
  },
  {
    id: 'bento-bt',
    fig: "CORTE C-C'",
    title: 'Sec. Transversal: Baja Tensión',
    subtitle: 'Distribución y acometida a caja',
    src: IMAGES.corteBT,
    alt: 'Corte transversal sala de baja tensión',
    notes: '4 tableros modulares de 2,0 × 0,8 × 0,8 m con salida por canaleta vertical.',
  },
];

export function InicioView({
  onNavigatePage,
  onOpenLightbox,
  onOpenWalkthrough,
  onOpenSiteCatalog,
}: InicioViewProps) {
  // Interactive state for Section 05 Drone Reconnaissance Player
  const [dronePlaying, setDronePlaying] = useState(false);
  const [droneSeconds, setDroneSeconds] = useState(42);
  const droneTotalSec = 195; // 3:15

  // Interactive state for Section 06 Connection Pins
  const [activeConnId, setActiveConnId] = useState<string>('01');

  // Interactive state for Section 08 Deployment Sites
  const [selectedSiteCode, setSelectedSiteCode] = useState<string>('S-04');

  useEffect(() => {
    if (!dronePlaying) return;
    const timer = window.setInterval(() => {
      setDroneSeconds((prev) => (prev >= droneTotalSec ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [dronePlaying]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const activePin =
    CONNECTION_PINS.find((p) => p.id === activeConnId) || CONNECTION_PINS[0];

  const selectedSite =
    SHELTER_SITES.find((s) => s.code === selectedSiteCode) || SHELTER_SITES[3];

  return (
    <div className="w-full">
      {/* BEGIN: PortadaHero */}
      <section
        className="relative w-full pt-20 md:pt-28 pb-12 overflow-hidden border-b border-borderLine flex flex-col items-center justify-start md:min-h-[860px]"
        id="hero"
      >
        {/* Titular Tipográfico Masivo de Borde a Borde (Desktop) */}
        <div className="hidden md:block w-full select-none pointer-events-none text-center leading-none z-0">
          <h1 className="font-display font-bold text-ink tracking-tighter text-[13.5vw] uppercase m-0 p-0 leading-none">
            CHINGAZA
          </h1>
        </div>

        {/* Imagen Enmarcada Sobrepuesta */}
        <div className="relative w-full max-w-[1320px] px-4 md:px-6 md:-mt-[6.2vw] z-10">
          <div className="relative w-full h-[520px] md:h-[580px] border border-borderLine overflow-hidden bg-tenue group">
            <TechnicalImage
              src={IMAGES.maestra}
              alt="Vista frontal shelter maestra Páramo de Chingaza"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.01]"
            />

            {/* Chip Técnico de Render */}
            <div className="absolute top-4 left-4 md:left-auto md:right-4 z-20 flex items-center gap-2">
              <span className="technical-chip">
                <span className="w-1.5 h-1.5 bg-accentYellow inline-block md:hidden" />
                RENDER CONCEPTUAL
              </span>
            </div>

            {/* Altitud móvil */}
            <div className="absolute top-4 right-4 z-20 md:hidden">
              <span className="technical-chip-light">ALT. 3.480 M</span>
            </div>

            {/* Overlay con Información Arquitectónica */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent flex flex-col justify-end p-6 md:p-12 text-white">
              <div className="max-w-3xl space-y-2.5">
                <div className="md:hidden bg-white/95 text-ink px-3 py-1 w-fit font-display font-bold text-3xl tracking-tighter">
                  CHINGAZA
                </div>
                <span className="font-mono text-[11px] md:text-xs tracking-widest text-white/85 uppercase block">
                  SEM INGENIERÍA · PARQUE NACIONAL NATURAL CHINGAZA · CUNDINAMARCA Y META
                </span>
                <p className="font-display text-2xl md:text-4xl font-normal text-white tracking-tight">
                  19 shelters. Un programa de infraestructura eléctrica.
                </p>
              </div>
            </div>

            {/* Botón discreto de inspección */}
            <button
              type="button"
              onClick={() => onOpenLightbox(TRANSITION_RENDERS, 2)}
              aria-label="Ampliar vista maestra"
              className="absolute bottom-6 right-6 z-20 hidden sm:inline-flex items-center gap-2 px-3.5 py-2 bg-white/90 text-ink font-mono text-[11px] uppercase border border-borderLine hover:bg-accentYellow transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Inspeccionar vista</span>
            </button>
          </div>
        </div>
      </section>
      {/* END: PortadaHero */}

      {/* BEGIN: FilaCincoImagenes */}
      <section
        className="w-full border-b border-borderLine bg-white py-12 px-6 overflow-hidden"
        aria-label="Galería de transición de renders"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 items-center">
            {TRANSITION_RENDERS.map((item, idx) => {
              const isCenter = idx === 2;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenLightbox(TRANSITION_RENDERS, idx)}
                  className={`relative text-left bg-tenue overflow-hidden group cursor-pointer focus-visible:outline-2 focus-visible:outline-ink ${
                    isCenter
                      ? 'h-[260px] md:h-[290px] border-2 border-ink z-10 md:-my-4'
                      : 'h-[220px] border border-borderLine hover:border-ink'
                  }`}
                >
                  <TechnicalImage
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-2 right-2">
                    <span className="technical-chip">RENDER CONCEPTUAL</span>
                  </div>
                  <div
                    className={`absolute bottom-2 left-2 font-mono text-[10px] text-white px-2 py-0.5 uppercase tracking-wider ${
                      isCenter ? 'bg-ink/90' : 'bg-ink/75'
                    }`}
                  >
                    {item.fig}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
      {/* END: FilaCincoImagenes */}

      {/* BEGIN: EnunciadoProyecto */}
      <section
        className="w-full py-24 md:py-36 bg-white border-b border-borderLine text-center px-6"
        id="proyecto"
      >
        <div className="max-w-[1000px] mx-auto space-y-6">
          <span className="font-mono text-xs font-semibold tracking-widest text-secondaryTxt uppercase block">
            01 / EL PROYECTO
          </span>
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-light text-ink tracking-tight leading-none text-balance">
            Energía donde nace el agua.
          </h2>
          <div className="w-12 h-px bg-ink mx-auto mt-8" />
        </div>
      </section>
      {/* END: EnunciadoProyecto */}

      {/* BEGIN: ElEstandarBento */}
      <section
        className="w-full py-20 md:py-32 bg-white border-b border-borderLine px-6"
        id="estandar"
      >
        <div className="max-w-[1320px] mx-auto">
          {/* Encabezado de la Sección */}
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="font-mono text-xs font-semibold tracking-widest text-secondaryTxt uppercase block">
              02 / EL ESTÁNDAR
            </span>
            <h3 className="font-display text-3xl md:text-5xl font-normal text-ink tracking-tight text-balance">
              Un estándar. Todas sus caras.
            </h3>
            <p className="font-sans text-secondaryTxt text-sm md:text-base leading-relaxed pt-2">
              19 shelters eléctricos idénticos —media tensión, transformación y baja tensión— instalados en 19 sitios distintos del páramo de Chingaza.
            </p>
          </div>

          {/* Mosaico Bento Riguroso */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Tarjeta 1: Corte Longitudinal Principal */}
            <div className="md:col-span-8 border border-borderLine p-4 bg-white flex flex-col justify-between">
              <div className="flex items-center justify-between pb-3 border-b border-borderLine mb-3 gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-ink font-semibold">
                  Corte Longitudinal Arquitectónico
                </span>
                <span className="technical-chip shrink-0">RENDER CONCEPTUAL</span>
              </div>
              <button
                type="button"
                onClick={() => onOpenLightbox(BENTO_RENDERS, 0)}
                className="relative w-full h-[280px] sm:h-[380px] bg-tenue overflow-hidden border border-borderLine group cursor-pointer block"
              >
                <TechnicalImage
                  src={IMAGES.corteLongitudinal}
                  alt="Corte longitudinal shelter con salas interiores"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </button>
              <div className="pt-3 font-mono text-[11px] text-secondaryTxt flex justify-between gap-2">
                <span>ESCALA: S/E INTERNA</span>
                <span>EQUIPAMIENTO COMPLETO VISIBLE</span>
              </div>
            </div>

            {/* Tarjeta 2: Vista Cenital sin Techo */}
            <div className="md:col-span-4 border border-borderLine p-4 bg-white flex flex-col justify-between">
              <div className="flex items-center justify-between pb-3 border-b border-borderLine mb-3 gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-ink font-semibold">
                  Planta Cenital
                </span>
                <span className="technical-chip shrink-0">RENDER CONCEPTUAL</span>
              </div>
              <button
                type="button"
                onClick={() => onOpenLightbox(BENTO_RENDERS, 1)}
                className="relative w-full h-[280px] sm:h-[380px] bg-tenue overflow-hidden border border-borderLine group cursor-pointer block"
              >
                <TechnicalImage
                  src={IMAGES.cenital}
                  alt="Vista cenital sin techo de distribución"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </button>
              <div className="pt-3 font-mono text-[11px] text-secondaryTxt flex justify-between gap-2 tabular-nums">
                <span>DISTRIBUCIÓN 3 MÓDULOS</span>
                <span>ÁREA: 24 m²</span>
              </div>
            </div>

            {/* Tarjeta 3: Sección de Conjunto Completa */}
            <div className="md:col-span-12 border border-borderLine p-4 bg-white">
              <div className="flex items-center justify-between pb-3 border-b border-borderLine mb-3 gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-ink font-semibold">
                  Corte Longitudinal Arquitectónico del Conjunto con Cimentación
                </span>
                <span className="technical-chip shrink-0">RENDER CONCEPTUAL</span>
              </div>
              <button
                type="button"
                onClick={() => onOpenLightbox(BENTO_RENDERS, 2)}
                className="relative w-full h-[260px] sm:h-[400px] bg-tenue overflow-hidden border border-borderLine group cursor-pointer block"
              >
                <TechnicalImage
                  src={IMAGES.corteConjunto}
                  alt="Corte de conjunto mostrando subsuelo y acometidas"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                />
              </button>
            </div>

            {/* Tarjeta 4: Subcuadrícula 3 Cortes Transversales */}
            {[
              {
                title: 'Sec. Transversal: Media Tensión',
                src: IMAGES.corteMT,
                alt: 'Corte transversal sala de media tensión',
                note: 'Ductos y celdas 12 kV',
                lightboxIdx: 3,
              },
              {
                title: 'Sec. Transversal: Transformador',
                src: IMAGES.corteTR,
                alt: 'Corte transversal cámara del transformador',
                note: 'Unidad trifásica 630 kVA',
                lightboxIdx: 4,
              },
              {
                title: 'Sec. Transversal: Baja Tensión',
                src: IMAGES.corteBT,
                alt: 'Corte transversal sala de baja tensión',
                note: 'Distribución y acometida a caja',
                lightboxIdx: 5,
              },
            ].map((cut) => (
              <div key={cut.title} className="md:col-span-4 border border-borderLine p-4 bg-white">
                <div className="flex items-center justify-between pb-2 border-b border-borderLine mb-3 gap-2">
                  <span className="font-mono text-xs text-ink font-medium truncate">
                    {cut.title}
                  </span>
                  <span className="technical-chip shrink-0">RENDER CONCEPTUAL</span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(BENTO_RENDERS, cut.lightboxIdx)}
                  className="relative w-full h-[240px] sm:h-[260px] bg-tenue overflow-hidden border border-borderLine group cursor-pointer block"
                >
                  <TechnicalImage
                    src={cut.src}
                    alt={cut.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
                <p className="font-mono text-[11px] text-secondaryTxt mt-2">{cut.note}</p>
              </div>
            ))}
          </div>

          {/* Enlace directo a la pantalla completa de El Estándar */}
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigatePage('estandar')}
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-ink text-white font-mono text-xs uppercase tracking-wider hover:bg-accentYellow hover:text-ink transition-colors cursor-pointer"
            >
              <span>Explorar ficha técnica completa del estándar</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
      {/* END: ElEstandarBento */}

      {/* BEGIN: SeccionArquitecturaFull */}
      <section className="relative w-full h-[75vh] min-h-[520px] md:h-[85vh] md:min-h-[640px] border-b border-borderLine overflow-hidden bg-ink">
        <TechnicalImage
          src={IMAGES.maestra}
          alt="Arquitectura shelter en páramo"
          className="w-full h-full object-cover brightness-95"
        />
        <div className="absolute inset-0 bg-ink/45" />
        <div className="absolute top-6 right-6 md:top-8 md:right-8 z-20">
          <span className="technical-chip">RENDER CONCEPTUAL</span>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-10">
          <span className="font-mono text-xs tracking-widest text-white/85 uppercase mb-4">
            03 / ARQUITECTURA
          </span>
          <h2 className="font-display text-5xl md:text-8xl font-medium text-white tracking-tight text-balance">
            Media tensión.
          </h2>
          <span className="mt-4 font-mono text-xs text-white/80 uppercase tracking-widest max-w-xl">
            SHELTER ELEVADO AUTÓNOMO · ENTORNO DE PÁRAMO ALTOANDINO
          </span>
        </div>
      </section>
      {/* END: SeccionArquitecturaFull */}

      {/* BEGIN: SeccionNegraManifiesto */}
      <section className="w-full py-24 md:py-36 bg-ink text-white border-b border-white/10 px-6">
        <div className="max-w-[1240px] mx-auto">
          <span className="font-mono text-xs tracking-widest text-white/50 uppercase block mb-8">
            PROGRAMA ESTRUCTURAL &amp; ELÉCTRICO
          </span>
          <blockquote className="font-display text-2xl sm:text-4xl md:text-5xl font-light text-white leading-tight tracking-tight max-w-5xl">
            “Media tensión, transformación y baja tensión en un mismo volumen elevado, con acometida enterrada desde el poste de llegada.”
          </blockquote>
        </div>
      </section>
      {/* END: SeccionNegraManifiesto */}

      {/* BEGIN: SeccionNegraTarjetas */}
      <section className="w-full py-24 md:py-36 bg-ink text-white border-b border-white/10 px-6">
        <div className="max-w-[1100px] mx-auto">
          <div className="mb-14">
            <span className="font-mono text-xs font-semibold tracking-widest text-white/50 uppercase block">
              04 / SECCIONES
            </span>
            <h3 className="font-display text-3xl md:text-5xl font-normal text-white tracking-tight mt-2">
              Cada sección, a la vista.
            </h3>
          </div>

          <div className="space-y-8">
            {COMPARTMENTS.map((comp, idx) => (
              <article
                key={comp.index}
                className="bg-charcoalCard border border-white/10 rounded-lg p-6 md:p-8 flex flex-col md:flex-row items-center gap-8"
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox(BENTO_RENDERS, idx + 3)}
                  className="w-full md:w-1/2 relative h-[260px] md:h-[320px] bg-black/40 overflow-hidden border border-white/10 rounded group cursor-pointer block"
                >
                  <TechnicalImage
                    src={comp.src}
                    alt={comp.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="technical-chip">RENDER CONCEPTUAL</span>
                  </div>
                </button>
                <div className="w-full md:w-1/2 space-y-4">
                  <div className="font-mono text-sm text-accentYellow font-bold tracking-widest">
                    [ {comp.index} ]
                  </div>
                  <h4 className="font-display text-2xl md:text-3xl font-normal text-white">
                    {comp.title}
                  </h4>
                  <p className="font-sans text-white/75 text-sm md:text-base leading-relaxed">
                    {comp.description}
                  </p>
                  <div className="pt-4 border-t border-white/10 font-mono text-xs text-white/50 flex flex-wrap gap-6 tabular-nums">
                    <span>{comp.specLeft}</span>
                    <span>{comp.specRight}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      {/* END: SeccionNegraTarjetas */}

      {/* BEGIN: AlcanceProgramaMetricas */}
      <section className="w-full bg-white border-b border-borderLine">
        <div className="max-w-[1320px] mx-auto px-6 pt-24 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-semibold tracking-widest text-secondaryTxt uppercase block">
              05 / ALCANCE DEL PROGRAMA
            </span>
            <h3 className="font-display text-3xl md:text-4xl font-normal text-ink tracking-tight mt-1">
              Vuelo de reconocimiento &amp; Métricas
            </h3>
          </div>
          <span className="font-mono text-xs text-secondaryTxt uppercase">
            Inspección aérea Chingaza S-01 a S-19
          </span>
        </div>

        {/* Frame Visualizador de Dron con UI de Video Interactiva */}
        <div className="max-w-[1320px] mx-auto px-6 mb-12">
          <div className="relative w-full h-[360px] sm:h-[520px] bg-tenue border border-borderLine overflow-hidden group">
            <TechnicalImage
              src={IMAGES.dron}
              alt="Vista aérea de dron sobre shelter en el páramo"
              className={`w-full h-full object-cover transition-transform duration-[4000ms] ease-out ${
                dronePlaying ? 'scale-105' : 'scale-100'
              }`}
            />
            <div className="absolute top-4 right-4 z-20">
              <span className="technical-chip">RENDER CONCEPTUAL</span>
            </div>

            {/* Botón central de Play/Pause */}
            <button
              type="button"
              aria-label={dronePlaying ? 'Pausar vuelo de dron' : 'Reproducir vuelo de dron'}
              onClick={() => setDronePlaying((p) => !p)}
              className="absolute inset-0 flex items-center justify-center z-10 cursor-pointer group/btn"
            >
              <span className="w-16 h-16 rounded-full bg-ink/80 backdrop-blur-sm text-white flex items-center justify-center border border-white/25 group-hover/btn:bg-accentYellow group-hover/btn:text-ink transition-colors">
                {dronePlaying ? (
                  <Pause className="w-6 h-6" />
                ) : (
                  <Play className="w-6 h-6 ml-0.5 fill-current" />
                )}
              </span>
            </button>

            {/* Video UI Minimalista */}
            <div className="absolute bottom-0 inset-x-0 z-20 bg-ink/85 backdrop-blur-sm p-4 flex flex-wrap items-center justify-between gap-4 text-white font-mono text-xs border-t border-white/10">
              <button
                type="button"
                onClick={() => setDronePlaying((p) => !p)}
                className="flex items-center gap-3 cursor-pointer hover:text-accentYellow transition-colors"
              >
                <span
                  className={`w-3 h-3 inline-block rounded-full ${
                    dronePlaying ? 'bg-accentYellow' : 'bg-white/60'
                  }`}
                />
                <span>
                  {dronePlaying
                    ? 'REPRODUCIENDO · REGISTRO DRON 4K'
                    : 'PAUSA · REGISTRO DRON 4K'}
                </span>
              </button>

              <div className="flex items-center gap-4">
                <span className="tabular-nums">
                  {formatTime(droneSeconds)} / {formatTime(droneTotalSec)}
                </span>
                <button
                  type="button"
                  aria-label="Adelantar línea de tiempo"
                  onClick={() =>
                    setDroneSeconds((prev) => (prev + 25) % droneTotalSec)
                  }
                  className="w-28 sm:w-36 h-1.5 bg-white/20 rounded-full overflow-hidden cursor-pointer"
                >
                  <div
                    className="h-full bg-accentYellow transition-all duration-300"
                    style={{
                      width: `${Math.round((droneSeconds / droneTotalSec) * 100)}%`,
                    }}
                  />
                </button>
                <button
                  type="button"
                  aria-label="Ver captura aérea en pantalla completa"
                  onClick={() => onOpenLightbox(TRANSITION_RENDERS, 0)}
                  className="p-1 hover:text-accentYellow transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Banda de Métricas Numéricas MONO */}
        <div className="border-t border-borderLine bg-white">
          <div className="max-w-[1320px] mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-x divide-y sm:divide-y-0 divide-borderLine">
            {PROGRAM_METRICS.map((metric) => (
              <div key={metric.label} className="p-6 md:p-8 flex flex-col justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-secondaryTxt block mb-2">
                  {metric.label}
                </span>
                <div>
                  <span className="font-display text-4xl lg:text-5xl font-normal text-ink tabular-nums">
                    {metric.value}{' '}
                    {metric.unit && <span className="text-xl">{metric.unit}</span>}
                  </span>
                  {metric.sublabel && (
                    <span className="font-mono text-xs text-secondaryTxt block mt-1 tabular-nums">
                      {metric.sublabel}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* END: AlcanceProgramaMetricas */}

      {/* BEGIN: ConexionesInteractivas */}
      <section
        className="w-full py-24 md:py-32 bg-white border-b border-borderLine px-6"
        id="conexiones"
      >
        <div className="max-w-[1320px] mx-auto">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-semibold tracking-widest text-secondaryTxt uppercase block">
                06 / CONEXIONES
              </span>
              <h3 className="font-display text-3xl md:text-5xl font-normal text-ink tracking-tight mt-1">
                Conectado bajo tierra.
              </h3>
            </div>
            <span className="font-mono text-xs text-secondaryTxt uppercase">
              Seleccione un marcador [01–05] para inspeccionar
            </span>
          </div>

          {/* Contenedor de Imagen con Pines Amarillos Numerados */}
          <div className="relative w-full bg-tenue border border-borderLine overflow-hidden mb-10">
            <TechnicalImage
              src={IMAGES.corteConjunto}
              alt="Corte técnico anotado con conexiones subterráneas"
              className="w-full h-auto aspect-[16/9] object-cover block"
            />
            <div className="absolute top-4 right-4 z-20">
              <span className="technical-chip">RENDER CONCEPTUAL</span>
            </div>

            {/* Floating Active Pin Callout */}
            <div className="hidden sm:flex absolute top-4 left-4 z-20 bg-ink/90 backdrop-blur-md text-white px-4 py-2.5 border border-white/15 max-w-md items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-accentYellow text-ink font-mono font-bold text-xs flex items-center justify-center shrink-0">
                {activePin.id}
              </span>
              <div>
                <span className="font-mono text-[10px] text-accentYellow uppercase block tracking-wider">
                  {activePin.shortTag}
                </span>
                <span className="font-display text-sm font-medium block">
                  {activePin.title}
                </span>
              </div>
            </div>

            {/* 5 Interactive Pins */}
            {CONNECTION_PINS.map((pin) => {
              const isActive = pin.id === activeConnId;
              return (
                <button
                  key={pin.id}
                  type="button"
                  aria-label={`${pin.id}: ${pin.title}`}
                  onClick={() => setActiveConnId(pin.id)}
                  style={{ top: pin.top, left: pin.left }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 bg-accentYellow text-ink font-mono font-bold text-xs flex items-center justify-center rounded-full border border-ink cursor-pointer transition-transform ${
                    isActive ? 'scale-125 ring-4 ring-white/80' : 'pin-pulse hover:scale-110'
                  }`}
                >
                  {pin.id}
                </button>
              );
            })}
          </div>

          {/* Leyenda Técnica Interactiva */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
            {CONNECTION_PINS.map((pin) => {
              const isActive = pin.id === activeConnId;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setActiveConnId(pin.id)}
                  className={`text-left flex items-start gap-4 p-4 border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-ink text-white border-ink'
                      : 'bg-white text-ink border-borderLine hover:border-ink'
                  }`}
                >
                  <span className="w-6 h-6 rounded-full bg-accentYellow text-ink font-mono font-bold text-xs flex items-center justify-center shrink-0 border border-ink">
                    {pin.id}
                  </span>
                  <div>
                    <h5 className="font-mono text-xs uppercase font-bold">
                      {pin.title}
                    </h5>
                    <p
                      className={`font-sans text-xs mt-1 leading-relaxed ${
                        isActive ? 'text-white/80' : 'text-secondaryTxt'
                      }`}
                    >
                      {pin.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
      {/* END: ConexionesInteractivas */}

      {/* BEGIN: RecorridoInstalacion */}
      <section className="w-full py-24 md:py-32 bg-white border-b border-borderLine px-6">
        <div className="max-w-[1320px] mx-auto">
          <div className="mb-14">
            <span className="font-mono text-xs font-semibold tracking-widest text-secondaryTxt uppercase block">
              07 / RECORRIDO
            </span>
            <h3 className="font-display text-3xl md:text-5xl font-normal text-ink tracking-tight mt-1">
              Recorrido por la instalación.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WALKTHROUGH_CARDS.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() =>
                  onOpenWalkthrough({
                    title: card.title,
                    tag: card.tag,
                    steps: card.steps,
                  })
                }
                className="text-left border border-borderLine bg-white p-4 flex flex-col justify-between group cursor-pointer hover:border-ink transition-colors"
              >
                <div className="relative w-full h-[320px] sm:h-[420px] bg-tenue border border-borderLine overflow-hidden mb-4">
                  <TechnicalImage
                    src={card.coverSrc}
                    alt={card.alt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="technical-chip">RENDER CONCEPTUAL</span>
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span className="technical-chip tabular-nums">{card.duration}</span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-12 h-12 rounded-full bg-ink/80 backdrop-blur-sm text-white flex items-center justify-center border border-white/25 group-hover:bg-accentYellow group-hover:text-ink transition-colors">
                      <Play className="w-4 h-4 ml-0.5 fill-current" />
                    </div>
                  </div>
                </div>
                <div>
                  <span className="font-mono text-[10px] text-secondaryTxt uppercase block">
                    {card.index}
                  </span>
                  <h4 className="font-display text-xl font-normal text-ink mt-1">
                    {card.title}
                  </h4>
                  <p className="font-sans text-xs text-secondaryTxt mt-2 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
      {/* END: RecorridoInstalacion */}

      {/* BEGIN: DespliegueSitios */}
      <section
        className="w-full py-24 md:py-32 bg-white border-b border-borderLine px-6"
        id="despliegue"
      >
        <div className="max-w-[1320px] mx-auto text-center">
          <span className="font-mono text-xs font-semibold tracking-widest text-secondaryTxt uppercase block">
            08 / DESPLIEGUE
          </span>
          <h3 className="font-display text-3xl md:text-5xl font-normal text-ink tracking-tight mt-2 mb-4">
            Mismo shelter. Distinto páramo.
          </h3>
          <p className="font-sans text-secondaryTxt text-sm md:text-base max-w-2xl mx-auto mb-10">
            Los 19 shelters son idénticos y cada uno se instala en un sitio distinto. Lo que cambia es el entorno.
          </p>

          {/* Fila Interactiva de 19 Botones de Sitio */}
          <div
            className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto mb-8"
            role="group"
            aria-label="Selector de los 19 sitios"
          >
            {SHELTER_SITES.map((site) => {
              const isSelected = site.code === selectedSiteCode;
              return (
                <button
                  key={site.code}
                  type="button"
                  onClick={() => setSelectedSiteCode(site.code)}
                  className={`font-mono text-xs px-3.5 py-2 border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-ink text-white font-bold border-ink'
                      : 'border-borderLine text-secondaryTxt hover:border-ink hover:text-ink bg-white'
                  }`}
                >
                  {isSelected
                    ? `${site.code} · ${site.name.toUpperCase()}`
                    : site.code}
                </button>
              );
            })}
          </div>

          {/* Ficha Compacta del Sitio Seleccionado */}
          <div className="max-w-3xl mx-auto mb-10 border border-borderLine bg-surfaceLow p-5 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-accentYellow" />
                <span className="font-mono text-xs font-bold text-ink uppercase tabular-nums">
                  REF: {selectedSite.code} // SECTOR {selectedSite.sector.toUpperCase()} ·{' '}
                  {selectedSite.altitudeM.toLocaleString('es-CO')} M S.N.M.
                </span>
              </div>
              <p className="font-sans text-xs text-secondaryTxt">
                {selectedSite.environmentNote} ({selectedSite.coordinates})
              </p>
            </div>
            <span className="font-mono text-xs text-ink font-semibold shrink-0 tabular-nums">
              {selectedSite.capacityKva} kVA · {selectedSite.voltageKv}
            </span>
          </div>

          {/* Botón Píldora */}
          <button
            type="button"
            onClick={() => onOpenSiteCatalog(selectedSiteCode)}
            className="font-mono text-xs uppercase px-8 py-3.5 bg-ink text-white rounded-full hover:bg-black transition-colors cursor-pointer"
          >
            Ver los 19 sitios
          </button>
        </div>
      </section>
      {/* END: DespliegueSitios */}

      {/* BEGIN: EntornoFull */}
      <section
        className="relative w-full min-h-[80vh] border-b border-borderLine bg-ink overflow-hidden flex flex-col justify-between p-8 md:p-16"
        id="entorno"
      >
        <TechnicalImage
          src={IMAGES.otraUbicacion}
          alt="Shelter integrado en el páramo con frailejones"
          className="absolute inset-0 w-full h-full object-cover brightness-90"
        />
        <div className="absolute inset-0 bg-ink/50" />

        <div className="relative z-10 self-end">
          <span className="technical-chip">RENDER CONCEPTUAL</span>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center my-auto py-12">
          <span className="font-mono text-xs font-semibold tracking-widest text-white/85 uppercase block mb-3">
            09 / ENTORNO
          </span>
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-light text-white tracking-tight leading-tight text-balance">
            Huella mínima. Páramo intacto.
          </h2>
        </div>

        <div className="relative z-10 max-w-[1320px] w-full mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ENVIRONMENT_POINTS.map((pt) => (
            <div
              key={pt.code}
              className="bg-ink/80 backdrop-blur-md p-5 border border-white/20 text-white"
            >
              <span className="font-mono text-[10px] text-accentYellow block mb-1">
                {pt.code}
              </span>
              <p className="font-sans text-xs leading-relaxed text-white/90">
                {pt.text}
              </p>
            </div>
          ))}
        </div>
      </section>
      {/* END: EntornoFull */}
    </div>
  );
}
