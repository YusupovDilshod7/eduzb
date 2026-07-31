import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Moon, Sun, Zap, Menu, X, Bot, Activity, Globe, Download } from 'lucide-react';
import { FaCamera, FaCalculator, FaCircleQuestion, FaStar } from 'react-icons/fa6';
import { Language } from '../types';
import { translations } from '../data/translations';

interface NavbarProps {
  lang: Language;
  setLang: (l: Language) => void;
  darkMode: boolean;
  setDarkMode: (d: boolean) => void;
  onQuickDemo: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  darkMode,
  setDarkMode,
  onQuickDemo,
}) => {
  const t = translations[lang] || translations.uz;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetPath: string, hashId?: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (hashId) {
      if (location.pathname === '/' || location.pathname === targetPath) {
        const el = document.getElementById(hashId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      navigate(`${targetPath}#${hashId}`);
      setTimeout(() => {
        const el = document.getElementById(hashId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      navigate(targetPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navItems = [
    { path: '/', hash: 'scanner', label: t.foodScannerNav, Icon: FaCamera },
    { path: '/', hash: 'calculator', label: t.calculatorNav, Icon: FaCalculator },
    { path: '/', hash: 'why-us', label: t.whyUsNav, Icon: FaCircleQuestion },
    { path: '/', hash: 'reviews', label: t.reviewsNav, Icon: FaStar },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white/85 dark:bg-zinc-950/85 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
        {/* Animated Brand Logo */}
        <Link
          to="/"
          onClick={(e) => {
            if (location.pathname === '/') {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="flex items-center gap-2.5 shrink-0 group py-1"
        >
          {/* Logo Container with animated glow ring */}
          <div className="relative flex items-center justify-center">
            {/* Pulsing ambient glow */}
            <motion.div
              animate={{
                scale: [1, 1.25, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -inset-1 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-300 blur-md opacity-50"
            />

            {/* Main "E" Icon Box with float and hover spring */}
            <motion.div
              whileHover={{ scale: 1.1, rotate: [0, -6, 6, 0] }}
              whileTap={{ scale: 0.95 }}
              animate={{ y: [0, -2, 0] }}
              transition={{
                y: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
                scale: { type: 'spring', stiffness: 400, damping: 15 },
              }}
              className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-emerald-300 dark:from-emerald-400 dark:via-teal-300 dark:to-emerald-200 flex items-center justify-center text-zinc-950 font-black text-xl shadow-lg shadow-emerald-500/25 overflow-hidden"
            >
              {/* Internal shine highlight effect */}
              <motion.div
                animate={{
                  x: ['-100%', '200%'],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  repeatDelay: 1.5,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent transform -skew-x-12"
              />
              <span className="relative z-10 font-black tracking-tighter">E</span>
            </motion.div>
          </div>

          {/* Brand Text & Badge */}
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="font-black text-xl sm:text-2xl tracking-tight bg-gradient-to-r from-zinc-900 via-emerald-800 to-zinc-900 dark:from-white dark:via-emerald-300 dark:to-white bg-clip-text text-transparent"
              >
                EDA
              </motion.span>

              {/* Animated Live AI V3 Badge */}
              <motion.span
                whileHover={{ scale: 1.08 }}
                className="relative inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 dark:border-emerald-500/40 shadow-sm overflow-hidden"
              >
                {/* Live pulsing green dot */}
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>AI v3</span>
              </motion.span>
            </div>

            <motion.span
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[10px] sm:text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 -mt-0.5 hidden lg:flex items-center gap-1"
            >
              <Activity className="w-2.5 h-2.5 text-emerald-500 animate-pulse" />
              <span>{t.appSub}</span>
            </motion.span>
          </div>
        </Link>

        {/* Desktop Navigation Links with animated hover pill */}
        <nav className="hidden lg:flex items-center gap-1 text-xs xl:text-sm font-semibold text-zinc-600 dark:text-zinc-300">
          {navItems.map((item, index) => {
            const IconComponent = item.Icon;
            return (
              <motion.a
                key={index}
                href={`#${item.hash}`}
                onClick={(e) => handleNavClick(e, item.path, item.hash)}
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
                className="relative px-3 py-1.5 rounded-lg hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors flex items-center gap-1.5 group cursor-pointer"
              >
                {IconComponent && (
                  <span className="text-emerald-500 text-sm group-hover:scale-110 transition-transform">
                    <IconComponent />
                  </span>
                )}
                <span>{item.label}</span>

                {/* Subtle animated underline on hover */}
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-emerald-500 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
              </motion.a>
            );
          })}
        </nav>

        {/* Actions & Utilities */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Animated Language Switcher with Globe Icon */}
          <div className="relative flex items-center bg-zinc-100 dark:bg-zinc-900/90 border border-zinc-200/90 dark:border-zinc-800 rounded-xl p-1 gap-1 shadow-inner">
            <div className="pl-1.5 pr-0.5 text-emerald-500 flex items-center justify-center shrink-0" title="Tilni tanlang / Select language / Выберите язык">
              <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500 animate-pulse" />
            </div>
            <div className="flex items-center gap-0.5">
              {(['uz', 'ru', 'en'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`relative z-10 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[11px] sm:text-xs font-bold rounded-lg transition-colors uppercase ${
                    lang === l
                      ? 'text-zinc-950 font-extrabold'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                  }`}
                >
                  {lang === l && (
                    <motion.div
                      layoutId="activeLangPill"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-emerald-500 shadow-sm shadow-emerald-500/20"
                    />
                  )}
                  <span className="relative z-10">{l}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Dark Mode Toggle with Spring Animation */}
          <motion.button
            whileHover={{ scale: 1.08, rotate: 15 }}
            whileTap={{ scale: 0.9, rotate: -15 }}
            onClick={() => setDarkMode(!darkMode)}
            className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 transition-colors flex items-center justify-center shrink-0 shadow-sm cursor-pointer"
            aria-label="Toggle theme"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={darkMode ? 'dark' : 'light'}
                initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.2 }}
              >
                {darkMode ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-zinc-700" />
                )}
              </motion.div>
            </AnimatePresence>
          </motion.button>

          {/* Direct ZIP Download Link with robust JS Blob handler */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={async () => {
              try {
                const res = await fetch('/project.zip');
                const blob = res.ok ? await res.blob() : await (await fetch('/api/download-zip')).blob();
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'eda_app_source.zip';
                document.body.appendChild(a);
                a.click();
                a.remove();
                window.URL.revokeObjectURL(url);
              } catch (e) {
                window.open('/project.zip', '_blank');
              }
            }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-bold text-xs shadow-md shadow-emerald-500/20 transition-all shrink-0 cursor-pointer"
            title="Download ZIP for Vercel / Netlify deployment"
          >
            <Download className="w-4 h-4 text-zinc-950" />
            <span className="hidden sm:inline">ZIP Yuklab Olish</span>
          </motion.button>

          {/* Mobile Hamburger Toggle with Animation */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl lg:hidden bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 cursor-pointer"
            aria-label="Toggle mobile menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mobileMenuOpen ? 'open' : 'closed'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.div>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Animated Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md px-4 pt-3 pb-6 space-y-3 overflow-hidden"
          >
            <nav className="flex flex-col space-y-2 text-sm font-semibold text-zinc-700 dark:text-zinc-200">
              {navItems.map((item, index) => {
                const IconComponent = item.Icon;
                return (
                  <a
                    key={index}
                    href={`#${item.hash}`}
                    onClick={(e) => handleNavClick(e, item.path, item.hash)}
                    className="px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    {IconComponent && (
                      <span className="text-emerald-500">
                        <IconComponent />
                      </span>
                    )}
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};


