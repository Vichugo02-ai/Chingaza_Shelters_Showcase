import { useEffect, useState } from 'react';
import { X, Play, Pause, ChevronRight } from 'lucide-react';
import { TechnicalImage } from './TechnicalImage';

export interface WalkthroughModalData {
  title: string;
  tag: string;
  steps: {
    stepCode: string;
    heading: string;
    detail: string;
    src: string;
  }[];
}

interface WalkthroughModalProps {
  data: WalkthroughModalData | null;
  onClose: () => void;
}

export function WalkthroughModal({ data, onClose }: WalkthroughModalProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    setStepIdx(0);
    setPlaying(true);
  }, [data]);

  useEffect(() => {
    if (!data) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [data, onClose]);

  useEffect(() => {
    if (!data || !playing) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % data.steps.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [data, playing]);

  if (!data) return null;
  const activeStep = data.steps[stepIdx] || data.steps[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={data.title}
      className="fixed inset-0 z-50 bg-ink/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[1040px] bg-ink text-white border border-white/15 overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-accentYellow" />
            <span className="font-mono text-xs uppercase tracking-widest text-accentYellow">
              {data.tag}
            </span>
            <span className="font-display text-base text-white hidden sm:inline">
              · {data.title}
            </span>
          </div>
          <button
            type="button"
            aria-label="Cerrar recorrido"
            onClick={onClose}
            className="w-9 h-9 bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative w-full aspect-[16/9] bg-black overflow-hidden">
          <TechnicalImage
            src={activeStep.src}
            alt={activeStep.heading}
            className="w-full h-full object-cover transition-transform duration-700"
          />
          <div className="absolute top-4 left-4">
            <span className="technical-chip">SIMULACIÓN 3D · {activeStep.stepCode}</span>
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/80 to-transparent p-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-xl">
              <h4 className="font-display text-xl md:text-2xl text-white">
                {activeStep.heading}
              </h4>
              <p className="font-sans text-xs md:text-sm text-white/80 mt-1 leading-relaxed">
                {activeStep.detail}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="px-4 py-2 bg-accentYellow text-ink font-mono text-xs font-bold uppercase flex items-center gap-2 hover:bg-yellow-300 transition-colors cursor-pointer"
              >
                {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{playing ? 'Pausar' : 'Reproducir'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStepIdx((prev) => (prev + 1) % data.steps.length);
                }}
                className="px-3 py-2 border border-white/25 text-white font-mono text-xs uppercase flex items-center gap-1 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Step selector strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 bg-charcoalCard">
          {data.steps.map((step, i) => {
            const active = i === stepIdx;
            return (
              <button
                key={step.stepCode}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStepIdx(i);
                }}
                className={`p-4 text-left transition-colors cursor-pointer ${
                  active ? 'bg-white/10' : 'hover:bg-white/5'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wider ${
                      active ? 'text-accentYellow font-bold' : 'text-white/50'
                    }`}
                  >
                    {step.stepCode}
                  </span>
                  {active && <span className="w-1.5 h-1.5 bg-accentYellow" />}
                </div>
                <p className="font-display text-sm text-white font-medium">{step.heading}</p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
