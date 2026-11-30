import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  ariaHidden?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  ariaHidden = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (ariaHidden) {
      return (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-light-surface-container-highest via-light-secondary-container to-light-inverse-primary opacity-75 pointer-events-none"
        />
      );
    }

    return (
      <div className="w-full h-full min-h-[180px] bg-gradient-to-br from-light-surface-container-highest via-light-secondary-container to-light-surface-container flex flex-col items-center justify-center p-gutter-md text-center">
        <svg className="w-10 h-10 text-light-secondary mb-2" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2" fill="#FFFFFF" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="8.5" cy="9.5" r="1.5" fill="#1D4ED8" />
          <path d="M4 17L9.5 12L13.5 15.5L16.5 13L20 17" stroke="#0037B0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="font-label text-label-sm text-light-on-secondary-container">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      aria-hidden={ariaHidden || undefined}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
