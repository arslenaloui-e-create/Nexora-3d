'use client';

import { motion } from 'framer-motion';
import { LogOut } from 'lucide-react';

export default function LogoutButton() {
  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/';
  };

  return (
    <motion.button
      type="button"
      onClick={handleLogout}
      className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--nexora-muted)] hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
      whileHover={{ x: 2 }}
      whileTap={{ scale: 0.98 }}
    >
      <LogOut size={18} />
      <span>Déconnexion</span>
    </motion.button>
  );
}
