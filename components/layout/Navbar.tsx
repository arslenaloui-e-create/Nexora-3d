'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import { useTheme } from '../providers/ThemeProvider';

interface NavbarProps {
  role: 'ADMIN' | 'CLIENT' | null;
  logoPath: string;
}

const navLinks = [
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'À propos' },
  { href: '#lab', label: 'Lab' },
  { href: '/contact', label: 'Contact' },
] as const;

export default function Navbar({ role, logoPath }: NavbarProps) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { scrollY } = useScroll();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const isDashboardOrAdmin = pathname?.startsWith('/dashboard') || pathname?.startsWith('/admin');

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 20);
  });

  useEffect(() => {
    setMounted(true);
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.classList.remove('no-scroll');
      return;
    }

    document.body.classList.add('no-scroll');
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const cta =
    role === 'ADMIN'
      ? { href: '/admin', label: 'Administration' }
      : role === 'CLIENT'
        ? { href: '/dashboard', label: 'Mon espace' }
        : { href: '/quote', label: 'Demander un devis' };

  const resolveHref = (href: string) => {
    if (href === '#lab') {
      return pathname === '/' ? '#lab' : '/#lab';
    }
    return href;
  };

  const isLinkActive = (href: string) => {
    if (href.startsWith('#')) return false;
    return pathname === href || Boolean(pathname?.startsWith(`${href}/`));
  };

  if (isDashboardOrAdmin) return null;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'bg-nexora-bg/85 backdrop-blur-xl border-b border-nexora-border shadow-[0_8px_32px_rgba(0,0,0,0.18)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            aria-label="Nexora 3D, accueil"
            className="inline-flex items-center gap-2.5 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A9FF] rounded-lg"
          >
            <span
              aria-hidden="true"
              className="w-9 h-9 rounded-lg shrink-0 bg-[#02060d] bg-no-repeat ring-1 ring-nexora-border group-hover:ring-nexora-primary/60 transition-all duration-300"
              style={{
                backgroundImage: `url(${logoPath})`,
                backgroundSize: '330% auto',
                backgroundPosition: '50% 17%',
              }}
            />
            <span className="font-display font-bold text-base sm:text-lg tracking-[0.08em] text-nexora-text group-hover:text-nexora-primary transition-colors">
              NEXORA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {navLinks.map((link) => {
              const active = isLinkActive(link.href);
              const targetHref = resolveHref(link.href);

              return (
                <Link
                  key={link.href}
                  href={targetHref}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-lg ${
                    active
                      ? 'text-nexora-primary'
                      : 'text-nexora-muted hover:text-nexora-text'
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute left-3.5 right-3.5 bottom-0.5 h-[2px] rounded-full bg-[#00A9FF]"
                    />
                  )}
                </Link>
              );
            })}

            {!role && (
              <Link
                href="/auth/login"
                aria-current={isLinkActive('/auth/login') ? 'page' : undefined}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-lg ${
                  isLinkActive('/auth/login')
                    ? 'text-nexora-primary'
                    : 'text-nexora-muted hover:text-nexora-text'
                }`}
              >
                Connexion
                {isLinkActive('/auth/login') && (
                  <motion.span
                    layoutId="navbar-active-underline"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 30,
                    }}
                    className="absolute left-3.5 right-3.5 bottom-0.5 h-[2px] rounded-full bg-[#00A9FF]"
                  />
                )}
              </Link>
            )}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted && theme === 'light'
                  ? 'Activer le mode sombre'
                  : 'Activer le mode clair'
              }
              title={
                mounted && theme === 'light'
                  ? 'Activer le mode sombre'
                  : 'Activer le mode clair'
              }
              className="w-10 h-10 rounded-xl flex items-center justify-center border border-nexora-border bg-nexora-card/80 text-nexora-muted hover:text-nexora-primary hover:border-nexora-primary/50 transition-all duration-200"
            >
              {mounted && theme === 'light' ? (
                <Moon size={18} />
              ) : (
                <Sun size={18} />
              )}
            </button>

            <Link
              href={cta.href}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00A9FF] hover:bg-[#20C4FF] text-white text-sm font-semibold shadow-glow-sm hover:shadow-glow transition-all duration-200"
            >
              <span>{cta.label}</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted && theme === 'light'
                  ? 'Activer le mode sombre'
                  : 'Activer le mode clair'
              }
              className="w-10 h-10 rounded-xl flex items-center justify-center border border-nexora-border bg-nexora-card/80 text-nexora-muted hover:text-nexora-primary transition-colors"
            >
              {mounted && theme === 'light' ? (
                <Moon size={18} />
              ) : (
                <Sun size={18} />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="relative z-50 w-10 h-10 rounded-xl border border-nexora-border bg-nexora-card/80 flex flex-col items-center justify-center gap-[5px] text-nexora-text hover:border-nexora-primary/50 transition-colors"
            >
              <motion.span
                animate={
                  mobileOpen
                    ? { rotate: 45, y: 7 }
                    : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="w-5 h-[2px] rounded-full bg-current origin-center"
              />
              <motion.span
                animate={
                  mobileOpen
                    ? { opacity: 0, scaleX: 0 }
                    : { opacity: 1, scaleX: 1 }
                }
                transition={{ duration: 0.2 }}
                className="w-5 h-[2px] rounded-full bg-current origin-center"
              />
              <motion.span
                animate={
                  mobileOpen
                    ? { rotate: -45, y: -7 }
                    : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="w-5 h-[2px] rounded-full bg-current origin-center"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden bg-nexora-bg/95 backdrop-blur-2xl pt-20 pb-8 px-6 flex flex-col justify-between overflow-y-auto"
          >
            <nav
              aria-label="Menu mobile"
              className="flex flex-col divide-y divide-nexora-border/70 mt-4"
            >
              {navLinks.map((link, index) => {
                const active = isLinkActive(link.href);
                const targetHref = resolveHref(link.href);

                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{
                      delay: 0.05 + index * 0.05,
                      duration: 0.35,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <Link
                      href={targetHref}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center justify-between py-4 font-display text-2xl font-semibold transition-colors ${
                        active
                          ? 'text-nexora-primary'
                          : 'text-nexora-text hover:text-nexora-primary'
                      }`}
                    >
                      <span className="relative">
                        {link.label}
                        {active && (
                          <span className="block mt-1 h-[2px] w-full rounded-full bg-[#00A9FF]" />
                        )}
                      </span>
                      <ArrowRight
                        size={18}
                        className={active ? 'text-[#00A9FF]' : 'text-[#8A9BB0]'}
                      />
                    </Link>
                  </motion.div>
                );
              })}

              {!role && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{
                    delay: 0.05 + navLinks.length * 0.05,
                    duration: 0.35,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    href="/auth/login"
                    onClick={() => setMobileOpen(false)}
                    aria-current={
                      isLinkActive('/auth/login') ? 'page' : undefined
                    }
                    className={`flex items-center justify-between py-4 font-display text-2xl font-semibold transition-colors ${
                      isLinkActive('/auth/login')
                        ? 'text-nexora-primary'
                        : 'text-nexora-text hover:text-nexora-primary'
                    }`}
                  >
                    <span className="relative">
                      Connexion
                      {isLinkActive('/auth/login') && (
                        <span className="block mt-1 h-[2px] w-full rounded-full bg-[#00A9FF]" />
                      )}
                    </span>
                    <ArrowRight
                      size={18}
                      className={
                        isLinkActive('/auth/login')
                          ? 'text-[#00A9FF]'
                          : 'text-[#8A9BB0]'
                      }
                    />
                  </Link>
                </motion.div>
              )}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{
                delay: 0.08 + (navLinks.length + (role ? 0 : 1)) * 0.05,
                duration: 0.35,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="pt-6 border-t border-[#18334B]"
            >
              <Link
                href={cta.href}
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#00A9FF] hover:bg-[#20C4FF] text-white font-semibold text-base shadow-glow transition-all"
              >
                <span>{cta.label}</span>
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
