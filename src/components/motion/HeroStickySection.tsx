import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'motion/react';
import { ChevronDown } from 'lucide-react';
import {
  IMAGES,
  TRANSITION_RENDERS,
  type RenderAsset,
} from '../../data/chingazaData';
import { MONO_EASE, useMotionCapabilities } from '../../hooks/useMotionConfig';
import { TechnicalImage } from '../TechnicalImage';
import { srcSetDe } from '../../utils/imagenes';
import { MotionSafeBoundary } from './MotionSafeBoundary';

interface HeroStickySectionProps {
  onOpenLightbox: (items: RenderAsset[], index: number) => void;
}

const TITLE_LETTERS = 'CHINGAZA'.split('');

function ChingazaWordmark({ animate }: { animate: boolean }) {
  return (
    <h1
      aria-label="CHINGAZA"
      className="font-display font-bold text-[#0E1116] tracking-tighter text-[14.5vw] sm:text-[14vw] uppercase m-0 p-0 leading-[0.88] flex justify-center select-none"
    >
      {TITLE_LETTERS.map((letter, idx) =>
        animate ? (
          <motion.span
            key={`${letter}-${idx}`}
            aria-hidden="true"
            initial={{ y: 40, opacity: 0, filter: 'blur(12px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            transition={{
              duration: 0.75,
              delay: idx * 0.06,
              ease: MONO_EASE,
            }}
            className="inline-block will-change-transform"
          >
            {letter}
          </motion.span>
        ) : (
          <span key={`${letter}-${idx}`} aria-hidden="true" className="inline-block">
            {letter}
          </span>
        )
      )}
    </h1>
  );
}

/**
 * Full-bleed standalone hero used on mobile (<768px) and reduced-motion/error fallback.
 * On mobile: zoom-out + letter-by-letter text + "Desliza" fade on scroll, without the 5-image transition.
 * On desktop reduced-motion/error fallback: static full-bleed hero followed by the static 5-image row.
 */
function StandaloneHero({
  onOpenLightbox,
  animate,
  showStaticRow,
}: HeroStickySectionProps & {
  animate: boolean;
  showStaticRow: boolean;
}) {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setHasScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <section
        id="hero"
        className="relative w-full h-screen min-h-[580px] overflow-hidden bg-white border-b border-borderLine"
      >
        {/* Full-bleed background photo anchored bottom */}
        {animate ? (
          <motion.img
            src={IMAGES.portada}
            srcSet={srcSetDe(IMAGES.portada)}
            sizes="100vw"
            fetchPriority="high"
            alt="Vista aérea del Páramo de Chingaza con tres shelters, vía y lagunas"
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.5, ease: MONO_EASE }}
            className="absolute inset-0 w-full h-full object-cover object-bottom will-change-transform"
          />
        ) : (
          <img
            src={IMAGES.portada}
            srcSet={srcSetDe(IMAGES.portada)}
            sizes="100vw"
            fetchPriority="high"
            alt="Vista aérea del Páramo de Chingaza con tres shelters, vía y lagunas"
            className="absolute inset-0 w-full h-full object-cover object-bottom"
          />
        )}

        {/* Massive CHINGAZA wordmark over the sky */}
        <div className="absolute top-[11vh] md:top-[12vh] inset-x-0 z-10 pointer-events-none px-2">
          <ChingazaWordmark animate={animate} />
        </div>

        {/* Soft dark bottom gradient + white subtitle + "Desliza" */}
        <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-ink/85 via-ink/35 to-transparent pt-28 pb-20 md:pb-10 px-6 md:px-10 text-white">
          <div className="max-w-[1320px] mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-2">
              <span className="font-mono text-[11px] md:text-xs tracking-widest text-white/80 uppercase block">
                SEM INGENIERÍA · PARQUE NACIONAL NATURAL CHINGAZA · CUNDINAMARCA Y META
              </span>
              <p className="font-display text-2xl sm:text-3xl md:text-4xl font-normal text-white tracking-tight text-balance">
                19 shelters. Un programa de infraestructura eléctrica.
              </p>
            </div>

            <div
              className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/90 shrink-0 transition-opacity duration-300 ${
                hasScrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              <span>Desliza</span>
              <ChevronDown className="w-4 h-4" strokeWidth={1.75} />
            </div>
          </div>
        </div>
      </section>

      {showStaticRow && (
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
                    className={`relative w-full text-left bg-tenue overflow-hidden group cursor-pointer ${
                      isCenter
                        ? 'h-[260px] md:h-[310px] border-2 border-ink z-10 md:-my-4'
                        : 'h-[220px] border border-borderLine hover:border-ink'
                    }`}
                  >
                    <TechnicalImage
                      src={item.src}
                      alt={item.alt}
                      className={`w-full h-full object-cover ${
                        isCenter ? 'object-bottom' : 'object-center'
                      }`}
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
      )}
    </>
  );
}

/**
 * Desktop (>=768px) full-bleed hero with 2.5s zoom-out, letter-by-letter CHINGAZA over sky,
 * bottom subtitle + "Desliza", and sticky scroll transition shrinking portada-aerea.jpg
 * into the taller center column of the 5-image row while the 4 side renders glide in.
 */
function DesktopHeroSticky({ onOpenLightbox }: HeroStickySectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const centerSlotRef = useRef<HTMLDivElement>(null);

  // Exact target scale from full-bleed (100vw x 100vh) to the center column slot
  const [targetScale, setTargetScale] = useState({ x: 0.188, y: 0.74 });
  const [centerClickable, setCenterClickable] = useState(false);

  useEffect(() => {
    const measure = () => {
      const slot = centerSlotRef.current;
      if (!slot || window.innerWidth === 0 || window.innerHeight === 0) return;
      const rect = slot.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setTargetScale({
          x: rect.width / window.innerWidth,
          y: rect.height / window.innerHeight,
        });
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (centerSlotRef.current) ro.observe(centerSlotRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const canClick = latest >= 0.65;
    setCenterClickable((prev) => (prev === canClick ? prev : canClick));
  });

  // Title "CHINGAZA" fades & lifts early as user scrolls
  const titleOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.2], [0, -48]);
  const titleScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.96]);

  // Bottom dark gradient + white subtitle fades out early
  const captionOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0]);
  const captionY = useTransform(scrollYProgress, [0, 0.18], [0, 20]);

  // "Desliza" indicator disappears as soon as scrolling begins
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  // Full-bleed portada-aerea.jpg shrinks smoothly to exact center column bounds
  const heroScaleX = useTransform(scrollYProgress, [0.06, 0.78], [1, targetScale.x]);
  const heroScaleY = useTransform(scrollYProgress, [0.06, 0.78], [1, targetScale.y]);

  // Inverse inner scale prevents any aspect-ratio distortion as the frame narrows
  const innerInvScaleX = useTransform(heroScaleX, (v) => 1 / Math.max(v, 0.05));
  const innerInvScaleY = useTransform(heroScaleY, (v) => 1 / Math.max(v, 0.05));

  // Center card border & technical chips appear once settled in the 5-column row
  const centerChipsOpacity = useTransform(scrollYProgress, [0.68, 0.84], [0, 1]);

  // Side columns (aerea-frontal, cenital, otro-sitio, maestra) glide in from outer edges
  const leftOuterX = useTransform(scrollYProgress, [0.2, 0.78], ['-120%', '0%']);
  const leftOuterOpacity = useTransform(scrollYProgress, [0.2, 0.52, 0.78], [0, 0.45, 1]);
  const leftOuterBlur = useTransform(
    scrollYProgress,
    [0.2, 0.54, 0.8],
    ['blur(14px)', 'blur(6px)', 'blur(0px)']
  );
  const leftOuterScale = useTransform(scrollYProgress, [0.2, 0.78], [0.94, 1]);

  const leftInnerX = useTransform(scrollYProgress, [0.28, 0.82], ['-185%', '0%']);
  const leftInnerOpacity = useTransform(scrollYProgress, [0.28, 0.58, 0.82], [0, 0.45, 1]);
  const leftInnerBlur = useTransform(
    scrollYProgress,
    [0.28, 0.6, 0.84],
    ['blur(14px)', 'blur(6px)', 'blur(0px)']
  );
  const leftInnerScale = useTransform(scrollYProgress, [0.28, 0.82], [0.94, 1]);

  const rightInnerX = useTransform(scrollYProgress, [0.28, 0.82], ['185%', '0%']);
  const rightInnerOpacity = useTransform(scrollYProgress, [0.28, 0.58, 0.82], [0, 0.45, 1]);
  const rightInnerBlur = useTransform(
    scrollYProgress,
    [0.28, 0.6, 0.84],
    ['blur(14px)', 'blur(6px)', 'blur(0px)']
  );
  const rightInnerScale = useTransform(scrollYProgress, [0.28, 0.82], [0.94, 1]);

  const rightOuterX = useTransform(scrollYProgress, [0.2, 0.78], ['120%', '0%']);
  const rightOuterOpacity = useTransform(scrollYProgress, [0.2, 0.52, 0.78], [0, 0.45, 1]);
  const rightOuterBlur = useTransform(
    scrollYProgress,
    [0.2, 0.54, 0.8],
    ['blur(14px)', 'blur(6px)', 'blur(0px)']
  );
  const rightOuterScale = useTransform(scrollYProgress, [0.2, 0.78], [0.94, 1]);

  const sideTransforms = [
    { x: leftOuterX, opacity: leftOuterOpacity, filter: leftOuterBlur, scale: leftOuterScale },
    { x: leftInnerX, opacity: leftInnerOpacity, filter: leftInnerBlur, scale: leftInnerScale },
    null,
    { x: rightInnerX, opacity: rightInnerOpacity, filter: rightInnerBlur, scale: rightInnerScale },
    { x: rightOuterX, opacity: rightOuterOpacity, filter: rightOuterBlur, scale: rightOuterScale },
  ];

  const centerItem = TRANSITION_RENDERS[2];

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative w-full h-[250vh] bg-white border-b border-borderLine"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-white">
        {/* LAYER 1: Full-bleed portada-aerea.jpg shrinking smoothly into the exact center column */}
        <motion.div
          style={{
            scaleX: heroScaleX,
            scaleY: heroScaleY,
          }}
          className="absolute inset-0 z-20 overflow-hidden bg-white origin-center will-change-transform"
        >
          <motion.div
            style={{
              scaleX: innerInvScaleX,
              scaleY: innerInvScaleY,
            }}
            className="w-full h-full origin-center will-change-transform"
          >
            <motion.img
              src={IMAGES.portada}
              srcSet={srcSetDe(IMAGES.portada)}
              sizes="100vw"
              fetchPriority="high"
              alt={centerItem.alt}
              initial={{ scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2.5, ease: MONO_EASE }}
              className="w-full h-full object-cover object-bottom will-change-transform"
            />
          </motion.div>
        </motion.div>

        {/* LAYER 2: 5-Column Row Stage (4 side cards + center measurement/interactive frame) */}
        <div className="relative w-full max-w-[1440px] mx-auto px-6 h-full flex items-center justify-center z-30 pointer-events-none">
          <div className="grid grid-cols-5 gap-3 items-center w-full">
            {TRANSITION_RENDERS.map((item, idx) => {
              if (idx === 2) {
                return (
                  <div
                    key={item.id}
                    ref={centerSlotRef}
                    className="relative h-[74vh] max-h-[660px]"
                  >
                    <motion.button
                      type="button"
                      onClick={() => onOpenLightbox(TRANSITION_RENDERS, 2)}
                      aria-label="Inspeccionar vista aérea de portada"
                      style={{ opacity: centerChipsOpacity }}
                      className={`absolute inset-0 w-full h-full border-2 border-ink text-left cursor-pointer ${
                        centerClickable ? 'pointer-events-auto' : 'pointer-events-none'
                      }`}
                    >
                      <div className="absolute top-2 right-2">
                        <span className="technical-chip">RENDER CONCEPTUAL</span>
                      </div>
                      <div className="absolute bottom-2 left-2 font-mono text-[10px] text-white bg-ink/90 px-2 py-0.5 uppercase tracking-wider">
                        {item.fig}
                      </div>
                    </motion.button>
                  </div>
                );
              }

              const t = sideTransforms[idx]!;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenLightbox(TRANSITION_RENDERS, idx)}
                  style={{
                    x: t.x,
                    opacity: t.opacity,
                    filter: t.filter,
                    scale: t.scale,
                  }}
                  className="pointer-events-auto relative text-left h-[50vh] max-h-[450px] border border-borderLine hover:border-ink bg-tenue overflow-hidden group cursor-pointer will-change-transform"
                >
                  <TechnicalImage
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-2 right-2">
                    <span className="technical-chip">RENDER CONCEPTUAL</span>
                  </div>
                  <div className="absolute bottom-2 left-2 font-mono text-[10px] text-white bg-ink/75 px-2 py-0.5 uppercase tracking-wider">
                    {item.fig}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* LAYER 3: Giant CHINGAZA wordmark over the sky */}
        <motion.div
          style={{ opacity: titleOpacity, y: titleY, scale: titleScale }}
          className="absolute top-[11vh] inset-x-0 z-30 pointer-events-none px-4"
        >
          <ChingazaWordmark animate />
        </motion.div>

        {/* LAYER 4: Soft dark bottom gradient + white subtitle + "Desliza" */}
        <motion.div
          style={{ opacity: captionOpacity, y: captionY }}
          className="absolute inset-x-0 bottom-0 z-30 pointer-events-none bg-gradient-to-t from-ink/85 via-ink/35 to-transparent pt-32 pb-10 px-8 md:px-12 text-white"
        >
          <div className="max-w-[1320px] mx-auto flex items-end justify-between gap-8">
            <div className="max-w-3xl space-y-2">
              <span className="font-mono text-xs tracking-widest text-white/80 uppercase block">
                SEM INGENIERÍA · PARQUE NACIONAL NATURAL CHINGAZA · CUNDINAMARCA Y META
              </span>
              <p className="font-display text-2xl md:text-4xl font-normal text-white tracking-tight">
                19 shelters. Un programa de infraestructura eléctrica.
              </p>
            </div>

            <motion.div
              style={{ opacity: scrollHintOpacity }}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/90 shrink-0"
            >
              <span>Desliza</span>
              <ChevronDown className="w-4 h-4" strokeWidth={1.75} />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function HeroStickySection({ onOpenLightbox }: HeroStickySectionProps) {
  const { isDesktop, enableSticky, enableAnimations } = useMotionCapabilities();

  if (enableSticky) {
    return (
      <MotionSafeBoundary
        fallback={
          <StandaloneHero
            onOpenLightbox={onOpenLightbox}
            animate={false}
            showStaticRow
          />
        }
      >
        <DesktopHeroSticky onOpenLightbox={onOpenLightbox} />
      </MotionSafeBoundary>
    );
  }

  // Mobile (<768px): full-bleed zoom + text only (no 5-image transition row).
  // Desktop with prefers-reduced-motion: static full-bleed hero + static 5-image row.
  return (
    <StandaloneHero
      onOpenLightbox={onOpenLightbox}
      animate={enableAnimations}
      showStaticRow={isDesktop}
    />
  );
}
