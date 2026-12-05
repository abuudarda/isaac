import test from 'node:test';
import assert from 'node:assert/strict';
import { TRANSLATIONS } from './translations';
import { CORE_SERVICES, FORM_SERVICE_OPTIONS, WHY_CHOOSE_US } from './site-data';
import { GALLERY_FILTERS } from './gallery-utils';
import {
  buildInspectionMailtoHref,
  buildSubmissionSummary,
  INITIAL_INSPECTION_FORM,
  validateInspectionForm,
} from './inspection-form';

test('EN and ES trust badges match requested exact labels', () => {
  assert.equal(TRANSLATIONS.en.hero.trustFreeInspection, 'Free Inspection');
  assert.equal(TRANSLATIONS.es.hero.trustFreeInspection, 'Inspección Gratis');
  assert.equal(TRANSLATIONS.en.hero.trustWarranty, '5-Year Warranty');
  assert.equal(TRANSLATIONS.es.hero.trustWarranty, 'Garantía de 5 Años');
});

test('EN and ES dictionaries cover all services, highlights, gallery filters, and form options', () => {
  for (const locale of ['en', 'es'] as const) {
    const dict = TRANSLATIONS[locale];

    for (const service of CORE_SERVICES) {
      assert.ok(dict.services.items[service.id]?.title);
      assert.ok(dict.services.items[service.id]?.description);
    }

    for (const item of WHY_CHOOSE_US) {
      assert.ok(dict.whyChooseUs.items[item.id]?.title);
      assert.ok(dict.whyChooseUs.items[item.id]?.description);
    }

    for (const filter of GALLERY_FILTERS) {
      assert.ok(dict.gallery.filters[filter]);
    }

    for (const option of FORM_SERVICE_OPTIONS) {
      assert.ok(dict.inspection.serviceOptionLabels[option]);
    }
  }
});

test('validateInspectionForm and buildInspectionMailtoHref support Spanish locale cleanly', () => {
  const esErrors = validateInspectionForm(INITIAL_INSPECTION_FORM, 'es');
  assert.equal(esErrors.fullName, 'Por favor ingrese su nombre completo.');
  assert.equal(
    esErrors.phone,
    'Por favor ingrese un número de teléfono válido de 10 dígitos.'
  );

  const summary = buildSubmissionSummary(
    {
      fullName: 'Carlos Mendez',
      phone: '3135550177',
      city: 'Dearborn',
      serviceNeeded: 'Complete Roof Replacement',
      details: 'Techo de 20 años',
    },
    new Date('2026-12-04T15:00:00.000Z')
  );

  const esMailto = buildInspectionMailtoHref(
    summary,
    '313detroitstronginnovation@gmail.com',
    'es'
  );
  const decoded = decodeURIComponent(esMailto);
  assert.ok(decoded.includes('Solicitud de Inspección Gratis'));
  assert.ok(decoded.includes('Reemplazo Completo de Techo'));
  assert.ok(decoded.includes('Dearborn'));
  assert.ok(decoded.includes('Innovation Builder Construction'));
});
