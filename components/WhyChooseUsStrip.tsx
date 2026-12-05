import { Award, ClipboardCheck, MapPin } from 'lucide-react';
import { WHY_CHOOSE_US } from '@/lib/site-data';
import { TRANSLATIONS, type Locale } from '@/lib/translations';
import ScrollReveal from './ScrollReveal';

interface WhyChooseUsStripProps {
  locale: Locale;
}

function HighlightIcon({ name }: { name: 'clipboard' | 'award' | 'mapPin' }) {
  switch (name) {
    case 'clipboard':
      return <ClipboardCheck className="w-5 h-5 text-[#1E3A5F] shrink-0" strokeWidth={1.75} aria-hidden="true" />;
    case 'award':
      return <Award className="w-5 h-5 text-[#1E3A5F] shrink-0" strokeWidth={1.75} aria-hidden="true" />;
    case 'mapPin':
      return <MapPin className="w-5 h-5 text-[#1E3A5F] shrink-0" strokeWidth={1.75} aria-hidden="true" />;
  }
}

export default function WhyChooseUsStrip({ locale }: WhyChooseUsStripProps) {
  const copy = TRANSLATIONS[locale].whyChooseUs;

  return (
    <section
      aria-label={copy.sectionAriaLabel}
      className="scroll-mt-16 md:scroll-mt-20 bg-[#F7F7F8] border-y border-[#E5E7EB]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB]">
          {WHY_CHOOSE_US.map((item, idx) => {
            const localized = copy.items[item.id] ?? {
              title: item.title,
              description: item.description,
            };

            return (
              <div
                key={item.id}
                className={`py-6 first:pt-0 last:pb-0 md:py-0 ${
                  idx === 0
                    ? 'md:pr-8'
                    : idx === 1
                      ? 'md:px-8'
                      : 'md:pl-8'
                }`}
              >
                <ScrollReveal staggerIndex={idx} className="flex items-start gap-3.5">
                  <div className="mt-0.5 w-10 h-10 rounded-md border border-[#E5E7EB] bg-white flex items-center justify-center shrink-0">
                    <HighlightIcon name={item.iconName} />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-bold tracking-tight text-[#111827]">
                      {localized.title}
                    </h2>
                    <p className="mt-1.5 text-base text-[#4B5563] leading-relaxed">
                      {localized.description}
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
