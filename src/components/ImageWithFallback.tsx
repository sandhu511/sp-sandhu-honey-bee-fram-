import React, { useState } from 'react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3EFE4] via-[#EAE2CE] to-[#E2D6B8] text-[#1F3A2B] p-6 text-center ${className}`}
      >
        <svg
          className="w-10 h-10 mb-3 text-[#D99B26]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z" />
          <path d="M12 7L16.33 9.5V14.5L12 17L7.67 14.5V9.5L12 7Z" />
        </svg>
        <span className="font-serif text-base font-semibold text-[#1F3A2B]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
