'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Compass, Cpu, Layers, MapPin } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Compass,
    label: 'CAO Paramétrique',
    detail: 'SolidWorks · STEP · Plans cotés',
  },
  {
    icon: Layers,
    label: 'Impression 3D',
    detail: 'PLA · PETG · ABS · TPU technique',
  },
  {
    icon: Cpu,
    label: 'Robotique & Systèmes',
    detail: 'Cinématique · Mécatronique',
  },
] as const;

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column — Narrative */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
            }
            className="lg:col-span-6"
          >
            <div className="mb-4 inline-flex items-center gap-2.5">
              <span className="font-body text-xs font-medium uppercase tracking-[0.22em] text-nexora-primary">
                02 — NOTRE UNIVERS
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-nexora-border bg-nexora-card px-2.5 py-0.5 text-[11px] font-medium text-nexora-muted">
                <MapPin size={11} className="text-nexora-primary" />
                Tunis
              </span>
            </div>

            <h2
              id="about-heading"
              className="font-display text-3xl font-bold tracking-tight text-nexora-text sm:text-4xl lg:text-5xl"
            >
              Un studio d&apos;ingénierie entre{' '}
              <span className="bg-gradient-to-r from-[#00A9FF] to-[#20C4FF] bg-clip-text text-transparent">
                design CAO
              </span>{' '}
              et fabrication réelle.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-nexora-muted sm:text-lg">
              Basé à Tunis, <strong className="font-semibold text-nexora-text">Nexora 3D</strong>{' '}
              accompagne entreprises, porteurs de projets et équipes R&amp;D de
              l&apos;esquisse initiale jusqu&apos;à la pièce fonctionnelle. Nous unissons
              conception mécanique, modélisation CAO de précision, impression 3D et
              systèmes robotiques.
            </p>

            <p className="mt-4 text-base leading-relaxed text-nexora-muted">
              Chaque géométrie est pensée pour la fabricabilité, la tenue mécanique et
              l&apos;intégration réelle des composants — avec un suivi transparent à
              chaque jalon depuis votre espace client.
            </p>

            {/* Capability Pills */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-xl border border-nexora-border bg-nexora-card/90 p-3.5 transition-colors hover:border-nexora-primary/45"
                  >
                    <Icon size={18} className="text-nexora-primary" aria-hidden="true" />
                    <p className="mt-2 font-display text-sm font-semibold text-nexora-text">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-xs text-nexora-muted">{item.detail}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl border border-nexora-border bg-nexora-card px-5 py-3 text-sm font-semibold text-nexora-text transition-all duration-200 hover:border-nexora-primary/60 hover:text-nexora-primary"
              >
                <span>Découvrir le studio</span>
                <ArrowUpRight size={16} />
              </Link>
              <Link
                href="/quote"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-nexora-primary transition-colors hover:text-nexora-secondary"
              >
                <span>Lancer un projet</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </motion.div>

          {/* Right Column — Stylized CAD & Engineering Blueprint Visual */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, x: 28, scale: 0.97 }
            }
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }
            }
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#18334B] bg-[#0E2033] p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
              {/* Background Blueprint Grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(0,169,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,169,255,0.18) 1px, transparent 1px)',
                  backgroundSize: '32px 32px',
                }}
              />

              {/* Ambient Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#00A9FF]/15 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-[#B6FF00]/10 blur-3xl"
              />

              {/* Top CAD HUD Bar */}
              <div className="relative z-10 flex items-center justify-between border-b border-[#18334B] pb-4 text-xs text-[#8A9BB0]">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#B6FF00]" />
                  <span className="font-mono tracking-wider text-[#EAF2F8]">
                    NX-STUDIO // TUNIS
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#20C4FF]">
                  TOL. ±0.10 MM
                </span>
              </div>

              {/* Central Technical Isometric Wireframe SVG */}
              <div className="relative z-10 my-6 flex items-center justify-center py-4">
                <svg
                  viewBox="0 0 380 280"
                  className="h-auto w-full max-w-[380px]"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="nexoraWire" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00A9FF" />
                      <stop offset="100%" stopColor="#20C4FF" />
                    </linearGradient>
                    <radialGradient id="nexoraCore" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#00A9FF" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#00A9FF" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Soft Core Halo */}
                  <circle cx="190" cy="140" r="105" fill="url(#nexoraCore)" />

                  {/* Reference Axes */}
                  <line
                    x1="28"
                    y1="140"
                    x2="352"
                    y2="140"
                    stroke="#18334B"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="190"
                    y1="20"
                    x2="190"
                    y2="260"
                    stroke="#18334B"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />

                  {/* Outer Orbit Ring */}
                  <motion.circle
                    cx="190"
                    cy="140"
                    r="102"
                    fill="none"
                    stroke="#18334B"
                    strokeWidth="1.25"
                    strokeDasharray="6 6"
                    animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                    transition={
                      prefersReducedMotion
                        ? undefined
                        : { duration: 36, repeat: Infinity, ease: 'linear' }
                    }
                    style={{ transformOrigin: '190px 140px' }}
                  />

                  {/* Isometric Mechanical Housing Wireframe */}
                  <g stroke="url(#nexoraWire)" strokeWidth="1.75" fill="none">
                    {/* Outer Hexagonal Chassis */}
                    <polygon
                      points="190,46 272,93 272,187 190,234 108,187 108,93"
                      fill="#071321"
                      fillOpacity="0.65"
                    />
                    {/* Inner Concentric Hex */}
                    <polygon
                      points="190,74 247,107 247,173 190,206 133,173 133,107"
                      strokeOpacity="0.7"
                    />
                    {/* Structural Ribs */}
                    <line x1="190" y1="46" x2="190" y2="108" />
                    <line x1="272" y1="93" x2="218" y2="124" />
                    <line x1="272" y1="187" x2="218" y2="156" />
                    <line x1="190" y1="234" x2="190" y2="172" />
                    <line x1="108" y1="187" x2="162" y2="156" />
                    <line x1="108" y1="93" x2="162" y2="124" />
                    {/* Central Rotor Bearing */}
                    <circle cx="190" cy="140" r="32" fill="#0E2033" />
                    <circle cx="190" cy="140" r="16" stroke="#B6FF00" strokeWidth="1.75" />
                  </g>

                  {/* Node Markers */}
                  <circle cx="190" cy="46" r="3.5" fill="#20C4FF" />
                  <circle cx="272" cy="93" r="3.5" fill="#20C4FF" />
                  <circle cx="272" cy="187" r="3.5" fill="#20C4FF" />
                  <circle cx="190" cy="234" r="3.5" fill="#20C4FF" />
                  <circle cx="108" cy="187" r="3.5" fill="#20C4FF" />
                  <circle cx="108" cy="93" r="3.5" fill="#20C4FF" />
                  <circle cx="190" cy="140" r="4" fill="#B6FF00" />

                  {/* Dimension Callouts */}
                  <g fill="#8A9BB0" fontSize="10" fontFamily="monospace">
                    <text x="284" y="92" fill="#20C4FF">
                      R 52.0
                    </text>
                    <text x="284" y="192">
                      Z-AXIS 120°
                    </text>
                    <text x="42" y="132">
                      AXIS X
                    </text>
                  </g>
                </svg>
              </div>

              {/* Bottom Cartouche Specs */}
              <div className="relative z-10 grid grid-cols-3 divide-x divide-[#18334B] rounded-xl border border-[#18334B] bg-[#071321]/85 text-center">
                <div className="px-3 py-3">
                  <span className="block text-[10px] uppercase tracking-[0.14em] text-[#8A9BB0]">
                    Formats
                  </span>
                  <strong className="mt-0.5 block font-display text-xs sm:text-sm text-[#EAF2F8]">
                    STEP · STL
                  </strong>
                </div>
                <div className="px-3 py-3">
                  <span className="block text-[10px] uppercase tracking-[0.14em] text-[#8A9BB0]">
                    Procédés
                  </span>
                  <strong className="mt-0.5 block font-display text-xs sm:text-sm text-[#00A9FF]">
                    CAO · FDM
                  </strong>
                </div>
                <div className="px-3 py-3">
                  <span className="block text-[10px] uppercase tracking-[0.14em] text-[#8A9BB0]">
                    Suivi
                  </span>
                  <strong className="mt-0.5 block font-display text-xs sm:text-sm text-[#B6FF00]">
                    100% En ligne
                  </strong>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
