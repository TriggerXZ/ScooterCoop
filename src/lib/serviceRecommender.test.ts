import test from 'node:test';
import assert from 'node:assert/strict';
import { recommendServiceProfile } from './serviceRecommender';

test('default beginner profile recommends Urbano S1 40min up to Estatua de Shakira', () => {
  const rec = recommendServiceProfile(['beginner']);
  assert.equal(rec.planId, '40min');
  assert.equal(rec.modelId, 'standard');
  assert.equal(rec.speedLimitKmH, 15);
  assert.equal(rec.rangeKm, 75);
  assert.equal(rec.reachKm, 3.5);
  assert.equal(rec.bookingHref, '/reservas?plan=40min');
});

test('full_route + beginner recommends guided Ruta Completa 120min on Travesía Pro', () => {
  const rec = recommendServiceProfile(['beginner', 'full_route']);
  assert.equal(rec.planId, 'ruta-completa');
  assert.equal(rec.modelId, 'pro');
  assert.equal(rec.priceCop, 55000);
  assert.equal(rec.reachKm, 5.0);
  assert.equal(rec.reachStopName, 'Aleta del Tiburón');
  assert.equal(rec.bookingHref, '/reservas?plan=ruta-completa');
});

test('full_route alone recommends autonomous 60min Gran Travesía on Travesía Pro', () => {
  const rec = recommendServiceProfile(['full_route']);
  assert.equal(rec.planId, '60min');
  assert.equal(rec.modelId, 'pro');
  assert.equal(rec.priceCop, 45000);
  assert.equal(rec.reachKm, 5.0);
  assert.equal(rec.bookingHref, '/reservas?plan=60min');
});

test('minor profile enforces 15 km/h supervised Urbano S1 plan up to Luna del Río', () => {
  const rec = recommendServiceProfile(['minor']);
  assert.equal(rec.planId, '30min');
  assert.equal(rec.modelId, 'standard');
  assert.equal(rec.speedLimitKmH, 15);
  assert.equal(rec.rangeKm, 75);
  assert.equal(rec.reachKm, 2.0);
  assert.match(rec.title, /Supervisión Adulta/);
});

test('empty selection falls back gracefully to balanced 40min Paseo Malecón', () => {
  const rec = recommendServiceProfile([]);
  assert.equal(rec.planId, '40min');
  assert.equal(rec.priceCop, 35000);
  assert.equal(rec.speedLimitKmH, 15);
  assert.equal(rec.rangeKm, 75);
});
