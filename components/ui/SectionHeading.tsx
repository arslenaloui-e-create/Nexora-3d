'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export interface SectionHeadingProps {
  number?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  number = '01',
  title,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const alignmentClasses =
    align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div
      ref={ref}
      className={['relative flex flex-col gap-3', alignmentClasses, className]
        .filter(Boolean)
        .join(' ')}
    >
      {number && (
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 0.14, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl sm:text-6xl font-bold tracking-tighter text-[#00A9FF] select-none leading-none"
          aria-hidden="true"
        >
          {number}
        </motion.span>
      )}

      <div className="overflow-hidden">
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#EAF2F8]"
        >
          {title}
        </motion.h2>
      </div>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl text-base sm:text-lg text-[#8A9BB0] leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
