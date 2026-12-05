import assert from 'node:assert/strict';
import test from 'node:test';
import {
  calculateScrollProgress,
  getRevealDelayMs,
  HEADER_SCROLL_THRESHOLD_PX,
  isHeaderScrolled,
} from './scroll-utils';

test('getRevealDelayMs applies 60ms steps capped at 300ms max', () => {
  assert.equal(getRevealDelayMs(-2), 0);
  assert.equal(getRevealDelayMs(0), 0);
  assert.equal(getRevealDelayMs(1), 60);
  assert.equal(getRevealDelayMs(2), 120);
  assert.equal(getRevealDelayMs(3), 180);
  assert.equal(getRevealDelayMs(4), 240);
  assert.equal(getRevealDelayMs(5), 300);
  assert.equal(getRevealDelayMs(6), 300);
  assert.equal(getRevealDelayMs(12), 300);
});

test('calculateScrollProgress returns clamped 0..1 ratios safely', () => {
  assert.equal(calculateScrollProgress(0, 2000, 800), 0);
  assert.equal(calculateScrollProgress(-50, 2000, 800), 0);
  assert.equal(calculateScrollProgress(600, 2000, 800), 0.5);
  assert.equal(calculateScrollProgress(1200, 2000, 800), 1);
  assert.equal(calculateScrollProgress(1500, 2000, 800), 1);
  assert.equal(calculateScrollProgress(100, 800, 800), 0);
});

test('isHeaderScrolled triggers only strictly past 20px scroll threshold', () => {
  assert.equal(HEADER_SCROLL_THRESHOLD_PX, 20);
  assert.equal(isHeaderScrolled(0), false);
  assert.equal(isHeaderScrolled(19), false);
  assert.equal(isHeaderScrolled(20), false);
  assert.equal(isHeaderScrolled(21), true);
  assert.equal(isHeaderScrolled(150), true);
});
