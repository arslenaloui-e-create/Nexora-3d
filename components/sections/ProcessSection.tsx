'use client';

import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Idée',
    description:
      'Vous partagez votre besoin, un croquis, des cotes ou un fichier existant. Nous cadrons les contraintes techniques et le délai.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Modélisation CAO paramétrique, étude des liaisons mécaniques et préparation des géométries pour la fabrication.',
  },
  {
    number: '03',
    title: 'Validation',
    description:
      'Revue du modèle 3D, ajustements de tolérances et validation du devis directement depuis votre espace client.',
  },
  {
    number: '04',
    title: 'Réalisation',
    description:
      'Impression 3D avec le matériau adapté, post-traitement, contrôle dimensionnel et livraison des pièces ou fichiers.',
  },
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  const lineFill = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-heading"
      className="relative py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
          }
          className="max-w-2xl"
        >
          <span className="mb-3 inline-block font-body text-xs font-medium uppercase tracking-[0.22em] text-nexora-primary">
            05 — NOTRE PROCESSUS
          </span>
          <h2
            id="process-heading"
            className="font-display text-3xl font-bold tracking-tight text-nexora-text sm:text-4xl lg:text-5xl"
          >
            Quatre étapes maîtrisées
          </h2>
          <p className="mt-4 text-base leading-relaxed text-nexora-muted sm:text-lg">
            Une méthode structurée et transparente pour passer du concept brut au
            composant validé sans friction.
          </p>
        </motion.div>

        {/* Horizontal Timeline (Desktop) / Vertical Connected Timeline (Mobile) */}
        <div className="relative mt-14">
          {/* Desktop Connecting Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 right-[12.5%] left-[12.5%] hidden h-[2px] bg-nexora-border lg:block"
          >
            <motion.div
              className="h-full w-full origin-left bg-gradient-to-r from-[#00A9FF] via-[#20C4FF] to-[#B6FF00] shadow-[0_0_12px_rgba(0,169,255,0.6)]"
              style={{
                scaleX: prefersReducedMotion ? 1 : lineFill,
              }}
            />
          </div>

          {/* Mobile Vertical Connecting Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 bottom-7 left-7 w-[2px] bg-nexora-border lg:hidden"
          >
            <motion.div
              className="h-full w-full origin-top bg-gradient-to-b from-[#00A9FF] via-[#20C4FF] to-[#B6FF00]"
              style={{
                scaleY: prefersReducedMotion ? 1 : lineFill,
              }}
            />
          </div>

          <ol className="relative grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6">
            {PROCESS_STEPS.map((step, index) => (
              <motion.li
                key={step.number}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.55,
                        delay: index * 0.14,
                        ease: [0.16, 1, 0.3, 1],
                      }
                }
                className="relative flex items-start gap-5 pl-0 lg:flex-col lg:items-center lg:gap-6 lg:text-center"
              >
                {/* Node */}
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-[#00A9FF]/70 bg-nexora-bg font-display text-sm font-bold tracking-wider text-nexora-primary shadow-[0_0_24px_rgba(0,169,255,0.22)]">
                  <span>{step.number}</span>
                  <span
                    aria-hidden="true"
                    className="absolute -inset-1 rounded-full border border-[#00A9FF]/20"
                  />
                </div>

                {/* Step Card */}
                <div className="w-full flex-1 rounded-2xl border border-nexora-border bg-nexora-card p-6 transition-colors duration-300 hover:border-nexora-primary/55">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-nexora-primary">
                    Étape {step.number}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-nexora-text">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-nexora-muted">
                    {step.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default ProcessSection;
