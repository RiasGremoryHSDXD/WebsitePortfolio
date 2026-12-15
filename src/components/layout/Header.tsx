'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { personal } from '@/content/personal';

interface NavItem {
  id: string;
  label: string;
  href: string;
  accentClass?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'work', label: 'Work', href: '/#work' },
  { id: 'skills', label: 'Skills', href: '/#skills' },
  { id: 'about', label: 'About', href: '/#about' },
  { id: 'projects', label: 'Archive', href: '/projects' },
  { id: 'lab', label: 'Lab', href: '/lab', accentClass: 'text-accent' },
  { id: 'contact', label: 'Contact', href: '/contact' },
  { id: 'resume', label: 'Resume', href: '/resume', accentClass: 'text-primary font-semibold' },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll-spy for homepage sections
  useEffect(() => {
    if (pathname !== '/') return;

    const sectionIds = ['work', 'skills', 'about'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));

    const handleTopCheck = () => {
      if (window.scrollY < 160) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', handleTopCheck, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleTopCheck);
    };
  }, [pathname]);

  const isNavItemActive = (item: NavItem) => {
    if (pathname === '/') {
      return activeSection === item.id;
    }
    if (item.href === '/projects') {
      return pathname.startsWith('/projects');
    }
    return pathname === item.href;
  };

  const handleNavClick = () => setMobileMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 print:hidden ${
        scrolled || mobileMenuOpen
          ? 'bg-background/80 backdrop-blur-xl border-b border-border/80 shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Identity */}
        <Link
          href="/"
          onClick={handleNavClick}
          className="font-mono font-bold text-sm tracking-wide text-foreground hover:text-primary transition-colors flex items-center gap-2.5 shrink-0"
        >
          <span className="relative flex h-2 w-2">
            <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
          </span>
          <span>james.tagupa</span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isNavItemActive(item);
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`nav-link ${item.accentClass ?? ''} ${
                  active ? '!text-foreground' : ''
                }`}
              >
                {active && (
                  <m.span
                    layoutId="header-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-surface-2/90 border border-border-bright/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] -z-10"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}

          <div className="h-4 w-px bg-border mx-2" />

          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="p-2 text-foreground-muted hover:text-foreground hover:bg-surface-2/80 rounded-lg transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </a>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 text-foreground-muted hover:text-foreground hover:bg-surface-2/80 rounded-lg transition-colors"
        >
          {mobileMenuOpen ? (
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <m.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-surface/95 backdrop-blur-xl border-b border-border"
          >
            <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = isNavItemActive(item);
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={handleNavClick}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      active
                        ? 'bg-surface-2 text-foreground font-semibold border border-border'
                        : `text-foreground-muted hover:text-foreground hover:bg-surface-2/60 ${item.accentClass ?? ''}`
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                  </Link>
                );
              })}

              <div className="pt-3 mt-3 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2 px-1">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-foreground-muted hover:text-foreground py-1"
                >
                  GitHub Profile ↗
                </a>
                <a
                  href={`mailto:${personal.email}`}
                  className="text-xs font-mono text-primary hover:underline py-1 truncate max-w-full"
                >
                  {personal.email}
                </a>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
