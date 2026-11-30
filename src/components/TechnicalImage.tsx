import { useState } from 'react';
import { Layers } from 'lucide-react';

interface TechnicalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function TechnicalImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}: TechnicalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-tenue via-surfaceLow to-borderLine/60 flex flex-col items-center justify-center p-6 text-center text-secondaryTxt"
      >
        <Layers className="w-7 h-7 mb-2 text-ink/60" strokeWidth={1.5} />
        <span className="font-mono text-[11px] uppercase tracking-wider text-ink font-medium">
          {fallbackLabel || 'RENDER ARQUITECTÓNICO'}
        </span>
        <span className="font-sans text-xs text-secondaryTxt mt-1 max-w-xs">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
