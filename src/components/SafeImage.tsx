import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  eager?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  fallbackTitle,
  fallbackSubtitle,
  eager = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#065F46] via-[#0F766E] to-[#0F172A] p-6 text-center text-white"
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
          <ImageIcon className="h-5 w-5 text-[#F59E0B]" aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <p className="text-sm font-semibold tracking-tight text-white">
            {fallbackTitle}
          </p>
        )}
        {fallbackSubtitle && (
          <p className="mt-1 text-xs text-emerald-100/80">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
