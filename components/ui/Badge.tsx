import React from 'react';

export type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'accent';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-[#00A9FF]/15 text-[#20C4FF] border-[#00A9FF]/35',
  success: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/35',
  warning: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
  danger: 'bg-red-500/15 text-red-400 border-red-500/35',
  accent: 'bg-[#B6FF00]/15 text-[#B6FF00] border-[#B6FF00]/40',
};

export function Badge({
  variant = 'default',
  children,
  className = '',
  ...rest
}: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5',
        'text-xs font-medium tracking-wide whitespace-nowrap',
        variantClasses[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </span>
  );
}
