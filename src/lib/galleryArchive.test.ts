import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCategoryCounts,
  computeKmProgressPct,
  filterGalleryItems,
  GALLERY_ARCHIVE_META,
  PHOTO_SPOTS_GUIDE,
  stepLightboxIndex,
} from './galleryArchive';

test('gallery archive contains zero duplicate media keys and valid Malecón km bounds', () => {
  const seenKeys = new Set<string>();
  const seenIds = new Set<string>();

  for (const item of GALLERY_ARCHIVE_META) {
    assert.ok(!seenKeys.has(item.mediaKey), `Duplicate mediaKey: ${item.mediaKey}`);
    assert.ok(!seenIds.has(item.id), `Duplicate id: ${item.id}`);
    seenKeys.add(item.mediaKey);
    seenIds.add(item.id);

    assert.ok(item.km >= 0 && item.km <= 5, `Invalid km ${item.km} for ${item.id}`);
    assert.ok(item.recommendedPlanId.length > 0);
  }

  assert.equal(GALLERY_ARCHIVE_META.length, 9);
  assert.equal(PHOTO_SPOTS_GUIDE.length, 4);
});

test('gallery category filtering and counts remain exact and consistent', () => {
  const counts = computeCategoryCounts(GALLERY_ARCHIVE_META);
  assert.equal(counts.todos, GALLERY_ARCHIVE_META.length);
  assert.equal(
    counts.malecon + counts.experiencias + counts.cultura + counts.equipo,
    counts.todos
  );

  assert.equal(filterGalleryItems(GALLERY_ARCHIVE_META, 'todos').length, 9);
  assert.equal(filterGalleryItems(GALLERY_ARCHIVE_META, 'malecon').length, counts.malecon);
  assert.equal(filterGalleryItems(GALLERY_ARCHIVE_META, 'cultura').length, counts.cultura);
  assert.equal(filterGalleryItems(GALLERY_ARCHIVE_META, 'equipo').length, counts.equipo);
});

test('lightbox index navigation wraps cleanly and km progress maps 0..5km to 0..100%', () => {
  assert.equal(stepLightboxIndex(0, -1, 9), 8);
  assert.equal(stepLightboxIndex(8, 1, 9), 0);
  assert.equal(stepLightboxIndex(3, 1, 9), 4);
  assert.equal(stepLightboxIndex(0, 1, 0), 0);

  assert.equal(computeKmProgressPct(0), 0);
  assert.equal(computeKmProgressPct(2.5), 50);
  assert.equal(computeKmProgressPct(5.0), 100);
  assert.equal(computeKmProgressPct(7.2), 100);
});
