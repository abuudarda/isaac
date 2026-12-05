export type ProjectCategory = 'Roofing' | 'Siding';
export type GalleryFilter = 'All' | ProjectCategory;

export interface ProjectPhoto {
  id: string;
  src: string;
  category: ProjectCategory;
  title: string;
  location: string;
  serviceType: string;
  alt: string;
}

export const GALLERY_FILTERS: readonly GalleryFilter[] = [
  'All',
  'Roofing',
  'Siding',
] as const;

export function filterProjectPhotos(
  photos: readonly ProjectPhoto[],
  activeFilter: GalleryFilter
): ProjectPhoto[] {
  if (activeFilter === 'All') {
    return [...photos];
  }
  return photos.filter((photo) => photo.category === activeFilter);
}

export function getNextPhotoIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex + 1) % total;
}

export function getPrevPhotoIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex - 1 + total) % total;
}

export type SwipeAction = 'next' | 'prev' | null;

/**
 * Resolves a horizontal touch swipe for lightbox navigation while ignoring
 * taps and predominantly vertical scroll gestures.
 */
export function resolveSwipeDirection(
  startX: number,
  startY: number,
  endX: number,
  endY: number,
  minDistancePx = 40
): SwipeAction {
  const deltaX = endX - startX;
  const deltaY = endY - startY;

  if (Math.abs(deltaX) < minDistancePx) {
    return null;
  }

  if (Math.abs(deltaY) > Math.abs(deltaX)) {
    return null;
  }

  return deltaX < 0 ? 'next' : 'prev';
}
