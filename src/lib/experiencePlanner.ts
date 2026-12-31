import {
  FLEET_AUTONOMY_KM,
  FLEET_MAX_SPEED_KMH,
  GROUP_DISCOUNT_RATE,
  GROUP_DISCOUNT_THRESHOLD,
} from './routeMath';

export type GuidedRouteId = 'ruta-cultura' | 'ruta-atardecer' | 'ruta-completa';
export type DepartureSlotId = 'tarde' | 'dorada' | 'noche';

export interface DepartureSlotSpec {
  id: DepartureSlotId;
  label: string;
  shortLabel: string;
  startHour: number;
  startMinute: number;
  skyMode: 'day' | 'sunset' | 'night';
  breezeLabel: string;
  lightNote: string;
  recommendedRouteId: GuidedRouteId;
}

export const DEPARTURE_SLOTS: Record<DepartureSlotId, DepartureSlotSpec> = {
  tarde: {
    id: 'tarde',
    label: '3:30 PM · Brisa de tarde',
    shortLabel: '3:30 PM',
    startHour: 15,
    startMinute: 30,
    skyMode: 'day',
    breezeLabel: 'Luz nítida para esculturas y arquitectura',
    lightNote: 'Ideal para fotografía cultural y familias con niños desde 12 años.',
    recommendedRouteId: 'ruta-cultura',
  },
  dorada: {
    id: 'dorada',
    label: '5:00 PM · Hora dorada',
    shortLabel: '5:00 PM',
    startHour: 17,
    startMinute: 0,
    skyMode: 'sunset',
    breezeLabel: 'Brisa fresca y cielo coral sobre el Magdalena',
    lightNote: 'La franja más solicitada del Caribe para retratos frente al río.',
    recommendedRouteId: 'ruta-atardecer',
  },
  noche: {
    id: 'noche',
    label: '7:00 PM · Malecón iluminado',
    shortLabel: '7:00 PM',
    startHour: 19,
    startMinute: 0,
    skyMode: 'night',
    breezeLabel: 'Temperatura fresca y luces de Luna del Río',
    lightNote: 'Recorrido nocturno sereno con farolas LED y reflejos sobre el agua.',
    recommendedRouteId: 'ruta-completa',
  },
};

export interface GuidedRouteProfile {
  id: GuidedRouteId;
  indexLabel: string;
  shortTitle: string;
  title: string;
  durationMinutes: number;
  inductionMinutes: number;
  rideMinutes: number;
  photoStopMinutes: number;
  roundTripKm: number;
  price: number;
  idealSlotId: DepartureSlotId;
  /** Indices into the 6 North -> South Malecón milestones (0..5) highlighted on this tour */
  activeStopIndices: number[];
  /** Furthest South milestone index (0..5) reached on this route */
  maxStopIndex: number;
  hostNote: string;
  photoDeliverable: string;
  bestFor: string;
}

export const MALECON_MILESTONES_SHORT = [
  { idx: 0, km: 0.0, shortName: 'Caimán · Cll 78', subtitle: 'Punto ScooterCoop #1', hasPoint: true, x: 70 },
  { idx: 1, km: 1.1, shortName: 'Sofía Vergara', subtitle: 'Punto #2 · La Toti', hasPoint: true, x: 214 },
  { idx: 2, km: 2.0, shortName: 'Luna del Río', subtitle: 'Punto #3 · El Cubo', hasPoint: true, x: 358 },
  { idx: 3, km: 2.8, shortName: 'Acceso Cll 72', subtitle: 'Punto #4 · A Bocas', hasPoint: true, x: 502 },
  { idx: 4, km: 3.5, shortName: 'Shakira', subtitle: 'Sector Nativo', hasPoint: false, x: 646 },
  { idx: 5, km: 5.0, shortName: 'Aleta Tiburón', subtitle: 'Extremo Sur', hasPoint: false, x: 800 },
] as const;

export const GUIDED_ROUTE_PROFILES: Record<GuidedRouteId, GuidedRouteProfile> = {
  'ruta-cultura': {
    id: 'ruta-cultura',
    indexLabel: '01',
    shortTitle: 'Cultura',
    title: 'Ruta Cultura Barranquillera',
    durationMinutes: 75,
    inductionMinutes: 5,
    rideMinutes: 45,
    photoStopMinutes: 25,
    roundTripKm: 10.0,
    price: 40000,
    idealSlotId: 'tarde',
    activeStopIndices: [0, 1, 4, 5],
    maxStopIndex: 5,
    hostNote: 'Relato histórico en orden norte a sur por Sofía Vergara ("La Toti"), Shakira y la Aleta del Tiburón.',
    photoDeliverable: 'Fotos grupales en los 3 monumentos principales',
    bestFor: 'Quienes visitan Barranquilla por primera vez',
  },
  'ruta-atardecer': {
    id: 'ruta-atardecer',
    indexLabel: '02',
    shortTitle: 'Atardecer',
    title: 'Ruta Atardecer Mágico',
    durationMinutes: 90,
    inductionMinutes: 5,
    rideMinutes: 50,
    photoStopMinutes: 35,
    roundTripKm: 7.4,
    price: 45000,
    idealSlotId: 'dorada',
    activeStopIndices: [0, 1, 2, 4],
    maxStopIndex: 4,
    hostNote: 'Ritmo pausado saliendo de Caimán del Río hacia Sofía Vergara, Luna del Río (El Cubo) y miradores de Shakira en hora dorada.',
    photoDeliverable: 'Retratos con luz cálida frente al Magdalena y Luna del Río',
    bestFor: 'Parejas, amigos y amantes de la fotografía al atardecer',
  },
  'ruta-completa': {
    id: 'ruta-completa',
    indexLabel: '03',
    shortTitle: 'Completa',
    title: 'Ruta Completa del Malecón',
    durationMinutes: 120,
    inductionMinutes: 5,
    rideMinutes: 65,
    photoStopMinutes: 50,
    roundTripKm: 10.0,
    price: 55000,
    idealSlotId: 'noche',
    activeStopIndices: [0, 1, 2, 3, 4, 5],
    maxStopIndex: 5,
    hostNote: 'Los 6 tramos de norte a sur sin afanes: Caimán (Calle 78), Sofía Vergara, Luna del Río, Calle 72, Shakira y Aleta del Tiburón.',
    photoDeliverable: 'Galería digital HD privada entregada el mismo día',
    bestFor: 'Grupos y viajeros que quieren el circuito integral de 5 km',
  },
};

export interface ExperienceScheduleSummary {
  route: GuidedRouteProfile;
  slot: DepartureSlotSpec;
  departureClock: string;
  returnClock: string;
  inductionPct: number;
  ridePct: number;
  photoStopPct: number;
  batteryUsedPct: number;
  batteryRemainingPct: number;
  maxSpeedKmh: number;
  autonomyKm: number;
  groupFiveTotal: number;
  groupFiveDiscount: number;
  actionHref: string;
}

export function formatClock12h(totalMinutesFromMidnight: number): string {
  const wrapped = ((totalMinutesFromMidnight % 1440) + 1440) % 1440;
  const h24 = Math.floor(wrapped / 60);
  const mins = wrapped % 60;
  const suffix = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(mins).padStart(2, '0')} ${suffix}`;
}

export function computeExperienceSchedule(
  routeId: GuidedRouteId,
  slotId: DepartureSlotId
): ExperienceScheduleSummary {
  const route = GUIDED_ROUTE_PROFILES[routeId] ?? GUIDED_ROUTE_PROFILES['ruta-atardecer'];
  const slot = DEPARTURE_SLOTS[slotId] ?? DEPARTURE_SLOTS[route.idealSlotId];

  const startMins = slot.startHour * 60 + slot.startMinute;
  const endMins = startMins + route.durationMinutes;

  const inductionPct = Math.round((route.inductionMinutes / route.durationMinutes) * 100);
  const ridePct = Math.round((route.rideMinutes / route.durationMinutes) * 100);
  const photoStopPct = Math.max(0, 100 - inductionPct - ridePct);

  const batteryUsedPct = Math.max(
    4,
    Math.min(95, Math.round((route.roundTripKm / FLEET_AUTONOMY_KM) * 100))
  );
  const batteryRemainingPct = 100 - batteryUsedPct;

  const groupFiveSubtotal = route.price * GROUP_DISCOUNT_THRESHOLD;
  const groupFiveDiscount = Math.round(groupFiveSubtotal * GROUP_DISCOUNT_RATE);
  const groupFiveTotal = groupFiveSubtotal - groupFiveDiscount;

  return {
    route,
    slot,
    departureClock: formatClock12h(startMins),
    returnClock: formatClock12h(endMins),
    inductionPct,
    ridePct,
    photoStopPct,
    batteryUsedPct,
    batteryRemainingPct,
    maxSpeedKmh: FLEET_MAX_SPEED_KMH,
    autonomyKm: FLEET_AUTONOMY_KM,
    groupFiveTotal,
    groupFiveDiscount,
    actionHref: `/reservas?plan=${route.id}`,
  };
}
