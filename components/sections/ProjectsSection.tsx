'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Eye } from 'lucide-react';
import type { PortfolioEntry } from '@/lib/portfolio';
import { Card } from '@/components/ui/Card';

export interface ProjectsSectionProps {
  items: PortfolioEntry[];
  total: number;
}

function ProjectThumbnail({ src, alt }: { src?: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#071321] text-xs font-medium text-[#8A9BB0]">
        Aperçu indisponible
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="h-full w-full object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-105"
    />
  );
}

export function ProjectsSection({ items, total }: ProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const categories = useMemo(
    () => Array.from(new Set(items.map((item) => item.category.trim()).filter(Boolean))),
    [items],
  );

  const filteredItems = useMemo(() => {
    const list =
      activeCategory === 'ALL'
        ? items
        : items.filter((item) => item.category.trim() === activeCategory);
    return list.slice(0, 6);
  }, [items, activeCategory]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
          }
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="mb-3 inline-block font-body text-xs font-medium uppercase tracking-[0.22em] text-nexora-primary">
              04 — RÉALISATIONS
            </span>
            <h2
              id="projects-heading"
              className="font-display text-3xl font-bold tracking-tight text-nexora-text sm:text-4xl lg:text-5xl"
            >
              Projets &amp; réalisations du studio
            </h2>
            <p className="mt-4 text-base leading-relaxed text-nexora-muted sm:text-lg">
              Pièces mécaniques, drones, outillages robotiques et modèles navals conçus
              sous SolidWorks et fabriqués sur mesure.
            </p>
          </div>

          <Link
            href="/portfolio"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-nexora-border bg-nexora-card px-5 py-3 text-sm font-semibold text-nexora-text transition-all duration-200 hover:border-nexora-primary/60 hover:text-nexora-primary md:self-auto"
          >
            <span>Voir tous les projets ({total})</span>
            <ArrowRight size={16} />
          </Link>
        </motion.div>

        {/* Category Filter Chips */}
        {categories.length > 0 && (
          <div
            role="group"
            aria-label="Filtrer les réalisations par catégorie"
            className="mt-8 flex flex-wrap items-center gap-2.5"
          >
            <button
              type="button"
              aria-pressed={activeCategory === 'ALL'}
              onClick={() => setActiveCategory('ALL')}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                activeCategory === 'ALL'
                  ? 'border-[#00A9FF] bg-[#00A9FF]/15 text-nexora-primary shadow-[0_0_16px_rgba(0,169,255,0.2)]'
                  : 'border-nexora-border bg-nexora-card text-nexora-muted hover:border-nexora-primary/45 hover:text-nexora-text'
              }`}
            >
              <span>Tout</span>
              <span className="rounded-full bg-nexora-bg/80 px-1.5 py-0.5 text-[11px] text-nexora-muted">
                {items.length}
              </span>
            </button>

            {categories.map((category) => {
              const count = items.filter((item) => item.category.trim() === category).length;
              const isSelected = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    isSelected
                      ? 'border-[#00A9FF] bg-[#00A9FF]/15 text-nexora-primary shadow-[0_0_16px_rgba(0,169,255,0.2)]'
                      : 'border-nexora-border bg-nexora-card text-nexora-muted hover:border-nexora-primary/45 hover:text-nexora-text'
                  }`}
                >
                  <span>{category}</span>
                  <span className="rounded-full bg-nexora-bg/80 px-1.5 py-0.5 text-[11px] text-nexora-muted">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Projects Grid: 3 cols desktop, 2 tablet, 1 mobile */}
        {filteredItems.length > 0 ? (
          <motion.div
            layout={!prefersReducedMotion}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => {
                const key = item.id ?? `${item.title}-${idx}`;
                const cardContent = (
                  <Card
                    tilt={!prefersReducedMotion}
                    maxTilt={5}
                    data-cursor="view"
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-nexora-border bg-nexora-card transition-all duration-300 hover:border-nexora-primary/70 hover:shadow-[0_0_32px_rgba(0,169,255,0.16)]"
                  >
                    {/* Media Container */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-nexora-border bg-nexora-bg">
                      {/* Subtle CAD grid behind product renders */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-20"
                        style={{
                          backgroundImage:
                            'linear-gradient(to right, rgba(0,169,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,169,255,0.12) 1px, transparent 1px)',
                          backgroundSize: '24px 24px',
                        }}
                      />

                      <ProjectThumbnail src={item.images[0]} alt={item.title} />

                      {/* Category Badge */}
                      <span className="absolute top-3.5 left-3.5 z-10 inline-flex items-center rounded-full border border-nexora-border bg-nexora-bg/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-nexora-primary backdrop-blur-sm">
                        {item.category}
                      </span>

                      {/* Hover Overlay with "Voir" */}
                      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-nexora-bg/70 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#00A9FF]/70 bg-nexora-card/95 px-5 py-2 text-sm font-semibold text-nexora-text shadow-[0_0_24px_rgba(0,169,255,0.35)]">
                          <Eye size={15} className="text-nexora-primary" />
                          <span>Voir</span>
                        </span>
                      </div>
                    </div>

                    {/* Card Details */}
                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <h3 className="font-display text-lg font-bold text-nexora-text transition-colors group-hover:text-nexora-primary">
                          {item.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-nexora-muted">
                          {item.description}
                        </p>
                      </div>

                      {item.technologies && (
                        <div className="mt-4 flex items-center justify-between border-t border-nexora-border/80 pt-3.5 text-xs text-nexora-muted">
                          <span>{item.technologies}</span>
                          {item.id ? (
                            <span className="font-semibold text-nexora-primary">Détails →</span>
                          ) : null}
                        </div>
                      )}
                    </div>
                  </Card>
                );

                return (
                  <motion.div
                    key={key}
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }
                    }
                  >
                    {item.id ? (
                      <Link
                        href={`/portfolio/${item.id}`}
                        className="block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A9FF]"
                      >
                        {cardContent}
                      </Link>
                    ) : (
                      cardContent
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-[#18334B] bg-[#0E2033]/50 p-10 text-center">
            <p className="font-display text-lg font-semibold text-[#EAF2F8]">
              Aucune réalisation dans cette catégorie pour le moment.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('ALL')}
              className="mt-4 inline-flex items-center rounded-xl border border-[#18334B] bg-[#0E2033] px-4 py-2 text-sm font-semibold text-[#00A9FF] transition-colors hover:border-[#00A9FF]"
            >
              Afficher tous les projets
            </button>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-xl bg-[#00A9FF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,169,255,0.28)] transition-all duration-200 hover:bg-[#20C4FF] hover:shadow-[0_0_32px_rgba(0,169,255,0.42)]"
          >
            <span>Voir tous les projets</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
