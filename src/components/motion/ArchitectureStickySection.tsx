import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { IMAGES } from '../../data/chingazaData';
import { useMotionCapabilities } from '../../hooks/useMotionConfig';
import { TechnicalImage } from '../TechnicalImage';
import { RevealBlock } from './RevealBlock';
import { MotionSafeBoundary } from './MotionSafeBoundary';

function PhraseWord({
  word,
  progress,
  inStart,
  inEnd,
  outStart,
  outEnd,
  startVisible = false,
  keepVisible = false,
}: {
  word: string;
  progress: MotionValue<number>;
  inStart: number;
  inEnd: number;
  outStart: number;
  outEnd: number;
  startVisible?: boolean;
  keepVisible?: boolean;
}) {
  const opacity = useTransform(
    progress,
    [inStart, inEnd, outStart, outEnd],
    [startVisible ? 0.55 : 0, 1, 1, keepVisible ? 1 : 0]
  );
  const filter = useTransform(
    progress,
    [inStart, inEnd, outStart, outEnd],
    [
      startVisible ? 'blur(6px)' : 'blur(12px)',
      'blur(0px)',
      'blur(0px)',
      keepVisible ? 'blur(0px)' : 'blur(10px)',
    ]
  );
  const y = useTransform(
    progress,
    [inStart, inEnd, outStart, outEnd],
    [startVisible ? 8 : 20, 0, 0, keepVisible ? 0 : -12]
  );

  return (
    <motion.span
      style={{ opacity, filter, y }}
      className="inline-block will-change-transform"
    >
      {word}
    </motion.span>
  );
}

function StaticArchitectureFallback({ animate = false }: { animate?: boolean }) {
  return (
    <section className="relative w-full h-[75vh] min-h-[520px] border-b border-borderLine overflow-hidden bg-ink">
      <TechnicalImage
        src={IMAGES.maestra}
        alt="Arquitectura shelter en páramo"
        className="w-full h-full object-cover brightness-95"
      />
      <div className="absolute inset-0 bg-ink/45" />
      <div className="absolute top-6 right-6 z-20">
        <span className="technical-chip">RENDER CONCEPTUAL</span>
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-10">
        <RevealBlock y={animate ? 20 : 0} blur={animate ? 10 : 0}>
          <span className="font-mono text-xs tracking-widest text-white/85 uppercase mb-4 block">
            03 / ARQUITECTURA
          </span>
          <h2 className="font-display text-5xl md:text-8xl font-medium text-white tracking-tight text-balance">
            Media tensión.
          </h2>
          <p className="mt-3 font-mono text-xs text-white/75 uppercase tracking-widest">
            Transformación · Baja tensión
          </p>
          <span className="mt-4 font-mono text-xs text-white/80 uppercase tracking-widest max-w-xl block mx-auto">
            SHELTER ELEVADO 1,5 M · ESTRUCTURA METÁLICA Y PEDESTALES DE CONCRETO
          </span>
        </RevealBlock>
      </div>
    </section>
  );
}

function DesktopArchitectureSticky() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Main stage rises smoothly from below into full-screen while remaining immediately visible at progress=0
  const stageY = useTransform(scrollYProgress, [0, 0.12], ['6vh', '0vh']);
  const stageScale = useTransform(scrollYProgress, [0, 0.12], [0.94, 1]);

  // Three crossfading background renders: maestra -> aerea-frontal -> otro-sitio
  const img1Opacity = useTransform(scrollYProgress, [0, 0.34, 0.42], [1, 1, 0]);
  const img2Opacity = useTransform(scrollYProgress, [0.34, 0.42, 0.62, 0.7], [0, 1, 1, 0]);
  const img3Opacity = useTransform(scrollYProgress, [0.62, 0.7, 1], [0, 1, 1]);

  // In phase 3 [0.68 -> 0.86], center image narrows horizontally to center (56% width) while keeping 1:1 aspect ratio
  const centerScaleX = useTransform(scrollYProgress, [0.68, 0.86], [1, 0.56]);
  const innerInvScaleX = useTransform(centerScaleX, (v) => 1 / v);

  // Left vertical panel (cenital.jpg) & Right vertical panel (seccion-conjunto.jpg)
  const leftPanelX = useTransform(scrollYProgress, [0.7, 0.88], ['-100%', '0%']);
  const rightPanelX = useTransform(scrollYProgress, [0.7, 0.88], ['100%', '0%']);
  const sidePanelsOpacity = useTransform(scrollYProgress, [0.7, 0.86], [0, 1]);
  const sidePanelsBlur = useTransform(
    scrollYProgress,
    [0.7, 0.88],
    ['blur(10px)', 'blur(0px)']
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[400vh] bg-ink border-b border-borderLine"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-ink">
        <motion.div
          style={{ y: stageY, scale: stageScale }}
          className="relative w-full h-full flex items-center justify-center will-change-transform"
        >
          {/* Left Vertical Panel: cenital */}
          <motion.div
            style={{
              x: leftPanelX,
              opacity: sidePanelsOpacity,
              filter: sidePanelsBlur,
            }}
            className="absolute left-0 top-0 bottom-0 w-[20.5vw] overflow-hidden border-r border-white/15 bg-ink z-10 will-change-transform"
          >
            <TechnicalImage
              src={IMAGES.cenital}
              alt="Vista cenital sin cubierta del shelter"
              className="w-full h-full object-cover brightness-90"
            />
            <div className="absolute inset-0 bg-ink/25" />
            <div className="absolute bottom-6 left-4 z-10">
              <span className="technical-chip">PLANTA CENITAL</span>
            </div>
          </motion.div>

          {/* Right Vertical Panel: seccion-conjunto */}
          <motion.div
            style={{
              x: rightPanelX,
              opacity: sidePanelsOpacity,
              filter: sidePanelsBlur,
            }}
            className="absolute right-0 top-0 bottom-0 w-[20.5vw] overflow-hidden border-l border-white/15 bg-ink z-10 will-change-transform"
          >
            <TechnicalImage
              src={IMAGES.corteConjunto}
              alt="Corte longitudinal arquitectónico del conjunto"
              className="w-full h-full object-cover brightness-90"
            />
            <div className="absolute inset-0 bg-ink/25" />
            <div className="absolute bottom-6 right-4 z-10">
              <span className="technical-chip">SECCIÓN CONJUNTO</span>
            </div>
          </motion.div>

          {/* Center Narrowing Frame (100% -> 56% width without image distortion) */}
          <motion.div
            style={{ scaleX: centerScaleX }}
            className="relative w-full h-full overflow-hidden bg-ink z-20 will-change-transform"
          >
            <motion.div
              style={{ scaleX: innerInvScaleX }}
              className="w-full h-full relative will-change-transform"
            >
              <motion.div style={{ opacity: img1Opacity }} className="absolute inset-0">
                <TechnicalImage
                  src={IMAGES.maestra}
                  alt="Arquitectura shelter maestra en el páramo"
                  className="w-full h-full object-cover brightness-95"
                />
              </motion.div>

              <motion.div style={{ opacity: img2Opacity }} className="absolute inset-0">
                <TechnicalImage
                  src={IMAGES.dron}
                  alt="Vista aérea frontal del shelter en el páramo"
                  className="w-full h-full object-cover brightness-95"
                />
              </motion.div>

              <motion.div style={{ opacity: img3Opacity }} className="absolute inset-0">
                <TechnicalImage
                  src={IMAGES.otraUbicacion}
                  alt="Shelter en emplazamiento alterno del páramo"
                  className="w-full h-full object-cover brightness-95"
                />
              </motion.div>

              <div className="absolute inset-0 bg-ink/45" />
            </motion.div>
          </motion.div>

          {/* Top-right technical chip */}
          <div className="absolute top-20 right-6 md:right-8 z-30 pointer-events-none">
            <span className="technical-chip">RENDER CONCEPTUAL</span>
          </div>

          {/* Centered Typography Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-30 pointer-events-none">
            <span className="font-mono text-xs tracking-widest text-white/85 uppercase mb-6">
              03 / ARQUITECTURA
            </span>

            <div className="relative w-full max-w-4xl h-[110px] md:h-[140px] flex items-center justify-center">
              {/* Phrase 1: Media tensión. (immediately visible from progress=0) */}
              <h2 className="absolute inset-0 flex items-center justify-center gap-x-[0.25em] font-display text-5xl md:text-8xl font-medium text-white tracking-tight">
                <PhraseWord
                  word="Media"
                  progress={scrollYProgress}
                  inStart={0}
                  inEnd={0.12}
                  outStart={0.33}
                  outEnd={0.39}
                  startVisible
                />
                <PhraseWord
                  word="tensión."
                  progress={scrollYProgress}
                  inStart={0.04}
                  inEnd={0.16}
                  outStart={0.33}
                  outEnd={0.39}
                  startVisible
                />
              </h2>

              {/* Phrase 2: Transformación. */}
              <h2 className="absolute inset-0 flex items-center justify-center font-display text-5xl md:text-8xl font-medium text-white tracking-tight">
                <PhraseWord
                  word="Transformación."
                  progress={scrollYProgress}
                  inStart={0.41}
                  inEnd={0.5}
                  outStart={0.61}
                  outEnd={0.67}
                />
              </h2>

              {/* Phrase 3: Baja tensión. */}
              <h2 className="absolute inset-0 flex items-center justify-center gap-x-[0.25em] font-display text-5xl md:text-7xl lg:text-8xl font-medium text-white tracking-tight">
                <PhraseWord
                  word="Baja"
                  progress={scrollYProgress}
                  inStart={0.71}
                  inEnd={0.79}
                  outStart={0.96}
                  outEnd={1}
                  keepVisible
                />
                <PhraseWord
                  word="tensión."
                  progress={scrollYProgress}
                  inStart={0.76}
                  inEnd={0.84}
                  outStart={0.96}
                  outEnd={1}
                  keepVisible
                />
              </h2>
            </div>

            <span className="mt-6 font-mono text-xs text-white/80 uppercase tracking-widest max-w-xl">
              SHELTER ELEVADO 1,5 M · ESTRUCTURA METÁLICA Y PEDESTALES DE CONCRETO
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function ArchitectureStickySection() {
  const { enableSticky, enableAnimations } = useMotionCapabilities();

  if (enableSticky) {
    return (
      <MotionSafeBoundary fallback={<StaticArchitectureFallback animate={false} />}>
        <DesktopArchitectureSticky />
      </MotionSafeBoundary>
    );
  }

  return <StaticArchitectureFallback animate={enableAnimations} />;
}
