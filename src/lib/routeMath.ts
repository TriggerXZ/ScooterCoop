import type { MaleconStop } from '../data/malecon';

export const FLEET_MAX_SPEED_KMH = 15;
export const FLEET_AUTONOMY_KM = 75;
export const GROUP_DISCOUNT_THRESHOLD = 5;
export const GROUP_DISCOUNT_RATE = 0.1;

export interface RoundTripTelemetry {
  roundTripKm: number;
  estimatedMinutes: number;
  batteryUsedPct: number;
  batteryRemainingPct: number;
  recommendedPlanId: string;
}

export function computeRoundTripTelemetry(stop: MaleconStop): RoundTripTelemetry {
  if (stop.km <= 0) {
    return {
      roundTripKm: 0,
      estimatedMinutes: 5,
      batteryUsedPct: 0,
      batteryRemainingPct: 100,
      recommendedPlanId: stop.recommendedPlanId,
    };
  }

  const roundTripKm = Number((stop.km * 2).toFixed(1));
  const estimatedMinutes = Math.max(10, stop.rideMinutesFromStart * 2);
  const rawBatteryPct = Math.round((roundTripKm / FLEET_AUTONOMY_KM) * 100);
  const batteryUsedPct = Math.max(2, Math.min(98, rawBatteryPct));
  const batteryRemainingPct = Math.max(2, 100 - batteryUsedPct);

  return {
    roundTripKm,
    estimatedMinutes,
    batteryUsedPct,
    batteryRemainingPct,
    recommendedPlanId: stop.recommendedPlanId,
  };
}

export interface GroupEstimate {
  subtotal: number;
  discount: number;
  total: number;
  hasGroupDiscount: boolean;
  perUnitEffective: number;
}

export function computeGroupEstimate(unitPrice: number, quantity: number): GroupEstimate {
  const safePrice = Math.max(0, Math.round(unitPrice));
  const safeQty = Math.max(1, Math.min(30, Math.round(quantity)));
  const subtotal = safePrice * safeQty;
  const hasGroupDiscount = safeQty >= GROUP_DISCOUNT_THRESHOLD;
  const discount = hasGroupDiscount ? Math.round(subtotal * GROUP_DISCOUNT_RATE) : 0;
  const total = subtotal - discount;

  return {
    subtotal,
    discount,
    total,
    hasGroupDiscount,
    perUnitEffective: Math.round(total / safeQty),
  };
}

export function isNorthToSouthOrdered(stops: MaleconStop[]): boolean {
  for (let i = 1; i < stops.length; i++) {
    if (stops[i].km < stops[i - 1].km) return false;
  }
  return stops.length > 0 && stops[0].km === 0;
}
