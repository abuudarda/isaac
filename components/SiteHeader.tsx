'use client';

import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { isHeaderScrolled } from '@/lib/scroll-utils';
import { BUSINESS_INFO } from '@/lib/site-data';
import { TRANSLATIONS, type Locale } from '@/lib/translations';

interface SiteHeaderProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export default function SiteHeader({ locale, onLocaleChange }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const t = TRANSLATIONS[locale];

  const navItems = [
    { label: t.header.nav.services, href: '#services' },
    { label: t.header.nav.gallery, href: '#gallery' },
    { label: t.header.nav.serviceAreas, href: '#service-areas' },
    { label: t.header.nav.freeInspection, href: '#free-inspection' },
  ];

  useEffect(() => {
    let rafId: number | null = null;

    const syncScrollState = () => {
      rafId = null;
      const nextScrolled = isHeaderScrolled(window.scrollY);
      setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(syncScrollState);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header
      data-scrolled={isScrolled ? 'true' : 'false'}
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b transition-[border-color,box-shadow] duration-200 ${
        isScrolled || menuOpen
          ? 'border-[#E5E7EB] shadow-[0_1px_10px_rgba(17,24,39,0.06)]'
          : 'border-transparent shadow-none'
      }`}
    >
      <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
        {/* Zone 1: Minimal single-line brand wordmark */}
        <a
          href="#top"
          className="font-display font-bold tracking-[-0.02em] sm:tracking-tight text-[#111827] text-[13px] sm:text-base lg:text-lg whitespace-nowrap min-w-0 truncate md:shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F]"
        >
          {BUSINESS_INFO.name}
        </a>

        {/* Zone 2: Desktop navigation links */}
        <nav
          aria-label={t.header.navAriaLabel}
          className="hidden md:flex items-center gap-6 lg:gap-7"
        >
          {navItems.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#4B5563] hover:text-[#111827] transition-colors duration-150 whitespace-nowrap shrink-0 py-2 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Minimal EN | ES Toggle + Call CTA + Mobile Hamburger */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={t.languageToggleLabel}
            className="inline-flex items-center text-xs sm:text-sm font-semibold tracking-tight shrink-0"
          >
            <button
              type="button"
              onClick={() => onLocaleChange('en')}
              aria-pressed={locale === 'en'}
              className={`min-h-[44px] px-1.5 transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                locale === 'en'
                  ? 'text-[#1E3A5F] underline underline-offset-4 decoration-2'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              EN
            </button>
            <span aria-hidden="true" className="text-[#D1D5DB] select-none px-0.5">
              |
            </span>
            <button
              type="button"
              onClick={() => onLocaleChange('es')}
              aria-pressed={locale === 'es'}
              className={`min-h-[44px] px-1.5 transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${
                locale === 'es'
                  ? 'text-[#1E3A5F] underline underline-offset-4 decoration-2'
                  : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              ES
            </button>
          </div>

          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-[42px] px-2.5 sm:px-4 rounded-md bg-[#1E3A5F] text-white text-xs sm:text-sm font-semibold hover:bg-[#162C49] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
            aria-label={`${t.header.callAriaPrefix} ${BUSINESS_INFO.name} ${BUSINESS_INFO.phoneDisplay}`}
          >
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">{t.header.callShort}</span>
            <span className="hidden sm:inline">{t.header.callNow}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? t.header.closeMenuLabel : t.header.openMenuLabel}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[40px] rounded-md text-[#111827] hover:bg-[#F7F7F8] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label={t.header.mobileNavAriaLabel}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="md:hidden border-t border-[#E5E7EB] bg-white shadow-sm"
          >
            <div className="px-4 py-3 flex flex-col divide-y divide-[#F3F4F6]">
              {navItems.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="min-h-[48px] flex items-center text-base font-medium text-[#111827] hover:text-[#1E3A5F] transition-colors duration-150"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 pb-1 flex flex-col gap-1 text-sm text-[#4B5563]">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  onClick={() => setMenuOpen(false)}
                  className="min-h-[44px] inline-flex items-center gap-2 font-semibold text-[#1E3A5F]"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
