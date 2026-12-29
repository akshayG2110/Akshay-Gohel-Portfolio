import React from 'react';

interface CardProps {
  as?: 'div' | 'article' | 'li';
  interactive?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * Reusable surface card reusing original light/dark gray surfaces,
 * subtle borders, and consistent radius/shadow tokens.
 */
const Card: React.FC<CardProps> = ({
  as: Component = 'div',
  interactive = false,
  className = '',
  children,
}) => {
  return (
    <Component
      className={`rounded-card bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-card dark:shadow-card-dark transition-all duration-200 ${
        interactive
          ? 'hover:shadow-card-hover hover:-translate-y-1 hover:border-blue-400/50 dark:hover:border-blue-400/50'
          : ''
      } ${className}`}
    >
      {children}
    </Component>
  );
};

export default Card;
