import { Mail, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/site-data';
import { TRANSLATIONS, type Locale } from '@/lib/translations';
import ScrollReveal from './ScrollReveal';

interface SiteFooterProps {
  locale: Locale;
}

export default function SiteFooter({ locale }: SiteFooterProps) {
  const t = TRANSLATIONS[locale];
  const navItems = [
    { label: t.header.nav.services, href: '#services' },
    { label: t.header.nav.gallery, href: '#gallery' },
    { label: t.header.nav.serviceAreas, href: '#service-areas' },
    { label: t.header.nav.freeInspection, href: '#free-inspection' },
  ];

  return (
    <footer className="bg-[#F7F7F8] border-t border-[#E5E7EB] pt-12 pb-[calc(7rem+env(safe-area-inset-bottom))] md:pb-12">
      <ScrollReveal className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#E5E7EB]">
          {/* Brand & Warranty Note */}
          <div className="md:col-span-5">
            <p className="font-display text-lg font-bold tracking-tight text-[#111827]">
              {BUSINESS_INFO.name}
            </p>
            <p className="mt-2.5 text-sm sm:text-base text-[#4B5563] leading-relaxed max-w-md">
              {t.footer.tagline}
            </p>
            <p className="mt-3 inline-flex items-start gap-2 text-sm font-medium text-[#111827]">
              <ShieldCheck
                className="w-4 h-4 text-[#1E3A5F] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <span>{t.footer.warrantyNote}</span>
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-[#111827]">
              {t.footer.navigationHeading}
            </p>
            <ul className="mt-3 space-y-2">
              {navItems.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center min-h-[36px] text-sm text-[#4B5563] hover:text-[#111827] transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-[#111827]">
              {t.footer.contactHeading}
            </p>
            <div className="mt-3 space-y-2.5">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-2.5 min-h-[40px] text-sm sm:text-base font-semibold text-[#111827] hover:text-[#1E3A5F] transition-colors duration-150 tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#1E3A5F] shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS_INFO.emailHref}
                className="flex items-center gap-2.5 min-h-[40px] text-sm text-[#4B5563] hover:text-[#111827] transition-colors duration-150 break-all"
              >
                <Mail className="w-4 h-4 text-[#1E3A5F] shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-[#4B5563]">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}.{' '}
            {t.footer.rightsReserved}
          </p>
          <p>{BUSINESS_INFO.region}</p>
        </div>
      </ScrollReveal>
    </footer>
  );
}
