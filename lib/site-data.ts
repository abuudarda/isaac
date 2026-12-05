export const BUSINESS_INFO = {
  name: 'Innovation Builder Construction',
  shortName: 'Innovation Builder',
  phoneDisplay: '(313) 734-9158',
  phoneHref: 'tel:+13137349158',
  email: '313detroitstronginnovation@gmail.com',
  emailHref: 'mailto:313detroitstronginnovation@gmail.com',
  region: 'Metro Detroit, MI',
  warrantyHeadline: '5-Year Warranty',
  warrantyNote: 'Every complete roof replacement, shingle installation, and siding project is backed by our 5-year workmanship warranty.',
} as const;

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Service Areas', href: '#service-areas' },
  { label: 'Free Inspection', href: '#free-inspection' },
] as const;

export const SERVICE_AREAS = [
  'Detroit',
  'Dearborn',
  'Dearborn Heights',
  'Taylor',
  'Lincoln Park',
  'Southfield',
  'Warren',
  'Livonia',
] as const;

export type ServiceAreaCity = (typeof SERVICE_AREAS)[number] | 'Other';

export const FORM_SERVICE_OPTIONS = [
  'Complete Roof Replacement',
  'New Shingles',
  'Siding',
  'Free Inspection',
] as const;

export type ServiceOption = (typeof FORM_SERVICE_OPTIONS)[number];

export interface CoreService {
  id: string;
  number: string;
  title: string;
  description: string;
  formServiceValue: ServiceOption;
  iconName: 'home' | 'layers' | 'shield';
}

export const CORE_SERVICES: readonly CoreService[] = [
  {
    id: 'complete-roof-replacement',
    number: '01',
    title: 'Complete Roof Replacement',
    description:
      'Full tear-off, deck inspection, and complete roof replacement built for long-term structural protection.',
    formServiceValue: 'Complete Roof Replacement',
    iconName: 'home',
  },
  {
    id: 'new-shingle-installation',
    number: '02',
    title: 'New Shingle Installation',
    description:
      'Durable, weather-ready architectural shingles engineered to handle Michigan wind, snow, and freeze-thaw cycles.',
    formServiceValue: 'New Shingles',
    iconName: 'layers',
  },
  {
    id: 'siding-services',
    number: '03',
    title: 'Siding Installation & Repair',
    description:
      'Clean exterior protection, crisp trim work, and lasting curb appeal tailored to Metro Detroit homes.',
    formServiceValue: 'Siding',
    iconName: 'shield',
  },
] as const;

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: 'clipboard' | 'award' | 'mapPin';
}

export const WHY_CHOOSE_US: readonly WhyChooseUsItem[] = [
  {
    id: 'free-inspections',
    title: 'Free No-Obligation Inspections',
    description:
      'Honest roof and siding evaluations with clear, upfront written estimates and zero sales pressure.',
    iconName: 'clipboard',
  },
  {
    id: 'five-year-warranty',
    title: '5-Year Workmanship Warranty',
    description:
      'Written 5-year workmanship coverage on every replacement and siding installation we complete.',
    iconName: 'award',
  },
  {
    id: 'local-metro-detroit',
    title: 'Local Metro Detroit Crew',
    description:
      'Dedicated local installers who know Michigan building codes, drainage, and four-season durability.',
    iconName: 'mapPin',
  },
] as const;

/**
 * HERO PHOTO
 * To replace the hero image later, place your photo inside /public/images/
 * and update `src` below. Recommended aspect ratio: 16:9 (e.g. 1600x900).
 */
export const HERO_IMAGE = {
  src: '/images/hero-detroit-roofing.jpg',
  alt: 'Newly completed charcoal architectural shingle roof and crisp white siding on a Metro Detroit colonial home',
  width: 1408,
  height: 768,
} as const;

export interface GalleryProject {
  id: string;
  title: string;
  city: string;
  category: 'Roof Replacement' | 'New Shingles' | 'Siding';
  /**
   * Swap `imageSrc` with your own photo placed in /public/images/
   * Recommended aspect ratio: 4:3 (e.g. 1200x900).
   */
  imageSrc: string;
  imageAlt: string;
  imageClassName?: string;
}

/**
 * PROJECT PHOTO GALLERY (6 SLOTS)
 * Easily swap in your real project photos by replacing the files in /public/images/
 * or changing the `imageSrc`, `title`, and `city` fields below.
 */
export const GALLERY_PROJECTS: readonly GalleryProject[] = [
  {
    // GALLERY SLOT 1 — Replace /public/images/project-dearborn-shingles.jpg with your Dearborn photo
    id: 'dearborn-shingles',
    title: 'Shingle Replacement',
    city: 'Dearborn',
    category: 'New Shingles',
    imageSrc: '/images/project-dearborn-shingles.jpg',
    imageAlt: 'New charcoal architectural asphalt shingles installed on a brick residential home in Dearborn',
  },
  {
    // GALLERY SLOT 2 — Replace /public/images/project-livonia-roof.jpg with your Livonia photo
    id: 'livonia-roof-replacement',
    title: 'Full Roof Tear-Off',
    city: 'Livonia',
    category: 'Roof Replacement',
    imageSrc: '/images/project-livonia-roof.jpg',
    imageAlt: 'Full roof replacement with dark slate architectural shingles on a Livonia ranch home',
  },
  {
    // GALLERY SLOT 3 — Replace /public/images/project-taylor-siding.jpg with your Taylor siding photo
    id: 'taylor-siding-install',
    title: 'Vinyl Siding & Trim',
    city: 'Taylor',
    category: 'Siding',
    imageSrc: '/images/project-taylor-siding.jpg',
    imageAlt: 'Clean cool-gray horizontal vinyl siding and white window trim installed on a Taylor home',
  },
  {
    // GALLERY SLOT 4 — Replace /public/images/project-southfield-shingles.jpg with your Southfield roof photo
    id: 'southfield-roof-detail',
    title: 'Shingles & Flashing',
    city: 'Southfield',
    category: 'New Shingles',
    imageSrc: '/images/project-southfield-shingles.jpg',
    imageAlt: 'Steep-pitch charcoal architectural shingles with precision valley metal flashing in Southfield',
  },
  {
    // GALLERY SLOT 5 — Replace /public/images/project-warren-siding.jpg with your Warren siding photo
    id: 'warren-exterior-siding',
    title: 'Siding & Roof Update',
    city: 'Warren',
    category: 'Siding',
    imageSrc: '/images/project-warren-siding.jpg',
    imageAlt: 'Renovated bungalow home in Warren featuring new steel-blue siding, crisp white trim, and dark gray shingles',
  },
  {
    // GALLERY SLOT 6 — Replace /public/images/project-detroit-roof.jpg with your Detroit project photo
    id: 'detroit-full-roof',
    title: 'Roof & Dormer Refresh',
    city: 'Detroit',
    category: 'Roof Replacement',
    imageSrc: '/images/project-detroit-roof.jpg',
    imageAlt: 'Completed roof replacement and dormer shingle installation on a classic brick colonial home in Detroit',
    imageClassName: 'object-[82%_26%] scale-[1.35]',
  },
] as const;
