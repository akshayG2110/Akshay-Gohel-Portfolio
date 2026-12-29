import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  showRule?: boolean;
  className?: string;
}

/**
 * Shared section heading: small mono eyebrow + Space Grotesk H2
 * + optional accent rule and description line.
 */
const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  showRule = false,
  className = '',
}) => {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.35 }}
      className={`mb-10 sm:mb-12 ${
        isCenter ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'
      } ${className}`}
    >
      <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400 mb-3">
        {eyebrow}
      </p>
      <h2 className="text-display-lg font-display font-bold text-gray-900 dark:text-white">
        {title}
      </h2>
      {showRule && (
        <div
          aria-hidden="true"
          className={`mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 ${
            isCenter ? 'mx-auto' : ''
          }`}
        />
      )}
      {description && (
        <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeading;
