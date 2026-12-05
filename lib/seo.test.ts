import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildRoofingContractorJsonLd,
  resolveSiteUrl,
  SEO_METADATA,
} from './seo';

test('SEO title and meta description follow length guidelines and include key Detroit roofing terms', () => {
  assert.ok(
    SEO_METADATA.title.length >= 30 && SEO_METADATA.title.length <= 60,
    `Expected title between 30-60 chars, got ${SEO_METADATA.title.length}`
  );
  assert.ok(
    SEO_METADATA.description.length >= 120 &&
      SEO_METADATA.description.length <= 160,
    `Expected description between 120-160 chars, got ${SEO_METADATA.description.length}`
  );

  const lowerDesc = SEO_METADATA.description.toLowerCase();
  assert.ok(lowerDesc.includes('detroit'));
  assert.ok(lowerDesc.includes('roofing'));
  assert.ok(lowerDesc.includes('siding'));
  assert.ok(lowerDesc.includes('free inspection'));
  assert.ok(lowerDesc.includes('5-year warranty'));
});

test('resolveSiteUrl handles valid URLs and safely ignores placeholders', () => {
  assert.equal(resolveSiteUrl(undefined), undefined);
  assert.equal(resolveSiteUrl('MY_APP_URL'), undefined);
  assert.equal(resolveSiteUrl('not-a-url'), undefined);
  assert.equal(
    resolveSiteUrl('https://innovationbuilder.example.com/path'),
    'https://innovationbuilder.example.com'
  );
});

test('buildRoofingContractorJsonLd includes required schema fields and all 8 service area cities', () => {
  const schema = buildRoofingContractorJsonLd('https://detroit.example.com');

  assert.equal(schema['@context'], 'https://schema.org');
  assert.equal(schema['@type'], 'RoofingContractor');
  assert.equal(schema.name, 'Innovation Builder Construction');
  assert.equal(schema.telephone, '+1-313-734-9158');
  assert.equal(schema.email, '313detroitstronginnovation@gmail.com');
  assert.equal(schema.url, 'https://detroit.example.com');
  assert.equal(
    schema.image,
    'https://detroit.example.com/images/hero-detroit-roofing.jpg'
  );

  const cities = schema.areaServed.map((city) => city.name);
  assert.deepEqual(cities, [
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
