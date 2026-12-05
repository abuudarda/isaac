'use client';

import {
  type TouchEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Home, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  filterProjectPhotos,
  GALLERY_FILTERS,
  type GalleryFilter,
  getNextPhotoIndex,
  getPrevPhotoIndex,
  type ProjectPhoto,
  resolveSwipeDirection,
} from '@/lib/gallery-utils';
import { TRANSLATIONS, type Locale } from '@/lib/translations';
import ScrollReveal from './ScrollReveal';

/**
 * ============================================================================
 * PROJECT_PHOTOS — Swap in your real job site photos in seconds
 * ----------------------------------------------------------------------------
 * 1. Drop local photos into /public/images/ and set `src: '/images/your-file.jpg'`
 *    (or register an external image host in next.config.ts to paste full URLs).
 * 2. Set `category` to 'Roofing' or 'Siding' so the filter tabs sort it automatically.
 * 3. Update `title`, `serviceType`, and `location` (city name).
 * Every card uses a locked 4:3 frame with object-cover, so vertical or horizontal
 * smartphone photos will stay crisp and never distort the grid.
 * ============================================================================
 */
export const PROJECT_PHOTOS: readonly ProjectPhoto[] = [
  {
    id: 'dearborn-shingles',
    src: '/images/project-dearborn-shingles.jpg',
    category: 'Roofing',
    title: 'Shingle Replacement',
    serviceType: 'New Shingle Installation',
    location: 'Dearborn',
    alt: 'New charcoal architectural asphalt shingles installed on a brick residential home in Dearborn',
  },
  {
    id: 'livonia-roof-replacement',
    src: '/images/project-livonia-roof.jpg',
    category: 'Roofing',
    title: 'Full Roof Tear-Off',
    serviceType: 'Complete Roof Replacement',
    location: 'Livonia',
    alt: 'Full roof replacement with dark slate architectural shingles on a Livonia ranch home',
  },
  {
    id: 'taylor-siding-install',
    src: '/images/project-taylor-siding.jpg',
    category: 'Siding',
    title: 'Vinyl Siding & Trim',
    serviceType: 'Siding Installation & Repair',
    location: 'Taylor',
    alt: 'Clean cool-gray horizontal vinyl siding and white window trim installed on a Taylor home',
  },
  {
    id: 'southfield-roof-detail',
    src: '/images/project-southfield-shingles.jpg',
    category: 'Roofing',
    title: 'Shingles & Flashing',
    serviceType: 'New Shingle Installation',
    location: 'Southfield',
    alt: 'Steep-pitch charcoal architectural shingles with precision valley metal flashing in Southfield',
  },
  {
    id: 'warren-exterior-siding',
    src: '/images/project-warren-siding.jpg',
    category: 'Siding',
    title: 'Siding & Exterior Update',
    serviceType: 'Siding Installation & Repair',
    location: 'Warren',
    alt: 'Renovated bungalow home in Warren featuring new steel-blue siding, crisp white trim, and dark gray shingles',
  },
  {
    id: 'detroit-full-roof',
    src: '/images/project-detroit-roof.jpg',
    category: 'Roofing',
    title: 'Complete Roof Refresh',
    serviceType: 'Complete Roof Replacement',
    location: 'Detroit',
    alt: 'Completed roof replacement and crisp white siding on a classic brick colonial home in Detroit',
  },
] as const;

interface ProjectGalleryProps {
  locale: Locale;
}

export default function ProjectGallery({ locale }: ProjectGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const copy = TRANSLATIONS[locale].gallery;

  const visiblePhotos = useMemo(
    () => filterProjectPhotos(PROJECT_PHOTOS, activeFilter),
    [activeFilter]
  );

  const selectedPhoto: ProjectPhoto | null =
    selectedIndex !== null && selectedIndex < visiblePhotos.length
      ? visiblePhotos[selectedIndex]
      : null;

  const handleFilterChange = (nextFilter: GalleryFilter) => {
    setActiveFilter(nextFilter);
    setSelectedIndex(null);
  };

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : getPrevPhotoIndex(prev, visiblePhotos.length)
    );
  }, [visiblePhotos.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : getNextPhotoIndex(prev, visiblePhotos.length)
    );
  }, [visiblePhotos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      } else if (event.key === 'ArrowLeft') {
        handlePrev();
      } else if (event.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.changedTouches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const touch = event.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !touch) return;

    const swipe = resolveSwipeDirection(
      start.x,
      start.y,
      touch.clientX,
      touch.clientY
    );
    if (swipe === 'next') {
      handleNext();
    } else if (swipe === 'prev') {
      handlePrev();
    }
  };

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const getLocalizedProject = (project: ProjectPhoto) => {
    const localized = copy.projects[project.id];
    return {
      title: localized?.title ?? project.title,
      serviceType: localized?.serviceType ?? project.serviceType,
      categoryLabel: copy.categories[project.category],
    };
  };

  return (
    <section id="gallery" className="scroll-mt-16 md:scroll-mt-20 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Minimalist Filter Tabs */}
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#1E3A5F]">{copy.kicker}</p>
            <h2 className="mt-2 font-display font-bold tracking-tight text-[#111827] text-2xl sm:text-3xl lg:text-4xl [text-wrap:balance]">
              {copy.heading}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={copy.tablistAriaLabel}
            className="inline-grid grid-cols-3 p-1 rounded-lg bg-[#F7F7F8] border border-[#E5E7EB] self-start md:self-auto w-full sm:w-auto"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(filter)}
                  className={`min-h-[44px] px-4 sm:px-5 rounded-md text-sm font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] cursor-pointer ${
                    isActive
                      ? 'bg-[#1E3A5F] text-white shadow-xs'
                      : 'text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  {copy.filters[filter]}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* 2-column grid on mobile, 3-column grid on desktop — uniform 4:3 frames */}
        <div
          data-testid="project-gallery-grid"
          className="mt-7 sm:mt-10 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6"
        >
          {visiblePhotos.map((project, index) => {
            const localized = getLocalizedProject(project);
            return (
              <ScrollReveal key={project.id} staggerIndex={index} className="h-full">
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`${copy.openFullscreenPrefix} ${localized.title} — ${project.location}`}
                  className="group flex flex-col w-full h-full text-left rounded-lg border border-[#E5E7EB] bg-white overflow-hidden hover:border-[#1E3A5F]/60 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] cursor-pointer"
                >
                  <div className="relative aspect-[4/3] w-full bg-[#F7F7F8] overflow-hidden shrink-0">
                    {!failedImages[project.id] ? (
                      <Image
                        src={project.src}
                        alt={project.alt}
                        fill
                        sizes="(max-width: 1024px) 50vw, 33vw"
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(project.id)}
                        className="object-cover object-center transition-transform duration-200 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-[#F7F7F8] text-[#4B5563]">
                        <Home className="w-6 h-6 text-[#1E3A5F] mb-2" aria-hidden="true" />
                        <span className="text-xs font-medium text-[#111827]">
                          {localized.title}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
                    <p className="font-display text-sm sm:text-[15px] font-semibold text-[#111827] leading-snug">
                      {localized.title} — {project.location}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-[#4B5563]">
                      {localized.categoryLabel} <span aria-hidden="true">·</span> {project.location}, MI
                    </p>
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Clean Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && selectedIndex !== null && (() => {
          const activeCopy = getLocalizedProject(selectedPhoto);
          return (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${activeCopy.serviceType} — ${selectedPhoto.location}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="fixed inset-0 z-50 bg-[#111827]/95 backdrop-blur-sm text-white flex flex-col justify-between"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Top Bar: Counter + Close (X) */}
              <div className="flex items-center justify-between px-4 sm:px-6 h-16 border-b border-white/10 shrink-0">
                <p className="text-sm font-medium text-white/80 tabular-nums">
                  {selectedIndex + 1} / {visiblePhotos.length}
                  <span className="mx-2 text-white/40" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-white/90">{activeCopy.categoryLabel}</span>
                </p>

                <button
                  type="button"
                  onClick={handleClose}
                  aria-label={copy.closeLightboxLabel}
                  className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-md text-white hover:bg-white/10 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
                >
                  <X className="w-6 h-6" aria-hidden="true" />
                </button>
              </div>

              {/* Main Photo Stage with Side Arrows */}
              <div
                onClick={handleClose}
                className="relative flex-1 flex items-center justify-center px-3 sm:px-16 py-4 overflow-hidden"
              >
                {visiblePhotos.length > 1 && (
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      handlePrev();
                    }}
                    aria-label={copy.prevLabel}
                    className="hidden sm:inline-flex items-center justify-center min-h-[48px] min-w-[48px] rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors duration-150 absolute left-4 lg:left-8 z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
                  >
                    <ChevronLeft className="w-6 h-6" aria-hidden="true" />
                  </button>
                )}

                <motion.div
                  key={selectedPhoto.id}
                  initial={{ opacity: 0.6, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  onClick={(event) => event.stopPropagation()}
                  className="relative w-full max-w-4xl aspect-[4/3] max-h-[70vh] rounded-md overflow-hidden bg-[#1F2937] border border-white/10"
                >
                  {!failedImages[selectedPhoto.id] ? (
                    <Image
                      src={selectedPhoto.src}
                      alt={selectedPhoto.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 896px"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white/75">
                      <Home className="w-8 h-8 mb-2" aria-hidden="true" />
                      <p className="text-sm">{selectedPhoto.alt}</p>
                    </div>
                  )}
                </motion.div>

                {visiblePhotos.length > 1 && (
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleNext();
                    }}
                    aria-label={copy.nextLabel}
                    className="hidden sm:inline-flex items-center justify-center min-h-[48px] min-w-[48px] rounded-md bg-white/10 hover:bg-white/20 text-white transition-colors duration-150 absolute right-4 lg:right-8 z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
                  >
                    <ChevronRight className="w-6 h-6" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Bottom Caption & Mobile Navigation Controls */}
              <div className="border-t border-white/10 bg-[#111827] px-4 sm:px-6 py-4 shrink-0">
                <div className="mx-auto max-w-4xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-base sm:text-lg font-semibold text-white">
                      {activeCopy.title}
                    </p>
                    <p className="text-sm text-white/75">
                      {activeCopy.serviceType}{' '}
                      <span aria-hidden="true">·</span> {selectedPhoto.location}, MI
                    </p>
                  </div>

                  {visiblePhotos.length > 1 && (
                    <div className="flex items-center justify-between sm:justify-end gap-2.5 sm:hidden">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label={copy.prevLabel}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-md border border-white/20 bg-white/5 text-sm font-medium text-white active:bg-white/15"
                      >
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                        <span>{copy.prevShort}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label={copy.nextLabel}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-md border border-white/20 bg-white/5 text-sm font-medium text-white active:bg-white/15"
                      >
                        <span>{copy.nextShort}</span>
                        <ChevronRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </section>
  );
}
