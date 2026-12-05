'use client';

import { MapPin, Phone } from 'lucide-react';
import {
  BUSINESS_INFO,
  SERVICE_AREAS,
  type ServiceAreaCity,
} from '@/lib/site-data';
import { TRANSLATIONS, type Locale } from '@/lib/translations';
import ScrollReveal from './ScrollReveal';

interface ServiceAreasSectionProps {
  locale: Locale;
  selectedCity: ServiceAreaCity;
  onSelectCity: (city: ServiceAreaCity) => void;
}

export default function ServiceAreasSection({
  locale,
  selectedCity,
  onSelectCity,
}: ServiceAreasSectionProps) {
  const copy = TRANSLATIONS[locale].serviceAreas;

  return (
    <section
      id="service-areas"
      className="scroll-mt-16 md:scroll-mt-20 bg-[#F7F7F8] border-y border-[#E5E7EB] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <ScrollReveal className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#1E3A5F]">{copy.kicker}</p>
            <h2 className="mt-2 font-display font-bold tracking-tight text-[#111827] text-2xl sm:text-3xl lg:text-4xl [text-wrap:balance]">
              {copy.heading}
            </h2>
            <p className="mt-3 text-base text-[#4B5563] leading-relaxed">
              {copy.subheading}
            </p>
          </ScrollReveal>

          <div className="lg:col-span-7">
            <div
              role="group"
              aria-label={copy.groupAriaLabel}
              className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3"
            >
              {SERVICE_AREAS.map((city, index) => {
                const isSelected = selectedCity === city;
                return (
                  <ScrollReveal key={city} staggerIndex={index}>
                    <button
                      type="button"
                      onClick={() => onSelectCity(city)}
                      aria-pressed={isSelected}
                      className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-md border text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] cursor-pointer ${
                        isSelected
                          ? 'bg-[#1E3A5F] border-[#1E3A5F] text-white'
                          : 'bg-white border-[#E5E7EB] text-[#111827] hover:border-[#1E3A5F] hover:text-[#1E3A5F]'
                      }`}
                    >
                      <MapPin
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isSelected ? 'text-white/90' : 'text-[#6B7280]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="truncate">{city}</span>
                    </button>
                  </ScrollReveal>
                );
              })}
            </div>

            <ScrollReveal
              staggerIndex={2}
              className="mt-6 pt-5 border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <p className="text-sm sm:text-base text-[#4B5563]">
                {copy.nearbyNote}
              </p>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 min-h-[44px] text-sm sm:text-base font-semibold text-[#1E3A5F] hover:text-[#111827] transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
