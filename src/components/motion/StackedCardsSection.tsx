import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { COMPARTMENTS, type RenderAsset } from '../../data/chingazaData';
import { useMotionCapabilities } from '../../hooks/useMotionConfig';
import { TechnicalImage } from '../TechnicalImage';
import { RevealBlock } from './RevealBlock';
import { MotionSafeBoundary } from './MotionSafeBoundary';

interface StackedCardsSectionProps {
  bentoRenders: RenderAsset[];
  onOpenLightbox: (items: RenderAsset[], index: number) => void;
}

function StaticStackedCardsFallback({
  bentoRenders,
  onOpenLightbox,
  animate = false,
}: StackedCardsSectionProps & { animate?: boolean }) {
  return (
    <section className="w-full py-24 md:py-36 bg-ink text-white border-b border-white/10 px-6">
      <div className="max-w-[1100px] mx-auto">
        <RevealBlock y={animate ? 20 : 0} blur={animate ? 8 : 0} className="mb-14">
          <span className="font-mono text-xs font-semibold tracking-widest text-white/50 uppercase block">
            04 / SECCIONES
          </span>
          <h3 className="font-display text-3xl md:text-5xl font-normal text-white tracking-tight mt-2">
            Cada sección, a la vista.
          </h3>
        </RevealBlock>

        <div className="space-y-8">
          {COMPARTMENTS.map((comp, idx) => (
            <RevealBlock
              key={comp.index}
              y={animate ? 24 : 0}
              blur={animate ? 8 : 0}
              delay={animate ? idx * 0.08 : 0}
            >
              <article className="bg-charcoalCard border border-white/10 rounded-lg p-6 md:p-8 flex flex-col md:flex-row items-center gap-8">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(bentoRenders, idx + 3)}
                  className="w-full md:w-1/2 relative h-[260px] md:h-[320px] bg-black/40 overflow-hidden border border-white/10 rounded group cursor-pointer block"
                >
                  <TechnicalImage
                    src={comp.src}
                    alt={comp.alt}
                    className="w-full h-full object-cover"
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
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

function DesktopStackedCards({
  bentoRenders,
  onOpenLightbox,
}: StackedCardsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Consistent units in every useTransform array (fixes %/px mixed-unit crash!)
  // Card 0: visible from start -> scales to 0.92 & dims to 60% as Card 1 rises
  const card0Scale = useTransform(scrollYProgress, [0.16, 0.52, 0.58, 0.88], [1, 0.92, 0.92, 0.86]);
  const card0Y = useTransform(scrollYProgress, [0.16, 0.52, 0.58, 0.88], ['0%', '-4.5%', '-4.5%', '-8%']);
  const card0ContentOpacity = useTransform(
    scrollYProgress,
    [0.16, 0.52, 0.58, 0.88],
    [1, 0.6, 0.6, 0.36]
  );

  // Card 1: rises from below [0.14 -> 0.52] over Card 0 -> scales to 0.92 & dims to 60% as Card 2 rises
  const card1Y = useTransform(scrollYProgress, [0.14, 0.52, 0.56, 0.88], ['115%', '0%', '0%', '-4.5%']);
  const card1Scale = useTransform(scrollYProgress, [0.56, 0.88], [1, 0.92]);
  const card1Opacity = useTransform(scrollYProgress, [0.12, 0.22], [0, 1]);
  const card1ContentOpacity = useTransform(scrollYProgress, [0.56, 0.88], [1, 0.6]);

  // Card 2: rises from below [0.54 -> 0.88] over Card 1
  const card2Y = useTransform(scrollYProgress, [0.54, 0.88], ['115%', '0%']);
  const card2Opacity = useTransform(scrollYProgress, [0.52, 0.62], [0, 1]);

  const cardMotionStyles = [
    {
      shell: { scale: card0Scale, y: card0Y },
      contentOpacity: card0ContentOpacity,
      zClass: 'z-10',
    },
    {
      shell: { y: card1Y, scale: card1Scale, opacity: card1Opacity },
      contentOpacity: card1ContentOpacity,
      zClass: 'z-20',
    },
    {
      shell: { y: card2Y, opacity: card2Opacity },
      contentOpacity: 1 as const,
      zClass: 'z-30',
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[300vh] bg-ink text-white border-b border-white/10"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center px-6 overflow-hidden">
        <div className="max-w-[1100px] mx-auto w-full">
          <div className="mb-10 pt-10">
            <span className="font-mono text-xs font-semibold tracking-widest text-white/50 uppercase block">
              04 / SECCIONES
            </span>
            <h3 className="font-display text-3xl md:text-5xl font-normal text-white tracking-tight mt-2">
              Cada sección, a la vista.
            </h3>
          </div>

          <div className="relative w-full h-[400px] lg:h-[420px]">
            {COMPARTMENTS.map((comp, idx) => {
              const m = cardMotionStyles[idx];
              return (
                <motion.article
                  key={comp.index}
                  style={m.shell}
                  className={`absolute inset-0 bg-charcoalCard border border-white/15 rounded-lg p-6 md:p-8 flex flex-row items-center gap-8 origin-top will-change-transform ${m.zClass}`}
                >
                  <motion.div
                    style={{ opacity: m.contentOpacity }}
                    className="w-full h-full flex flex-row items-center gap-8"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(bentoRenders, idx + 3)}
                      className="w-1/2 relative h-[320px] bg-black/40 overflow-hidden border border-white/10 rounded group cursor-pointer block shrink-0"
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
                    <div className="w-1/2 space-y-4">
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
                  </motion.div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function StackedCardsSection({
  bentoRenders,
  onOpenLightbox,
}: StackedCardsSectionProps) {
  const { enableSticky, enableAnimations } = useMotionCapabilities();

  if (enableSticky) {
    return (
      <MotionSafeBoundary
        fallback={
          <StaticStackedCardsFallback
            bentoRenders={bentoRenders}
            onOpenLightbox={onOpenLightbox}
            animate={false}
          />
        }
      >
        <DesktopStackedCards
          bentoRenders={bentoRenders}
          onOpenLightbox={onOpenLightbox}
        />
      </MotionSafeBoundary>
    );
  }

  return (
    <StaticStackedCardsFallback
      bentoRenders={bentoRenders}
      onOpenLightbox={onOpenLightbox}
      animate={enableAnimations}
    />
  );
}
