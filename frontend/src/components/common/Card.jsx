import React from 'react';

const CARD_VARIANTS = {
  default: 'bg-surface-container border border-outline-variant',
  low: 'bg-surface-container-low border border-outline-variant',
  interactive:
    'bg-surface-container border border-outline-variant hover:border-brand-violet/50 hover:bg-surface-container-high transition-all duration-150 ease-out',
};

export function Card({
  children,
  variant = 'default',
  className = '',
  ...props
}) {
  return (
    <div
      className={`rounded-md p-5 ${CARD_VARIANTS[variant] || CARD_VARIANTS.default} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
