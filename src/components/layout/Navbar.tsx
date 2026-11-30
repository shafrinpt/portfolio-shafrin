import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { getButtonClasses } from '@/components/common/buttonStyles';
import { ThemeToggle } from '@/components/common/ThemeToggle';
import { profileData } from '@/data/profile';
import { useActiveSection } from '@/hooks/useActiveSection';
import { cn } from '@/utils/cn';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeSection = useActiveSection(
    NAV_ITEMS.map((item) => item.id),
    isHome,
  );

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleSectionNav = (sectionId: string) => {
    setMobileOpen(false);
    if (isHome) {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', sectionId === 'home' ? '/' : `/#${sectionId}`);
        return;
      }
    }
    navigate(sectionId === 'home' ? '/' : `/#${sectionId}`);
  };

  const isNavItemActive = (id: string) => {
    if (isHome) return activeSection === id;
    if (id === 'projects' && location.pathname.startsWith('/projects')) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-canvas-dark/85">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* FS Brand Logo */}
        <Link
          to="/"
          onClick={() => handleSectionNav('home')}
          className="group inline-flex items-center gap-2.5 rounded-xl py-1 pr-2"
          aria-label="FS — Fathima Shafrin PT Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 font-display text-sm font-bold tracking-wider text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            {profileData.initials}
          </span>
          <span className="hidden font-display text-sm font-semibold text-slate-900 dark:text-slate-100 sm:inline">
            Fathima Shafrin PT
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSectionNav(item.id)}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                  active
                    ? 'bg-violet-500/10 text-violet-700 dark:bg-cyan-500/15 dark:text-cyan-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white',
                )}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <a
            href={profileData.resumeUrl}
            download={profileData.resumeFilename}
            className={cn(getButtonClasses('primary', 'sm'), 'hidden sm:inline-flex')}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:bg-slate-800 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-200 bg-white px-4 pb-6 pt-3 dark:border-slate-800 dark:bg-canvas-elevated lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isNavItemActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSectionNav(item.id)}
                  className={cn(
                    'w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors',
                    active
                      ? 'bg-violet-500/10 text-violet-700 dark:bg-cyan-500/15 dark:text-cyan-300'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70',
                  )}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-slate-200 pt-3 dark:border-slate-800">
              <a
                href={profileData.resumeUrl}
                download={profileData.resumeFilename}
                className={getButtonClasses('primary', 'sm')}
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download Resume
              </a>
              <Link
                to="/resume"
                onClick={() => setMobileOpen(false)}
                className={getButtonClasses('outline', 'sm')}
              >
                Preview Resume
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
