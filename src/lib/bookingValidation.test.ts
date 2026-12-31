import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BOOKING_TIME_SLOTS,
  PASS_STATUS_LABELS,
  SLOT_PERIODS,
  formatCountdown,
  formatTime12,
  getSlotAvailability,
  getSlotsByWindow,
  validateBookingStep1,
  validateBookingStep2,
  validatePassCodeFormat,
} from './bookingValidation';
import { buildPassQrSvg } from './qrPass';

test('getSlotAvailability calculates remaining units and soldOut accurately', () => {
  const map = { '17:00': 9, '17:30': 12 };
  const slot17 = getSlotAvailability('17:00', map, 12);
  assert.equal(slot17.remaining, 3);
  assert.equal(slot17.occupancyPct, 75);
  assert.equal(slot17.soldOut, false);

  const slot1730 = getSlotAvailability('17:30', map, 12);
  assert.equal(slot1730.remaining, 0);
  assert.equal(slot1730.soldOut, true);
  assert.equal(BOOKING_TIME_SLOTS.length, 14);
  assert.equal(SLOT_PERIODS.length, 3);
  const groupedSlots = SLOT_PERIODS.flatMap((p) => getSlotsByWindow(p.id));
  assert.deepEqual(groupedSlots, [...BOOKING_TIME_SLOTS]);
  assert.match(PASS_STATUS_LABELS.pending, /presencial/i);
});

test('validateBookingStep1 rejects missing fields and over-capacity requests', () => {
  const missing = validateBookingStep1({
    planId: '',
    date: '',
    time: '',
    qty: 2,
    bookedInSlot: 0,
  });
  assert.equal(missing.valid, false);
  assert.ok(missing.errors.plan);
  assert.ok(missing.errors.date);
  assert.ok(missing.errors.time);

  const overCap = validateBookingStep1({
    planId: '40min',
    date: '2026-12-30',
    time: '17:00',
    qty: 5,
    bookedInSlot: 9,
    maxUnits: 12,
  });
  assert.equal(overCap.valid, false);
  assert.match(overCap.errors.time || '', /3 scooters/);

  const ok = validateBookingStep1({
    planId: '60min',
    date: '2026-12-30',
    time: '17:00',
    qty: 3,
    bookedInSlot: 9,
    maxUnits: 12,
  });
  assert.equal(ok.valid, true);
});

test('validateBookingStep2 enforces Firestore schema length and waiver constraints', () => {
  const invalid = validateBookingStep2({
    name: 'A',
    phone: '123',
    docNumber: '12',
    adultConfirmed: false,
    waiverAccepted: true,
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.docNumber);
  assert.ok(invalid.errors.waiver);

  const valid = validateBookingStep2({
    name: 'Laura Martínez',
    phone: '+57 311 701 2068',
    docNumber: '1045678912',
    adultConfirmed: true,
    waiverAccepted: true,
  });
  assert.equal(valid.valid, true);
});

test('pass code formatting, clock formatters, and deterministic QR SVG generation work cleanly', () => {
  assert.equal(validatePassCodeFormat(' sc-ab12cd ').valid, true);
  assert.equal(validatePassCodeFormat('sc-ab12cd').normalized, 'SC-AB12CD');
  assert.equal(validatePassCodeFormat('BAD123').valid, false);

  assert.equal(formatTime12('17:30'), '5:30 PM');
  assert.equal(formatTime12('14:00'), '2:00 PM');
  assert.equal(formatCountdown(754), '12:34');
  assert.equal(formatCountdown(-5), '00:00');

  const svgA = buildPassQrSvg('SC-A4B9K2');
  const svgB = buildPassQrSvg('SC-A4B9K2');
  assert.equal(svgA, svgB);
  assert.match(svgA, /<svg/);
  assert.match(svgA, /SC-A4B9K2/);
});
