'use client';

import React, { useRef, useState } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

export interface CardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: React.ReactNode;
  tilt?: boolean;
  maxTilt?: number;
  className?: string;
}

export function Card({
  children,
  tilt = false,
  maxTilt = 7,
  className = '',
  style,
  onMouseMove,
  onMouseLeave,
  ...rest
}: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    onMouseMove?.(event);
    if (!tilt || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 2 * maxTilt;
    const rotateX = (0.5 - y) * 2 * maxTilt;

    setRotation({ rotateX, rotateY });
  };

  const handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>) => {
    onMouseLeave?.(event);
    if (!tilt) return;
    setRotation({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={
        tilt
          ? {
              rotateX: rotation.rotateX,
              rotateY: rotation.rotateY,
            }
          : undefined
      }
      transition={{ type: 'spring', stiffness: 260, damping: 22, mass: 0.6 }}
      style={{
        transformPerspective: tilt ? 1000 : undefined,
        transformStyle: tilt ? 'preserve-3d' : undefined,
        ...style,
      }}
      className={[
        'relative rounded-2xl border border-[#18334B] bg-[#0E2033]/70 backdrop-blur-xl',
        'shadow-[0_4px_24px_rgba(0,0,0,0.3)] transition-colors duration-200',
        'hover:border-[#00A9FF]/40',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
