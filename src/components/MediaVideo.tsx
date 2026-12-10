import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface MediaVideoProps {
  src: string;
  poster: string;
  ariaLabel: string;
  className?: string;
  buttonPositionClass?: string;
}

// El video solo se descarga cuando está por aparecer en pantalla, y se pausa cuando sale de ella.
export function MediaVideo({
  src,
  poster,
  ariaLabel,
  className = 'w-full h-full object-cover',
  buttonPositionClass = 'bottom-3 right-3',
}: MediaVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [inView, setInView] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      setShouldLoad(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setShouldLoad(true);
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;
    if (inView) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [inView, shouldLoad]);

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
        src={shouldLoad ? src : undefined}
        poster={poster}
        aria-label={ariaLabel}
        autoPlay
        muted={isMuted}
        loop
        playsInline
        preload="none"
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
