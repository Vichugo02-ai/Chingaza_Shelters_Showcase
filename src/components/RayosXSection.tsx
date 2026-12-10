import { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'motion/react';
import { MEDIA_BASE } from '../config';
import {
  RAYOS_X_CALLOUTS,
  type RayosXCallout,
} from '../data/chingazaData';
import { MONO_EASE, useMotionCapabilities } from '../hooks/useMotionConfig';
import { MotionSafeBoundary } from './motion/MotionSafeBoundary';

const SHELTER_IMAGE_URL = `${MEDIA_BASE}/rayos-x/shelter.jpg`;
const RAYOS_X_IMAGE_URL = `${MEDIA_BASE}/rayos-x/rayos-x.jpg`;

interface StageRect {
  stageW: number;
  stageH: number;
  imgX: number;
  imgY: number;
  imgW: number;
  imgH: number;
}

interface CalloutGeometry {
  callout: RayosXCallout;
  /** Exact equipment point in viewport % (0..100) */
  dotX: number;
  dotY: number;
  /** Elbow point of the leader line in viewport % (0..100) */
  elbowX: number;
  elbowY: number;
  /** Label anchor point in viewport % (0..100) */
  labelX: number;
  labelY: number;
  align: 'left' | 'center' | 'right';
  valign: 'top' | 'bottom';
}

function computeStageRect(
  stageW: number,
  stageH: number,
  naturalW: number,
  naturalH: number
): StageRect {
  if (stageW <= 0 || stageH <= 0 || naturalW <= 0 || naturalH <= 0) {
    return { stageW: 1, stageH: 1, imgX: 0, imgY: 0, imgW: 1, imgH: 1 };
  }
  const scale = Math.min(stageW / naturalW, stageH / naturalH);
  const imgW = naturalW * scale;
  const imgH = naturalH * scale;
  const imgX = (stageW - imgW) / 2;
  const imgY = (stageH - imgH) / 2;
  return { stageW, stageH, imgX, imgY, imgW, imgH };
}

function getCalloutGeometries(
  rect: StageRect,
  isDesktop: boolean
): CalloutGeometry[] {
  return RAYOS_X_CALLOUTS.map((callout, index) => {
    const dotX =
      ((rect.imgX + (callout.x / 100) * rect.imgW) / rect.stageW) * 100;
    const dotY =
      ((rect.imgY + (callout.y / 100) * rect.imgH) / rect.stageH) * 100;

    if (isDesktop) {
      if (index === 0) {
        // Izquierda: línea guía hacia abajo-izquierda
        const elbowX = Math.max(18, dotX - 8);
        const elbowY = Math.min(82, dotY + 21);
        return {
          callout,
          dotX,
          dotY,
          elbowX,
          elbowY,
          labelX: elbowX,
          labelY: elbowY,
          align: 'center',
          valign: 'bottom',
        };
      }
      if (index === 1) {
        // Centro: línea guía hacia arriba
        const elbowX = dotX;
        const elbowY = Math.max(20, dotY - 22);
        return {
          callout,
          dotX,
          dotY,
          elbowX,
          elbowY,
          labelX: elbowX,
          labelY: elbowY,
          align: 'center',
          valign: 'top',
        };
      }
      // Derecha: línea guía hacia abajo-derecha
      const elbowX = Math.min(82, dotX + 9);
      const elbowY = Math.min(82, dotY + 21);
      return {
        callout,
        dotX,
        dotY,
        elbowX,
        elbowY,
        labelX: elbowX,
        labelY: elbowY,
        align: 'center',
        valign: 'bottom',
      };
    }

    // Móvil: distribución vertical limpia arriba y abajo del shelter
    if (index === 0) {
      const elbowY = Math.min(76, Math.max(dotY + 14, 68));
      return {
        callout,
        dotX,
        dotY,
        elbowX: Math.max(8, dotX - 6),
        elbowY,
        labelX: 6,
        labelY: elbowY,
        align: 'left',
        valign: 'bottom',
      };
    }
    if (index === 1) {
      const elbowY = Math.max(29, Math.min(dotY - 14, 34));
      return {
        callout,
        dotX,
        dotY,
        elbowX: dotX,
        elbowY,
        labelX: 50,
        labelY: elbowY,
        align: 'center',
        valign: 'top',
      };
    }
    const elbowY = Math.min(88, Math.max(dotY + 26, 80));
    return {
      callout,
      dotX,
      dotY,
      elbowX: Math.min(92, dotX + 6),
      elbowY,
      labelX: 94,
      labelY: elbowY,
      align: 'right',
      valign: 'bottom',
    };
  });
}

function useContainStageRect(
  stageRef: React.RefObject<HTMLDivElement | null>
) {
  const naturalRef = useRef<{ w: number; h: number }>({ w: 1600, h: 900 });
  const [stageRect, setStageRect] = useState<StageRect>({
    stageW: 1600,
    stageH: 900,
    imgX: 0,
    imgY: 0,
    imgW: 1600,
    imgH: 900,
  });

  const measure = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    const { width, height } = el.getBoundingClientRect();
    setStageRect(
      computeStageRect(width, height, naturalRef.current.w, naturalRef.current.h)
    );
  }, [stageRef]);

  const handleImageLoad = useCallback(
    (event: React.SyntheticEvent<HTMLImageElement>) => {
      const img = event.currentTarget;
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        naturalRef.current = { w: img.naturalWidth, h: img.naturalHeight };
        measure();
      }
    },
    [measure]
  );

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure, { passive: true });
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && stageRef.current) {
      ro = new ResizeObserver(measure);
      ro.observe(stageRef.current);
    }
    return () => {
      window.removeEventListener('resize', measure);
      if (ro) ro.disconnect();
    };
  }, [measure, stageRef]);

  return { stageRect, handleImageLoad };
}

function CalloutsOverlay({
  geometries,
  visibleMask,
  animate,
}: {
  geometries: CalloutGeometry[];
  visibleMask: boolean[];
  animate: boolean;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {/* Líneas guía y puntos de anclaje */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        {geometries.map((g, idx) => {
          const isVisible = visibleMask[idx];
          return (
            <motion.g
              key={g.callout.id}
              initial={false}
              animate={{ opacity: isVisible ? 1 : 0 }}
              transition={
                animate
                  ? { duration: 0.35, ease: MONO_EASE }
                  : { duration: 0 }
              }
            >
              <polyline
                points={`${g.dotX},${g.dotY} ${g.elbowX},${g.elbowY} ${g.labelX},${g.labelY}`}
                fill="none"
                stroke="#FFC20E"
                strokeWidth="1.25"
                vectorEffect="non-scaling-stroke"
              />
            </motion.g>
          );
        })}
      </svg>

      {/* Puntos precisos en cada equipo + etiquetas */}
      {geometries.map((g, idx) => {
        const isVisible = visibleMask[idx];

        const labelTransform =
          g.align === 'center'
            ? g.valign === 'top'
              ? '-translate-x-1/2 -translate-y-full'
              : '-translate-x-1/2'
            : g.align === 'right'
              ? g.valign === 'top'
                ? '-translate-x-full -translate-y-full'
                : '-translate-x-full'
              : g.valign === 'top'
                ? '-translate-y-full'
                : '';

        const offsetClass = g.valign === 'top' ? 'pb-2' : 'pt-2';

        return (
          <motion.div
            key={g.callout.id}
            className="absolute inset-0"
            initial={false}
            animate={
              isVisible
                ? { opacity: 1, filter: 'blur(0px)' }
                : { opacity: 0, filter: animate ? 'blur(6px)' : 'blur(0px)' }
            }
            transition={
              animate
                ? { duration: 0.4, ease: MONO_EASE }
                : { duration: 0 }
            }
          >
            {/* Punto sobre el equipo */}
            <motion.span
              style={{ left: `${g.dotX}%`, top: `${g.dotY}%` }}
              aria-hidden="true"
              className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#FFC20E] ring-4 ring-[#FFC20E]/25"
            />

            {/* Etiqueta al final de la línea guía */}
            <motion.div
              style={{ left: `${g.labelX}%`, top: `${g.labelY}%` }}
              className={`absolute ${labelTransform} ${offsetClass}`}
            >
              <div className="bg-[#101217]/90 backdrop-blur-md border border-white/20 px-3 py-1.5">
                <span className="font-mono text-[10px] sm:text-[11px] leading-snug tracking-wide text-white block whitespace-nowrap">
                  {g.callout.label}
                </span>
              </div>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}

function StaticRayosXSection() {
  const { isDesktop } = useMotionCapabilities();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const { stageRect, handleImageLoad } = useContainStageRect(stageRef);
  const geometries = getCalloutGeometries(stageRect, isDesktop);

  return (
    <section
      id="rayos-x"
      className="relative w-full h-screen min-h-[600px] bg-[#101217] border-b border-borderLine overflow-hidden"
    >
      <div ref={stageRef} className="relative w-full h-full">
        <img
          src={RAYOS_X_IMAGE_URL}
          onLoad={handleImageLoad}
          alt="Vista en rayos X del interior del shelter Chingaza"
          className="absolute inset-0 w-full h-full object-contain object-center select-none pointer-events-none"
        />
        <div className="relative z-10 w-full max-w-[1320px] mx-auto pt-24 md:pt-28 px-6 pointer-events-none">
          <span className="font-mono text-xs font-semibold tracking-widest text-white/75 uppercase block">
            09 / RAYOS X
          </span>
          <h3 className="font-display text-3xl md:text-5xl font-normal text-white tracking-tight mt-1">
            Por dentro.
          </h3>
        </div>
        <CalloutsOverlay
          geometries={geometries}
          visibleMask={RAYOS_X_CALLOUTS.map(() => true)}
          animate={false}
        />
      </div>
    </section>
  );
}

function RayosXScrollStage() {
  const { isDesktop } = useMotionCapabilities();
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const { stageRect, handleImageLoad } = useContainStageRect(stageRef);

  const geometries = getCalloutGeometries(stageRect, isDesktop);
  const geometriesRef = useRef<CalloutGeometry[]>(geometries);
  geometriesRef.current = geometries;

  const isDesktopRef = useRef<boolean>(isDesktop);
  isDesktopRef.current = isDesktop;

  const [visibleMask, setVisibleMask] = useState<boolean[]>(() =>
    RAYOS_X_CALLOUTS.map(() => false)
  );
  const visibleMaskRef = useRef<boolean[]>(visibleMask);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const syncVisibleMask = useCallback((progress: number) => {
    const scanPercent = progress * 100;
    const desktop = isDesktopRef.current;
    const nextMask = geometriesRef.current.map((g) =>
      desktop ? scanPercent >= g.dotX : scanPercent >= g.dotY
    );
    const prev = visibleMaskRef.current;
    if (nextMask.some((val, i) => val !== prev[i])) {
      visibleMaskRef.current = nextMask;
      setVisibleMask(nextMask);
    }
  }, []);

  useMotionValueEvent(scrollYProgress, 'change', syncVisibleMask);

  useEffect(() => {
    syncVisibleMask(scrollYProgress.get());
  }, [isDesktop, stageRect, scrollYProgress, syncVisibleMask]);

  const clipInset = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const scanPos = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const lineOpacity = useTransform(scrollYProgress, [0, 0.985, 1], [1, 1, 0]);

  const clipPathDesktop = useMotionTemplate`inset(0 ${clipInset}% 0 0)`;
  const clipPathMobile = useMotionTemplate`inset(0 0 ${clipInset}% 0)`;
  const scanPosPercent = useMotionTemplate`${scanPos}%`;

  return (
    <section
      id="rayos-x"
      ref={sectionRef}
      className="relative w-full h-[300vh] bg-[#101217] border-b border-borderLine"
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-screen w-full overflow-hidden"
      >
        {/* Capa inferior: shelter normal */}
        <div className="absolute inset-0 w-full h-full isolate bg-gradient-to-b from-[#EBEFF2] to-[#EBEEF2]">
          <img
            src={SHELTER_IMAGE_URL}
            alt="Vista exterior del shelter Chingaza"
            className="absolute inset-0 w-full h-full object-contain object-center select-none pointer-events-none"
          />
          <div className="relative z-10 w-full max-w-[1320px] mx-auto pt-24 md:pt-28 px-6 pointer-events-none">
            <span className="font-mono text-xs font-semibold tracking-widest text-secondaryTxt uppercase block">
              09 / RAYOS X
            </span>
            <h3 className="font-display text-3xl md:text-5xl font-normal text-ink tracking-tight mt-1">
              Por dentro.
            </h3>
          </div>
        </div>

        {/* Capa superior: rayos X revelada con clip-path */}
        <motion.div
          style={{ clipPath: isDesktop ? clipPathDesktop : clipPathMobile }}
          className="absolute inset-0 w-full h-full bg-gradient-to-b from-[#0F1217] to-[#181B20] will-change-[clip-path]"
        >
          <img
            src={RAYOS_X_IMAGE_URL}
            onLoad={handleImageLoad}
            alt="Vista en rayos X del interior del shelter Chingaza"
            className="absolute inset-0 w-full h-full object-contain object-center select-none pointer-events-none"
          />
          <div
            className="relative z-10 w-full max-w-[1320px] mx-auto pt-24 md:pt-28 px-6 pointer-events-none"
            aria-hidden="true"
          >
            <span className="font-mono text-xs font-semibold tracking-widest text-white/75 uppercase block">
              09 / RAYOS X
            </span>
            <h3 className="font-display text-3xl md:text-5xl font-normal text-white tracking-tight mt-1">
              Por dentro.
            </h3>
          </div>
        </motion.div>

        {/* Etiquetas con línea guía que aparecen cuando pasa la línea de escaneo */}
        <CalloutsOverlay
          geometries={geometries}
          visibleMask={visibleMask}
          animate={true}
        />

        {/* Línea de escaneo: vertical en escritorio, horizontal en móvil */}
        {isDesktop ? (
          <motion.div
            style={{ left: scanPosPercent, opacity: lineOpacity }}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] -translate-x-1/2 bg-[#FFC20E] shadow-[0_0_16px_rgba(255,194,14,0.65)]"
          />
        ) : (
          <motion.div
            style={{ top: scanPosPercent, opacity: lineOpacity }}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 z-20 h-[2px] -translate-y-1/2 bg-[#FFC20E] shadow-[0_0_16px_rgba(255,194,14,0.65)]"
          />
        )}
      </div>
    </section>
  );
}

export function RayosXSection() {
  const { prefersReducedMotion } = useMotionCapabilities();

  if (prefersReducedMotion) {
    return <StaticRayosXSection />;
  }

  return (
    <MotionSafeBoundary fallback={<StaticRayosXSection />}>
      <RayosXScrollStage />
    </MotionSafeBoundary>
  );
}
