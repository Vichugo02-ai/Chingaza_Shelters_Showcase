import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

export const MONO_EASE = [0.22, 1, 0.36, 1] as const;

export function useIsDesktop(breakpointPx = 768): boolean {
  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia(`(min-width: ${breakpointPx}px)`).matches;
  });

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${breakpointPx}px)`);
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [breakpointPx]);

  return isDesktop;
}

export function useMotionCapabilities() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isDesktop = useIsDesktop(768);

  return {
    prefersReducedMotion,
    isDesktop,
    enableSticky: isDesktop && !prefersReducedMotion,
    enableAnimations: !prefersReducedMotion,
  };
}
