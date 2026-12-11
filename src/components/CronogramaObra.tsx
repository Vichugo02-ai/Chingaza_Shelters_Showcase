import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { motion } from 'motion/react';
import { CloudRain, Hourglass, Pause, Play, RotateCcw } from 'lucide-react';
import {
  CONTADORES,
  CRONO_VIDEO,
  ETAPAS,
  MESES_ESCALA,
  SEMANA_FIN,
  SEMANA_FIN_CLIMA,
  SEMANAS_POR_MES,
  VIDEO_NUDOS,
  interpolar,
  semanaDeVideo,
  videoDeSemana,
  type Contador,
  type Etapa,
} from '../data/cronogramaData';
import { MONO_EASE, useMotionCapabilities } from '../hooks/useMotionConfig';
import { RevealBlock } from './motion/RevealBlock';
import { SubLabel } from './ComparativaParts';

// 10.5 / La obra convencional, semana a semana: video a todo el ancho que recorre un sitio
// del páramo intacto a la energización, con escala de tiempo, reloj y contadores de huella.

type Estado = 'pausa' | 'reproduciendo' | 'fin';

const CORAL = '#F26B4F';
const ESCALA_SEMANAS = MESES_ESCALA * SEMANAS_POR_MES;
const DURACION = VIDEO_NUDOS[VIDEO_NUDOS.length - 1][0];

const unDecimal = (v: number) =>
  v.toLocaleString('es-CO', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
const semanas = (v: number) => v.toLocaleString('es-CO', { maximumFractionDigits: 1 });
const entero = (v: number) => Math.round(v).toLocaleString('es-CO');
const mesesDe = (sem: number) => sem / SEMANAS_POR_MES;
const pct = (sem: number) => (sem / ESCALA_SEMANAS) * 100;
const limitar = (v: number) => Math.min(SEMANA_FIN, Math.max(0, v));

function etapaDe(sem: number): Etapa | null {
  if (sem >= SEMANA_FIN - 0.01) return null;
  return ETAPAS.find((e) => sem < e.fin) ?? ETAPAS[ETAPAS.length - 1];
}

const RAYADO = 'repeating-linear-gradient(135deg, rgba(255,194,14,0.5) 0 3px, transparent 3px 7px)';

function BotonPlay({ estado, onClick, className = '' }: { estado: Estado; onClick: () => void; className?: string }) {
  const reproduciendo = estado === 'reproduciendo';
  const Icon = reproduciendo ? Pause : estado === 'fin' ? RotateCcw : Play;
  const label = reproduciendo
    ? 'Pausar el recorrido de la obra'
    : estado === 'fin'
      ? 'Repetir el recorrido de la obra'
      : 'Reproducir el recorrido de la obra';
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`w-11 h-11 shrink-0 flex items-center justify-center bg-accentYellow text-ink border border-ink hover:bg-white transition-colors cursor-pointer ${className}`}
    >
      <Icon className="w-5 h-5" strokeWidth={2.2} fill={estado === 'fin' ? 'none' : 'currentColor'} />
    </button>
  );
}

interface EscalaProps {
  semana: number;
  conHitos: boolean;
  onDown: (e: PointerEvent<HTMLDivElement>) => void;
  onMove: (e: PointerEvent<HTMLDivElement>) => void;
  onUp: () => void;
  onKey: (e: KeyboardEvent<HTMLDivElement>) => void;
  onHito: (sem: number) => void;
}

function Escala({ semana, conHitos, onDown, onMove, onUp, onKey, onHito }: EscalaProps) {
  return (
    <div className="relative select-none">
      {conHitos && (
        <div className="relative h-10 mb-0.5">
          {ETAPAS.map((e, i) => {
            const alcanzado = semana >= e.fin - 0.01;
            const alto = i % 2 === 0;
            return (
              <button
                key={e.id}
                type="button"
                onClick={() => onHito(e.fin)}
                title={`${e.nombre} · semana ${semanas(e.fin)}`}
                className="absolute bottom-0 -translate-x-1/2 flex flex-col items-center cursor-pointer group"
                style={{ left: `${pct(e.fin)}%`, height: alto ? 40 : 22 }}
              >
                <span
                  className={`font-mono text-[10px] uppercase tracking-wider whitespace-nowrap leading-none transition-colors ${
                    alcanzado ? 'text-accentYellow' : 'text-white/55 group-hover:text-white'
                  }`}
                >
                  {e.hito}
                </span>
                <span className={`flex-1 w-px mt-1 transition-colors ${alcanzado ? 'bg-accentYellow/70' : 'bg-white/25'}`} />
              </button>
            );
          })}
        </div>
      )}

      <div
        role="slider"
        tabIndex={0}
        aria-label="Escala de tiempo de la obra convencional, en semanas"
        aria-valuemin={0}
        aria-valuemax={SEMANA_FIN}
        aria-valuenow={Math.round(semana * 10) / 10}
        aria-valuetext={`Semana ${semanas(semana)}, mes ${unDecimal(mesesDe(semana))}`}
        className="relative py-3 cursor-pointer touch-none outline-none focus-visible:ring-2 focus-visible:ring-accentYellow"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={onKey}
      >
        <div className="relative h-2 bg-white/15">
          <div
            className="absolute inset-y-0 border-x border-accentYellow/60"
            style={{
              left: `${pct(SEMANA_FIN)}%`,
              width: `${pct(SEMANA_FIN_CLIMA) - pct(SEMANA_FIN)}%`,
              backgroundImage: RAYADO,
            }}
          />
          <div className="absolute inset-y-0 left-0 bg-accentYellow" style={{ width: `${pct(semana)}%` }} />
          {ETAPAS.map((e) => (
            <span
              key={e.id}
              className={`absolute top-1/2 w-2.5 h-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border transition-colors ${
                semana >= e.fin - 0.01 ? 'bg-accentYellow border-ink' : 'bg-ink border-white/60'
              }`}
              style={{ left: `${pct(e.fin)}%` }}
            />
          ))}
          <span
            className="absolute top-1/2 w-5 h-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accentYellow border-2 border-ink shadow-[0_0_0_5px_rgba(255,194,14,0.25)]"
            style={{ left: `${pct(semana)}%` }}
          />
        </div>
        <div className="relative h-2">
          {Array.from({ length: MESES_ESCALA + 1 }, (_, m) => (
            <span key={m} className="absolute top-0 w-px h-2 bg-white/35" style={{ left: `${(m / MESES_ESCALA) * 100}%` }} />
          ))}
        </div>
      </div>

      <div className="relative h-4 -mt-2">
        {Array.from({ length: MESES_ESCALA + 1 }, (_, m) => (
          <span
            key={m}
            className={`absolute top-0 font-mono text-[10px] uppercase tracking-wider text-white/60 whitespace-nowrap ${
              m === 0 ? '' : m === MESES_ESCALA ? '-translate-x-full' : '-translate-x-1/2'
            }`}
            style={{ left: `${(m / MESES_ESCALA) * 100}%` }}
          >
            {conHitos ? `Mes ${m}` : m}
          </span>
        ))}
      </div>
    </div>
  );
}

function Reloj({ semana, compacto = false }: { semana: number; compacto?: boolean }) {
  const meses = mesesDe(semana);
  const S = compacto ? 40 : 64;
  const R = compacto ? 16 : 26;
  const W = compacto ? 3 : 4;
  const C = 2 * Math.PI * R;
  const climaIni = mesesDe(SEMANA_FIN) / MESES_ESCALA;
  const climaFin = mesesDe(SEMANA_FIN_CLIMA) / MESES_ESCALA;
  const c = S / 2;
  return (
    <div className="flex items-center gap-3">
      <div className="relative shrink-0" style={{ width: S, height: S }}>
        <svg viewBox={`0 0 ${S} ${S}`} className="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle cx={c} cy={c} r={R} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={W} />
          <circle
            cx={c}
            cy={c}
            r={R}
            fill="none"
            stroke="rgba(255,194,14,0.4)"
            strokeWidth={W}
            strokeDasharray={`${(climaFin - climaIni) * C} ${C}`}
            strokeDashoffset={-climaIni * C}
          />
          <circle cx={c} cy={c} r={R} fill="none" stroke="#FFC20E" strokeWidth={W} strokeDasharray={`${(meses / MESES_ESCALA) * C} ${C}`} />
          {Array.from({ length: MESES_ESCALA }, (_, m) => {
            const a = (m / MESES_ESCALA) * 2 * Math.PI;
            const r1 = R + W / 2 + 1;
            const r2 = r1 + (compacto ? 2 : 3);
            return (
              <line
                key={m}
                x1={c + Math.cos(a) * r1}
                y1={c + Math.sin(a) * r1}
                x2={c + Math.cos(a) * r2}
                y2={c + Math.sin(a) * r2}
                stroke="rgba(255,255,255,0.55)"
                strokeWidth={1}
              />
            );
          })}
        </svg>
        <Hourglass className={`absolute inset-0 m-auto text-white ${compacto ? 'w-3.5 h-3.5' : 'w-5 h-5'}`} strokeWidth={1.6} />
      </div>
      <div className="font-mono text-white leading-tight">
        {!compacto && <div className="text-[10px] uppercase tracking-widest text-white/60 mb-0.5">Tiempo de obra</div>}
        <div className="whitespace-nowrap">
          <span className={`${compacto ? 'text-sm' : 'text-2xl'} font-semibold tabular-nums`}>Mes {unDecimal(meses)}</span>
          <span className={`${compacto ? 'text-[10px]' : 'text-xs'} text-white/55`}> / {MESES_ESCALA}</span>
        </div>
        <div className={`${compacto ? 'text-[10px]' : 'text-[11px]'} text-white/70 tabular-nums whitespace-nowrap`}>
          Semana {unDecimal(semana)}
        </div>
      </div>
    </div>
  );
}

function Tarjeta({
  c,
  semana,
  index,
  animar,
  atenuar = false,
}: {
  c: Contador;
  semana: number;
  index: number;
  animar: boolean;
  atenuar?: boolean;
}) {
  const valor = interpolar(c.tramos, semana);
  const activo = !animar || semana > c.tramos[0][0] + 0.02;
  const Icon = c.icon;
  return (
    <motion.div
      initial={false}
      animate={activo ? { opacity: 1, y: 0 } : atenuar ? { opacity: 0.35, y: 6 } : { opacity: 0, y: 36 }}
      transition={animar ? { duration: 0.6, ease: MONO_EASE, delay: activo ? index * 0.07 : 0 } : { duration: 0 }}
      className="bg-ink/70 backdrop-blur-md border border-white/15 px-3 py-3 min-w-0"
    >
      <div className="flex items-center gap-2 min-w-0">
        <span className="w-7 h-7 shrink-0 border border-white/25 flex items-center justify-center">
          <Icon className="w-3.5 h-3.5" style={{ color: CORAL }} strokeWidth={1.8} />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-white/85 leading-tight">{c.label}</span>
      </div>
      <div className="mt-2 flex items-baseline gap-1 text-white">
        <span className="font-mono text-xl xl:text-2xl font-semibold tabular-nums">{entero(valor)}</span>
        {c.unidad && <span className="font-mono text-xs text-white/70">{c.unidad}</span>}
      </div>
      <div className="mt-2 h-1 bg-white/15">
        <div className="h-full" style={{ width: `${(valor / c.total) * 100}%`, background: CORAL }} />
      </div>
      <div className="mt-1.5 font-sans text-[10px] leading-snug text-white/55">
        de ~{entero(c.total)}
        {c.unidad ? ` ${c.unidad}` : ''} · {c.detalle}
      </div>
    </motion.div>
  );
}

function TituloEtapa({ semana }: { semana: number }) {
  const etapa = etapaDe(semana);
  const n = etapa ? ETAPAS.indexOf(etapa) + 1 : ETAPAS.length;
  return (
    <motion.div
      key={etapa?.id ?? 'fin'}
      initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.45, ease: MONO_EASE }}
    >
      <span className="font-mono text-[11px] uppercase tracking-widest text-accentYellow">
        {etapa
          ? `Etapa ${n} de ${ETAPAS.length} · semanas ${semanas(etapa.ini)}–${semanas(etapa.fin)}`
          : `Semana ${semanas(SEMANA_FIN)} · obra terminada`}
      </span>
      <h5 className="font-display text-3xl xl:text-5xl font-normal text-white tracking-tight mt-1">
        {etapa ? etapa.nombre : 'Sitio energizado'}
      </h5>
      {!etapa && (
        <p className="flex items-center gap-2 font-sans text-sm text-white/75 mt-2">
          <CloudRain className="w-4 h-4 text-accentYellow shrink-0" strokeWidth={1.8} />
          Con lluvia y frío, la obra puede llegar a la semana {SEMANA_FIN_CLIMA}.
        </p>
      )}
    </motion.div>
  );
}

function LeyendaClima() {
  return (
    <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-white/60">
      <span className="w-6 h-2.5 border border-accentYellow/60 shrink-0" style={{ backgroundImage: RAYADO }} />
      Lluvia y frío: hasta la semana {SEMANA_FIN_CLIMA} (≈
      {unDecimal(mesesDe(SEMANA_FIN_CLIMA))} meses)
    </span>
  );
}

export function CronogramaObra() {
  const { enableAnimations } = useMotionCapabilities();
  const marcoRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [semana, setSemana] = useState(0);
  const [estado, setEstado] = useState<Estado>('pausa');
  const [cargar, setCargar] = useState(false);
  const [enVista, setEnVista] = useState(false);
  const [src, setSrc] = useState(CRONO_VIDEO.desktop);
  const usuarioPausa = useRef(false);
  const arrastrando = useRef(false);
  const pendiente = useRef<number | null>(null);
  const estadoRef = useRef<Estado>('pausa');
  estadoRef.current = estado;

  // Video liviano en celular.
  useEffect(() => {
    if (window.matchMedia('(max-width: 767px)').matches) setSrc(CRONO_VIDEO.movil);
  }, []);

  // Descarga cuando está cerca; reproduce cuando se ve al menos un tercio.
  useEffect(() => {
    const el = marcoRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setCargar(true);
      setEnVista(true);
      return;
    }
    const cerca = new IntersectionObserver(([e]) => e.isIntersecting && setCargar(true), { rootMargin: '600px 0px' });
    const visible = new IntersectionObserver(([e]) => setEnVista(e.intersectionRatio >= 0.35), { threshold: [0, 0.35, 0.6] });
    cerca.observe(el);
    visible.observe(el);
    return () => {
      cerca.disconnect();
      visible.disconnect();
    };
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !cargar) return;
    if (!enVista) {
      v.pause();
      return;
    }
    if (enableAnimations && !usuarioPausa.current && estadoRef.current !== 'fin') v.play().catch(() => {});
  }, [enVista, cargar, enableAnimations]);

  // Mientras corre, la escala sigue al video.
  useEffect(() => {
    if (estado !== 'reproduciendo') return;
    let id = 0;
    const tick = () => {
      const v = videoRef.current;
      if (v && !arrastrando.current) setSemana(limitar(semanaDeVideo(v.currentTime)));
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [estado]);

  // Al terminar, vuelve a empezar sola si nadie la ha detenido.
  useEffect(() => {
    if (estado !== 'fin' || !enVista || usuarioPausa.current || !enableAnimations) return;
    const id = window.setTimeout(() => reiniciar(), 4500);
    return () => window.clearTimeout(id);
  }, [estado, enVista, enableAnimations]);

  const aplicarPendiente = () => {
    const v = videoRef.current;
    if (!v || pendiente.current === null || v.readyState < 1) return;
    const t = pendiente.current;
    pendiente.current = null;
    v.currentTime = t;
  };

  const irA = (sem: number) => {
    const s = limitar(sem);
    setSemana(s);
    if (estadoRef.current === 'fin') setEstado('pausa');
    const v = videoRef.current;
    if (!v) return;
    const t = Math.min(videoDeSemana(s), (v.duration || DURACION) - 0.05);
    if (v.readyState < 1 || v.seeking) {
      pendiente.current = t;
    } else {
      v.currentTime = t;
    }
  };

  const pausar = () => {
    usuarioPausa.current = true;
    videoRef.current?.pause();
  };

  function reiniciar() {
    const v = videoRef.current;
    if (!v) return;
    setSemana(0);
    v.currentTime = 0;
    v.play().catch(() => {});
  }

  const alternar = () => {
    const v = videoRef.current;
    if (!v) return;
    if (estado === 'fin') {
      usuarioPausa.current = false;
      reiniciar();
    } else if (v.paused) {
      usuarioPausa.current = false;
      v.play().catch(() => {});
    } else {
      pausar();
    }
  };

  const semanaDesdeX = (el: HTMLElement, clientX: number) => {
    const r = el.getBoundingClientRect();
    return ((clientX - r.left) / r.width) * ESCALA_SEMANAS;
  };
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    arrastrando.current = true;
    pausar();
    irA(semanaDesdeX(e.currentTarget, e.clientX));
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (arrastrando.current) irA(semanaDesdeX(e.currentTarget, e.clientX));
  };
  const onUp = () => {
    arrastrando.current = false;
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const pasos: Record<string, number> = {
      ArrowRight: 0.5,
      ArrowUp: 0.5,
      ArrowLeft: -0.5,
      ArrowDown: -0.5,
      PageUp: 4,
      PageDown: -4,
    };
    if (e.key in pasos) {
      e.preventDefault();
      pausar();
      irA(semana + pasos[e.key]);
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      pausar();
      irA(e.key === 'Home' ? 0 : SEMANA_FIN);
    }
  };
  const onHito = (sem: number) => {
    pausar();
    irA(sem);
  };

  const escalaProps = { semana, onDown, onMove, onUp, onKey, onHito };
  const etapa = etapaDe(semana);

  return (
    <div className="w-full">
      <RevealBlock y={24} blur={8} className="max-w-[1320px] mx-auto px-6 mb-8 md:mb-10">
        <SubLabel>10.5 / La obra convencional, semana a semana</SubLabel>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h4 className="font-display text-2xl md:text-4xl font-normal text-ink tracking-tight max-w-2xl">
            Más de cinco meses de obra en cada sitio.
          </h4>
          <p className="font-sans text-sm text-secondaryTxt max-w-md">
            Un sitio, del páramo intacto a la energización. La escala corre sola; arrástrala o toca un hito para recorrer la obra y ver cómo
            se acumula su huella.
          </p>
        </div>
      </RevealBlock>

      <div className="bg-ink">
        <div
          ref={marcoRef}
          className="relative w-full aspect-[4/3] sm:aspect-video lg:aspect-auto lg:h-[min(max(56.25vw,600px),calc(100vh-128px))] overflow-hidden"
        >
          <video
            ref={videoRef}
            src={cargar ? src : undefined}
            poster={CRONO_VIDEO.poster}
            muted
            playsInline
            preload={cargar ? 'auto' : 'none'}
            aria-label="Obra convencional de una subestación en el páramo, del terreno intacto a la energización"
            className="absolute inset-0 w-full h-full object-cover object-[55%_50%]"
            onPlay={() => setEstado('reproduciendo')}
            onPause={() => {
              if (!videoRef.current?.ended) setEstado('pausa');
            }}
            onEnded={() => {
              setSemana(SEMANA_FIN);
              setEstado('fin');
            }}
            onSeeked={aplicarPendiente}
            onLoadedMetadata={aplicarPendiente}
          />

          {/* Escritorio: todo sobre el video */}
          <div className="hidden lg:block">
            <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-ink/85 via-ink/55 to-transparent px-6 xl:px-10 pt-6 pb-14">
              <div className="flex items-start gap-6">
                <BotonPlay estado={estado} onClick={alternar} className="mt-[37px]" />
                <div className="flex-1 min-w-0">
                  <Escala conHitos {...escalaProps} />
                  <div className="flex items-center justify-between gap-4 mt-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-white/50">Arrastra la escala o toca un hito</span>
                    <LeyendaClima />
                  </div>
                </div>
                <div className="shrink-0 bg-ink/60 backdrop-blur-md border border-white/15 px-4 py-3">
                  <Reloj semana={semana} />
                </div>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/55 to-transparent px-6 xl:px-10 pt-24 pb-6">
              <div className="flex items-end justify-between gap-6 mb-5">
                <TituloEtapa semana={semana} />
                <span className="shrink-0">
                  <span className="technical-chip">Render conceptual · obra convencional</span>
                </span>
              </div>
              <div className="grid grid-cols-7 gap-2.5 xl:gap-3">
                {CONTADORES.map((c, i) => (
                  <Tarjeta key={c.id} c={c} semana={semana} index={i} animar={enableAnimations} />
                ))}
              </div>
            </div>
          </div>

          {/* Celular y tableta: lo esencial sobre el video */}
          <div className="lg:hidden">
            <div className="absolute top-3 left-3">
              <span className="technical-chip">Render conceptual</span>
            </div>
            <div className="absolute top-3 right-3 bg-ink/75 backdrop-blur-sm border border-white/15 px-2.5 py-2">
              <Reloj semana={semana} compacto />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-3 pt-10 pb-3">
              <motion.p
                key={etapa?.id ?? 'fin'}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: MONO_EASE }}
                className="font-sans text-sm text-white"
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-accentYellow mr-2">
                  {etapa ? `${ETAPAS.indexOf(etapa) + 1}/${ETAPAS.length}` : 'Fin'}
                </span>
                {etapa ? etapa.nombre : 'Sitio energizado'}
              </motion.p>
            </div>
          </div>
        </div>

        <div className="lg:hidden px-4 sm:px-6 pt-5 pb-6">
          <div className="flex items-start gap-4">
            <BotonPlay estado={estado} onClick={alternar} className="mt-[2px]" />
            <div className="flex-1 min-w-0">
              <Escala conHitos={false} {...escalaProps} />
            </div>
          </div>
          <div className="mt-3 flex flex-col gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-white/60">
              Escala en meses ·{' '}
              {etapa ? `próximo hito: ${etapa.hito}, semana ${semanas(etapa.fin)}` : `energización en la semana ${semanas(SEMANA_FIN)}`}
            </span>
            <LeyendaClima />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-5">
            {CONTADORES.map((c, i) => (
              <Tarjeta key={c.id} c={c} semana={semana} index={i} animar={enableAnimations} atenuar />
            ))}
          </div>
        </div>
      </div>

      <ul className="sr-only">
        {CONTADORES.map((c) => (
          <li key={c.id}>
            {c.label}: ~{entero(c.total)} {c.unidad} por sitio ({c.detalle}).
          </li>
        ))}
      </ul>

      <p className="max-w-[1320px] mx-auto px-6 font-mono text-[10px] uppercase tracking-wider text-secondaryTxt mt-6 leading-relaxed">
        Cronograma estimado de un sitio con obra convencional (Bodega Palacio): punto medio del rango de 19–28 semanas. Los contadores
        avanzan de forma lineal dentro de las etapas en que ocurre cada actividad y terminan en las cifras por sitio de la tabla. Video:
        render conceptual.
      </p>
    </div>
  );
}
