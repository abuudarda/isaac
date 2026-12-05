'use client';

import { type FormEvent, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  Phone,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  buildInspectionMailtoHref,
  buildSubmissionSummary,
  hasValidationErrors,
  type InspectionFormErrors,
  type InspectionFormValues,
  type InspectionSubmissionSummary,
  validateInspectionForm,
} from '@/lib/inspection-form';
import {
  BUSINESS_INFO,
  FORM_SERVICE_OPTIONS,
  SERVICE_AREAS,
  type ServiceAreaCity,
  type ServiceOption,
} from '@/lib/site-data';
import { TRANSLATIONS, type Locale } from '@/lib/translations';
import ScrollReveal from './ScrollReveal';

interface FreeInspectionSectionProps {
  locale: Locale;
  formValues: InspectionFormValues;
  onFieldChange: <K extends keyof InspectionFormValues>(
    field: K,
    value: InspectionFormValues[K]
  ) => void;
  onResetForm: () => void;
}

export default function FreeInspectionSection({
  locale,
  formValues,
  onFieldChange,
  onResetForm,
}: FreeInspectionSectionProps) {
  const [errors, setErrors] = useState<InspectionFormErrors>({});
  const [submission, setSubmission] =
    useState<InspectionSubmissionSummary | null>(null);
  const copy = TRANSLATIONS[locale].inspection;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateInspectionForm(formValues, locale);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmission(buildSubmissionSummary(formValues));
  };

  const handleStartNewRequest = () => {
    setSubmission(null);
    setErrors({});
    onResetForm();
  };

  return (
    <section
      id="free-inspection"
      className="scroll-mt-16 md:scroll-mt-20 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Direct Contact & Trust Info (Above form on mobile, left column on desktop) */}
          <ScrollReveal className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#1E3A5F]">
              {copy.kicker}
            </p>
            <h2 className="mt-2 font-display font-bold tracking-tight text-[#111827] text-2xl sm:text-3xl lg:text-4xl [text-wrap:balance]">
              {copy.heading}
            </h2>
            <p className="mt-3 text-base text-[#4B5563] leading-relaxed">
              {copy.intro}
            </p>

            {/* Direct Tap-to-Call & Tap-to-Email Blocks */}
            <div className="mt-7 space-y-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-4 min-h-[68px] p-4 rounded-lg border border-[#E5E7EB] bg-[#F7F7F8] hover:border-[#1E3A5F] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
              >
                <div className="w-11 h-11 rounded-md bg-[#1E3A5F] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="block text-xs font-medium text-[#4B5563]">
                    {copy.callBlockLabel}
                  </span>
                  <span className="block font-display text-lg font-bold text-[#111827] tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.emailHref}
                className="flex items-center gap-4 min-h-[68px] p-4 rounded-lg border border-[#E5E7EB] bg-[#F7F7F8] hover:border-[#1E3A5F] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
              >
                <div className="w-11 h-11 rounded-md border border-[#E5E7EB] bg-white text-[#1E3A5F] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <span className="block text-xs font-medium text-[#4B5563]">
                    {copy.emailBlockLabel}
                  </span>
                  <span className="block text-sm sm:text-[15px] font-semibold text-[#111827] break-all">
                    {BUSINESS_INFO.email}
                  </span>
                </div>
              </a>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E5E7EB] flex items-start gap-2.5 text-sm text-[#4B5563]">
              <ShieldCheck
                className="w-4 h-4 text-[#1E3A5F] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <span>{copy.warrantyNote}</span>
            </div>
          </ScrollReveal>

          {/* Inspection Request Form */}
          <ScrollReveal staggerIndex={1} className="lg:col-span-7">
            <div className="rounded-lg border border-[#E5E7EB] bg-[#F7F7F8] p-5 sm:p-8">
              {submission ? (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  role="status"
                  aria-live="polite"
                  className="bg-white rounded-md border border-[#E5E7EB] p-6 sm:p-7"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md bg-[#1E3A5F]/10 text-[#1E3A5F] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#111827]">
                        {copy.confirmation.heading}
                      </h3>
                      <p className="text-sm text-[#4B5563] tabular-nums">
                        {copy.confirmation.referencePrefix}
                        {submission.referenceId}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-base text-[#4B5563] leading-relaxed">
                    {copy.confirmation.thankYouPrefix}{' '}
                    <strong className="text-[#111827]">
                      {submission.fullName}
                    </strong>
                    . {copy.confirmation.requestForMiddle}{' '}
                    <strong className="text-[#111827]">
                      {copy.serviceOptionLabels[submission.serviceNeeded]}
                    </strong>{' '}
                    {copy.confirmation.inCityMiddle}{' '}
                    <strong className="text-[#111827]">
                      {submission.city === 'Other'
                        ? copy.fields.cityOtherLabel
                        : submission.city}
                    </strong>{' '}
                    {copy.confirmation.reachOutMiddle}{' '}
                    <strong className="text-[#111827] tabular-nums">
                      {submission.formattedPhone}
                    </strong>{' '}
                    {copy.confirmation.confirmSuffix}
                  </p>

                  {submission.details && (
                    <div className="mt-4 pt-4 border-t border-[#E5E7EB] text-sm text-[#4B5563]">
                      <span className="font-medium text-[#111827]">
                        {copy.confirmation.projectNotesLabel}{' '}
                      </span>
                      {submission.details}
                    </div>
                  )}

                  <div className="mt-5 pt-5 border-t border-[#E5E7EB]">
                    <p className="text-sm text-[#4B5563]">
                      {copy.confirmation.fallbackPrompt}
                    </p>

                    <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-md bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162C49] transition-colors duration-150 whitespace-nowrap tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
                      >
                        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>
                          {copy.confirmation.callButtonPrefix}{' '}
                          {BUSINESS_INFO.phoneDisplay}
                        </span>
                      </a>

                      <a
                        href={buildInspectionMailtoHref(
                          submission,
                          BUSINESS_INFO.email,
                          locale
                        )}
                        aria-label={`${copy.confirmation.emailButtonAriaPrefix} ${BUSINESS_INFO.email}`}
                        className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-md border border-[#111827] bg-white text-[#111827] text-sm font-semibold hover:bg-[#F7F7F8] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
                      >
                        <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{copy.confirmation.emailButtonLabel}</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={handleStartNewRequest}
                      className="mt-3 inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-[#4B5563] hover:text-[#111827] transition-colors duration-150 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{copy.confirmation.submitAnotherButton}</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="inspection-full-name"
                        className="block text-sm font-semibold text-[#111827] mb-1.5"
                      >
                        {copy.fields.fullNameLabel}{' '}
                        <span className="text-[#B91C1C]">*</span>
                      </label>
                      <input
                        id="inspection-full-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder={copy.fields.fullNamePlaceholder}
                        value={formValues.fullName}
                        onChange={(event) => {
                          onFieldChange('fullName', event.target.value);
                          if (errors.fullName) {
                            setErrors((prev) => ({ ...prev, fullName: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={
                          errors.fullName ? 'inspection-full-name-error' : undefined
                        }
                        className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-md border bg-white text-base text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] ${
                          errors.fullName ? 'border-[#B91C1C]' : 'border-[#D1D5DB]'
                        }`}
                      />
                      {errors.fullName && (
                        <p
                          id="inspection-full-name-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#B91C1C]"
                        >
                          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="inspection-phone"
                        className="block text-sm font-semibold text-[#111827] mb-1.5"
                      >
                        {copy.fields.phoneLabel}{' '}
                        <span className="text-[#B91C1C]">*</span>
                      </label>
                      <input
                        id="inspection-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        placeholder={copy.fields.phonePlaceholder}
                        value={formValues.phone}
                        onChange={(event) => {
                          onFieldChange('phone', event.target.value);
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? 'inspection-phone-error' : undefined
                        }
                        className={`w-full min-h-[48px] px-3.5 py-2.5 rounded-md border bg-white text-base text-[#111827] placeholder:text-[#6B7280] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] ${
                          errors.phone ? 'border-[#B91C1C]' : 'border-[#D1D5DB]'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="inspection-phone-error"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#B91C1C]"
                        >
                          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {/* City */}
                    <div>
                      <label
                        htmlFor="inspection-city"
                        className="block text-sm font-semibold text-[#111827] mb-1.5"
                      >
                        {copy.fields.cityLabel}
                      </label>
                      <select
                        id="inspection-city"
                        name="city"
                        value={formValues.city}
                        onChange={(event) =>
                          onFieldChange('city', event.target.value as ServiceAreaCity)
                        }
                        className="w-full min-h-[48px] px-3.5 py-2.5 rounded-md border border-[#D1D5DB] bg-white text-base text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
                      >
                        {SERVICE_AREAS.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                        <option value="Other">{copy.fields.cityOtherLabel}</option>
                      </select>
                    </div>

                    {/* Service Needed */}
                    <div>
                      <label
                        htmlFor="inspection-service"
                        className="block text-sm font-semibold text-[#111827] mb-1.5"
                      >
                        {copy.fields.serviceLabel}
                      </label>
                      <select
                        id="inspection-service"
                        name="serviceNeeded"
                        value={formValues.serviceNeeded}
                        onChange={(event) =>
                          onFieldChange(
                            'serviceNeeded',
                            event.target.value as ServiceOption
                          )
                        }
                        className="w-full min-h-[48px] px-3.5 py-2.5 rounded-md border border-[#D1D5DB] bg-white text-base text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#1E3A5F]"
                      >
                        {FORM_SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {copy.serviceOptionLabels[option]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Brief Details */}
                  <div>
                    <label
                      htmlFor="inspection-details"
                      className="block text-sm font-semibold text-[#111827] mb-1.5"
                    >
                      {copy.fields.detailsLabel}{' '}
                      <span className="font-normal text-[#4B5563]">
                        {copy.fields.optionalTag}
                      </span>
                    </label>
                    <textarea
                      id="inspection-details"
                      name="details"
                      rows={3}
                      placeholder={copy.fields.detailsPlaceholder}
                      value={formValues.details}
                      onChange={(event) => onFieldChange('details', event.target.value)}
                      className="w-full px-3.5 py-3 rounded-md border border-[#D1D5DB] bg-white text-base text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[50px] px-6 py-3 rounded-md bg-[#1E3A5F] text-white text-base font-semibold hover:bg-[#162C49] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] cursor-pointer"
                  >
                    {copy.submitButton}
                  </button>

                  <p className="text-xs sm:text-sm text-[#4B5563] text-center">
                    {copy.privacyNote}
                  </p>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
