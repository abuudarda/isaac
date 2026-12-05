'use client';

import { ClipboardCheck, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/site-data';
import { TRANSLATIONS, type Locale } from '@/lib/translations';

interface MobileStickyBarProps {
  locale: Locale;
}

export default function MobileStickyBar({ locale }: MobileStickyBarProps) {
  const copy = TRANSLATIONS[locale].mobileStickyBar;

  return (
    <div
      data-testid="mobile-sticky-bar"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-[#E5E7EB] px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-2px_10px_rgba(17,24,39,0.06)]"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={BUSINESS_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 rounded-md border border-[#111827] bg-white text-[#111827] text-sm font-semibold active:scale-[0.99] transition-transform whitespace-nowrap"
          aria-label={`${copy.callAriaPrefix} ${BUSINESS_INFO.phoneDisplay}`}
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{copy.callNow}</span>
        </a>

        <a
          href="#free-inspection"
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2.5 rounded-md bg-[#1E3A5F] text-white text-sm font-semibold active:scale-[0.99] transition-transform whitespace-nowrap"
        >
          <ClipboardCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{copy.freeInspection}</span>
        </a>
      </div>
    </div>
  );
}
