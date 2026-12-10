import React from 'react';

const BADGE_VARIANTS = {
  default: 'bg-surface-container-high text-on-surface-variant border border-outline-variant',
  violet: 'bg-primary-container/60 text-on-primary-container border border-brand-violet/30',
  success: 'bg-success/15 text-success border border-success/30',
  warning: 'bg-warning/15 text-warning border border-warning/30',
  error: 'bg-error/15 text-error border border-error/30',
};

export function Badge({ children, variant = 'default', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium tabular-nums ${BADGE_VARIANTS[variant] || BADGE_VARIANTS.default} ${className}`}
    >
      {children}
    </span>
  );
}
