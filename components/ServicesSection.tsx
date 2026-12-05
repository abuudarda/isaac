'use client';

import { ArrowUpRight, Home, Layers, Shield } from 'lucide-react';
import { CORE_SERVICES, type ServiceOption } from '@/lib/site-data';
import { TRANSLATIONS, type Locale } from '@/lib/translations';
import ScrollReveal from './ScrollReveal';

interface ServicesSectionProps {
  locale: Locale;
  onSelectService: (service: ServiceOption) => void;
}

function ServiceIcon({ name }: { name: 'home' | 'layers' | 'shield' }) {
  switch (name) {
    case 'home':
      return <Home className="w-5 h-5 text-[#1E3A5F]" strokeWidth={1.75} aria-hidden="true" />;
    case 'layers':
      return <Layers className="w-5 h-5 text-[#1E3A5F]" strokeWidth={1.75} aria-hidden="true" />;
    case 'shield':
      return <Shield className="w-5 h-5 text-[#1E3A5F]" strokeWidth={1.75} aria-hidden="true" />;
  }
}

export default function ServicesSection({
  locale,
  onSelectService,
}: ServicesSectionProps) {
  const copy = TRANSLATIONS[locale].services;

  return (
    <section id="services" className="scroll-mt-16 md:scroll-mt-20 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <p className="text-sm font-semibold text-[#1E3A5F]">{copy.kicker}</p>
          <h2 className="mt-2 font-display font-bold tracking-tight text-[#111827] text-2xl sm:text-3xl lg:text-4xl [text-wrap:balance]">
            {copy.heading}
          </h2>
          <p className="mt-3 text-base text-[#4B5563] leading-relaxed">
            {copy.subheading}
          </p>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {CORE_SERVICES.map((service, index) => {
            const localized = copy.items[service.id] ?? {
              title: service.title,
              description: service.description,
            };

            return (
              <ScrollReveal key={service.id} staggerIndex={index} className="h-full">
                <article className="group flex flex-col justify-between h-full rounded-lg border border-[#E5E7EB] bg-white p-6 sm:p-7 hover:border-[#1E3A5F]/50 transition-colors duration-150">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-md border border-[#E5E7EB] bg-[#F7F7F8] flex items-center justify-center">
                        <ServiceIcon name={service.iconName} />
                      </div>
                      <span className="font-display text-sm font-semibold text-[#6B7280] tabular-nums">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-[#111827]">
                      {localized.title}
                    </h3>

                    <p className="mt-2.5 text-base text-[#4B5563] leading-relaxed">
                      {localized.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#F3F4F6]">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.formServiceValue)}
                      aria-label={`${copy.cardAriaPrefix} ${localized.title}`}
                      className="inline-flex items-center gap-1.5 min-h-[44px] -my-2 text-sm font-semibold text-[#1E3A5F] hover:text-[#111827] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A5F] cursor-pointer"
                    >
                      <span>{copy.cardCta}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
