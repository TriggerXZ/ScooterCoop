import {
  FLEET_AUTONOMY_KM,
  FLEET_MAX_SPEED_KMH,
  GROUP_DISCOUNT_RATE,
  GROUP_DISCOUNT_THRESHOLD,
} from './routeMath';

export type PricingPlanId =
  | '30min'
  | '40min'
  | '60min'
  | 'ruta-cultura'
  | 'ruta-atardecer'
  | 'ruta-completa';

export interface PricingPlanSpec {
  id: PricingPlanId;
  shortLabel: string;
  name: string;
  category: 'individual' | 'guided';
  durationMinutes: number;
  price: number;
  estimatedKm: number;
  reachLabel: string;
  highlights: string;
}

export const ONLINE_MAX_SCOOTERS = 10;
export const ESTIMATOR_MAX_SCOOTERS = 15;

export const PRICING_PLAN_SPECS: Record<PricingPlanId, PricingPlanSpec> = {
  '30min': {
    id: '30min',
    shortLabel: '30 min',
    name: 'Recorrido Esencial',
    category: 'individual',
    durationMinutes: 30,
    price: 25000,
    estimatedKm: 6.0,
    reachLabel: 'Caimán ↔ Luna del Río / Shakira',
    highlights: 'Inducción 5 min + casco',
  },
  '40min': {
    id: '40min',
    shortLabel: '40 min',
    name: 'Paseo Malecón',
    category: 'individual',
    durationMinutes: 40,
    price: 35000,
    estimatedKm: 7.0,
    reachLabel: 'Hasta Estatua de Shakira (con fotos)',
    highlights: 'Foto panorámica + acompañamiento',
  },
  '60min': {
    id: '60min',
    shortLabel: '60 min',
    name: 'Gran Travesía',
    category: 'individual',
    durationMinutes: 60,
    price: 45000,
    estimatedKm: 10.0,
    reachLabel: 'Circuito completo hasta Aleta',
    highlights: 'Clips del tour + 10% siguiente visita',
  },
  'ruta-cultura': {
    id: 'ruta-cultura',
    shortLabel: 'Cultura',
    name: 'Ruta Cultura Barranquillera',
    category: 'guided',
    durationMinutes: 75,
    price: 40000,
    estimatedKm: 10.0,
    reachLabel: 'Sofía Vergara · Shakira · Aleta',
    highlights: 'Anfitrión cultural en paradas',
  },
  'ruta-atardecer': {
    id: 'ruta-atardecer',
    shortLabel: 'Atardecer',
    name: 'Ruta Atardecer Mágico',
    category: 'guided',
    durationMinutes: 90,
    price: 45000,
    estimatedKm: 7.4,
    reachLabel: 'Caimán · Sofía · Luna del Río · Shakira',
    highlights: 'Hora dorada + luz fluvial',
  },
  'ruta-completa': {
    id: 'ruta-completa',
    shortLabel: 'Completa',
    name: 'Ruta Completa del Malecón',
    category: 'guided',
    durationMinutes: 120,
    price: 55000,
    estimatedKm: 10.0,
    reachLabel: 'Caimán a Aleta del Tiburón ida y vuelta',
    highlights: 'Guía experto + galería HD privada',
  },
};

export interface PricingQuoteInput {
  planId: PricingPlanId;
  qty: number;
  couponCode?: string;
}

export interface PricingQuoteResult {
  plan: PricingPlanSpec;
  qty: number;
  unitPrice: number;
  pricePerMinute: number;
  subtotal: number;
  discountRate: number;
  discountCode: string;
  discountLabel: string;
  discountAmount: number;
  totalPrice: number;
  effectiveUnitPrice: number;
  hasGroupDiscount: boolean;
  scootersUntilGroupDiscount: number;
  groupUnlockPct: number;
  couponStatus: 'none' | 'applied' | 'invalid';
  couponFeedback: string;
  isCorporateTier: boolean;
  actionHref: string;
  actionLabel: string;
  batteryUsedPct: number;
  batteryRemainingPct: number;
  maxSpeedKmh: number;
  autonomyKm: number;
}

export function computePricePerMinute(price: number, durationMinutes: number): number {
  if (durationMinutes <= 0) return 0;
  return Math.round(price / durationMinutes);
}

export function computePricingQuote(input: PricingQuoteInput): PricingQuoteResult {
  const plan = PRICING_PLAN_SPECS[input.planId] ?? PRICING_PLAN_SPECS['40min'];
  const qty = Math.min(ESTIMATOR_MAX_SCOOTERS, Math.max(1, Math.round(input.qty || 1)));
  const subtotal = plan.price * qty;
  const rawCoupon = (input.couponCode ?? '').trim().toUpperCase();

  let discountRate = 0;
  let discountCode = '';
  let discountLabel = 'Tarifa estándar';
  let couponStatus: 'none' | 'applied' | 'invalid' = 'none';
  let couponFeedback = '';

  const isGroupEligible = qty >= GROUP_DISCOUNT_THRESHOLD;

  if (rawCoupon === 'MALECON15') {
    discountRate = 0.15;
    discountCode = 'MALECON15';
    discountLabel = 'Cupón MALECON15 (15% OFF)';
    couponStatus = 'applied';
    couponFeedback = 'Cupón del 15% aplicado sobre el total.';
  } else if (rawCoupon === 'SEGUNDAVUELTA10') {
    discountRate = 0.1;
    discountCode = 'SEGUNDAVUELTA10';
    discountLabel = 'Cupón SEGUNDAVUELTA10 (10% OFF)';
    couponStatus = 'applied';
    couponFeedback = isGroupEligible
      ? '10% aplicado (no acumulable con el 10% grupal).'
      : 'Cupón de segunda visita (10%) aplicado.';
  } else {
    if (rawCoupon.length > 0) {
      couponStatus = 'invalid';
      couponFeedback = 'Código no reconocido. Prueba SEGUNDAVUELTA10.';
    }
    if (isGroupEligible) {
      discountRate = GROUP_DISCOUNT_RATE;
      discountCode = 'GRUPO5+';
      discountLabel = 'Descuento grupal automático (10% OFF)';
    }
  }

  const discountAmount = Math.round(subtotal * discountRate);
  const totalPrice = Math.max(0, subtotal - discountAmount);
  const effectiveUnitPrice = Math.round(totalPrice / qty);
  const pricePerMinute = computePricePerMinute(effectiveUnitPrice, plan.durationMinutes);

  const scootersUntilGroupDiscount = Math.max(0, GROUP_DISCOUNT_THRESHOLD - qty);
  const groupUnlockPct = Math.min(100, Math.round((qty / GROUP_DISCOUNT_THRESHOLD) * 100));
  const isCorporateTier = qty > ONLINE_MAX_SCOOTERS;

  const actionHref = isCorporateTier
    ? `/contacto?servicio=evento&qty=${qty}`
    : `/reservas?plan=${plan.id}&qty=${qty}`;

  const actionLabel = isCorporateTier
    ? `Cotizar evento para ${qty} scooters`
    : `Reservar ${qty} ${qty === 1 ? 'scooter' : 'scooters'} · ${plan.shortLabel}`;

  const batteryUsedPct = Math.max(
    4,
    Math.min(95, Math.round((plan.estimatedKm / FLEET_AUTONOMY_KM) * 100))
  );
  const batteryRemainingPct = 100 - batteryUsedPct;

  return {
    plan,
    qty,
    unitPrice: plan.price,
    pricePerMinute,
    subtotal,
    discountRate,
    discountCode,
    discountLabel,
    discountAmount,
    totalPrice,
    effectiveUnitPrice,
    hasGroupDiscount: isGroupEligible,
    scootersUntilGroupDiscount,
    groupUnlockPct,
    couponStatus,
    couponFeedback,
    isCorporateTier,
    actionHref,
    actionLabel,
    batteryUsedPct,
    batteryRemainingPct,
    maxSpeedKmh: FLEET_MAX_SPEED_KMH,
    autonomyKm: FLEET_AUTONOMY_KM,
  };
}

export interface ComparisonRow {
  criterion: string;
  p30: string;
  p40: string;
  p60: string;
  guided: string;
}

export const PLAN_COMPARISON_ROWS: ComparisonRow[] = [
  {
    criterion: 'Tiempo efectivo en pista',
    p30: '30 min',
    p40: '40 min',
    p60: '60 min',
    guided: '75 a 120 min',
  },
  {
    criterion: 'Tarifa por persona',
    p30: '$25.000 COP',
    p40: '$35.000 COP',
    p60: '$45.000 COP',
    guided: '$40.000 – $55.000',
  },
  {
    criterion: 'Valor por minuto',
    p30: '$833 / min',
    p40: '$875 / min',
    p60: '$750 / min',
    guided: 'Desde $458 / min',
  },
  {
    criterion: 'Alcance sugerido (N → S)',
    p30: 'Luna del Río / Shakira',
    p40: 'Hasta Shakira (con fotos)',
    p60: 'Hasta Aleta (5 km)',
    guided: 'Circuito temático',
  },
  {
    criterion: 'Velocidad fija y autonomía',
    p30: '15 km/h · 75 km',
    p40: '15 km/h · 75 km',
    p60: '15 km/h · 75 km',
    guided: '15 km/h · 75 km',
  },
  {
    criterion: 'Acompañamiento y extras',
    p30: 'Inducción + mapa',
    p40: 'Foto panorámica',
    p60: 'Clips + 10% regreso',
    guided: 'Guía local + fotos',
  },
];
