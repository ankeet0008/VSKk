import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-surface-container text-on-surface-muted border border-hairline p-4 text-center ${className}`}
      >
        <svg
          className="w-8 h-8 mb-2 text-accent"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          aria-hidden="true"
        >
          <path d="M12 3L3 9l9 6 9-6-9-6z" />
          <path d="M5 12.5V18a9 3 0 0 0 14 0v-5.5" />
        </svg>
        <span className="font-label text-label-sm uppercase tracking-widest">
          {fallbackLabel || 'Vivekananda Shikya Kendra'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
