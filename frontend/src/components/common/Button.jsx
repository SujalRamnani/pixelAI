import React from 'react';

const VARIANTS = {
  primary:
    'bg-gradient-to-r from-brand-violet to-brand-indigo text-on-primary hover:shadow-[0_0_24px_rgba(139,92,246,0.25)] hover:brightness-110',
  secondary:
    'bg-surface-container-high text-on-surface border border-outline-variant hover:border-outline hover:bg-surface-container',
  ghost:
    'bg-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high',
  danger:
    'bg-error/15 text-error border border-error/30 hover:bg-error/25',
};

const SIZES = {
  sm: 'h-8 px-3 text-[13px] rounded-sm gap-1.5',
  md: 'h-10 px-4 text-sm rounded-[8px] gap-2',
  lg: 'h-11 px-5 text-[15px] rounded-[8px] gap-2',
  icon: 'h-9 w-9 p-0 rounded-[8px] justify-center',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center font-medium transition-all duration-150 ease-out cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
