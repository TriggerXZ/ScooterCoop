import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildStationMapsUrl,
  DEFAULT_PICKUP_POINT_ID,
  getPickupPoint,
  isValidPickupPointId,
  PICKUP_POINTS,
} from './pickupPoints';
import { buildCalendarIcsContent } from './passUtilities';
import { buildEventPackageWhatsAppUrl, EVENT_PACKAGES, getEventPackageById } from './eventPackages';
import { normalizeLang, t } from './i18n';

test('PICKUP_POINTS exposes all 4 Malecón stations with valid coordinates and Maps links', () => {
  assert.equal(PICKUP_POINTS.length, 4);
  const ids = PICKUP_POINTS.map((p) => p.id);
  assert.deepEqual(ids, ['calle-78', 'la-toti', 'el-cubo', 'calle-72']);

  assert.equal(isValidPickupPointId('el-cubo'), true);
  assert.equal(isValidPickupPointId('invalid-hub'), false);
  assert.equal(getPickupPoint('unknown').id, DEFAULT_PICKUP_POINT_ID);

  const mapsUrl = buildStationMapsUrl('calle-72');
  assert.match(mapsUrl, /^https:\/\/www\.google\.com\/maps\/dir\/\?api=1&destination=11\.0014,-74\.7796/);
});

test('buildCalendarIcsContent outputs RFC 5545 VCALENDAR with UTC-5 conversion and 30m alarm', () => {
  const ics = buildCalendarIcsContent(
    {
      code: 'SC-AB12CD',
      planName: 'Paseo Malecón',
      durationMinutes: 40,
      date: '2026-12-31',
      time: '17:30',
      qty: 2,
      helmetSizes: ['M', 'L'],
      totalPrice: 70000,
      pickupPoint: 'el-cubo',
    },
    'en'
  );

  assert.match(ics, /BEGIN:VCALENDAR/);
  assert.match(ics, /UID:SC-AB12CD@scootercoop\.com/);
  // 17:30 COT (UTC-5) = 22:30 UTC; +40 min = 23:10 UTC
  assert.match(ics, /DTSTART:20261231T223000Z/);
  assert.match(ics, /DTEND:20261231T231000Z/);
  assert.match(ics, /El Cubo/);
  assert.match(ics, /TRIGGER:-PT30M/);
  assert.match(ics, /END:VCALENDAR/);
});

test('EVENT_PACKAGES provides ready-made birthday, tourist VIP, and corporate offers with WhatsApp URLs', () => {
  assert.equal(EVENT_PACKAGES.length, 3);
  const bday = getEventPackageById('cumple-rio');
  assert.ok(bday);
  // 6 * 45,000 = 270,000 with 10% group discount = 243,000
  assert.equal(bday.priceCop, 243000);

  const vip = getEventPackageById('tour-turistas-vip');
  assert.ok(vip);
  // 8 * 45,000 = 360,000 with 10% group discount = 324,000
  assert.equal(vip.priceCop, 324000);

  const waUrl = buildEventPackageWhatsAppUrl('tour-turistas-vip', 'en');
  assert.match(waUrl, /^https:\/\/wa\.me\/573117012068\?text=/);
  assert.match(decodeURIComponent(waUrl), /VIP Tourist Group Tour/);
});

test('i18n helper normalizes languages and returns bilingual ES/EN copy', () => {
  assert.equal(normalizeLang('en-US'), 'en');
  assert.equal(normalizeLang('es-CO'), 'es');
  assert.equal(normalizeLang(undefined), 'es');

  assert.equal(t('nav.reservar', 'es'), 'Reservar');
  assert.equal(t('nav.reservar', 'en'), 'Book Now');
  assert.equal(t('missing.key', 'en'), 'missing.key');
});
