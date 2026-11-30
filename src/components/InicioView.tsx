import { useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  IMAGES,
  VIDEOS,
  PROGRAM_METRICS,
  CONNECTION_PINS,
  WALKTHROUGH_CARDS,
  SHELTER_SITES,
  ENVIRONMENT_POINTS,
  type AppPage,
  type RenderAsset,
} from '../data/chingazaData';
import { MONO_EASE, useMotionCapabilities } from '../hooks/useMotionConfig';
import { TechnicalImage } from './TechnicalImage';
import { MediaVideo } from './MediaVideo';
import { RevealBlock } from './motion/RevealBlock';
import { HeroStickySection } from './motion/HeroStickySection';
import { StatementsStickySection } from './motion/StatementsStickySection';
import { ArchitectureStickySection } from './motion/ArchitectureStickySection';
import { ManifestoScrollReveal } from './motion/ManifestoScrollReveal';
import { StackedCardsSection } from './motion/StackedCardsSection';

interface InicioViewProps {
  onNavigatePage: (page: AppPage, sectionId?: string) => void;
  onOpenLightbox: (items: RenderAsset[], index: number) => void;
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
}: InicioViewProps) {
  const { enableSticky, enableAnimations } = useMotionCapabilities();

  // Interactive state for Section 06 Connection Pins
  const [activeConnId, setActiveConnId] = useState<string>('01');

  // Interactive state for Section 08 Deployment Sites
  const [selectedSiteCode, setSelectedSiteCode] = useState<string>('S-04');

  // Section 8: Video scale 0.9 -> 1 on scroll entry
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: videoProgress } = useScroll({
    target: videoWrapperRef,
    offset: ['start 0.92', 'center 0.58'],
  });
  const videoScale = useTransform(videoProgress, [0, 1], [0.9, 1]);
  const videoOpacity = useTransform(videoProgress, [0, 0.7], [0.65, 1]);

  // Section 9: Connections sequential pins 01 -> 05 when diagram enters view
  const connectionsDiagramRef = useRef<HTMLDivElement>(null);
  const connectionsInView = useInView(connectionsDiagramRef, {
    once: true,
    amount: 0.25,
  });

  const activePin =
    CONNECTION_PINS.find((p) => p.id === activeConnId) || CONNECTION_PINS[0];

  const selectedSite =
    SHELTER_SITES.find((s) => s.code === selectedSiteCode) || SHELTER_SITES[3];

  return (
    <div className="w-full">
      {/* 2. PORTADA + FILA DE CINCO IMÁGENES (250vh sticky en escritorio) */}
      <HeroStickySection onOpenLightbox={onOpenLightbox} />

      {/* 3. ENUNCIADOS (300vh sticky sobre blanco en escritorio) */}
      <StatementsStickySection />

      {/* 4. PÁRRAFO Y MOSAICO (02 / EL ESTÁNDAR) */}
      <section
        className="w-full py-20 md:py-32 bg-white border-b border-borderLine px-6"
        id="estandar"
      >
        <div className="max-w-[1320px] mx-auto">
          <RevealBlock
            y={20}
            blur={12}
            duration={0.9}
            className="text-center max-w-2xl mx-auto mb-14 space-y-3"
          >
            <span className="font-mono text-xs font-semibold tracking-widest text-secondaryTxt uppercase block">
              02 / EL ESTÁNDAR
            </span>
            <h3 className="font-display text-3xl md:text-5xl font-normal text-ink tracking-tight text-balance">
              Un estándar. Todas sus caras.
            </h3>
            <p className="font-sans text-secondaryTxt text-sm md:text-base leading-relaxed pt-2">
              19 shelters eléctricos idénticos —media tensión, transformación y baja tensión— instalados en 19 sitios distintos del páramo de Chingaza.
            </p>
          </RevealBlock>

          {/* Mosaico Bento: imágenes suben 40 px y aparecen escalonadas */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Tarjeta 1: Corte Longitudinal Principal */}
            <RevealBlock
              y={40}
              blur={8}
              delay={0}
              className="md:col-span-8 border border-borderLine p-4 bg-white flex flex-col justify-between"
            >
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
            </RevealBlock>

            {/* Tarjeta 2: Vista Cenital sin Techo */}
            <RevealBlock
              y={40}
              blur={8}
              delay={0.1}
              className="md:col-span-4 border border-borderLine p-4 bg-white flex flex-col justify-between"
            >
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
            </RevealBlock>

            {/* Tarjeta 3: Sección de Conjunto Completa */}
            <RevealBlock
              y={40}
              blur={8}
              delay={0.08}
              className="md:col-span-12 border border-borderLine p-4 bg-white"
            >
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
            </RevealBlock>

            {/* Tarjeta 4: Subcuadrícula 3 Cortes Transversales escalonados */}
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
            ].map((cut, idx) => (
              <RevealBlock
                key={cut.title}
                y={40}
                blur={8}
                delay={idx * 0.1}
                className="md:col-span-4 border border-borderLine p-4 bg-white"
              >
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
              </RevealBlock>
            ))}
          </div>

          <RevealBlock y={20} blur={6} className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => onNavigatePage('estandar')}
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-ink text-white font-mono text-xs uppercase tracking-wider hover:bg-accentYellow hover:text-ink transition-colors cursor-pointer"
            >
              <span>Explorar ficha técnica completa del estándar</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </RevealBlock>
        </div>
      </section>

      {/* 5. ARQUITECTURA (400vh sticky en escritorio) */}
      <ArchitectureStickySection />

      {/* 6. PÁRRAFO SOBRE NEGRO (palabra por palabra al ritmo del scroll) */}
      <ManifestoScrollReveal />

      {/* 7. PILA DE TARJETAS (300vh sticky en escritorio sobre fondo negro) */}
      <StackedCardsSection
        bentoRenders={BENTO_RENDERS}
        onOpenLightbox={onOpenLightbox}
      />

      {/* 8. VIDEO Y CIFRAS (05 / ALCANCE DEL PROGRAMA) */}
      <section className="w-full bg-white border-b border-borderLine">
        <RevealBlock
          y={24}
          blur={8}
          className="max-w-[1320px] mx-auto px-6 pt-24 pb-8"
        >
          <span className="font-mono text-xs font-semibold tracking-widest text-secondaryTxt uppercase block">
            05 / ALCANCE DEL PROGRAMA
          </span>
        </RevealBlock>

        {/* Video real de dron: crece de escala 0,9 a 1 al entrar */}
        <div ref={videoWrapperRef} className="relative max-w-[1320px] mx-auto px-6 mb-12">
          <motion.div
            style={
              enableSticky
                ? { scale: videoScale, opacity: videoOpacity }
                : undefined
            }
            initial={
              !enableSticky && enableAnimations
                ? { scale: 0.9, opacity: 0, filter: 'blur(8px)' }
                : false
            }
            whileInView={
              !enableSticky && enableAnimations
                ? { scale: 1, opacity: 1, filter: 'blur(0px)' }
                : undefined
            }
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.85, ease: MONO_EASE }}
            className="relative w-full aspect-[16/9] max-h-[600px] bg-ink border border-borderLine overflow-hidden will-change-transform"
          >
            <MediaVideo
              src={VIDEOS.dron.src}
              poster={VIDEOS.dron.poster}
              ariaLabel="Video aéreo de dron del shelter en el Páramo de Chingaza"
              buttonPositionClass="bottom-4 right-4"
            />
            <div className="absolute top-4 right-4 z-20 pointer-events-none">
              <span className="technical-chip">RENDER CONCEPTUAL</span>
            </div>
          </motion.div>
        </div>

        {/* Banda de Métricas Numéricas MONO: sube 24 px y aparece */}
        <RevealBlock y={24} blur={6} className="border-t border-borderLine bg-white">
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
        </RevealBlock>
      </section>

      {/* 9. CONEXIONES (marcadores 01 al 05 en orden) */}
      <section
        className="w-full py-24 md:py-32 bg-white border-b border-borderLine px-6"
        id="conexiones"
      >
        <div className="max-w-[1320px] mx-auto">
          <RevealBlock
            y={24}
            blur={8}
            className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4"
          >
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
          </RevealBlock>

          {/* Contenedor de Imagen con Pines Amarillos Numerados 01 -> 05 */}
          <div
            ref={connectionsDiagramRef}
            className="relative w-full bg-tenue border border-borderLine overflow-hidden mb-10"
          >
            <TechnicalImage
              src={IMAGES.corteConjunto}
              alt="Corte técnico anotado con conexiones subterráneas"
              className="w-full h-auto aspect-[16/9] object-cover block"
            />
            <div className="absolute top-4 right-4 z-20">
              <span className="technical-chip">RENDER CONCEPTUAL</span>
            </div>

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

            {CONNECTION_PINS.map((pin, idx) => {
              const isActive = pin.id === activeConnId;
              return (
                <motion.button
                  key={pin.id}
                  type="button"
                  aria-label={`${pin.id}: ${pin.title}`}
                  onClick={() => setActiveConnId(pin.id)}
                  style={{ top: pin.top, left: pin.left }}
                  initial={
                    enableAnimations
                      ? { opacity: 0, scale: 0.4, filter: 'blur(6px)' }
                      : false
                  }
                  animate={
                    !enableAnimations || connectionsInView
                      ? {
                          opacity: 1,
                          scale: isActive ? 1.25 : 1,
                          filter: 'blur(0px)',
                        }
                      : { opacity: 0, scale: 0.4, filter: 'blur(6px)' }
                  }
                  transition={{
                    duration: 0.55,
                    delay: enableAnimations ? idx * 0.14 : 0,
                    ease: MONO_EASE,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-8 sm:h-8 bg-accentYellow text-ink font-mono font-bold text-xs flex items-center justify-center rounded-full border border-ink cursor-pointer ${
                    isActive ? 'ring-4 ring-white/80' : 'pin-pulse'
                  }`}
                >
                  {pin.id}
                </motion.button>
              );
            })}
          </div>

          {/* Leyenda Técnica Interactiva */}
          <RevealBlock
            y={24}
            blur={6}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2"
          >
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
          </RevealBlock>
        </div>
      </section>

      {/* 10A. RECORRIDO (3 videos reales + aparición simple subiendo 24 px) */}
      <section className="w-full py-24 md:py-32 bg-white border-b border-borderLine px-6">
        <RevealBlock y={24} blur={8} className="max-w-[1320px] mx-auto">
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
              <article
                key={card.id}
                className="text-left border border-borderLine bg-white p-4 flex flex-col justify-between"
              >
                <div className="relative w-full h-[320px] sm:h-[420px] bg-ink border border-borderLine overflow-hidden mb-4">
                  <MediaVideo
                    src={card.videoSrc}
                    poster={card.posterSrc}
                    ariaLabel={card.alt}
                    buttonPositionClass="bottom-3 right-3"
                  />
                  <div className="absolute top-3 right-3 z-20 pointer-events-none">
                    <span className="technical-chip">RENDER CONCEPTUAL</span>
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
              </article>
            ))}
          </div>
        </RevealBlock>
      </section>

      {/* 10B. DESPLIEGUE (aparición simple subiendo 24 px) */}
      <section
        className="w-full py-24 md:py-32 bg-white border-b border-borderLine px-6"
        id="despliegue"
      >
        <RevealBlock y={24} blur={8} className="max-w-[1320px] mx-auto text-center">
          <span className="font-mono text-xs font-semibold tracking-widest text-secondaryTxt uppercase block">
            08 / DESPLIEGUE
          </span>
          <h3 className="font-display text-3xl md:text-5xl font-normal text-ink tracking-tight mt-2 mb-4">
            Mismo shelter. Distinto páramo.
          </h3>
          <p className="font-sans text-secondaryTxt text-sm md:text-base max-w-2xl mx-auto mb-10">
            Los 19 shelters son idénticos y cada uno se instala en un sitio distinto. Lo que cambia es el entorno.
          </p>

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

          <div className="max-w-3xl mx-auto border border-borderLine bg-surfaceLow p-5 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
        </RevealBlock>
      </section>

      {/* 10C. ENTORNO (aparición simple subiendo 24 px) */}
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

        <div className="relative z-10 flex items-center justify-end gap-4">
          <span className="technical-chip">RENDER CONCEPTUAL</span>
        </div>

        <RevealBlock
          y={24}
          blur={8}
          className="relative z-10 max-w-4xl mx-auto text-center my-auto py-12"
        >
          <span className="font-mono text-xs font-semibold tracking-widest text-white/85 uppercase block mb-3">
            09 / ENTORNO
          </span>
          <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-light text-white tracking-tight leading-tight text-balance">
            Huella mínima. Páramo intacto.
          </h2>
        </RevealBlock>

        <RevealBlock
          y={24}
          blur={8}
          delay={0.08}
          className="relative z-10 max-w-[1320px] w-full mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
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
        </RevealBlock>
      </section>
    </div>
  );
}
