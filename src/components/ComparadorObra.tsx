import { useRef, useState, type PointerEvent } from 'react';
import { ArrowDown, ArrowUp, ChevronsLeftRight } from 'lucide-react';
import { MEDIA_BASE } from '../config';
import { COMPARATIVA_IMG, KPIS, type Kpi } from '../data/comparativaData';
import { srcSetDe } from '../utils/imagenes';

// Ventana a todo el ancho: el mismo sitio con la obra convencional (izquierda) y con el shelter (derecha).
const OBRA_CONVENCIONAL = `${MEDIA_BASE}/obra-convencional-mismo-encuadre.webp`;
const SHELTER_IZAJE = COMPARATIVA_IMG.izaje;

// Cuántas veces más exige la obra convencional (×6, ×3,5…).
function veces(k: Kpi) {
  const v = Math.round((k.conv / k.shel) * 10) / 10;
  return `×${v.toLocaleString('es-CO', { maximumFractionDigits: 1 })}`;
}

// Cuánto menos exige el shelter (−83 %…).
function menos(k: Kpi) {
  return `−${Math.round((1 - k.shel / k.conv) * 100)} %`;
}

function Badge({ k, side }: { k: Kpi; side: 'conv' | 'shel' }) {
  const Icon = k.icon;
  const isConv = side === 'conv';
  return (
    <div
      className={`flex items-center gap-3 bg-ink/75 backdrop-blur-sm border border-white/15 px-3 py-2 w-[240px] ${
        isConv ? '' : 'flex-row-reverse text-right'
      }`}
    >
      <span className="w-8 h-8 shrink-0 border border-white/25 flex items-center justify-center">
        <Icon className="w-4 h-4 text-white" strokeWidth={1.6} />
      </span>
      <div className="min-w-0 flex-1">
        <div className={`flex items-baseline gap-1.5 text-white ${isConv ? '' : 'justify-end'}`}>
          {isConv ? (
            <ArrowUp className="w-3.5 h-3.5 self-center text-[#F26B4F]" strokeWidth={2.5} />
          ) : (
            <ArrowDown className="w-3.5 h-3.5 self-center text-accentYellow" strokeWidth={2.5} />
          )}
          <span className="font-mono text-sm font-semibold">{isConv ? veces(k) : menos(k)}</span>
          <span className="font-mono text-[10px] text-white/60">{isConv ? k.convTxt : k.shelTxt}</span>
        </div>
        <div className="font-sans text-[11px] leading-tight text-white/75">{k.label}</div>
      </div>
    </div>
  );
}

export function ComparadorObra() {
  const [pos, setPos] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const moveTo = (clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)));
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
    <div className="w-full mb-20 md:mb-28">
      <div
        ref={frameRef}
        className="relative w-full aspect-[4/3] md:aspect-auto md:h-[min(56.25vw,90vh)] overflow-hidden bg-ink select-none cursor-ew-resize touch-pan-y border-y border-borderLine"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        {/* Capa de abajo: shelter */}
        <div className="absolute inset-0">
          <img
            src={SHELTER_IZAJE}
            srcSet={srcSetDe(SHELTER_IZAJE)}
            sizes="100vw"
            alt="Izaje del shelter sobre sus pedestales en el páramo, con la grúa y las camas bajas en la vía"
            loading="lazy"
            decoding="async"
            draggable={false}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-[38%_50%] pointer-events-none"
          />
          <span className="technical-chip absolute top-4 right-4">Shelter prefabricado</span>
          <div className="hidden lg:flex flex-col items-end gap-2 absolute right-6 top-1/2 -translate-y-1/2">
            {KPIS.map((k) => (
              <Badge key={k.label} k={k} side="shel" />
            ))}
          </div>
        </div>

        {/* Capa de arriba: obra convencional, recortada por el divisor */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img
            src={OBRA_CONVENCIONAL}
            srcSet={srcSetDe(OBRA_CONVENCIONAL)}
            sizes="100vw"
            alt="Obra convencional en mampostería en el mismo sitio del páramo, con cuadrilla, materiales y polisombra"
            loading="lazy"
            decoding="async"
            draggable={false}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-[38%_50%] pointer-events-none"
          />
          <span className="technical-chip absolute top-4 left-4">Obra convencional</span>
          <div className="hidden lg:flex flex-col items-start gap-2 absolute left-6 top-1/2 -translate-y-1/2">
            {KPIS.map((k) => (
              <Badge key={k.label} k={k} side="conv" />
            ))}
          </div>
        </div>

        {/* Divisor */}
        <div className="absolute inset-y-0 pointer-events-none" style={{ left: `${pos}%` }}>
          <div className="absolute inset-y-0 -translate-x-1/2 w-[2px] bg-accentYellow" />
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-accentYellow border-2 border-ink flex items-center justify-center shadow-lg">
            <ChevronsLeftRight className="w-6 h-6 text-ink" strokeWidth={2} />
          </div>
        </div>

        <div className="absolute bottom-3 md:bottom-4 left-1/2 -translate-x-1/2 pointer-events-none whitespace-nowrap">
          <span className="md:hidden">
            <span className="technical-chip">Arrastra para comparar</span>
          </span>
          <span className="hidden md:inline">
            <span className="technical-chip">Mismo sitio · arrastra para comparar · render conceptual</span>
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(pos)}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Comparar la obra convencional y el shelter en el mismo sitio"
          className="sr-only"
        />
      </div>

      {/* En celular y tableta, las cifras van debajo de la imagen */}
      <div className="lg:hidden max-w-[1320px] mx-auto px-6 mt-6">
        <div className="grid grid-cols-[1fr_auto_auto] gap-x-4 border-t border-borderLine">
          <span className="font-mono text-[10px] uppercase text-secondaryTxt py-2">19 sitios</span>
          <span className="font-mono text-[10px] uppercase text-secondaryTxt py-2 text-right">Convencional</span>
          <span className="font-mono text-[10px] uppercase text-ink py-2 text-right">Shelter</span>
          {KPIS.map((k) => {
            const Icon = k.icon;
            return (
              <div key={k.label} className="contents">
                <span className="flex items-center gap-2 py-2.5 border-t border-borderLine font-sans text-xs text-ink">
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                  {k.label}
                </span>
                <span className="flex items-center justify-end gap-1 py-2.5 border-t border-borderLine font-mono text-xs text-[#C2412A]">
                  <ArrowUp className="w-3 h-3" strokeWidth={2.5} />
                  {veces(k)}
                </span>
                <span className="flex items-center justify-end gap-1 py-2.5 border-t border-borderLine font-mono text-xs text-ink font-semibold">
                  <ArrowDown className="w-3 h-3" strokeWidth={2.5} />
                  {menos(k)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
