'use client';

import { useRef } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from 'framer-motion';

export type TextRevealTag = 'h1' | 'h2' | 'h3' | 'p' | 'span';
export type TextRevealSplitBy = 'word' | 'letter';

export interface TextRevealProps {
  text: string;
  as?: TextRevealTag;
  splitBy?: TextRevealSplitBy;
  stagger?: number;
  className?: string;
}

const MOTION_TAGS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
} as const;

export function TextReveal({
  text,
  as = 'p',
  splitBy = 'word',
  stagger = 0.04,
  className,
}: TextRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();

  const MotionTag = MOTION_TAGS[as];
  const words = text.split(' ');

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : stagger,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      y: prefersReducedMotion ? 0 : '100%',
      opacity: prefersReducedMotion ? 1 : 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : {
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          },
    },
  };

  return (
    <MotionTag
      ref={ref as never}
      aria-label={text}
      initial="hidden"
      animate={isInView || prefersReducedMotion ? 'visible' : 'hidden'}
      variants={containerVariants}
      className={className}
    >
      {words.map((word, wordIndex) => (
        <span
          key={`${word}-${wordIndex}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom"
        >
          {splitBy === 'word' ? (
            <motion.span className="inline-block" variants={itemVariants}>
              {word}
            </motion.span>
          ) : (
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((char, charIndex) => (
                <motion.span
                  key={`${char}-${charIndex}`}
                  className="inline-block"
                  variants={itemVariants}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          )}
          {wordIndex < words.length - 1 ? '\u00A0' : null}
        </span>
      ))}
    </MotionTag>
  );
}

export default TextReveal;
