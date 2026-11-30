import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useMotionCapabilities } from '../../hooks/useMotionConfig';
import { RevealBlock } from './RevealBlock';
import { MotionSafeBoundary } from './MotionSafeBoundary';

const MANIFESTO_TEXT =
  '“Media tensión, transformación y baja tensión en un mismo volumen elevado, con acometida enterrada desde el poste de llegada.”';

function ScrollWord({
  word,
  progress,
  start,
  end,
}: {
  word: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0.2, 1]);
  const filter = useTransform(progress, [start, end], ['blur(6px)', 'blur(0px)']);

  return (
    <motion.span
      style={{ opacity, filter }}
      className="inline-block mr-[0.26em] will-change-transform"
    >
      {word}
    </motion.span>
  );
}

function StaticManifestoFallback({ animate = false }: { animate?: boolean }) {
  return (
    <section className="relative w-full py-24 md:py-36 bg-ink text-white border-b border-white/10 px-6">
      <div className="max-w-[1240px] mx-auto">
        <RevealBlock y={animate ? 20 : 0} blur={animate ? 10 : 0}>
          <span className="font-mono text-xs tracking-widest text-white/50 uppercase block mb-8">
            PROGRAMA ESTRUCTURAL &amp; ELÉCTRICO
          </span>
          <blockquote className="font-display text-2xl sm:text-4xl md:text-5xl font-light text-white leading-tight tracking-tight max-w-5xl">
            {MANIFESTO_TEXT}
          </blockquote>
        </RevealBlock>
      </div>
    </section>
  );
}

function DesktopManifestoReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'end 0.5'],
  });

  const words = MANIFESTO_TEXT.split(' ');

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-28 md:py-40 bg-ink text-white border-b border-white/10 px-6"
    >
      <div className="max-w-[1240px] mx-auto">
        <span className="font-mono text-xs tracking-widest text-white/50 uppercase block mb-8">
          PROGRAMA ESTRUCTURAL &amp; ELÉCTRICO
        </span>
        <blockquote className="font-display text-2xl sm:text-4xl md:text-5xl font-light text-white leading-tight tracking-tight max-w-5xl">
          {words.map((word, idx) => {
            const start = (idx / words.length) * 0.82;
            const end = Math.min(1, start + 0.18);
            return (
              <ScrollWord
                key={`${word}-${idx}`}
                word={word}
                progress={scrollYProgress}
                start={start}
                end={end}
              />
            );
          })}
        </blockquote>
      </div>
    </section>
  );
}

export function ManifestoScrollReveal() {
  const { enableSticky, enableAnimations } = useMotionCapabilities();

  if (enableSticky) {
    return (
      <MotionSafeBoundary fallback={<StaticManifestoFallback animate={false} />}>
        <DesktopManifestoReveal />
      </MotionSafeBoundary>
    );
  }

  return <StaticManifestoFallback animate={enableAnimations} />;
}
