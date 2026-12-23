import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Moon, Sun, Menu, X, Globe } from 'lucide-react';
import { PROFILE, UI_COPY, type Language, type Theme } from '../data/portfolio';

interface NavbarProps {
  lang: Language;
  theme: Theme;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

const NAV_IDS = ['about', 'experience', 'projects', 'skills', 'contact'] as const;

export default function Navbar({ lang, theme, onToggleLang, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = UI_COPY[lang];

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
      const scrollPos = window.scrollY + 180;
      let current = '';
      for (const id of NAV_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Scroll progress hairline */}
      <motion.div
        className="h-[2px] w-full origin-left rtl:origin-right bg-gradient-to-r from-accent via-accent-hover to-accent"
        style={{ scaleX }}
      />

      <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6 lg:px-8">
        <nav
          className={`flex items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'glass-panel border-line shadow-luxury'
              : 'border-transparent bg-transparent'
          }`}
        >
          {/* Brand Monogram */}
          <a
            href="#top"
            className="group flex items-center gap-2.5 focus:outline-none"
            aria-label="Home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line-strong bg-surface text-sm font-bold tracking-tight text-ink transition-all duration-200 group-hover:border-accent group-hover:text-accent">
              {PROFILE.monogram}
            </span>
            <span className="hidden text-sm font-semibold tracking-tight text-ink sm:inline">
              {PROFILE.name[lang]}
              <span className="text-accent">.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_IDS.map((id) => {
              const isActive = activeId === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-accent-soft"
                      />
                    )}
                    <span className="relative z-10">{copy.nav[id]}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleLang}
              className="flex h-9 items-center gap-1.5 rounded-xl border border-line bg-surface/70 px-3 text-xs font-semibold text-ink transition-all hover:border-accent hover:text-accent"
              aria-label="Toggle language"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{copy.langToggle}</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface/70 text-ink transition-all hover:border-accent hover:text-accent"
              aria-label={theme === 'dark' ? copy.themeLight : copy.themeDark}
              title={theme === 'dark' ? copy.themeLight : copy.themeDark}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center justify-center"
                >
                  {theme === 'dark' ? (
                    <Sun className="h-4 w-4" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface/70 text-ink transition-colors hover:border-accent md:hidden"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="glass-panel mt-2 overflow-hidden rounded-2xl border border-line shadow-luxury md:hidden"
            >
              <ul className="flex flex-col p-2">
                {NAV_IDS.map((id) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={handleNavClick}
                      className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        activeId === id
                          ? 'bg-accent-soft text-accent'
                          : 'text-ink hover:bg-elevated'
                      }`}
                    >
                      {copy.nav[id]}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
