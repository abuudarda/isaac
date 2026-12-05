import {
  FORM_SERVICE_OPTIONS,
  SERVICE_AREAS,
  type ServiceAreaCity,
  type ServiceOption,
} from './site-data';
import { TRANSLATIONS, type Locale } from './translations';

export interface InspectionFormValues {
  fullName: string;
  phone: string;
  city: ServiceAreaCity;
  serviceNeeded: ServiceOption;
  details: string;
}

export interface InspectionFormErrors {
  fullName?: string;
  phone?: string;
  city?: string;
  serviceNeeded?: string;
  details?: string;
}

export interface InspectionSubmissionSummary {
  referenceId: string;
  fullName: string;
  formattedPhone: string;
  city: ServiceAreaCity;
  serviceNeeded: ServiceOption;
  details: string;
  submittedAtIso: string;
}

export const INITIAL_INSPECTION_FORM: InspectionFormValues = {
  fullName: '',
  phone: '',
  city: 'Detroit',
  serviceNeeded: 'Free Inspection',
  details: '',
};

const VALID_CITIES = new Set<string>([...SERVICE_AREAS, 'Other']);
const VALID_SERVICES = new Set<string>([...FORM_SERVICE_OPTIONS]);

/**
 * Strips non-numeric characters and normalizes an optional leading US country code "1".
 */
export function normalizePhoneDigits(input: string): string {
  const digitsOnly = input.replace(/\D/g, '');
  if (digitsOnly.length === 11 && digitsOnly.startsWith('1')) {
    return digitsOnly.slice(1);
  }
  return digitsOnly;
}

/**
 * Formats a 10-digit US phone number as (XXX) XXX-XXXX.
 * Returns the trimmed input unchanged if fewer or more than 10 digits are present.
 */
export function formatPhoneNumber(input: string): string {
  const digits = normalizePhoneDigits(input);
  if (digits.length !== 10) {
    return input.trim();
  }
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

/**
 * Validates the Free Inspection form fields and returns a map of localized field errors.
 */
export function validateInspectionForm(
  values: InspectionFormValues,
  locale: Locale = 'en'
): InspectionFormErrors {
  const errors: InspectionFormErrors = {};
  const messages = TRANSLATIONS[locale].inspection.validation;

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = messages.nameRequired;
  } else if (trimmedName.length < 2) {
    errors.fullName = messages.nameTooShort;
  }

  const digits = normalizePhoneDigits(values.phone);
  if (!values.phone.trim()) {
    errors.phone = messages.phoneRequired;
  } else if (digits.length !== 10) {
    errors.phone = messages.phoneInvalid;
  }

  if (!VALID_CITIES.has(values.city)) {
    errors.city = messages.cityRequired;
  }

  if (!VALID_SERVICES.has(values.serviceNeeded)) {
    errors.serviceNeeded = messages.serviceRequired;
  }

  if (values.details.trim().length > 1000) {
    errors.details = messages.detailsTooLong;
  }

  return errors;
}

export function hasValidationErrors(errors: InspectionFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

/**
 * Creates a deterministic, clean confirmation record for display after submission.
 */
export function buildSubmissionSummary(
  values: InspectionFormValues,
  now: Date = new Date()
): InspectionSubmissionSummary {
  const digits = normalizePhoneDigits(values.phone);
  const tail = digits.slice(-4).padStart(4, '0');
  const dayStamp = `${String(now.getMonth() + 1).padStart(2, '0')}${String(
    now.getDate()
  ).padStart(2, '0')}`;

  return {
    referenceId: `IBC-${dayStamp}-${tail}`,
    fullName: values.fullName.trim(),
    formattedPhone: formatPhoneNumber(values.phone),
    city: values.city,
    serviceNeeded: values.serviceNeeded,
    details: values.details.trim(),
    submittedAtIso: now.toISOString(),
  };
}

/**
 * Builds a properly encoded mailto: URL pre-filled with the user's inspection
 * request so mobile and desktop users can email Innovation Builder Construction in one tap.
 */
export function buildInspectionMailtoHref(
  summary: InspectionSubmissionSummary,
  recipientEmail: string,
  locale: Locale = 'en'
): string {
  const copy = TRANSLATIONS[locale].inspection;
  const localizedService = copy.serviceOptionLabels[summary.serviceNeeded];
  const localizedCity =
    summary.city === 'Other' ? copy.fields.cityOtherLabel : summary.city;

  const subject = `${copy.confirmation.mailtoSubjectPrefix} — ${localizedService} (${localizedCity}) [${summary.referenceId}]`;
  const bodyLines = [
    copy.confirmation.mailtoGreeting,
    '',
    copy.confirmation.mailtoIntro,
    '',
    `${copy.confirmation.mailtoNameLabel}: ${summary.fullName}`,
    `${copy.confirmation.mailtoPhoneLabel}: ${summary.formattedPhone}`,
    `${copy.confirmation.mailtoCityLabel}: ${localizedCity}`,
    `${copy.confirmation.mailtoServiceLabel}: ${localizedService}`,
    `${copy.confirmation.mailtoReferenceLabel}: ${summary.referenceId}`,
  ];

  if (summary.details) {
    bodyLines.push(`${copy.confirmation.mailtoDetailsLabel}: ${summary.details}`);
  }

  bodyLines.push('', copy.confirmation.mailtoClosing);

  return `mailto:${recipientEmail}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}
