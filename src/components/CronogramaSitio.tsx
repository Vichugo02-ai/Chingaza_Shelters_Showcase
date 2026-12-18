import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { motion } from 'motion/react';
import { Hourglass, Pause, Play, RotateCcw } from 'lucide-react';
import { SEMANAS_POR_MES, interpolar, type Contador, type Cronograma, type Etapa } from '../data/cronogramas';
import { MONO_EASE, useMotionCapabilities } from '../hooks/useMotionConfig';
import { RevealBlock } from './motion/RevealBlock';
import { SubLabel } from './ComparativaParts';

// Video a todo el ancho que recorre un sitio del páramo intacto a la energización, con escala
// de tiempo, reloj y contadores de huella. Sirve para la obra convencional (10.5) y el shelter (10.6).

type Estado = 'pausa' | 'reproduciendo' | 'fin';

const unDecimal = (v: number) => v.toLocaleString('es-CO', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const corto = (v: number) => v.toLocaleString('es-CO', { maximumFractionDigits: 1 });
const entero = (v: number) => Math.round(v).toLocaleString('es-CO');
const mesesDe = (sem: number) => sem / SEMANAS_POR_MES;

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
  datos: Cronograma;
  semana: number;
  conHitos: boolean;
  onDown: (e: PointerEvent<HTMLDivElement>) => void;
  onMove: (e: PointerEvent<HTMLDivElement>) => void;
  onUp: () => void;
  onKey: (e: KeyboardEvent<HTMLDivElement>) => void;
  onHito: (sem: number) => void;
}

function Escala({ datos, semana, conHitos, onDown, onMove, onUp, onKey, onHito }: EscalaProps) {
  const total = datos.mesesEscala * SEMANAS_POR_MES;
  const pct = (sem: number) => (sem / total) * 100;
  const pctMes = (m: number) => (m / datos.mesesEscala) * 100;
  const ultima = datos.marcasMeses.length - 1;
  return (
    <div className="relative select-none">
      {conHitos && (
        <div className="relative h-10 mb-0.5">
          {datos.etapas.map((e, i) => {
            const alcanzado = semana >= e.fin - 0.01;
            const p = pct(e.fin);
            const desplazar = p < 8 ? '-12px' : p > 92 ? 'calc(-100% + 12px)' : '-50%';
            return (
              <div key={e.id} className="absolute bottom-0" style={{ left: `${p}%`, height: i % 2 === 0 ? 40 : 22 }}>
                <button
                  type="button"
                  onClick={() => onHito(e.fin)}
                  title={`${e.nombre} · semana ${corto(e.fin)}`}
                  className={`absolute top-0 left-0 font-mono text-[10px] uppercase tracking-wider whitespace-nowrap leading-none cursor-pointer transition-colors ${
                    alcanzado ? 'text-accentYellow' : 'text-white/55 hover:text-white'
                  }`}
                  style={{ transform: `translateX(${desplazar})` }}
                >
                  {e.hito}
                </button>
                <span className={`absolute left-0 top-[14px] bottom-0 w-px transition-colors ${alcanzado ? 'bg-accentYellow/70' : 'bg-white/25'}`} />
              </div>
            );
          })}
        </div>
      )}

      <div
        role="slider"
        tabIndex={0}
        aria-label="Escala de tiempo de la obra, en semanas"
        aria-valuemin={0}
        aria-valuemax={datos.semanaFin}
        aria-valuenow={Math.round(semana * 10) / 10}
        aria-valuetext={`Semana ${corto(semana)}, mes ${unDecimal(mesesDe(semana))}`}
        className="relative py-3 cursor-pointer touch-none outline-none focus-visible:ring-2 focus-visible:ring-accentYellow"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={onKey}
      >
        <div className="relative h-2 bg-white/15">
          {datos.franjaHasta !== undefined && (
            <div
              className="absolute inset-y-0 border-x border-accentYellow/60"
              style={{
                left: `${pct(datos.semanaFin)}%`,
                width: `${pct(datos.franjaHasta) - pct(datos.semanaFin)}%`,
                backgroundImage: RAYADO,
              }}
            />
          )}
          <div className="absolute inset-y-0 left-0 bg-accentYellow" style={{ width: `${pct(semana)}%` }} />
          {datos.etapas.map((e) => (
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
          {datos.marcasMeses.map((m) => (
            <span key={m} className="absolute top-0 w-px h-2 bg-white/35" style={{ left: `${pctMes(m)}%` }} />
          ))}
        </div>
      </div>

      <div className="relative h-4 -mt-2">
        {datos.marcasMeses.map((m, i) => (
          <span
            key={m}
            className={`absolute top-0 font-mono text-[10px] uppercase tracking-wider text-white/60 whitespace-nowrap ${
              i === 0 ? '' : i === ultima ? '-translate-x-full' : '-translate-x-1/2'
            }`}
            style={{ left: `${pctMes(m)}%` }}
          >
            {conHitos ? `Mes ${corto(m)}` : corto(m)}
          </span>
        ))}
      </div>
    </div>
  );
}

function Reloj({ datos, semana, compacto = false }: { datos: Cronograma; semana: number; compacto?: boolean }) {
  const meses = mesesDe(semana);
  const max = datos.mesesEscala;
  const S = compacto ? 40 : 64;
  const R = compacto ? 16 : 26;
  const W = compacto ? 3 : 4;
  const C = 2 * Math.PI * R;
  const c = S / 2;
  const franja =
    datos.franjaHasta !== undefined ? { ini: mesesDe(datos.semanaFin) / max, fin: mesesDe(datos.franjaHasta) / max } : null;
  return (
    <div className="flex items-center gap-3">
      <div className="relative shrink-0" style={{ width: S, height: S }}>
        <svg viewBox={`0 0 ${S} ${S}`} className="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle cx={c} cy={c} r={R} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={W} />
          {franja && (
            <circle
              cx={c}
              cy={c}
              r={R}
              fill="none"
              stroke="rgba(255,194,14,0.4)"
              strokeWidth={W}
              strokeDasharray={`${(franja.fin - franja.ini) * C} ${C}`}
              strokeDashoffset={-franja.ini * C}
            />
          )}
          <circle cx={c} cy={c} r={R} fill="none" stroke="#FFC20E" strokeWidth={W} strokeDasharray={`${Math.min(1, meses / max) * C} ${C}`} />
          {datos.marcasMeses
            .filter((m) => m < max)
            .map((m) => {
              const a = (m / max) * 2 * Math.PI;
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
          <span className={`${compacto ? 'text-[10px]' : 'text-xs'} text-white/55`}> / {corto(max)}</span>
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
  acento,
  semana,
  index,
  animar,
  atenuar = false,
}: {
  c: Contador;
  acento: string;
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
          <Icon className="w-3.5 h-3.5" style={{ color: acento }} strokeWidth={1.8} />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-white/85 leading-tight">{c.label}</span>
      </div>
      <div className="mt-2 flex items-baseline gap-1 text-white">
        <span className="font-mono text-xl xl:text-2xl font-semibold tabular-nums">{entero(valor)}</span>
        {c.unidad && <span className="font-mono text-xs text-white/70">{c.unidad}</span>}
      </div>
      <div className="mt-2 h-1 bg-white/15">
        <div className="h-full" style={{ width: `${c.total > 0 ? (valor / c.total) * 100 : 0}%`, background: acento }} />
      </div>
      <div className="mt-1.5 font-sans text-[10px] leading-snug text-white/55">
        {c.total > 0 && `de ~${entero(c.total)}${c.unidad ? ` ${c.unidad}` : ''} · `}
        {c.detalle}
      </div>
    </motion.div>
  );
}

function etapaDe(datos: Cronograma, sem: number): Etapa | null {
  if (sem >= datos.semanaFin - 0.01) return null;
  return datos.etapas.find((e) => sem < e.fin) ?? datos.etapas[datos.etapas.length - 1];
}

function TituloEtapa({ datos, semana }: { datos: Cronograma; semana: number }) {
  const etapa = etapaDe(datos, semana);
  const n = etapa ? datos.etapas.indexOf(etapa) + 1 : datos.etapas.length;
  const IconoFin = datos.fin.icono;
  return (
    <motion.div
      key={etapa?.id ?? 'fin'}
      initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.45, ease: MONO_EASE }}
    >
      <span className="font-mono text-[11px] uppercase tracking-widest text-accentYellow">
        {etapa
          ? `Etapa ${n} de ${datos.etapas.length} · semanas ${corto(etapa.ini)}–${corto(etapa.fin)}`
          : `Semana ${corto(datos.semanaFin)} · obra terminada`}
      </span>
      <h5 className="font-display text-3xl xl:text-5xl font-normal text-white tracking-tight mt-1">{etapa ? etapa.nombre : datos.fin.titulo}</h5>
      {!etapa && (
        <p className="flex items-center gap-2 font-sans text-sm text-white/75 mt-2">
          <IconoFin className="w-4 h-4 text-accentYellow shrink-0" strokeWidth={1.8} />
          {datos.fin.nota}
        </p>
      )}
    </motion.div>
  );
}

function Leyenda({ datos }: { datos: Cronograma }) {
  const Icono = datos.leyenda.icono;
  return (
    <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-white/60">
      {datos.franjaHasta !== undefined ? (
        <span className="w-6 h-2.5 border border-accentYellow/60 shrink-0" style={{ backgroundImage: RAYADO }} />
      ) : (
        Icono && <Icono className="w-3.5 h-3.5 shrink-0" style={{ color: datos.acento }} strokeWidth={1.8} />
      )}
      {datos.leyenda.texto}
    </span>
  );
}

export function CronogramaSitio({ datos }: { datos: Cronograma }) {
  const { enableAnimations } = useMotionCapabilities();
  const marcoRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [semana, setSemana] = useState(0);
  const [estado, setEstado] = useState<Estado>('pausa');
  const [cargar, setCargar] = useState(false);
  const [enVista, setEnVista] = useState(false);
  const [movil, setMovil] = useState(false);
  const usuarioPausa = useRef(false);
  const arrastrando = useRef(false);
  const pendiente = useRef<number | null>(null);
  const estadoRef = useRef<Estado>('pausa');
  estadoRef.current = estado;

  const escalaSemanas = datos.mesesEscala * SEMANAS_POR_MES;
  const duracion = datos.videoNudos[datos.videoNudos.length - 1][0];
  const limitar = (v: number) => Math.min(datos.semanaFin, Math.max(0, v));
  const semanaDeVideo = (seg: number) => interpolar(datos.videoNudos, seg);
  const videoDeSemana = (sem: number) =>
    interpolar(
      datos.videoNudos.map(([s, w]) => [w, s] as [number, number]),
      sem,
    );

  // Video liviano en celular. La ruta sale siempre de los datos actuales, aunque cambie MEDIA_BASE.
  useEffect(() => {
    setMovil(window.matchMedia('(max-width: 767px)').matches);
  }, []);
  const src = movil ? datos.video.movil : datos.video.desktop;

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
  }, [enVista, cargar, enableAnimations, src]);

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
    const t = Math.min(videoDeSemana(s), (v.duration || duracion) - 0.05);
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
    return ((clientX - r.left) / r.width) * escalaSemanas;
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
    const paso = datos.semanaFin / 40;
    const pasos: Record<string, number> = {
      ArrowRight: paso,
      ArrowUp: paso,
      ArrowLeft: -paso,
      ArrowDown: -paso,
      PageUp: paso * 8,
      PageDown: -paso * 8,
    };
    if (e.key in pasos) {
      e.preventDefault();
      pausar();
      irA(semana + pasos[e.key]);
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      pausar();
      irA(e.key === 'Home' ? 0 : datos.semanaFin);
    }
  };
  const onHito = (sem: number) => {
    pausar();
    irA(sem);
  };

  const escalaProps = { datos, semana, onDown, onMove, onUp, onKey, onHito };
  const etapa = etapaDe(datos, semana);

  return (
    <div className="w-full">
      <RevealBlock y={24} blur={8} className="max-w-[1320px] mx-auto px-6 mb-8 md:mb-10">
        <SubLabel>{datos.rotulo}</SubLabel>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h4 className="font-display text-2xl md:text-4xl font-normal text-ink tracking-tight max-w-2xl">{datos.titulo}</h4>
          <p className="font-sans text-sm text-secondaryTxt max-w-md">{datos.texto}</p>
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
            poster={datos.video.poster}
            muted
            playsInline
            preload={cargar ? 'auto' : 'none'}
            aria-label={datos.videoAria}
            className="absolute inset-0 w-full h-full object-cover object-[55%_50%]"
            onPlay={() => setEstado('reproduciendo')}
            onPause={() => {
              if (!videoRef.current?.ended) setEstado('pausa');
            }}
            onEnded={() => {
              setSemana(datos.semanaFin);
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
                    <span className="hidden xl:inline font-mono text-[10px] uppercase tracking-wider text-white/50">
                      Arrastra la escala o toca un hito
                    </span>
                    <Leyenda datos={datos} />
                  </div>
                </div>
                <div className="shrink-0 bg-ink/60 backdrop-blur-md border border-white/15 px-4 py-3">
                  <Reloj datos={datos} semana={semana} />
                </div>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/55 to-transparent px-6 xl:px-10 pt-24 pb-6">
              <div className="flex items-end justify-between gap-6 mb-5">
                <TituloEtapa datos={datos} semana={semana} />
                <span className="shrink-0">
                  <span className="technical-chip">{datos.chip}</span>
                </span>
              </div>
              <div className="grid grid-cols-7 gap-2.5 xl:gap-3">
                {datos.contadores.map((c, i) => (
                  <Tarjeta key={c.id} c={c} acento={datos.acento} semana={semana} index={i} animar={enableAnimations} />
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
              <Reloj datos={datos} semana={semana} compacto />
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
                  {etapa ? `${datos.etapas.indexOf(etapa) + 1}/${datos.etapas.length}` : 'Fin'}
                </span>
                {etapa ? etapa.nombre : datos.fin.titulo}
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
              {etapa
                ? `próximo hito: ${etapa.hito}, semana ${corto(etapa.fin)}`
                : `energización en la semana ${corto(datos.semanaFin)}`}
            </span>
            <Leyenda datos={datos} />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-5">
            {datos.contadores.map((c, i) => (
              <Tarjeta key={c.id} c={c} acento={datos.acento} semana={semana} index={i} animar={enableAnimations} atenuar />
            ))}
          </div>
        </div>
      </div>

      <ul className="sr-only">
        {datos.contadores.map((c) => (
          <li key={c.id}>
            {c.label}: ~{entero(c.total)} {c.unidad} por sitio ({c.detalle}).
          </li>
        ))}
      </ul>

      <p className="max-w-[1320px] mx-auto px-6 font-mono text-[10px] uppercase tracking-wider text-secondaryTxt mt-6 leading-relaxed">
        {datos.nota}
      </p>
    </div>
  );
}
