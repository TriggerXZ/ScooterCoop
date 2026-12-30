import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARRIVAL_ROUTES,
  STATION_COORDS,
  formatHour12,
  getArrivalRoute,
  getStationStatus,
} from './locationAccess';

test('getStationStatus evaluates weekday open, closing soon, before open, and after close', () => {
  // Wednesday (3) at 17:30 -> Open until 10:00 PM
  const openMid = getStationStatus(3, 17, 30);
  assert.equal(openMid.isOpen, true);
  assert.equal(openMid.closingSoon, false);
  assert.equal(openMid.statusLabel, 'Abierto ahora');
  assert.equal(openMid.detailText, 'Atención hoy hasta las 10:00 PM');

  // Wednesday (3) at 21:15 -> Open, closing soon (45 min left)
  const closing = getStationStatus(3, 21, 15);
  assert.equal(closing.isOpen, true);
  assert.equal(closing.closingSoon, true);
  assert.equal(closing.statusLabel, 'Última hora de atención');

  // Wednesday (3) at 11:00 -> Closed, opens today at 3:00 PM
  const morning = getStationStatus(3, 11, 0);
  assert.equal(morning.isOpen, false);
  assert.equal(morning.statusLabel, 'Abre hoy');
  assert.equal(morning.detailText, 'Apertura hoy a las 3:00 PM');

  // Friday (5) at 22:30 -> Closed, next day is Saturday (opens at 2:00 PM)
  const friNight = getStationStatus(5, 22, 30);
  assert.equal(friNight.isOpen, false);
  assert.equal(friNight.statusLabel, 'Cerrado por hoy');
  assert.equal(friNight.detailText, 'Abre mañana a las 2:00 PM');
});

test('getStationStatus evaluates weekend hours (2:00 PM - 11:00 PM)', () => {
  // Saturday (6) at 14:00 -> Open until 11:00 PM
  const satOpen = getStationStatus(6, 14, 0);
  assert.equal(satOpen.isOpen, true);
  assert.equal(satOpen.isWeekend, true);
  assert.equal(satOpen.todayHours, '2:00 PM – 11:00 PM');
  assert.equal(satOpen.detailText, 'Atención hoy hasta las 11:00 PM');

  // Sunday (0) at 23:10 -> Closed, next day is Monday (opens at 3:00 PM)
  const sunNight = getStationStatus(0, 23, 10);
  assert.equal(sunNight.isOpen, false);
  assert.equal(sunNight.detailText, 'Abre mañana a las 3:00 PM');
});

test('ARRIVAL_ROUTES and getArrivalRoute cover all 4 transport modes with safe fallback', () => {
  assert.equal(ARRIVAL_ROUTES.length, 4);
  assert.equal(getArrivalRoute('transmetro').accessPoint, 'Parada A8-1 Vía 40');
  assert.equal(getArrivalRoute('walk').walkDistance, '0 m de desvío');
  assert.equal(getArrivalRoute('unknown').id, 'car');
  assert.equal(formatHour12(14), '2:00 PM');
  assert.equal(STATION_COORDS.copyText, '11.0041, -74.8070');
});
