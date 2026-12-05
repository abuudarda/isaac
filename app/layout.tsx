import type { Metadata } from 'next';
import { DM_Sans, Plus_Jakarta_Sans } from 'next/font/google';
import {
  buildRoofingContractorJsonLd,
  resolveSiteUrl,
  SEO_METADATA,
} from '@/lib/seo';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const resolvedSiteUrl = resolveSiteUrl(process.env.APP_URL);

export const metadata: Metadata = {
  ...(resolvedSiteUrl ? { metadataBase: new URL(resolvedSiteUrl) } : {}),
  title: SEO_METADATA.title,
  description: SEO_METADATA.description,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: SEO_METADATA.title,
    description: SEO_METADATA.description,
    siteName: SEO_METADATA.siteName,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: SEO_METADATA.heroImagePath,
        width: 1408,
        height: 768,
        alt: SEO_METADATA.heroImageAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_METADATA.title,
    description: SEO_METADATA.description,
    images: [SEO_METADATA.heroImagePath],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const roofingContractorSchema = buildRoofingContractorJsonLd(
    process.env.APP_URL
  );

  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(roofingContractorSchema),
          }}
        />
      </head>
      <body
        className="font-sans antialiased bg-white text-[#111827] selection:bg-[#1E3A5F] selection:text-white overflow-x-clip"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
