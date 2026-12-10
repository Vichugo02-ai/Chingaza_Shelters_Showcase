import { useState } from 'react';
import { CircleCheck, CircleX } from 'lucide-react';
import { COMPARATIVA_IMG as IMG, GROUPS, KPIS, PROS_CONS } from '../data/comparativaData';
import { useMotionCapabilities } from '../hooks/useMotionConfig';
import { RevealBlock } from './motion/RevealBlock';
import { Fact, HuellaPlanta, KpiBar, Photo, SubLabel } from './ComparativaParts';
import { ComparadorObra } from './ComparadorObra';

export function ComparativaSection() {
  const { enableAnimations } = useMotionCapabilities();
  const [scope, setScope] = useState<0 | 1>(0);

  return (
    <section className="w-full bg-white border-b border-borderLine py-24 md:py-32" id="comparativa">
      <RevealBlock y={24} blur={8} className="max-w-[1320px] mx-auto px-6 text-center mb-14 md:mb-20">
        <span className="font-mono text-xs font-semibold tracking-widest text-secondaryTxt uppercase block">
          10 / COMPARATIVA
        </span>
        <h3 className="font-display text-3xl md:text-5xl font-normal text-ink tracking-tight mt-2 mb-4">
          Dos formas de construir. Dos huellas.
        </h3>
        <p className="font-sans text-secondaryTxt text-sm md:text-base max-w-2xl mx-auto">
          Obra convencional en mampostería frente al shelter prefabricado: lo que cada alternativa deja en el páramo, por sitio y en los 19 sitios.
        </p>
      </RevealBlock>

      <ComparadorObra />

      <div className="max-w-[1320px] mx-auto px-6 space-y-20 md:space-y-28">
        {/* 10.1 En obra */}
        <RevealBlock y={24} blur={8}>
          <SubLabel>10.1 / Así se construye cada sitio</SubLabel>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <article className="border border-borderLine bg-white">
              <header className="flex items-center justify-between px-4 py-3 border-b border-borderLine">
                <span className="font-mono text-[11px] tracking-widest uppercase font-semibold text-ink">Obra convencional</span>
                <span className="font-mono text-[10px] uppercase text-secondaryTxt">Mampostería en el sitio</span>
              </header>
              <Photo
                src={IMG.logisticaConvencional}
                alt="Vista aérea de la logística de una obra convencional en el páramo, con planta de concreto, acopios y mixer"
                caption="Planta de concreto, acopios y frentes de obra dentro del páramo."
                className="aspect-[16/9]"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-borderLine">
                <Photo
                  src={IMG.obraConvencional}
                  alt="Obra convencional en construcción con columnas, vigas y muros de ladrillo"
                  className="aspect-[16/10] sm:aspect-auto sm:min-h-[200px]"
                />
                <ul className="p-5 space-y-3">
                  <Fact strong="19–28 semanas" text="de obra en cada sitio" />
                  <Fact strong="~29 m³ de concreto" text="en 5 vaciados" />
                  <Fact strong="8–10 personas" text="subiendo a diario durante meses" />
                </ul>
              </div>
            </article>

            <article className="border border-ink bg-white">
              <header className="flex items-center justify-between px-4 py-3 border-b border-ink bg-ink">
                <span className="font-mono text-[11px] tracking-widest uppercase font-semibold text-white">Shelter prefabricado</span>
                <span className="font-mono text-[10px] uppercase text-accentYellow">Armado y probado en planta</span>
              </header>
              <Photo
                src={IMG.convoy}
                alt="Convoy con el shelter en cama baja, la plataforma con escaleras y la grúa todo terreno por la vía del páramo"
                caption="Dos camas bajas y una grúa todo terreno llegan al sitio."
                className="aspect-[16/9]"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-ink">
                <Photo
                  src={IMG.izaje}
                  alt="Izaje del shelter con grúa sobre la estructura de pedestales"
                  className="aspect-[16/10] sm:aspect-auto sm:min-h-[200px]"
                />
                <ul className="p-5 space-y-3">
                  <Fact strong="5–7 semanas" text="de obra en cada sitio" accent />
                  <Fact strong="2–3 días" text="de transporte, izaje y montaje" accent />
                  <Fact strong="FAT en planta" text="con testigo de la EAAB; en el sitio, solo el SAT" accent />
                </ul>
              </div>
            </article>
          </div>
        </RevealBlock>

        {/* 10.2 Cifras de los 19 sitios */}
        <RevealBlock y={24} blur={8}>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16 items-start">
            <div>
              <SubLabel>10.2 / Los 19 sitios en cifras</SubLabel>
              <h4 className="font-display text-2xl md:text-4xl font-normal text-ink tracking-tight">
                Menos tiempo, menos gente y menos maquinaria dentro del parque.
              </h4>
              <p className="font-sans text-sm text-secondaryTxt mt-4 max-w-md">
                Cada barra compara el total de los 19 sitios. La gris es la obra convencional y la amarilla, el shelter.
              </p>
              <div className="flex items-center gap-5 mt-6">
                <span className="flex items-center gap-2 font-mono text-[11px] uppercase text-secondaryTxt">
                  <span className="w-4 h-2.5 bg-secondaryTxt/70" /> Convencional
                </span>
                <span className="flex items-center gap-2 font-mono text-[11px] uppercase text-ink">
                  <span className="w-4 h-2.5 bg-accentYellow" /> Shelter
                </span>
              </div>
            </div>
            <div className="border-t border-borderLine">
              {KPIS.map((kpi, i) => (
                <KpiBar key={kpi.label} kpi={kpi} index={i} animate={enableAnimations} />
              ))}
            </div>
          </div>
        </RevealBlock>

        {/* 10.3 Huella en el sitio */}
        <RevealBlock y={24} blur={8}>
          <SubLabel>10.3 / La huella en el páramo</SubLabel>
          <h4 className="font-display text-2xl md:text-4xl font-normal text-ink tracking-tight mb-8 max-w-3xl">
            Una losa en toda la huella, o solo ocho pedestales.
          </h4>
          <HuellaPlanta />
        </RevealBlock>

        {/* 10.4 Tabla comparativa */}
        <RevealBlock y={24} blur={8}>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
            <div>
              <SubLabel>10.4 / Tabla comparativa</SubLabel>
              <h4 className="font-display text-2xl md:text-4xl font-normal text-ink tracking-tight">
                Lo que deja cada construcción.
              </h4>
            </div>
            <div className="inline-flex border border-ink self-start md:self-auto" role="group" aria-label="Escala de la comparación">
              {['Por sitio', '19 sitios'].map((label, i) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={scope === i}
                  onClick={() => setScope(i as 0 | 1)}
                  className={`font-mono text-[11px] uppercase tracking-wider px-4 py-2 transition-colors ${
                    scope === i ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-surfaceLow'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="border border-borderLine">
            <div className="hidden md:grid grid-cols-[minmax(240px,1.1fr)_1fr_1fr] bg-surfaceLow border-b border-borderLine">
              <span className="font-mono text-[11px] uppercase tracking-widest text-secondaryTxt px-5 py-3">Concepto</span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-secondaryTxt px-5 py-3 border-l border-borderLine">
                Convencional
              </span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-ink font-semibold px-5 py-3 border-l border-borderLine bg-accentYellow/25">
                Shelter
              </span>
            </div>
            {GROUPS.map((group) => (
              <div key={group.title}>
                <div className="px-5 py-2.5 bg-ink">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-white">{group.title}</span>
                </div>
                {group.rows.map((row) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={row.label}
                      className="grid grid-cols-2 md:grid-cols-[minmax(240px,1.1fr)_1fr_1fr] border-b border-borderLine last:border-b-0"
                    >
                      <div className="col-span-2 md:col-span-1 flex items-center gap-3 px-5 pt-4 pb-2 md:py-4">
                        <span className="w-8 h-8 shrink-0 border border-borderLine flex items-center justify-center">
                          <Icon className="w-4 h-4 text-ink" strokeWidth={1.6} />
                        </span>
                        <span className="font-sans text-sm text-ink font-medium">{row.label}</span>
                      </div>
                      <div className="px-5 pb-4 md:py-4 md:border-l border-borderLine">
                        <span className="md:hidden font-mono text-[10px] uppercase text-secondaryTxt block mb-1">Convencional</span>
                        <span className="font-sans text-sm text-secondaryTxt">{row.conv[scope]}</span>
                      </div>
                      <div className="px-5 pb-4 md:py-4 border-l border-borderLine bg-accentYellow/10">
                        <span className="md:hidden font-mono text-[10px] uppercase text-ink block mb-1">Shelter</span>
                        <span className="font-sans text-sm text-ink font-medium">{row.shel[scope]}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </RevealBlock>

        {/* 10.5 Ventajas y desventajas */}
        <RevealBlock y={24} blur={8}>
          <SubLabel>10.5 / Ventajas y desventajas</SubLabel>
          <h4 className="font-display text-2xl md:text-4xl font-normal text-ink tracking-tight max-w-3xl">
            Cada alternativa tiene lo suyo.
          </h4>
          <p className="font-sans text-sm text-secondaryTxt mt-4 mb-8 max-w-3xl">
            El shelter gana en plazo, pruebas, impacto y ruido. La obra convencional gana en acceso, porque no necesita cama baja ni grúa, y en que su diseño ya está aprobado.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {PROS_CONS.map((alt) => (
              <article
                key={alt.id}
                className={`border ${alt.id === 'shelter' ? 'border-ink' : 'border-borderLine'} bg-white`}
              >
                <header
                  className={`px-5 py-3 border-b ${alt.id === 'shelter' ? 'bg-ink border-ink' : 'bg-surfaceLow border-borderLine'}`}
                >
                  <span
                    className={`font-mono text-[11px] uppercase tracking-widest font-semibold ${
                      alt.id === 'shelter' ? 'text-white' : 'text-ink'
                    }`}
                  >
                    {alt.title}
                  </span>
                </header>
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <ul className="p-5 space-y-3 md:border-r border-borderLine">
                    <li className="font-mono text-[10px] uppercase tracking-widest text-secondaryTxt">Ventajas</li>
                    {alt.pros.map((t) => (
                      <li key={t} className="flex gap-2.5">
                        <CircleCheck className="w-4 h-4 mt-0.5 shrink-0 text-[#2E7D4F]" strokeWidth={1.8} />
                        <span className="font-sans text-xs leading-relaxed text-ink">{t}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="p-5 space-y-3 border-t md:border-t-0 border-borderLine">
                    <li className="font-mono text-[10px] uppercase tracking-widest text-secondaryTxt">Desventajas</li>
                    {alt.cons.map((t) => (
                      <li key={t} className="flex gap-2.5">
                        <CircleX className="w-4 h-4 mt-0.5 shrink-0 text-[#B4442F]" strokeWidth={1.8} />
                        <span className="font-sans text-xs leading-relaxed text-ink">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-secondaryTxt mt-8 max-w-4xl leading-relaxed">
            Estimaciones de orden de magnitud por sitio, con base en la subestación Bodega Palacio, y su total para 19 sitios. El plazo de ~7 años de la obra convencional está confirmado por el proyecto.
          </p>
        </RevealBlock>
      </div>
    </section>
  );
}
