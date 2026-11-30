import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { RenderAsset } from '../data/chingazaData';
import { TechnicalImage } from './TechnicalImage';

interface RenderLightboxModalProps {
  items: RenderAsset[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function RenderLightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: RenderLightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const current = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-[70] bg-ink/92 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[1160px] bg-white border border-borderLine overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="px-5 py-3.5 border-b border-borderLine flex items-center justify-between gap-4 bg-white">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-2 h-2 bg-accentYellow shrink-0" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink truncate">
              {current.fig} · {current.title}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono text-[11px] text-secondaryTxt tabular-nums mr-2">
              {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              aria-label="Render anterior"
              onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
              className="w-9 h-9 border border-borderLine flex items-center justify-center text-ink hover:bg-tenue transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Siguiente render"
              onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
              className="w-9 h-9 border border-borderLine flex items-center justify-center text-ink hover:bg-tenue transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Cerrar visor"
              onClick={onClose}
              className="w-9 h-9 bg-ink text-white flex items-center justify-center hover:bg-black transition-colors cursor-pointer ml-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Image viewport */}
        <div className="relative flex-1 bg-tenue overflow-hidden flex items-center justify-center min-h-[300px] max-h-[65vh]">
          <TechnicalImage
            src={current.src}
            alt={current.alt}
            className="w-full h-full object-contain max-h-[65vh] bg-ink"
          />
          <div className="absolute top-4 right-4">
            <span className="technical-chip">RENDER CONCEPTUAL</span>
          </div>
        </div>

        {/* Technical footer */}
        <div className="p-5 bg-surfaceLow border-t border-borderLine flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg text-ink font-medium">{current.subtitle}</p>
            {current.notes && (
              <p className="font-sans text-xs text-secondaryTxt mt-1 max-w-3xl leading-relaxed">
                {current.notes}
              </p>
            )}
          </div>
          <span className="font-mono text-[11px] text-secondaryTxt uppercase shrink-0">
            SEM INGENIERÍA · PNN CHINGAZA
          </span>
        </div>
      </div>
    </div>
  );
}
