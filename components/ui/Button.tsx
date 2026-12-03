'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  href?: string;
  children: React.ReactNode;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  type?: 'button' | 'submit' | 'reset';
  'aria-label'?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#00A9FF] text-[#071321] border border-[#00A9FF] hover:bg-[#20C4FF] hover:border-[#20C4FF] hover:shadow-[0_0_24px_rgba(0,169,255,0.45)]',
  secondary:
    'bg-transparent text-[#EAF2F8] border border-[#18334B] hover:border-[#00A9FF]/70 hover:bg-[#0E2033]/70 hover:text-white',
  accent:
    'bg-[#B6FF00] text-black border border-[#B6FF00] hover:bg-[#c5ff33] hover:shadow-[0_0_24px_rgba(182,255,0,0.35)]',
  ghost:
    'bg-transparent text-[#EAF2F8] border border-transparent hover:bg-[#0E2033]/70 hover:text-[#20C4FF]',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-xs gap-1.5 rounded-lg',
  md: 'h-11 px-5 text-sm gap-2 rounded-xl',
  lg: 'h-13 px-7 text-base gap-2.5 rounded-xl',
};

const Spinner = () => (
  <svg
    className="h-4 w-4 animate-spin shrink-0"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="3"
    />
    <path
      className="opacity-90"
      fill="currentColor"
      d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z"
    />
  </svg>
);

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  href,
  children,
  className = '',
  onClick,
  type = 'button',
  'aria-label': ariaLabel,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const classes = [
    'inline-flex items-center justify-center font-display font-semibold tracking-tight',
    'transition-colors duration-200 select-none whitespace-nowrap',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A9FF]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#071321]',
    variantClasses[variant],
    sizeClasses[size],
    isDisabled ? 'opacity-50 pointer-events-none cursor-not-allowed' : 'cursor-pointer',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const motionProps = isDisabled
    ? {}
    : {
        whileHover: { scale: 1.025 },
        whileTap: { scale: 0.97 },
        transition: { type: 'spring' as const, stiffness: 420, damping: 26 },
      };

  const content = (
    <>
      {loading && <Spinner />}
      <span>{children}</span>
    </>
  );

  if (href && !isDisabled) {
    return (
      <motion.div className="inline-flex" {...motionProps}>
        <Link
          href={href}
          className={classes}
          onClick={onClick as React.MouseEventHandler<HTMLAnchorElement> | undefined}
          aria-label={ariaLabel}
        >
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      aria-label={ariaLabel}
      onClick={onClick as React.MouseEventHandler<HTMLButtonElement> | undefined}
      className={classes}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
