import { useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface MediaVideoProps {
  src: string;
  poster: string;
  ariaLabel: string;
  className?: string;
  buttonPositionClass?: string;
}

export function MediaVideo({
  src,
  poster,
  ariaLabel,
  className = 'w-full h-full object-cover',
  buttonPositionClass = 'bottom-3 right-3',
}: MediaVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (!nextMuted) {
        videoRef.current.play().catch(() => {});
      }
    }
  };

  return (
    <div className="relative w-full h-full bg-ink overflow-hidden">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={ariaLabel}
        autoPlay
        muted={isMuted}
        loop
        playsInline
        preload="metadata"
        className={className}
      />

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          toggleSound();
        }}
        aria-label={isMuted ? `Activar sonido: ${ariaLabel}` : `Silenciar: ${ariaLabel}`}
        aria-pressed={!isMuted}
        className={`absolute ${buttonPositionClass} z-20 inline-flex items-center gap-1.5 px-3 py-1.5 bg-ink/80 backdrop-blur-sm text-white border border-white/25 font-mono text-[10px] uppercase tracking-wider hover:bg-accentYellow hover:text-ink hover:border-ink transition-colors cursor-pointer whitespace-nowrap`}
      >
        {isMuted ? (
          <>
            <VolumeX className="w-3.5 h-3.5 shrink-0" />
            <span>Sonido</span>
          </>
        ) : (
          <>
            <Volume2 className="w-3.5 h-3.5 shrink-0" />
            <span>Silenciar</span>
          </>
        )}
      </button>
    </div>
  );
}
