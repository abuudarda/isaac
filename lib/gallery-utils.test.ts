import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProjectPhotos,
  getNextPhotoIndex,
  getPrevPhotoIndex,
  resolveSwipeDirection,
  type ProjectPhoto,
} from './gallery-utils';

const SAMPLE_PHOTOS: ProjectPhoto[] = [
  {
    id: '1',
    src: '/images/project-dearborn-shingles.jpg',
    category: 'Roofing',
    title: 'Shingle Replacement',
    location: 'Dearborn',
    serviceType: 'New Shingle Installation',
    alt: 'Dearborn roof',
  },
  {
    id: '2',
    src: '/images/project-taylor-siding.jpg',
    category: 'Siding',
    title: 'Vinyl Siding & Trim',
    location: 'Taylor',
    serviceType: 'Siding Installation & Repair',
    alt: 'Taylor siding',
  },
  {
    id: '3',
    src: '/images/project-livonia-roof.jpg',
    category: 'Roofing',
    title: 'Full Roof Tear-Off',
    location: 'Livonia',
    serviceType: 'Complete Roof Replacement',
    alt: 'Livonia roof',
  },
];

test('filterProjectPhotos returns All, Roofing, or Siding items accurately', () => {
  assert.equal(filterProjectPhotos(SAMPLE_PHOTOS, 'All').length, 3);
  const roofing = filterProjectPhotos(SAMPLE_PHOTOS, 'Roofing');
  assert.equal(roofing.length, 2);
  assert.ok(roofing.every((item) => item.category === 'Roofing'));

  const siding = filterProjectPhotos(SAMPLE_PHOTOS, 'Siding');
  assert.equal(siding.length, 1);
  assert.equal(siding[0].location, 'Taylor');
});

test('getNextPhotoIndex and getPrevPhotoIndex wrap cleanly around ends', () => {
  assert.equal(getNextPhotoIndex(0, 6), 1);
  assert.equal(getNextPhotoIndex(5, 6), 0);
  assert.equal(getPrevPhotoIndex(0, 6), 5);
  assert.equal(getPrevPhotoIndex(3, 6), 2);
  assert.equal(getNextPhotoIndex(0, 1), 0);
  assert.equal(getPrevPhotoIndex(0, 0), 0);
});

test('resolveSwipeDirection detects horizontal swipes and ignores taps or vertical scrolls', () => {
  // Left swipe -> next photo
  assert.equal(resolveSwipeDirection(240, 300, 140, 310), 'next');
  // Right swipe -> previous photo
  assert.equal(resolveSwipeDirection(100, 300, 210, 295), 'prev');
  // Short tap -> ignore
  assert.equal(resolveSwipeDirection(150, 300, 130, 305), null);
  // Mostly vertical scroll -> ignore
  assert.equal(resolveSwipeDirection(150, 300, 100, 420), null);
});
