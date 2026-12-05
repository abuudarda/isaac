'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  INITIAL_INSPECTION_FORM,
  type InspectionFormValues,
} from '@/lib/inspection-form';
import type { ServiceAreaCity, ServiceOption } from '@/lib/site-data';
import type { Locale } from '@/lib/translations';
import FreeInspectionSection from './FreeInspectionSection';
import HeroSection from './HeroSection';
import MobileStickyBar from './MobileStickyBar';
import ProjectGallery from './ProjectGallery';
import ScrollProgressBar from './ScrollProgressBar';
import ServiceAreasSection from './ServiceAreasSection';
import ServicesSection from './ServicesSection';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';
import WhyChooseUsStrip from './WhyChooseUsStrip';

export default function LandingPageShell() {
  const [locale, setLocale] = useState<Locale>('en');
  const [formValues, setFormValues] = useState<InspectionFormValues>(
    INITIAL_INSPECTION_FORM
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const handleFieldChange = useCallback(
    <K extends keyof InspectionFormValues>(
      field: K,
      value: InspectionFormValues[K]
    ) => {
      setFormValues((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const scrollToInspectionForm = useCallback(() => {
    const formSection = document.getElementById('free-inspection');
    if (formSection) {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      formSection.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }, []);

  const handleSelectService = useCallback(
    (service: ServiceOption) => {
      setFormValues((prev) => ({ ...prev, serviceNeeded: service }));
      scrollToInspectionForm();
    },
    [scrollToInspectionForm]
  );

  const handleSelectCity = useCallback(
    (city: ServiceAreaCity) => {
      setFormValues((prev) => ({ ...prev, city }));
      scrollToInspectionForm();
    },
    [scrollToInspectionForm]
  );

  const handleResetForm = useCallback(() => {
    setFormValues(INITIAL_INSPECTION_FORM);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827] overflow-x-clip">
      <ScrollProgressBar />
      <SiteHeader locale={locale} onLocaleChange={setLocale} />

      <main className="flex-1 overflow-x-hidden">
        <HeroSection locale={locale} />
        <ServicesSection
          locale={locale}
          onSelectService={handleSelectService}
        />
        <WhyChooseUsStrip locale={locale} />
        <ProjectGallery locale={locale} />
        <ServiceAreasSection
          locale={locale}
          selectedCity={formValues.city}
          onSelectCity={handleSelectCity}
        />
        <FreeInspectionSection
          locale={locale}
          formValues={formValues}
          onFieldChange={handleFieldChange}
          onResetForm={handleResetForm}
        />
      </main>

      <SiteFooter locale={locale} />
      <MobileStickyBar locale={locale} />
    </div>
  );
}
