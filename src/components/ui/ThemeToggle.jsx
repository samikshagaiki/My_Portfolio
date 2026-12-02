import React from 'react';
import { useTheme } from '@/lib/themeContext';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme();

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-full border-2 border-borderSolid dark:border-darkBorderSolid bg-surface dark:bg-darkSurface" />
    );
  }

  const isDark = theme === 'dark';

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className="relative flex items-center justify-center w-10 h-10 rounded-full bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm dark:shadow-solid-dark-sm transition-colors hover:bg-pastelButter dark:hover:bg-darkGold tactile-btn"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-darkInk" />
      ) : (
        <Moon className="w-4 h-4 text-ink" />
      )}
    </motion.button>
  );
}
