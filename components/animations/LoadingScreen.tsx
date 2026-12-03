'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsVisible(false);
    }, 1500);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="nexora-loading-screen"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: prefersReducedMotion ? 0.15 : 0.45,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          style={{ zIndex: 9998 }}
          className="fixed inset-0 flex flex-col items-center justify-center bg-nexora-bg select-none pointer-events-auto"
          aria-live="polite"
          aria-label="Chargement de Nexora 3D"
        >
          <div className="relative flex flex-col items-center gap-6 px-6">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : {
                      opacity: 1,
                      y: 0,
                      textShadow: [
                        '0 0 12px rgba(0, 169, 255, 0.35), 0 0 28px rgba(32, 196, 255, 0.2)',
                        '0 0 22px rgba(0, 169, 255, 0.85), 0 0 48px rgba(32, 196, 255, 0.5)',
                        '0 0 12px rgba(0, 169, 255, 0.35), 0 0 28px rgba(32, 196, 255, 0.2)',
                      ],
                    }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      opacity: { duration: 0.4, ease: 'easeOut' },
                      y: { duration: 0.4, ease: 'easeOut' },
                      textShadow: {
                        duration: 1.4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                    }
              }
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.28em] text-nexora-text"
            >
              NEXORA <span className="text-nexora-primary">3D</span>
            </motion.div>

            <div className="relative h-[2px] w-48 sm:w-56 overflow-hidden rounded-full bg-nexora-border">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0.1 : 1.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full bg-gradient-to-r from-[#2564d9] via-[#00a9ff] to-[#20c4ff] shadow-[0_0_12px_rgba(0,169,255,0.8)]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default LoadingScreen;
