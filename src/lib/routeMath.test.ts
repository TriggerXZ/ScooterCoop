import test from 'node:test';
import assert from 'node:assert/strict';
import { MALECON_STOPS } from '../data/malecon';
import {
  FLEET_AUTONOMY_KM,
  FLEET_MAX_SPEED_KMH,
  computeGroupEstimate,
  computeRoundTripTelemetry,
  isNorthToSouthOrdered,
} from './routeMath';

test('Malecón stops follow strict North to South km ordering from Caimán del Río (Calle 78) to Aleta del Tiburón', () => {
  assert.equal(isNorthToSouthOrdered(MALECON_STOPS), true);
  assert.equal(MALECON_STOPS[0].id, 'caiman-del-rio');
  assert.equal(MALECON_STOPS[1].id, 'sofia-vergara');
  assert.equal(MALECON_STOPS[2].id, 'luna-del-rio');
  assert.equal(MALECON_STOPS[3].id, 'calle-72');
  assert.equal(MALECON_STOPS[4].id, 'shakira');
  assert.equal(MALECON_STOPS[MALECON_STOPS.length - 1].id, 'aleta-tiburon');
  assert.equal(MALECON_STOPS[MALECON_STOPS.length - 1].km, 5.0);
  const scooterPoints = MALECON_STOPS.filter((s) => s.hasScooterPoint);
  assert.equal(scooterPoints.length, 4);
});

test('Fleet safety invariants enforce 15 km/h max speed and 75 km autonomy', () => {
  assert.equal(FLEET_MAX_SPEED_KMH, 15);
  assert.equal(FLEET_AUTONOMY_KM, 75);
  for (const stop of MALECON_STOPS) {
    assert.ok(stop.speedLimitKmH <= 15, `Stop ${stop.id} exceeds 15 km/h`);
  }
});

test('computeRoundTripTelemetry returns exact base and full-corridor metrics', () => {
  const base = computeRoundTripTelemetry(MALECON_STOPS[0]);
  assert.equal(base.roundTripKm, 0);
  assert.equal(base.batteryUsedPct, 0);
  assert.equal(base.batteryRemainingPct, 100);

  const fin = computeRoundTripTelemetry(MALECON_STOPS[MALECON_STOPS.length - 1]);
  assert.equal(fin.roundTripKm, 10.0);
  assert.equal(fin.estimatedMinutes, 54);
  assert.equal(fin.batteryUsedPct, 13);
  assert.equal(fin.batteryRemainingPct, 87);
});

test('computeGroupEstimate applies automatic 10% discount for 5+ scooters', () => {
  const four = computeGroupEstimate(30000, 4);
  assert.equal(four.hasGroupDiscount, false);
  assert.equal(four.discount, 0);
  assert.equal(four.total, 120000);

  const five = computeGroupEstimate(30000, 5);
  assert.equal(five.hasGroupDiscount, true);
  assert.equal(five.discount, 15000);
  assert.equal(five.total, 135000);
  assert.equal(five.perUnitEffective, 27000);
});
