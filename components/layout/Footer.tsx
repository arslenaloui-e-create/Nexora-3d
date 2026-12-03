'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Phone } from 'lucide-react';

export interface FooterSite {
  email: string;
  phone: string;
  phone2: string;
  whatsapp: string;
  linkedin: string;
  instagram: string;
  description: string;
  logoPath: string;
}

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

function ScrollReveal({ children, delay = 0, className = '' }: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5 5 0 0 0 1.1 2.7 11.5 11.5 0 0 0 4.4 3.9c1.6.7 2.3.8 3.1.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}

const studioLinks = [
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'À propos' },
  { href: '/faq', label: 'Questions fréquentes' },
] as const;

const projectLinks = [
  { href: '/quote', label: 'Demander un devis' },
  { href: '/auth/register', label: 'Créer un compte' },
  { href: '/auth/login', label: 'Espace client' },
  { href: '/contact', label: 'Nous écrire' },
] as const;

const legalLinks = [
  { href: '/legal/mentions-legales', label: 'Mentions légales' },
  { href: '/legal/cgu', label: 'CGU' },
  { href: '/legal/cgv', label: 'CGV' },
  { href: '/legal/confidentialite', label: 'Confidentialité' },
] as const;

export default function Footer({ site }: { site: FooterSite }) {
  const pathname = usePathname();

  if (pathname?.startsWith('/dashboard') || pathname?.startsWith('/admin')) {
    return null;
  }

  const telHref = (value: string) => `tel:${value.replace(/[^\d+]/g, '')}`;
  const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    'Bonjour Nexora 3D, je souhaite parler d’un projet.'
  )}`;

  return (
    <>
      <footer className="relative bg-nexora-bg border-t border-nexora-border text-nexora-text overflow-hidden">
        {/* Subtle top radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[640px] h-48 rounded-full bg-[#00A9FF]/10 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
          {/* CTA Band */}
          <ScrollReveal>
            <div className="mb-14 rounded-2xl bg-nexora-card/95 border border-nexora-border p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 shadow-card">
              <div className="max-w-xl">
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-nexora-primary mb-2">
                  Démarrer un projet
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-nexora-text tracking-tight">
                  Un projet en tête ?
                </h2>
                <p className="mt-2 text-sm sm:text-base text-nexora-muted">
                  Conception mécanique, modélisation CAO ou impression 3D sur mesure — recevez une estimation rapide et précise.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#00A9FF] hover:bg-[#20C4FF] text-white text-sm font-semibold shadow-glow-sm hover:shadow-glow transition-all duration-200"
                >
                  <span>Demander un devis</span>
                  <ArrowRight size={16} />
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-nexora-border bg-nexora-bg-secondary hover:border-[#25D366]/60 hover:text-[#25D366] text-nexora-text text-sm font-semibold transition-all duration-200"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* 4-Column Footer */}
          <ScrollReveal delay={0.08}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-nexora-border">
              {/* Column 1: Brand */}
              <div className="sm:col-span-2 lg:col-span-1 space-y-4">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2.5 group"
                >
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 rounded-lg shrink-0 bg-[#02060d] bg-no-repeat ring-1 ring-nexora-border group-hover:ring-nexora-primary/60 transition-all"
                    style={{
                      backgroundImage: `url(${site.logoPath})`,
                      backgroundSize: '330% auto',
                      backgroundPosition: '50% 17%',
                    }}
                  />
                  <span className="font-display font-bold text-lg tracking-[0.08em] text-nexora-text">
                    NEXORA
                  </span>
                </Link>
                <p className="text-sm text-nexora-muted leading-relaxed max-w-xs">
                  {site.description}
                </p>
              </div>

              {/* Column 2: Le studio */}
              <div>
                <h3 className="font-display text-sm font-semibold uppercase tracking-[0.1em] text-nexora-text mb-4">
                  Le studio
                </h3>
                <ul className="space-y-2.5">
                  {studioLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm text-nexora-muted hover:text-nexora-primary transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: Votre projet */}
              <div>
                <h3 className="font-display text-sm font-semibold uppercase tracking-[0.1em] text-nexora-text mb-4">
                  Votre projet
                </h3>
                <ul className="space-y-2.5">
                  {projectLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm text-nexora-muted hover:text-nexora-primary transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 4: Contact */}
              <div>
                <h3 className="font-display text-sm font-semibold uppercase tracking-[0.1em] text-nexora-text mb-4">
                  Contact
                </h3>
                <ul className="space-y-2.5 text-sm text-nexora-muted">
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="inline-flex items-center gap-2 hover:text-nexora-primary transition-colors break-all"
                    >
                      <Mail size={14} className="shrink-0 text-nexora-primary" />
                      <span>{site.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={telHref(site.phone)}
                      className="inline-flex items-center gap-2 hover:text-nexora-primary transition-colors"
                    >
                      <Phone size={14} className="shrink-0 text-nexora-primary" />
                      <span>{site.phone}</span>
                    </a>
                  </li>
                  {site.phone2 && (
                    <li>
                      <a
                        href={telHref(site.phone2)}
                        className="inline-flex items-center gap-2 hover:text-nexora-primary transition-colors"
                      >
                        <Phone size={14} className="shrink-0 text-nexora-primary" />
                        <span>{site.phone2}</span>
                      </a>
                    </li>
                  )}
                  <li className="pt-1 flex items-center gap-4">
                    <a
                      href={site.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-nexora-muted hover:text-nexora-primary transition-colors"
                    >
                      Instagram
                    </a>
                    <span className="text-nexora-border" aria-hidden="true">
                      •
                    </span>
                    <a
                      href={site.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-nexora-muted hover:text-nexora-primary transition-colors"
                    >
                      LinkedIn
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </ScrollReveal>

          {/* Bottom Bar */}
          <ScrollReveal delay={0.14}>
            <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-nexora-muted">
              <p>© {new Date().getFullYear()} Nexora 3D, Tunis. Tous droits réservés.</p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {legalLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="hover:text-nexora-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Écrire à Nexora 3D sur WhatsApp"
        title="Discuter sur WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white flex items-center justify-center shadow-[0_10px_30px_rgba(37,211,102,0.35)] transition-colors"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </motion.a>
    </>
  );
}
