'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface ServiceItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  icon: ReactNode;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'mechanical-design',
    code: 'SRV-01',
    title: 'Conception mécanique',
    subtitle: 'Mechanical Design',
    description:
      'Étude cinématique, dimensionnement fonctionnel et conception d’ensembles mécaniques robustes prêts pour l’industrialisation.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7" aria-hidden="true">
        <circle cx="16" cy="16" r="5" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M16 4v3M16 25v3M4 16h3M25 16h3M7.5 7.5l2.2 2.2M22.3 22.3l2.2 2.2M24.5 7.5l-2.2 2.2M9.7 22.3l-2.2 2.2"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="16" cy="16" r="10.5" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.25" strokeDasharray="3 3" />
      </svg>
    ),
  },
  {
    id: 'cad-modeling',
    code: 'SRV-02',
    title: 'CAO & Modélisation 3D',
    subtitle: 'CAD & 3D Modeling',
    description:
      'Modélisation paramétrique sous SolidWorks, assemblages complexes, mise en plan technique et export multi-formats (STEP, STL, OBJ).',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7" aria-hidden="true">
        <path
          d="M16 4L27 10.5v11L16 28 5 21.5v-11L16 4Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M5 10.5L16 17l11-6.5M16 17v11"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'reverse-engineering',
    code: 'SRV-03',
    title: 'Rétroconception',
    subtitle: 'Reverse Engineering',
    description:
      'Relevé dimensionnel et reconstruction CAO fidèle de pièces existantes, cassées ou obsolètes pour réparation ou réédition.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7" aria-hidden="true">
        <path
          d="M6 12V7h5M26 12V7h-5M6 20v5h5M26 20v5h-5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="10.5" y="10.5" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 16h16" stroke="#B6FF00" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'prototyping',
    code: 'SRV-04',
    title: 'Prototypage',
    subtitle: 'Prototyping',
    description:
      'Validation rapide de forme, d’ergonomie et d’assemblage par itérations courtes avant de lancer une outillage ou une série.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7" aria-hidden="true">
        <path
          d="M6 22l10 5 10-5M6 16l10 5 10-5M16 5l10 5-10 5-10-5 10-5Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: '3d-printing',
    code: 'SRV-05',
    title: 'Impression 3D',
    subtitle: '3D Printing',
    description:
      'Fabrication additive FDM haute précision en PLA, PETG, ABS ou TPU technique avec contrôle dimensionnel et finitions soignées.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7" aria-hidden="true">
        <path
          d="M9 5h14M16 5v6l-3 4h6l-3-4"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 15v3M8 22h16M10 26h12"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <rect x="5" y="18" width="22" height="9" rx="2" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.25" />
      </svg>
    ),
  },
  {
    id: 'robotics',
    code: 'SRV-06',
    title: 'Robotique & Systèmes techniques',
    subtitle: 'Robotics',
    description:
      'Conception de châssis, effecteurs, pinces préhenseuses et intégration mécanique sur mesure pour drones et systèmes automatisés.',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7" aria-hidden="true">
        <rect x="9" y="10" width="14" height="11" rx="3" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M16 6v4M12 21v5M20 21v5M5 14h4M23 14h4"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <circle cx="13" cy="15.5" r="1.25" fill="#00A9FF" />
        <circle cx="19" cy="15.5" r="1.25" fill="#00A9FF" />
      </svg>
    ),
  },
];

export function ServicesSection() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.08,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: {
      opacity: prefersReducedMotion ? 1 : 0,
      y: prefersReducedMotion ? 0 : 28,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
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
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="mb-3 inline-block font-body text-xs font-medium uppercase tracking-[0.22em] text-nexora-primary">
              03 — SERVICES
            </span>
            <h2
              id="services-heading"
              className="font-display text-3xl font-bold tracking-tight text-nexora-text sm:text-4xl lg:text-5xl"
            >
              Expertises techniques de bout en bout
            </h2>
            <p className="mt-4 text-base leading-relaxed text-nexora-muted sm:text-lg">
              Du fichier CAO paramétrique à la pièce physique contrôlée, nos six pôles
              couvrent l&apos;ensemble de votre cycle de développement matériel.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-nexora-border bg-nexora-card px-5 py-3 text-sm font-semibold text-nexora-text transition-all duration-200 hover:border-nexora-primary/60 hover:text-nexora-primary md:self-auto"
          >
            <span>Détail des prestations</span>
            <ArrowRight size={16} />
          </Link>
        </motion.div>

        {/* 3x2 Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service) => (
            <motion.article
              key={service.id}
              variants={cardVariants}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.02, y: -3 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-nexora-card border border-nexora-border p-6 sm:p-7 transition-all duration-300 hover:border-nexora-primary/70 hover:shadow-[0_0_32px_rgba(0,169,255,0.18)]"
            >
              {/* Subtle top-right hover glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-36 w-36 rounded-full bg-[#00A9FF]/0 blur-2xl transition-all duration-300 group-hover:bg-[#00A9FF]/15"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-nexora-border bg-nexora-bg text-nexora-primary transition-colors duration-300 group-hover:border-nexora-primary/50 group-hover:text-nexora-secondary">
                    {service.icon}
                  </div>
                  <span className="font-mono text-[11px] tracking-widest text-nexora-muted/80">
                    {service.code}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-nexora-text transition-colors group-hover:text-nexora-primary">
                  {service.title}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-nexora-muted/80">
                  {service.subtitle}
                </p>

                <p className="mt-3.5 text-sm leading-relaxed text-nexora-muted">
                  {service.description}
                </p>
              </div>

              <div className="relative z-10 mt-6 flex items-center justify-between border-t border-nexora-border/80 pt-4 text-xs font-semibold text-nexora-muted transition-colors group-hover:text-nexora-primary">
                <Link href="/quote" className="inline-flex items-center gap-1.5">
                  <span>Demander une étude</span>
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default ServicesSection;
