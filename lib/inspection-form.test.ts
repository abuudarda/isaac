import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildInspectionMailtoHref,
  buildSubmissionSummary,
  formatPhoneNumber,
  hasValidationErrors,
  INITIAL_INSPECTION_FORM,
  normalizePhoneDigits,
  validateInspectionForm,
} from './inspection-form';
import {
  BUSINESS_INFO,
  CORE_SERVICES,
  GALLERY_PROJECTS,
  SERVICE_AREAS,
} from './site-data';

test('normalizePhoneDigits strips formatting and optional US country code', () => {
  assert.equal(normalizePhoneDigits('(313) 734-9158'), '3137349158');
  assert.equal(normalizePhoneDigits('+1 313-734-9158'), '3137349158');
  assert.equal(normalizePhoneDigits('313.734.9158'), '3137349158');
  assert.equal(normalizePhoneDigits('313734'), '313734');
});

test('formatPhoneNumber formats 10-digit US phone numbers cleanly', () => {
  assert.equal(formatPhoneNumber('3137349158'), '(313) 734-9158');
  assert.equal(formatPhoneNumber('+1 (313) 555-0192'), '(313) 555-0192');
  assert.equal(formatPhoneNumber('313-555'), '313-555');
});

test('validateInspectionForm rejects missing name and invalid phone numbers', () => {
  const errors = validateInspectionForm(INITIAL_INSPECTION_FORM);
  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.fullName);
  assert.ok(errors.phone);

  const shortPhoneErrors = validateInspectionForm({
    ...INITIAL_INSPECTION_FORM,
    fullName: 'Marcus Holloway',
    phone: '313-555',
  });
  assert.equal(shortPhoneErrors.fullName, undefined);
  assert.ok(shortPhoneErrors.phone);
});

test('validateInspectionForm accepts valid request with any listed city or Other', () => {
  const errors = validateInspectionForm({
    fullName: 'Marcus Holloway',
    phone: '3135550192',
    city: 'Dearborn Heights',
    serviceNeeded: 'Complete Roof Replacement',
    details: 'Full tear-off needed before winter.',
  });
  assert.equal(hasValidationErrors(errors), false);

  const otherCityErrors = validateInspectionForm({
    fullName: 'Dana Brooks',
    phone: '+1 (313) 555-0144',
    city: 'Other',
    serviceNeeded: 'Siding',
    details: '',
  });
  assert.equal(hasValidationErrors(otherCityErrors), false);
});

test('buildSubmissionSummary produces formatted confirmation with deterministic reference ID', () => {
  const fixedDate = new Date('2026-12-04T15:00:00.000Z');
  const summary = buildSubmissionSummary(
    {
      fullName: '  Marcus Holloway  ',
      phone: '313-555-0192',
      city: 'Dearborn',
      serviceNeeded: 'New Shingles',
      details: '  Garage and main roof  ',
    },
    fixedDate
  );

  assert.equal(summary.referenceId, 'IBC-1204-0192');
  assert.equal(summary.fullName, 'Marcus Holloway');
  assert.equal(summary.formattedPhone, '(313) 555-0192');
  assert.equal(summary.city, 'Dearborn');
  assert.equal(summary.serviceNeeded, 'New Shingles');
  assert.equal(summary.details, 'Garage and main roof');
});

test('buildInspectionMailtoHref builds pre-filled email link with encoded fields', () => {
  const summary = buildSubmissionSummary(
    {
      fullName: 'Marcus Holloway',
      phone: '3135550192',
      city: 'Dearborn',
      serviceNeeded: 'Complete Roof Replacement',
      details: 'Leak near chimney',
    },
    new Date('2026-12-04T15:00:00.000Z')
  );

  const href = buildInspectionMailtoHref(summary, BUSINESS_INFO.email);
  assert.ok(href.startsWith('mailto:313detroitstronginnovation@gmail.com?subject='));
  const decoded = decodeURIComponent(href);
  assert.ok(decoded.includes('Complete Roof Replacement'));
  assert.ok(decoded.includes('Marcus Holloway'));
  assert.ok(decoded.includes('(313) 555-0192'));
  assert.ok(decoded.includes('Dearborn'));
  assert.ok(decoded.includes('Leak near chimney'));
  assert.ok(decoded.includes('IBC-1204-0192'));
});

test('site data matches exact Innovation Builder Construction business details', () => {
  assert.equal(BUSINESS_INFO.name, 'Innovation Builder Construction');
  assert.equal(BUSINESS_INFO.phoneDisplay, '(313) 734-9158');
  assert.equal(BUSINESS_INFO.phoneHref, 'tel:+13137349158');
  assert.equal(BUSINESS_INFO.email, '313detroitstronginnovation@gmail.com');
  assert.equal(
    BUSINESS_INFO.emailHref,
    'mailto:313detroitstronginnovation@gmail.com'
  );
  assert.equal(CORE_SERVICES.length, 3);
  assert.equal(GALLERY_PROJECTS.length, 6);
  assert.deepEqual([...SERVICE_AREAS], [
    'Detroit',
    'Dearborn',
    'Dearborn Heights',
    'Taylor',
    'Lincoln Park',
    'Southfield',
    'Warren',
    'Livonia',
  ]);
});
