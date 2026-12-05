import { BUSINESS_INFO, CORE_SERVICES, HERO_IMAGE, SERVICE_AREAS } from './site-data';

export const SEO_METADATA = {
  title: 'Innovation Builder Construction | Detroit Roofing & Siding',
  description:
    'Detroit roofing and siding experts for roof replacements, new shingles, and siding. Book a free inspection backed by our 5-year warranty.',
  siteName: BUSINESS_INFO.name,
  telephoneSchema: '+1-313-734-9158',
  heroImagePath: HERO_IMAGE.src,
  heroImageAlt: HERO_IMAGE.alt,
} as const;

/**
 * Resolves a valid canonical base URL from APP_URL, returning undefined for
 * unset or placeholder values so Next.js metadataBase never throws.
 */
export function resolveSiteUrl(rawAppUrl?: string): string | undefined {
  if (!rawAppUrl) return undefined;
  const trimmed = rawAppUrl.trim();
  if (!trimmed || trimmed === 'MY_APP_URL') return undefined;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return undefined;
    }
    return parsed.origin;
  } catch {
    return undefined;
  }
}

export interface RoofingContractorJsonLd {
  '@context': 'https://schema.org';
  '@type': 'RoofingContractor';
  name: string;
  description: string;
  telephone: string;
  email: string;
  url?: string;
  image: string;
  address: {
    '@type': 'PostalAddress';
    addressLocality: string;
    addressRegion: string;
    addressCountry: string;
  };
  areaServed: Array<{
    '@type': 'City';
    name: string;
    containedInPlace: {
      '@type': 'State';
      name: string;
    };
  }>;
  hasOfferCatalog: {
    '@type': 'OfferCatalog';
    name: string;
    itemListElement: Array<{
      '@type': 'Offer';
      itemOffered: {
        '@type': 'Service';
        name: string;
        description: string;
      };
    }>;
  };
}

export function buildRoofingContractorJsonLd(
  rawAppUrl?: string
): RoofingContractorJsonLd {
  const siteUrl = resolveSiteUrl(rawAppUrl);
  const imageUrl = siteUrl
    ? `${siteUrl}${SEO_METADATA.heroImagePath}`
    : SEO_METADATA.heroImagePath;

  return {
    '@context': 'https://schema.org',
    '@type': 'RoofingContractor',
    name: BUSINESS_INFO.name,
    description: SEO_METADATA.description,
    telephone: SEO_METADATA.telephoneSchema,
    email: BUSINESS_INFO.email,
    ...(siteUrl ? { url: siteUrl } : {}),
    image: imageUrl,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Detroit',
      addressRegion: 'MI',
      addressCountry: 'US',
    },
    areaServed: SERVICE_AREAS.map((city) => ({
      '@type': 'City',
      name: city,
      containedInPlace: {
        '@type': 'State',
        name: 'Michigan',
      },
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Roofing & Siding Services',
      itemListElement: [
        ...CORE_SERVICES.map((service) => ({
          '@type': 'Offer' as const,
          itemOffered: {
            '@type': 'Service' as const,
            name: service.title,
            description: service.description,
          },
        })),
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Free Roof & Siding Inspection',
            description:
              'Complimentary no-obligation roof and siding inspection in Metro Detroit with written estimates backed by our 5-year workmanship warranty.',
          },
        },
      ],
    },
  };
}
