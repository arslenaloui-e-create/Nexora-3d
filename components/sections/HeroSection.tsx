'use client';

import { lazy, Suspense } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Hero3DPlaceholder } from './Hero3DScene';
import { MagneticButton } from '@/components/animations/MagneticButton';

const Hero3DScene = lazy(() => import('./Hero3DScene'));

const HERO_TITLE = "De l'idée au composant réel.";
const TITLE_WORDS = HERO_TITLE.split(' ');

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const titleContainerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: prefersReducedMotion ? 0 : 0.08,
        staggerChildren: prefersReducedMotion ? 0 : 0.08,
      },
    },
  };

  const wordVariants: Variants = {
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
            duration: 0.55,
            ease: [0.16, 1, 0.3, 1],
          },
    },
  };

  const handleScrollDown = () => {
    window.scrollBy({
      top: window.innerHeight,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      aria-label="Présentation Nexora 3D"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-20 lg:pt-20 lg:pb-16"
    >
      {/* Subtle radial gradient glow from top-right corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-[520px] w-[520px] rounded-full opacity-[0.1] blur-3xl sm:h-[680px] sm:w-[680px]"
        style={{
          background:
            'radial-gradient(circle at center, rgba(0, 169, 255, 0.75) 0%, rgba(32, 196, 255, 0.2) 40%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-12">
          {/* Left side */}
          <div className="w-full lg:w-1/2">
            <motion.span
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
              }
              className="mb-4 inline-block font-body text-xs font-medium uppercase tracking-[0.22em] text-nexora-muted"
            >
              01 — HERO
            </motion.span>

            <motion.h1
              aria-label={HERO_TITLE}
              variants={titleContainerVariants}
              initial="hidden"
              animate="visible"
              className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-nexora-text sm:text-5xl lg:text-6xl xl:text-[4rem]"
            >
              {TITLE_WORDS.map((word, index) => (
                <span
                  key={`${word}-${index}`}
                  aria-hidden="true"
                  className="inline-block overflow-hidden align-bottom"
                >
                  <motion.span className="inline-block" variants={wordVariants}>
                    {word}
                  </motion.span>
                  {index < TITLE_WORDS.length - 1 ? '\u00A0' : null}
                </span>
              ))}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      delay: 0.58,
                      duration: 0.55,
                      ease: [0.16, 1, 0.3, 1],
                    }
              }
              className="mt-6 max-w-xl text-base leading-relaxed text-nexora-muted sm:text-lg"
            >
              Nexora 3D conçoit vos pièces mécaniques en CAO, les prépare pour la
              fabrication et les imprime en 3D, à Tunis. Vous suivez chaque étape
              depuis votre espace client.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      delay: 0.78,
                      duration: 0.5,
                      ease: [0.16, 1, 0.3, 1],
                    }
              }
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton>
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#00A9FF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,169,255,0.28)] transition-all duration-200 hover:bg-[#20C4FF] hover:shadow-[0_0_32px_rgba(0,169,255,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A9FF] sm:text-base"
                >
                  <span>Demander un devis</span>
                  <ArrowRight size={17} />
                </Link>
              </MagneticButton>

              <MagneticButton strength={0.2}>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center rounded-xl border border-nexora-border bg-nexora-card/50 px-6 py-3.5 text-sm font-semibold text-nexora-text transition-all duration-200 hover:border-[#00A9FF]/60 hover:bg-[#00A9FF]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A9FF] sm:text-base"
                >
                  Voir les réalisations
                </Link>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right side — 3D Scene */}
          <motion.div
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    delay: 0.3,
                    duration: 0.7,
                    ease: [0.16, 1, 0.3, 1],
                  }
            }
            className="h-[280px] w-full sm:h-[360px] lg:h-[520px] lg:w-1/2"
          >
            <Suspense fallback={<Hero3DPlaceholder />}>
              <Hero3DScene />
            </Suspense>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator at bottom center */}
      <motion.button
        type="button"
        onClick={handleScrollDown}
        aria-label="Défiler vers le bas"
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={prefersReducedMotion ? { duration: 0 } : { delay: 1.0, duration: 0.5 }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-nexora-muted transition-colors hover:text-[#00A9FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A9FF] rounded-lg px-2 py-1"
      >
        <span className="text-[11px] font-medium uppercase tracking-[0.22em]">
          Scroll
        </span>
        <motion.span
          aria-hidden="true"
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <ChevronDown size={18} />
        </motion.span>
      </motion.button>
    </section>
  );
}
