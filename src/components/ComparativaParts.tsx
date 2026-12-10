import { motion } from 'motion/react';
import type { Kpi } from '../data/comparativaData';
import { MONO_EASE } from '../hooks/useMotionConfig';
import { srcSetDe } from '../utils/imagenes';

// Piezas visuales de la sección 10 / COMPARATIVA.

export function SubLabel({ children }: { children: string }) {
  return (
    <span className="font-mono text-[11px] font-semibold tracking-widest text-secondaryTxt uppercase block mb-2">
      {children}
    </span>
  );
}

export function Photo({ src, alt, caption, className = '' }: { src: string; alt: string; caption?: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-ink ${className}`}>
      <img
        src={src}
        srcSet={srcSetDe(src)}
        sizes="(min-width: 1024px) 50vw, 100vw"
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute top-3 right-3">
        <span className="technical-chip">RENDER CONCEPTUAL</span>
      </div>
      {caption && (
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-ink/85 to-transparent px-4 pt-10 pb-3">
          <p className="font-sans text-xs text-white/90">{caption}</p>
        </div>
      )}
    </div>
  );
}

export function KpiBar({ kpi, index, animate }: { kpi: Kpi; index: number; animate: boolean }) {
  const Icon = kpi.icon;
  const ratio = kpi.shel / kpi.conv;
  const reduction = Math.round((1 - ratio) * 100);
  const grow = (width: number, delay: number) =>
    animate
      ? {
          initial: { width: '0%' },
          whileInView: { width: `${width}%` },
          viewport: { once: true, amount: 0.6 },
          transition: { duration: 1.1, delay, ease: MONO_EASE },
        }
      : { initial: false as const, animate: { width: `${width}%` } };

  return (
    <div className="grid grid-cols-[36px_1fr] gap-3 py-4 border-b border-borderLine last:border-b-0">
      <div className="w-9 h-9 border border-borderLine flex items-center justify-center bg-white">
        <Icon className="w-4 h-4 text-ink" strokeWidth={1.6} />
      </div>
      <div>
        <div className="flex items-baseline justify-between gap-3 mb-2">
          <span className="font-sans text-sm text-ink">{kpi.label}</span>
          <span className="font-mono text-[11px] font-semibold bg-accentYellow text-ink px-1.5 py-0.5">−{reduction} %</span>
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2.5 bg-surfaceContainer">
              <motion.div className="h-full bg-secondaryTxt/70" {...grow(100, index * 0.06)} />
            </div>
            <span className="font-mono text-[11px] text-secondaryTxt w-[86px] text-right">{kpi.convTxt}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2.5 bg-surfaceContainer">
              <motion.div className="h-full bg-accentYellow" {...grow(ratio * 100, 0.25 + index * 0.06)} />
            </div>
            <span className="font-mono text-[11px] text-ink font-semibold w-[86px] text-right">{kpi.shelTxt}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Esquema en planta, a la misma escala para las dos alternativas (1 m = 20 unidades).
export function HuellaPlanta() {
  const s = 20;
  const pedestales = [0.5, 2.833, 5.167, 7.5].flatMap((x) => [
    { x, y: 0.5 },
    { x, y: 2.5 },
  ]);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <figure className="border border-borderLine bg-white p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-[11px] tracking-widest uppercase text-ink font-semibold">Convencional</span>
          <span className="font-mono text-[10px] uppercase text-secondaryTxt">Planta · misma escala</span>
        </div>
        <svg viewBox="0 0 260 190" className="w-full h-auto" role="img" aria-label="Huella en planta de la obra convencional: losa de 7,73 por 5,20 metros y descapote con andén de 1 metro">
          <rect x="0" y="0" width="260" height="190" fill="#EEF0F2" />
          <rect x={(260 - 9.73 * s) / 2} y={(190 - 7.2 * s) / 2} width={9.73 * s} height={7.2 * s} fill="#C9B8A3" />
          <rect x={(260 - 7.73 * s) / 2} y={(190 - 5.2 * s) / 2} width={7.73 * s} height={5.2 * s} fill="#5B6472" />
          <text x="130" y="99" textAnchor="middle" fill="#fff" fontSize="9" fontFamily="JetBrains Mono, monospace">LOSA 7,73 × 5,20 m</text>
          <line x1="10" y1="180" x2={10 + s} y2="180" stroke="#0E1116" strokeWidth="1.5" />
          <text x={14 + s} y="183" fontSize="8" fill="#0E1116" fontFamily="JetBrains Mono, monospace">1 m</text>
        </svg>
        <figcaption className="mt-4 space-y-2">
          <Legend color="#5B6472" text="Losa y cimentación en toda la huella: 40,2 m²" />
          <Legend color="#C9B8A3" text="Suelo descapotado con andén de 1 m: ~70 m²" />
        </figcaption>
      </figure>

      <figure className="border border-borderLine bg-white p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-[11px] tracking-widest uppercase text-ink font-semibold">Shelter</span>
          <span className="font-mono text-[10px] uppercase text-secondaryTxt">Planta · misma escala</span>
        </div>
        <svg viewBox="0 0 260 190" className="w-full h-auto" role="img" aria-label="Huella en planta del shelter: proyección de 8 por 3 metros elevada y 8 pedestales">
          <rect x="0" y="0" width="260" height="190" fill="#EEF0F2" />
          <g transform={`translate(${(260 - 8 * s) / 2} ${(190 - 3 * s) / 2})`}>
            <rect x="0" y="0" width={8 * s} height={3 * s} fill="none" stroke="#0E1116" strokeWidth="1.2" strokeDasharray="4 3" />
            {pedestales.map((p, i) => (
              <rect key={i} x={(p.x - 0.5) * s} y={(p.y - 0.5) * s} width={s} height={s} fill="#FFC20E" stroke="#0E1116" strokeWidth="0.8" />
            ))}
            <text x={4 * s} y={1.5 * s + 3} textAnchor="middle" fontSize="9" fill="#0E1116" fontFamily="JetBrains Mono, monospace">8,0 × 3,0 m</text>
          </g>
          <line x1="10" y1="180" x2={10 + s} y2="180" stroke="#0E1116" strokeWidth="1.5" />
          <text x={14 + s} y="183" fontSize="8" fill="#0E1116" fontFamily="JetBrains Mono, monospace">1 m</text>
        </svg>
        <figcaption className="mt-4 space-y-2">
          <Legend color="#FFC20E" text="Solo los 8 pedestales tocan el suelo" />
          <Legend dashed text="Shelter elevado 1,5 m: 24 m²; el terreno debajo queda libre" />
        </figcaption>
      </figure>
    </div>
  );
}

export function Legend({ color, text, dashed = false }: { color?: string; text: string; dashed?: boolean }) {
  return (
    <div className="flex items-start gap-2">
      <span
        className="mt-1 w-3.5 h-3.5 shrink-0 border border-ink"
        style={dashed ? { borderStyle: 'dashed', background: 'transparent' } : { background: color }}
      />
      <span className="font-sans text-xs text-secondaryTxt">{text}</span>
    </div>
  );
}

export function Fact({ strong, text, accent = false }: { strong: string; text: string; accent?: boolean }) {
  return (
    <li className="flex gap-3">
      <span className={`mt-1.5 w-1.5 h-1.5 shrink-0 ${accent ? 'bg-accentYellow' : 'bg-secondaryTxt'}`} />
      <span className="font-sans text-sm text-secondaryTxt">
        <strong className="font-semibold text-ink">{strong}</strong> {text}
      </span>
    </li>
  );
}
