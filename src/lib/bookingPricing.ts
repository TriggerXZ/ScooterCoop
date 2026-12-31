export const PLAN_CATALOG = {
  '30min': { id: '30min', name: 'Recorrido Esencial', durationMinutes: 30, price: 25000 },
  '40min': { id: '40min', name: 'Paseo Malecón', durationMinutes: 40, price: 35000 },
  '60min': { id: '60min', name: 'Gran Travesía', durationMinutes: 60, price: 45000 },
  'ruta-cultura': { id: 'ruta-cultura', name: 'Ruta Cultura Barranquillera', durationMinutes: 75, price: 40000 },
  'ruta-atardecer': { id: 'ruta-atardecer', name: 'Ruta Atardecer Mágico', durationMinutes: 90, price: 45000 },
  'ruta-completa': { id: 'ruta-completa', name: 'Ruta Completa del Malecón', durationMinutes: 120, price: 55000 },
} as const;

export type PlanId = keyof typeof PLAN_CATALOG;

export interface PricingBreakdown {
  unitPrice: number;
  subtotal: number;
  discountCode: string;
  discountLabel: string;
  discountAmount: number;
  totalPrice: number;
}

export function calculatePricing(planId: PlanId, qty: number, rawCoupon: string): PricingBreakdown {
  const plan = PLAN_CATALOG[planId] || PLAN_CATALOG['40min'];
  const safeQty = Math.min(10, Math.max(1, Math.floor(qty)));
  const subtotal = plan.price * safeQty;
  const normalizedCoupon = rawCoupon.trim().toUpperCase();

  let discountPct = 0;
  let appliedCode = '';
  let discountLabel = 'Sin descuento';

  if (normalizedCoupon === 'SEGUNDAVUELTA10') {
    discountPct = 0.1;
    appliedCode = 'SEGUNDAVUELTA10';
    discountLabel = 'Cupón 10% (Segunda vuelta)';
  } else if (normalizedCoupon === 'MALECON15') {
    discountPct = 0.15;
    appliedCode = 'MALECON15';
    discountLabel = 'Cupón 15% (Promoción especial)';
  } else if (safeQty >= 5) {
    discountPct = 0.1;
    appliedCode = 'GRUPO5+';
    discountLabel = 'Tarifa grupal 10% (5+ scooters)';
  }

  const discountAmount = Math.round(subtotal * discountPct);
  const totalPrice = Math.max(0, subtotal - discountAmount);

  return {
    unitPrice: plan.price,
    subtotal,
    discountCode: appliedCode,
    discountLabel,
    discountAmount,
    totalPrice,
  };
}
