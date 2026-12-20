import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Sparkles, X } from 'lucide-react';
import { navItems, profile } from '../data';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Close mobile menu with Escape key
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? 'border-b border-slate-800/80 bg-[#07090f]/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-[#07090f]/40 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-cyan-400"
          aria-label={`${profile.displayName} — Home`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-400/10 font-display text-sm font-bold tracking-wider text-cyan-300 transition-all duration-300 group-hover:border-cyan-300 group-hover:bg-cyan-400/20 group-hover:shadow-[0_0_20px_-4px_rgba(34,211,238,0.6)]">
            {profile.monogram}
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-slate-100 sm:inline-block">
            {profile.shortName}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isAskAi = item.path === '/ask-ai';
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                    isAskAi
                      ? isActive
                        ? 'text-cyan-200'
                        : 'text-cyan-300/90 hover:text-cyan-200'
                      : isActive
                        ? 'text-slate-100'
                        : 'text-slate-400 hover:text-slate-100'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {isAskAi && (
                        <Sparkles className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                      )}
                      {item.label}
                    </span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-lg border border-cyan-400/30 bg-cyan-400/10"
                      />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/60 text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300 md:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-800/80 bg-[#07090f]/95 backdrop-blur-xl md:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6">
              {navItems.map((item) => {
                const isAskAi = item.path === '/ask-ai';
                return (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) =>
                        `flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'border border-cyan-400/30 bg-cyan-400/10 text-cyan-200'
                            : isAskAi
                              ? 'text-cyan-300 hover:bg-cyan-400/10'
                              : 'text-slate-300 hover:bg-slate-800/60 hover:text-slate-100'
                        }`
                      }
                    >
                      {isAskAi && (
                        <Sparkles className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                      )}
                      {item.label}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
