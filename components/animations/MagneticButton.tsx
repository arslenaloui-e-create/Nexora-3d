'use client';

import { useRef, type MouseEvent, type ReactNode } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

export interface MagneticButtonProps {
  strength?: number;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}

const SPRING_CONFIG = {
  stiffness: 300,
  damping: 20,
  mass: 0.5,
};

export function MagneticButton({
  strength = 0.3,
  disabled = false,
  className,
  children,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, SPRING_CONFIG);
  const springY = useSpring(y, SPRING_CONFIG);

  const isInactive = disabled || Boolean(prefersReducedMotion);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (isInactive || !ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    x.set((event.clientX - centerX) * strength);
    y.set((event.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={isInactive ? undefined : { x: springX, y: springY }}
      className={className ? `inline-block ${className}` : 'inline-block'}
    >
      {children}
    </motion.div>
  );
}

export default MagneticButton;
