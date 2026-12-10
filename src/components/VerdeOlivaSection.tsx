import { useRef, useState, type PointerEvent } from 'react';
import { ChevronsLeftRight } from 'lucide-react';
import { MEDIA_BASE } from '../config';
import { IMAGES } from '../data/chingazaData';
import { RevealBlock } from './motion/RevealBlock';
import { srcSetDe } from '../utils/imagenes';

const OLIVA = {
  portada: `${MEDIA_BASE}/portada-aerea-verde-oliva.webp`,
  otroSitio: `${MEDIA_BASE}/otro-sitio-verde-oliva.webp`,
};

interface CompareWindowProps {
  white: string;
  olive: string;
  title: string;
  alt: string;
  start?: number;
}

// Ventana con divisor: a la izquierda el shelter blanco y a la derecha el verde oliva.
function CompareWindow({ white, olive, title, alt, start = 50 }: CompareWindowProps) {
  const [pos, setPos] = useState(start);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const moveTo = (clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    moveTo(e.clientX);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) moveTo(e.clientX);
  };
  const onUp = () => {
    dragging.current = false;
  };

  return (
    <figure className="border border-borderLine bg-white">
      <div
        ref={frameRef}
        className="relative w-full aspect-[16/10] md:aspect-[16/9] overflow-hidden bg-ink select-none cursor-ew-resize touch-pan-y"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <img
          src={olive}
          srcSet={srcSetDe(olive)}
          sizes="(min-width: 1024px) 50vw, 100vw"
          alt={`${alt}, envolvente en verde oliva`}
          loading="lazy"
          decoding="async"
          draggable={false}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
        <img
          src={white}
          srcSet={srcSetDe(white)}
          sizes="(min-width: 1024px) 50vw, 100vw"
          alt={`${alt}, envolvente en blanco RAL 9002`}
          loading="lazy"
          decoding="async"
          draggable={false}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        />

        <div className="absolute inset-y-0 pointer-events-none" style={{ left: `${pos}%` }}>
          <div className="absolute inset-y-0 -translate-x-1/2 w-[2px] bg-accentYellow" />
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-accentYellow border-2 border-ink flex items-center justify-center shadow-lg">
            <ChevronsLeftRight className="w-5 h-5 text-ink" strokeWidth={2} />
          </div>
        </div>

        <span className="technical-chip absolute top-3 left-3 pointer-events-none">Blanco RAL 9002</span>
        <span className="technical-chip absolute top-3 right-3 pointer-events-none">Verde oliva · opcional</span>

        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(pos)}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`${title}: comparar el shelter en blanco y en verde oliva`}
          className="sr-only"
        />
      </div>
      <figcaption className="flex items-center justify-between gap-4 px-4 py-3 border-t border-borderLine">
        <span className="font-mono text-[11px] uppercase tracking-widest text-ink font-semibold">{title}</span>
        <span className="font-mono text-[10px] uppercase text-secondaryTxt">Arrastra para comparar · render conceptual</span>
      </figcaption>
    </figure>
  );
}

export function VerdeOlivaSection() {
  return (
    <section className="w-full bg-tenue border-b border-borderLine py-20 md:py-28" id="verde-oliva">
      <RevealBlock y={24} blur={8} className="max-w-[1320px] mx-auto px-6 text-center mb-10 md:mb-14">
        <span className="font-mono text-xs font-semibold tracking-widest text-secondaryTxt uppercase block">
          OPCIONAL / VERDE OLIVA
        </span>
        <h3 className="font-display text-3xl md:text-5xl font-normal text-ink tracking-tight mt-2 mb-4">
          Mismo shelter, menos contraste.
        </h3>
        <p className="font-sans text-secondaryTxt text-sm md:text-base max-w-2xl mx-auto">
          La envolvente también se puede pintar en verde oliva para bajar el impacto visual en el páramo. Es el mismo shelter con el mismo sistema: solo cambia el color.
        </p>
      </RevealBlock>

      <RevealBlock
        y={24}
        blur={8}
        delay={0.06}
        className="max-w-[1320px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <CompareWindow
          white={IMAGES.portada}
          olive={OLIVA.portada}
          title="Vista aérea"
          alt="Vista aérea del Páramo de Chingaza con shelters, vía y lagunas"
          start={55}
        />
        <CompareWindow
          white={IMAGES.otraUbicacion}
          olive={OLIVA.otroSitio}
          title="En el sitio"
          alt="Shelter elevado en el páramo con frailejones"
          start={50}
        />
      </RevealBlock>
    </section>
  );
}
