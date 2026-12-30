import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeExperienceSchedule,
  formatClock12h,
  GUIDED_ROUTE_PROFILES,
  MALECON_MILESTONES_SHORT,
} from './experiencePlanner';

test('all guided route time splits sum exactly to route duration and maintain North to South stop ordering', () => {
  for (const route of Object.values(GUIDED_ROUTE_PROFILES)) {
    assert.equal(
      route.inductionMinutes + route.rideMinutes + route.photoStopMinutes,
      route.durationMinutes,
      `Duration sum mismatch for ${route.id}`
    );

    assert.equal(route.activeStopIndices[0], 0, 'Every guided tour starts at Puerta de Oro (index 0)');
    for (let i = 1; i < route.activeStopIndices.length; i++) {
      assert.ok(
        route.activeStopIndices[i] > route.activeStopIndices[i - 1],
        `Stops must strictly increase North -> South for ${route.id}`
      );
    }
    assert.equal(
      route.activeStopIndices[route.activeStopIndices.length - 1],
      route.maxStopIndex
    );
  }

  // Milestones km strictly ascending from 0.0 to 5.0
  assert.equal(MALECON_MILESTONES_SHORT[0].km, 0.0);
  assert.equal(MALECON_MILESTONES_SHORT[MALECON_MILESTONES_SHORT.length - 1].km, 5.0);
  for (let i = 1; i < MALECON_MILESTONES_SHORT.length; i++) {
    assert.ok(MALECON_MILESTONES_SHORT[i].km > MALECON_MILESTONES_SHORT[i - 1].km);
  }
});

test('departure and return clocks calculate accurately across all slots and durations', () => {
  assert.equal(formatClock12h(15 * 60 + 30), '3:30 PM');
  assert.equal(formatClock12h(17 * 60), '5:00 PM');
  assert.equal(formatClock12h(19 * 60), '7:00 PM');

  const culturaTarde = computeExperienceSchedule('ruta-cultura', 'tarde');
  assert.equal(culturaTarde.departureClock, '3:30 PM');
  assert.equal(culturaTarde.returnClock, '4:45 PM');
  assert.equal(culturaTarde.inductionPct + culturaTarde.ridePct + culturaTarde.photoStopPct, 100);

  const atardecerDorada = computeExperienceSchedule('ruta-atardecer', 'dorada');
  assert.equal(atardecerDorada.departureClock, '5:00 PM');
  assert.equal(atardecerDorada.returnClock, '6:30 PM');
  assert.equal(atardecerDorada.batteryUsedPct, 10);
  assert.equal(atardecerDorada.batteryRemainingPct, 90);

  const completaNoche = computeExperienceSchedule('ruta-completa', 'noche');
  assert.equal(completaNoche.departureClock, '7:00 PM');
  assert.equal(completaNoche.returnClock, '9:00 PM');
  assert.equal(completaNoche.maxSpeedKmh, 15);
  assert.equal(completaNoche.autonomyKm, 75);
});

test('guided routes compute accurate 5-scooter automatic 10% group reference totals', () => {
  const summary = computeExperienceSchedule('ruta-atardecer', 'dorada');
  // 5 * 40,000 = 200,000 -> 10% discount = 20,000 -> total 180,000
  assert.equal(summary.groupFiveDiscount, 20000);
  assert.equal(summary.groupFiveTotal, 180000);
  assert.equal(summary.actionHref, '/reservas?plan=ruta-atardecer');
});
