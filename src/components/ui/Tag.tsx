import React from 'react';

export type BadgeVariant = 'default' | 'accent' | 'purple' | 'success' | 'warning';

interface TagProps {
  className?: string;
  children: React.ReactNode;
}

interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: React.ReactNode;
}

const badgeVariants: Record<BadgeVariant, string> = {
  default:
    'bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600',
  accent:
    'bg-blue-50 text-blue-600 border-blue-400/50 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-400/50',
  purple:
    'bg-purple-50 text-purple-600 border-purple-500/30 dark:bg-purple-900/20 dark:text-purple-400 dark:border-purple-500/30',
  success:
    'bg-green-50 text-green-700 border-green-500/30 dark:bg-green-900/20 dark:text-green-400 dark:border-green-500/30',
  warning:
    'bg-gray-100 text-amber-600 border-gray-300 dark:bg-gray-700 dark:text-yellow-400 dark:border-gray-600',
};

/**
 * Compact monospace tag used for tech stacks, skills, and metadata.
 */
export const Tag: React.FC<TagProps> = ({ className = '', children }) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-xs font-medium px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-700/80 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600 ${className}`}
    >
      {children}
    </span>
  );
};

/**
 * Status/category badge reusing existing blue, purple, green, gray, and amber/yellow tokens.
 */
export const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  className = '',
  children,
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider px-2.5 py-1 rounded-full border ${badgeVariants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
