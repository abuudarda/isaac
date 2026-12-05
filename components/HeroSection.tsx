'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Check, Home, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, HERO_IMAGE } from '@/lib/site-data';
import { TRANSLATIONS, type Locale } from '@/lib/translations';

interface HeroSectionProps {
  locale: Locale;
}

export default function HeroSection({ locale }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const copy = TRANSLATIONS[locale].hero;

  return (
    <section
      id="top"
      className="scroll-mt-16 md:scroll-mt-20 bg-white border-b border-[#E5E7EB]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Minimal Trust Markers */}
            <div className="flex flex-wrap items-center gap-2.5 mb-5">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#F7F7F8] px-3 py-1.5 text-xs sm:text-sm font-medium text-[#111827] whitespace-nowrap">
                <Check className="w-3.5 h-3.5 text-[#1E3A5F] shrink-0" aria-hidden="true" />
                {copy.trustFreeInspection}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#F7F7F8] px-3 py-1.5 text-xs sm:text-sm font-medium text-[#111827] whitespace-nowrap">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1E3A5F] shrink-0" aria-hidden="true" />
                {copy.trustWarranty}
              </span>
            </div>

            <h1 className="font-display font-bold tracking-tight text-[#111827] text-[2rem] sm:text-[2.75rem] lg:text-[3.35rem] leading-[1.1] [text-wrap:balance]">
              {copy.headline}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-xl">
              {copy.subheadline}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="#free-inspection"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-md bg-[#1E3A5F] text-white text-base font-semibold hover:bg-[#162C49] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
              >
                <span>{copy.primaryCta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-md border border-[#111827] bg-white text-[#111827] text-base font-semibold hover:bg-[#F7F7F8] transition-colors duration-150 whitespace-nowrap tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {copy.secondaryCtaPrefix} {BUSINESS_INFO.phoneDisplay}
                </span>
              </a>
            </div>

            <p className="mt-5 text-sm text-[#4B5563]">{copy.servingLine}</p>
          </div>

          {/* Right Architectural Roof Image */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:min-h-[420px] lg:h-full rounded-lg overflow-hidden border border-[#E5E7EB] bg-[#F7F7F8]">
              {!imageError ? (
                <Image
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="object-cover object-center"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#F7F7F8] text-[#4B5563]">
                  <Home className="w-10 h-10 text-[#1E3A5F] mb-3" aria-hidden="true" />
                  <p className="font-display font-semibold text-[#111827]">
                    {BUSINESS_INFO.name}
                  </p>
                  <p className="text-sm mt-1">{copy.fallbackSubtitle}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
