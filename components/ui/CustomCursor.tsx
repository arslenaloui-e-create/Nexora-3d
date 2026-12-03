'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type CursorVariant = 'default' | 'pointer' | 'view' | 'explore' | 'hidden';

const INTERACTIVE_SELECTOR = [
  '[data-cursor]',
  'a',
  'button',
  '[role="button"]',
  'input[type="button"]',
  'input[type="submit"]',
  'input[type="reset"]',
  'select',
  'summary',
  'label[for]',
].join(', ');

const RING_SPRING = { stiffness: 320, damping: 28, mass: 0.5 } as const;
const DOT_SPRING = { stiffness: 900, damping: 40, mass: 0.2 } as const;
const STATE_TRANSITION = { type: 'spring', stiffness: 420, damping: 30, mass: 0.4 } as const;

function resolveCursorVariant(target: EventTarget | null): CursorVariant {
  if (!(target instanceof Element)) return 'default';

  const matched = target.closest(INTERACTIVE_SELECTOR);
  if (!matched) return 'default';

  const attr = matched.getAttribute('data-cursor');
  if (attr !== null) {
    switch (attr) {
      case 'pointer':
      case 'view':
      case 'explore':
      case 'hidden':
      case 'default':
        return attr;
      default:
        return 'default';
    }
  }

  return 'pointer';
}

export function CustomCursor() {
  const [isEnabled, setIsEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, RING_SPRING);
  const ringY = useSpring(cursorY, RING_SPRING);
  const dotX = useSpring(cursorX, DOT_SPRING);
  const dotY = useSpring(cursorY, DOT_SPRING);

  useEffect(() => {
    const coarseQuery = window.matchMedia('(pointer: coarse)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncAvailability = () => {
      setIsEnabled(!coarseQuery.matches && !reducedMotionQuery.matches);
    };

    syncAvailability();
    coarseQuery.addEventListener('change', syncAvailability);
    reducedMotionQuery.addEventListener('change', syncAvailability);

    return () => {
      coarseQuery.removeEventListener('change', syncAvailability);
      reducedMotionQuery.removeEventListener('change', syncAvailability);
    };
  }, []);

  useEffect(() => {
    if (!isEnabled) {
      document.body.classList.remove('custom-cursor-active');
      return;
    }

    document.body.classList.add('custom-cursor-active');
    return () => {
      document.body.classList.remove('custom-cursor-active');
    };
  }, [isEnabled]);

  useEffect(() => {
    if (!isEnabled) return;

    const handleMouseMove = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);

      setIsVisible((prev) => (prev ? prev : true));

      const nextVariant = resolveCursorVariant(event.target);
      setVariant((prev) => (prev === nextVariant ? prev : nextVariant));
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('blur', handleMouseLeave);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('blur', handleMouseLeave);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isEnabled, cursorX, cursorY]);

  if (!isEnabled) return null;

  const isCursorHidden = !isVisible || variant === 'hidden';
  const label = variant === 'view' ? 'VIEW' : variant === 'explore' ? 'EXPLORE' : null;

  const ringScale = isCursorHidden
    ? 0
    : variant === 'view' || variant === 'explore'
      ? 2
      : variant === 'pointer'
        ? 1.5
        : 1;

  const dotScale =
    isCursorHidden || variant === 'view' || variant === 'explore'
      ? 0
      : variant === 'pointer'
        ? 0.5
        : 1;

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 40,
          height: 40,
          marginLeft: -20,
          marginTop: -20,
          borderRadius: '9999px',
          border: '1.5px solid rgba(0, 169, 255, 0.5)',
          backgroundColor: label ? 'rgba(0, 169, 255, 0.08)' : 'transparent',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
          zIndex: 9999,
          willChange: 'transform',
          x: ringX,
          y: ringY,
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: ringScale,
          opacity: isCursorHidden ? 0 : 1,
        }}
        transition={STATE_TRANSITION}
      >
        {label ? (
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.1em',
              lineHeight: 1,
              color: '#00A9FF',
              whiteSpace: 'nowrap',
              userSelect: 'none',
              transform: 'scale(0.5)',
            }}
          >
            {label}
          </span>
        ) : null}
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          marginLeft: -4,
          marginTop: -4,
          borderRadius: '9999px',
          backgroundColor: '#00A9FF',
          pointerEvents: 'none',
          zIndex: 9999,
          willChange: 'transform',
          x: dotX,
          y: dotY,
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: dotScale,
          opacity: isCursorHidden || label ? 0 : 1,
        }}
        transition={STATE_TRANSITION}
      />
    </>
  );
}

export default CustomCursor;
