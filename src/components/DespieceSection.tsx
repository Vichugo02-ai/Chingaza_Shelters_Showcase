import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MEDIA_BASE } from '../config';
import { MONO_EASE, useMotionCapabilities } from '../hooks/useMotionConfig';

const FRAME_COUNT = 120;

const DESPIECE_CALLOUTS = [
  {
    id: 'envolvente',
    step: '01',
    threshold: 0.2,
    text: 'Cubierta a una agua y envolvente RAL 9002.',
  },
  {
    id: 'equipos',
    step: '02',
    threshold: 0.5,
    text: 'Media tensión, transformador de 630 kVA y baja tensión.',
  },
  {
    id: 'estructura',
    step: '03',
    threshold: 0.8,
    text: 'Plataforma, escalera, estructura metálica y pedestales.',
  },
] as const;

function getActiveCalloutIndex(progress: number): number {
  if (progress >= 0.8) return 2;
  if (progress >= 0.5) return 1;
  if (progress >= 0.2) return 0;
  return -1;
}

function getFrameUrl(frameIndex: number): string {
  const padded = String(frameIndex + 1).padStart(3, '0');
  return `${MEDIA_BASE}/despiece/frame-${padded}.webp`;
}

const FIRST_FRAME_URL = getFrameUrl(0);
const LAST_FRAME_URL = getFrameUrl(FRAME_COUNT - 1);

export function DespieceSection() {
  const { prefersReducedMotion } = useMotionCapabilities();

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(FRAME_COUNT).fill(null)
  );
  const targetFrameRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const rafIdRef = useRef<number | null>(null);
  const forceRedrawRef = useRef<boolean>(false);
  const canvasMetricsRef = useRef<{ width: number; height: number; dpr: number }>({
    width: 0,
    height: 0,
    dpr: 1,
  });

  const activeCalloutRef = useRef<number>(-1);
  const [shouldPreload, setShouldPreload] = useState<boolean>(false);
  const [hasDrawnCanvas, setHasDrawnCanvas] = useState<boolean>(false);
  const [loadedCount, setLoadedCount] = useState<number>(0);
  const [activeCalloutIndex, setActiveCalloutIndex] = useState<number>(-1);

  useEffect(() => {
    if (prefersReducedMotion || shouldPreload) return;

    const section = sectionRef.current;
    if (!section) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldPreload(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldPreload(true);
          observer.disconnect();
        }
      },
      { rootMargin: '100%' }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, [prefersReducedMotion, shouldPreload]);

  useEffect(() => {
    if (prefersReducedMotion || !shouldPreload) return;

    let cancelled = false;
    let settled = 0;

    const getScrollProgress = (): number => {
      const section = sectionRef.current;
      if (!section) return 0;
      const rect = section.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return 0;
      return Math.min(1, Math.max(0, -rect.top / scrollable));
    };

    const syncCallout = (progress: number) => {
      const nextCallout = getActiveCalloutIndex(progress);
      if (nextCallout !== activeCalloutRef.current) {
        activeCalloutRef.current = nextCallout;
        setActiveCalloutIndex(nextCallout);
      }
    };

    const getScrollFrame = (progress: number): number =>
      Math.round(progress * (FRAME_COUNT - 1));

    const drawFrame = (frameIndex: number, force: boolean) => {
      if (!force && frameIndex === lastDrawnFrameRef.current) return;

      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const { width, height, dpr } = canvasMetricsRef.current;
      if (width <= 0 || height <= 0) return;

      let img = imagesRef.current[frameIndex];
      let actualIndex = frameIndex;

      if (!img || !img.complete || img.naturalWidth === 0) {
        // Fallback to nearest already-loaded frame only if canvas hasn't drawn yet
        if (lastDrawnFrameRef.current !== -1) return;
        const firstReady = imagesRef.current.findIndex(
          (item) => item && item.complete && item.naturalWidth > 0
        );
        if (firstReady === -1) return;
        img = imagesRef.current[firstReady];
        actualIndex = firstReady;
      }

      if (!img) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.clearRect(0, 0, width, height);

      const scale = Math.min(
        width / img.naturalWidth,
        height / img.naturalHeight
      );
      const drawWidth = img.naturalWidth * scale;
      const drawHeight = img.naturalHeight * scale;
      const offsetX = (width - drawWidth) / 2;
      const offsetY = (height - drawHeight) / 2;

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      if (lastDrawnFrameRef.current === -1) {
        setHasDrawnCanvas(true);
      }
      lastDrawnFrameRef.current = actualIndex;
    };

    const scheduleDraw = (force = false) => {
      if (force) {
        forceRedrawRef.current = true;
      } else if (targetFrameRef.current === lastDrawnFrameRef.current) {
        return;
      }

      if (rafIdRef.current !== null) return;

      rafIdRef.current = window.requestAnimationFrame(() => {
        rafIdRef.current = null;
        const shouldForce = forceRedrawRef.current;
        forceRedrawRef.current = false;
        drawFrame(targetFrameRef.current, shouldForce);
      });
    };

    const syncCanvasSize = () => {
      const canvas = canvasRef.current;
      const stage = stageRef.current;
      if (!canvas || !stage) return;

      const rect = stage.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 3);

      const nextPixelW = Math.round(width * dpr);
      const nextPixelH = Math.round(height * dpr);

      if (canvas.width !== nextPixelW || canvas.height !== nextPixelH) {
        canvas.width = nextPixelW;
        canvas.height = nextPixelH;
      }

      canvasMetricsRef.current = { width, height, dpr };
      const progress = getScrollProgress();
      syncCallout(progress);
      targetFrameRef.current = getScrollFrame(progress);
      scheduleDraw(true);
    };

    const handleScroll = () => {
      const progress = getScrollProgress();
      syncCallout(progress);
      const nextFrame = getScrollFrame(progress);
      if (nextFrame !== targetFrameRef.current) {
        targetFrameRef.current = nextFrame;
        scheduleDraw(false);
      }
    };

    syncCanvasSize();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', syncCanvasSize, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && stageRef.current) {
      resizeObserver = new ResizeObserver(() => {
        syncCanvasSize();
      });
      resizeObserver.observe(stageRef.current);
    }

    // Preload all 120 frames
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.decoding = 'async';

      const onSettled = (loadedOk: boolean) => {
        if (cancelled) return;
        settled += 1;
        setLoadedCount(settled);

        if (loadedOk) {
          const desired = targetFrameRef.current;
          if (i === desired || (lastDrawnFrameRef.current === -1 && i === 0)) {
            scheduleDraw(true);
          }
        }
      };

      img.onload = () => onSettled(true);
      img.onerror = () => onSettled(false);
      img.src = getFrameUrl(i);
      imagesRef.current[i] = img;
    }

    return () => {
      cancelled = true;
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', syncCanvasSize);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [prefersReducedMotion, shouldPreload]);

  if (prefersReducedMotion) {
    return (
      <section
        id="despiece"
        className="relative w-full h-screen min-h-[600px] bg-gradient-to-b from-[#E9EDF2] to-[#E9ECF0] border-b border-borderLine flex flex-col overflow-hidden"
      >
        <div className="relative z-10 w-full max-w-[1320px] mx-auto pt-24 md:pt-28 pb-4 px-6 shrink-0">
          <span className="font-mono text-xs font-semibold tracking-widest text-secondaryTxt uppercase block">
            08 / DESPIECE
          </span>
          <h3 className="font-display text-3xl md:text-5xl font-normal text-ink tracking-tight mt-1">
            Pieza por pieza.
          </h3>
        </div>

        <div className="relative flex-1 min-h-0 w-full flex items-center justify-center px-4 pb-4">
          <img
            src={LAST_FRAME_URL}
            alt="Despiece del shelter Chingaza"
            className="w-full h-full object-contain select-none"
          />
        </div>

        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 pb-8 shrink-0 grid grid-cols-1 md:grid-cols-3 gap-3">
          {DESPIECE_CALLOUTS.map((item) => (
            <div
              key={item.id}
              className="bg-white/80 backdrop-blur-md border border-borderLine px-4 py-3"
            >
              <span className="font-mono text-[10px] tracking-widest uppercase text-secondaryTxt block mb-1">
                {item.step}
              </span>
              <p className="font-display text-sm md:text-base font-normal text-ink leading-snug">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  const loadPercent = Math.min(
    100,
    Math.round((loadedCount / FRAME_COUNT) * 100)
  );
  const isLoaded = loadedCount >= FRAME_COUNT;
  const activeCallout =
    activeCalloutIndex >= 0 ? DESPIECE_CALLOUTS[activeCalloutIndex] : null;

  return (
    <section
      id="despiece"
      ref={sectionRef}
      className="relative w-full h-[400vh] bg-gradient-to-b from-[#E9EDF2] to-[#E9ECF0] border-b border-borderLine"
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between"
      >
        {!hasDrawnCanvas && (
          <img
            src={FIRST_FRAME_URL}
            alt="Despiece del shelter Chingaza"
            className="absolute inset-0 w-full h-full object-contain object-center select-none pointer-events-none"
          />
        )}

        <canvas
          ref={canvasRef}
          aria-label="Animación de despiece del shelter Chingaza"
          className="absolute inset-0 w-full h-full block"
        />

        <div className="relative z-10 w-full max-w-[1320px] mx-auto pt-24 md:pt-28 px-6 pointer-events-none">
          <span className="font-mono text-xs font-semibold tracking-widest text-secondaryTxt uppercase block">
            08 / DESPIECE
          </span>
          <h3 className="font-display text-3xl md:text-5xl font-normal text-ink tracking-tight mt-1">
            Pieza por pieza.
          </h3>
        </div>

        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 pb-8 md:pb-12 pointer-events-none flex flex-col gap-4">
          <div className="min-h-[84px] flex items-end">
            <AnimatePresence mode="wait">
              {activeCallout && (
                <motion.div
                  key={activeCallout.id}
                  initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
                  transition={{ duration: 0.45, ease: MONO_EASE }}
                  className="bg-white/80 backdrop-blur-md border border-borderLine px-5 py-4 max-w-xl"
                >
                  <span className="font-mono text-[10px] tracking-widest uppercase text-secondaryTxt block mb-1">
                    {activeCallout.step} / 03
                  </span>
                  <p className="font-display text-lg md:text-2xl font-normal text-ink tracking-tight leading-snug">
                    {activeCallout.text}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {shouldPreload && !isLoaded && (
            <div
              className="max-w-xs"
              role="progressbar"
              aria-label="Cargando secuencia de despiece"
              aria-valuenow={loadPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="flex items-center justify-between font-mono text-[10px] tracking-widest uppercase text-secondaryTxt mb-2">
                <span>Cargando despiece</span>
                <span>{loadPercent}%</span>
              </div>
              <svg
                viewBox="0 0 100 2"
                preserveAspectRatio="none"
                className="w-full h-[2px] block"
                aria-hidden="true"
              >
                <rect x="0" y="0" width="100" height="2" className="fill-ink/15" />
                <rect
                  x="0"
                  y="0"
                  width={loadPercent}
                  height="2"
                  className="fill-ink transition-all duration-150"
                />
              </svg>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
