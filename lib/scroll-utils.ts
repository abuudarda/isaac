export const REVEAL_STAGGER_STEP_MS = 60;
export const REVEAL_STAGGER_MAX_MS = 300;
export const HEADER_SCROLL_THRESHOLD_PX = 20;

export type RevealDelayMs = 0 | 60 | 120 | 180 | 240 | 300;

/**
 * Computes a light stagger delay (60ms steps, capped at 300ms) for sibling cards/items
 * so grids feel fluid without delaying content on fast mobile swipes.
 */
export function getRevealDelayMs(
  index: number,
  stepMs: number = REVEAL_STAGGER_STEP_MS,
  maxMs: number = REVEAL_STAGGER_MAX_MS
): RevealDelayMs {
  if (!Number.isFinite(index) || index <= 0) {
    return 0;
  }

  const raw = Math.min(Math.floor(index) * stepMs, maxMs);
  const quantized = Math.round(raw / 60) * 60;
  const clamped = Math.min(Math.max(quantized, 0), 300);

  return clamped as RevealDelayMs;
}

/**
 * Returns normalized page scroll progress in [0, 1] for the 2px top progress bar.
 */
export function calculateScrollProgress(
  scrollY: number,
  scrollHeight: number,
  clientHeight: number
): number {
  const scrollableDistance = scrollHeight - clientHeight;
  if (!Number.isFinite(scrollY) || !Number.isFinite(scrollableDistance) || scrollableDistance <= 0) {
    return 0;
  }

  const ratio = scrollY / scrollableDistance;
  if (ratio <= 0) return 0;
  if (ratio >= 1) return 1;
  return Number(ratio.toFixed(4));
}

/**
 * Returns true once the user scrolls past the 20px header elevation threshold.
 */
export function isHeaderScrolled(
  scrollY: number,
  thresholdPx: number = HEADER_SCROLL_THRESHOLD_PX
): boolean {
  return Number.isFinite(scrollY) && scrollY > thresholdPx;
}
