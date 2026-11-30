import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { MONO_EASE, useMotionCapabilities } from '../../hooks/useMotionConfig';

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  y?: number;
  blur?: number;
  delay?: number;
  duration?: number;
}

export function RevealBlock({
  children,
  className,
  y = 24,
  blur = 8,
  delay = 0,
  duration = 0.75,
}: RevealBlockProps) {
  const { enableAnimations } = useMotionCapabilities();

  if (!enableAnimations) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y,
        filter: blur > 0 ? `blur(${blur}px)` : 'blur(0px)',
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
      }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration,
        delay,
        ease: MONO_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}
