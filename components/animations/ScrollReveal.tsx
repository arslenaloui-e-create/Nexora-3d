'use client';

import { useRef, type ReactNode } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from 'framer-motion';

export type ScrollRevealDirection = 'up' | 'down' | 'left' | 'right';

export interface ScrollRevealProps {
  direction?: ScrollRevealDirection;
  delay?: number;
  duration?: number;
  once?: boolean;
  className?: string;
  children: ReactNode;
}

const DIRECTION_OFFSETS: Record<ScrollRevealDirection, { x: number; y: number }> = {
  up: { x: 0, y: 32 },
  down: { x: 0, y: -32 },
  left: { x: 32, y: 0 },
  right: { x: -32, y: 0 },
};

export function ScrollReveal({
  direction = 'up',
  delay = 0,
  duration = 0.6,
  once = true,
  className,
  children,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();

  const offset = DIRECTION_OFFSETS[direction];

  const variants: Variants = {
    hidden: {
      opacity: prefersReducedMotion ? 1 : 0,
      x: prefersReducedMotion ? 0 : offset.x,
      y: prefersReducedMotion ? 0 : offset.y,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : {
            duration,
            delay,
            ease: [0.22, 1, 0.36, 1],
          },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView || prefersReducedMotion ? 'visible' : 'hidden'}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default ScrollReveal;
