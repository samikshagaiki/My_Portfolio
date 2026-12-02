import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import ThemeToggle from '../ui/ThemeToggle';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { name: 'Work', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHomePage = router.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    if (!isHomePage) {
      // If we are on a case study page, navigate back to home with hash
      e.preventDefault();
      router.push('/' + href);
      setMobileMenuOpen(false);
    } else {
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 pt-4 pb-2 transition-all">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm dark:shadow-solid-dark-sm tactile-btn group"
        >
          <div className="w-7 h-7 rounded-full bg-pastelPeach dark:bg-darkTerracotta border-2 border-borderSolid dark:border-darkBorderSolid flex items-center justify-center">
            <span className="font-mono text-xs font-black text-ink dark:text-darkInk">S</span>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-xs sm:text-sm tracking-tight text-ink dark:text-darkInk group-hover:text-inkMuted dark:group-hover:text-darkInkMuted">
              SAMIKSHA GAIKI
            </span>
            <span className="text-[10px] font-mono text-inkMuted dark:text-darkInkMuted leading-none hidden sm:block">
              DESIGN × CODE
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Dock */}
        <nav className="hidden lg:flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface/90 dark:bg-darkSurface/90 backdrop-blur-none border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid sm:shadow-solid">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="px-3.5 py-1 text-xs font-bold text-ink dark:text-darkInk rounded-full hover:bg-pastelLavender dark:hover:bg-darkLavender transition-colors tracking-wide"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Action Cluster: Status, Resume, Theme Toggle, Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          {/* Status Badge */}
          <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm dark:shadow-solid-dark-sm text-[11px] font-mono font-medium text-ink dark:text-darkInk">
            <span className="w-2 h-2 rounded-full bg-pastelSage dark:bg-darkSage border border-borderSolid dark:border-darkBorderSolid animate-pulse" />
            <span>Open for Work 2026</span>
          </div>

          {/* Download Resume Link */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-pastelButter dark:bg-darkGold text-ink dark:text-darkInk border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm dark:shadow-solid-dark-sm text-xs font-bold tactile-btn"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {/* Theme Switcher */}
          <ThemeToggle />

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm dark:shadow-solid-dark-sm text-ink dark:text-darkInk tactile-btn"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden mt-3 max-w-sm mx-auto p-5 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-lg dark:shadow-solid-dark-lg flex flex-col gap-2"
          >
            <div className="flex items-center justify-between pb-3 border-b border-borderSubtle dark:border-darkBorderSubtle mb-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-inkMuted dark:text-darkInkMuted">
                Navigation
              </span>
              <span className="text-xs font-bold text-ink dark:text-darkInk">Explore Site</span>
            </div>

            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-4 py-2.5 rounded-xl font-bold text-sm text-ink dark:text-darkInk hover:bg-pastelPeach dark:hover:bg-darkTerracotta transition-colors border border-transparent hover:border-borderSolid dark:hover:border-darkBorderSolid"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-3 border-t border-borderSubtle dark:border-darkBorderSubtle mt-2 flex flex-col gap-2">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-pastelButter dark:bg-darkGold text-ink dark:text-darkInk border-2 border-borderSolid dark:border-darkBorderSolid font-bold text-xs shadow-solid-sm"
              >
                <span>Download Resume</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
