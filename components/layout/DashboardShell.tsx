'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  FolderOpen,
  Users,
  Settings,
  Bell,
  BarChart3,
  HelpCircle,
  Image,
  ClipboardList,
  Receipt,
  UserCog,
  LogOut,
  ChevronRight,
  Menu,
  X,
  Home,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import ThemeToggle from '@/components/ThemeToggle';

type NavItem = {
  href: string;
  label: string;
  icon: React.ReactNode;
  count?: number;
};

const iconMap: Record<string, React.ReactNode> = {
  'Tableau de bord': <LayoutDashboard size={18} />,
  'Vue d\'ensemble': <LayoutDashboard size={18} />,
  'Demandes': <ClipboardList size={18} />,
  'Demandes de devis': <ClipboardList size={18} />,
  'Devis': <Receipt size={18} />,
  'Projets': <FolderOpen size={18} />,
  'Fichiers': <FileText size={18} />,
  'Messages': <MessageSquare size={18} />,
  'Clients': <Users size={18} />,
  'Utilisateurs': <UserCog size={18} />,
  'Portfolio': <Image size={18} />,
  'FAQ': <HelpCircle size={18} />,
  'Notifications': <Bell size={18} />,
  'Statistiques': <BarChart3 size={18} />,
  'Paramètres': <Settings size={18} />,
  'Profil': <UserCog size={18} />,
};

function getIcon(label: string) {
  return iconMap[label] || <ChevronRight size={18} />;
}

export default function DashboardShell({
  title,
  subtitle,
  items,
  logoutAction,
  children,
}: {
  title: string;
  subtitle: string;
  items: { href: string; label: string; count?: number }[];
  logoutAction: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  const navItems: NavItem[] = items.map((item) => ({
    ...item,
    icon: getIcon(item.label),
  }));

  return (
    <div className="flex min-h-screen bg-[var(--nexora-bg)]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-[280px]
          bg-[var(--nexora-bg-secondary)] border-r border-[var(--nexora-border)]
          flex flex-col transition-transform duration-300 ease-expo-out
          lg:sticky lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Header */}
        <div className="p-6 border-b border-[var(--nexora-border)]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display font-bold text-sm text-[var(--nexora-text)] tracking-wide uppercase">
                {title}
              </h2>
              <p className="text-xs text-[var(--nexora-muted)] mt-1">{subtitle}</p>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 rounded-lg hover:bg-[var(--nexora-card)] text-[var(--nexora-muted)]"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item, i) => {
            const isActive =
              pathname === item.href ||
              (item.href !== '/admin' &&
                item.href !== '/dashboard' &&
                pathname.startsWith(item.href + '/'));
            const isExactActive = pathname === item.href;

            return (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03, duration: 0.3 }}
              >
                <Link
                  href={item.href}
                  className={`
                    group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                    transition-all duration-200
                    ${
                      isActive || isExactActive
                        ? 'bg-[#00A9FF]/10 text-[#00A9FF] border border-[#00A9FF]/20'
                        : 'text-[var(--nexora-muted)] hover:text-[var(--nexora-text)] hover:bg-[var(--nexora-card)]'
                    }
                  `}
                >
                  <span
                    className={`
                      transition-colors duration-200
                      ${isActive || isExactActive ? 'text-[#00A9FF]' : 'text-[var(--nexora-muted)] group-hover:text-[var(--nexora-text)]'}
                    `}
                  >
                    {item.icon}
                  </span>
                  <span className="flex-1">{item.label}</span>
                  {item.count != null && item.count > 0 && (
                    <span
                      className={`
                        min-w-[20px] h-5 flex items-center justify-center rounded-full text-xs font-semibold px-1.5
                        ${
                          isActive
                            ? 'bg-[#00A9FF] text-white'
                            : 'bg-[#00A9FF]/20 text-[#00A9FF]'
                        }
                      `}
                    >
                      {item.count}
                    </span>
                  )}
                </Link>
              </motion.div>
            );
          })}

          {/* Return to website link */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: navItems.length * 0.03, duration: 0.3 }}
          >
            <Link
              href="/"
              className="group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 text-[#00A9FF] hover:bg-[#00A9FF]/10 hover:border-[#00A9FF]/20 border border-[#00A9FF]/20"
            >
              <span className="transition-colors duration-200 text-[#00A9FF] group-hover:text-[#20C4FF]">
                <Home size={18} />
              </span>
              <span className="flex-1">Retour au site</span>
              <ChevronRight size={14} className="text-[var(--nexora-muted)] group-hover:text-[#00A9FF] transition-colors" />
            </Link>
          </motion.div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-[var(--nexora-border)] flex items-center gap-2">
          <div className="flex-1 min-w-0">{logoutAction}</div>
          <ThemeToggle />
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile header */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 px-4 py-3 bg-[var(--nexora-bg)]/85 backdrop-blur-xl border-b border-[var(--nexora-border)] lg:hidden">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-lg hover:bg-[var(--nexora-card)] text-[var(--nexora-muted)]"
              aria-label="Ouvrir le menu"
            >
              <Menu size={20} />
            </button>
            <span className="font-display font-bold text-sm tracking-wide uppercase text-[var(--nexora-text)]">
              {title}
            </span>
          </div>
          <ThemeToggle />
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
