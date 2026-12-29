import React from 'react';

export type SectionSurface = 'default' | 'muted';

interface SectionProps {
  id?: string;
  surface?: SectionSurface;
  className?: string;
  containerClassName?: string;
  ariaLabel?: string;
  children: React.ReactNode;
}

const surfaceClasses: Record<SectionSurface, string> = {
  default: 'bg-white dark:bg-gray-900',
  muted:
    'bg-gray-50 dark:bg-gradient-to-br dark:from-gray-900 dark:via-gray-900 dark:to-purple-900/20 border-y border-gray-200/80 dark:border-gray-800',
};

/**
 * Shared layout wrapper enforcing consistent 8px-rhythm padding,
 * max-content width (1152px), and alternating original theme surfaces.
 */
const Section: React.FC<SectionProps> = ({
  id,
  surface = 'default',
  className = '',
  containerClassName = '',
  ariaLabel,
  children,
}) => {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`py-16 sm:py-20 lg:py-24 ${surfaceClasses[surface]} ${className}`}
    >
      <div
        className={`max-w-content mx-auto px-4 sm:px-6 lg:px-8 ${containerClassName}`}
      >
        {children}
      </div>
    </section>
  );
};

export default Section;
