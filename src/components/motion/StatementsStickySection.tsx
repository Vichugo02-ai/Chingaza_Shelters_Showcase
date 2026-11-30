import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useMotionCapabilities } from '../../hooks/useMotionConfig';
import { RevealBlock } from './RevealBlock';
import { MotionSafeBoundary } from './MotionSafeBoundary';

const STATEMENTS = [
  'Energía donde nace el agua.',
  'Un diseño.',
  'Diecinueve sitios.',
] as const;

interface AnimatedStatementProps {
  text: string;
  progress: MotionValue<number>;
  range: [number, number, number, number];
  isFirst?: boolean;
  isLast?: boolean;
}

function StatementWord({
  word,
  index,
  total,
  spreadProgress,
}: {
  word: string;
  index: number;
  total: number;
  spreadProgress: MotionValue<number>;
}) {
  const mid = (total - 1) / 2;
  const offsetDir = index - mid;
  const x = useTransform(spreadProgress, [0, 1], [offsetDir * 24, 0]);

  return (
    <motion.span style={{ x }} className="inline-block will-change-transform">
      {word}
    </motion.span>
  );
}

function AnimatedStatement({
  text,
  progress,
  range,
  isFirst = false,
  isLast = false,
}: AnimatedStatementProps) {
  const [inStart, inEnd, outStart, outEnd] = range;
  const words = text.split(' ');

  // First statement is already visibly entering at scrollYProgress = 0 (never blank!)
  // Last statement stays visibly readable through scrollYProgress = 1 (never blank!)
  const opacity = useTransform(
    progress,
    [inStart, inStart + (inEnd - inStart) * 0.45, inEnd, outStart, outEnd],
    isFirst
      ? [0.45, 0.75, 1, 1, 0]
      : isLast
        ? [0, 0.4, 1, 1, 1]
        : [0, 0.38, 1, 1, 0]
  );

  const filter = useTransform(
    progress,
    [inStart, inEnd, outStart, outEnd],
    isFirst
      ? ['blur(8px)', 'blur(0px)', 'blur(0px)', 'blur(10px)']
      : isLast
        ? ['blur(12px)', 'blur(0px)', 'blur(0px)', 'blur(0px)']
        : ['blur(12px)', 'blur(0px)', 'blur(0px)', 'blur(10px)']
  );

  const skewX = useTransform(progress, [inStart, inEnd], [-12, 0]);
  const scaleX = useTransform(progress, [inStart, inEnd], [1.24, 1]);
  const spreadProgress = useTransform(progress, [inStart, inEnd], [0, 1]);

  return (
    <motion.h2
      style={{ opacity, filter, skewX, scaleX }}
      className="absolute inset-x-6 text-center font-display text-4xl sm:text-6xl md:text-7xl font-light text-ink tracking-tight leading-tight flex flex-wrap items-center justify-center gap-x-[0.28em] will-change-transform pointer-events-none"
    >
      {words.map((word, idx) => (
        <StatementWord
          key={`${text}-${idx}`}
          word={word}
          index={idx}
          total={words.length}
          spreadProgress={spreadProgress}
        />
      ))}
    </motion.h2>
  );
}

function StaticStatementsFallback({ animate = false }: { animate?: boolean }) {
  return (
    <section
      className="w-full py-24 md:py-36 bg-white border-b border-borderLine text-center px-6"
      id="proyecto"
    >
      <div className="max-w-[1000px] mx-auto space-y-6">
        <RevealBlock y={animate ? 16 : 0} blur={animate ? 8 : 0}>
          <span className="font-mono text-xs font-semibold tracking-widest text-secondaryTxt uppercase block">
            01 / EL PROYECTO
          </span>
        </RevealBlock>
        <div className="space-y-4">
          {STATEMENTS.map((statement, idx) => (
            <RevealBlock
              key={statement}
              y={animate ? 20 : 0}
              blur={animate ? 10 : 0}
              delay={animate ? idx * 0.08 : 0}
            >
              <h2
                className={`font-display tracking-tight leading-none text-balance ${
                  idx === 0
                    ? 'text-4xl sm:text-6xl font-light text-ink'
                    : 'text-2xl sm:text-4xl font-light text-secondaryTxt'
                }`}
              >
                {statement}
              </h2>
            </RevealBlock>
          ))}
        </div>
        <div className="w-12 h-px bg-ink mx-auto mt-8" />
      </div>
    </section>
  );
}

function DesktopStatementsSticky() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      ref={containerRef}
      id="proyecto"
      className="relative w-full h-[300vh] bg-white border-b border-borderLine"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden px-6">
        <span className="font-mono text-xs font-semibold tracking-widest text-secondaryTxt uppercase mb-10">
          01 / EL PROYECTO
        </span>

        <div className="relative w-full max-w-[1160px] h-[160px] flex items-center justify-center">
          <AnimatedStatement
            text={STATEMENTS[0]}
            progress={scrollYProgress}
            range={[0, 0.14, 0.25, 0.33]}
            isFirst
          />
          <AnimatedStatement
            text={STATEMENTS[1]}
            progress={scrollYProgress}
            range={[0.34, 0.48, 0.57, 0.65]}
          />
          <AnimatedStatement
            text={STATEMENTS[2]}
            progress={scrollYProgress}
            range={[0.66, 0.8, 0.94, 1.0]}
            isLast
          />
        </div>

        <div className="w-12 h-px bg-ink mt-10" />
      </div>
    </section>
  );
}

export function StatementsStickySection() {
  const { enableSticky, enableAnimations } = useMotionCapabilities();

  if (enableSticky) {
    return (
      <MotionSafeBoundary fallback={<StaticStatementsFallback animate={false} />}>
        <DesktopStatementsSticky />
      </MotionSafeBoundary>
    );
  }

  return <StaticStatementsFallback animate={enableAnimations} />;
}
