export interface EventPackage {
  id: string;
  tierLabel: string;
  tierLabelEn: string;
  title: string;
  titleEn: string;
  scooters: number;
  durationLabel: string;
  durationLabelEn: string;
  priceCop: number | null;
  priceDisplay: string;
  priceDisplayEn: string;
  featured?: boolean;
  serviceId: string;
  summary: string;
  summaryEn: string;
  perks: string[];
  perksEn: string[];
  prefillMessage: string;
  prefillMessageEn: string;
}

export const EVENT_PACKAGES: EventPackage[] = [
  {
    id: 'cumple-rio',
    tierLabel: 'Celebraciones · 6 scooters',
    tierLabelEn: 'Celebrations · 6 scooters',
    title: 'Cumpleaños frente al Río',
    titleEn: 'Riverfront Birthday Ride',
    scooters: 6,
    durationLabel: '60 min · 10% dcto incluido',
    durationLabelEn: '60 min · 10% off included',
    priceCop: 243000,
    priceDisplay: '$243.000',
    priceDisplayEn: '$243,000',
    serviceId: '60min',
    summary:
      'Celebra al atardecer con tus amigos desde Calle 78 hasta la Estatua de Shakira o Aleta del Tiburón con sesión fotográfica de grupo.',
    summaryEn:
      'Celebrate at sunset with friends from Calle 78 to Shakira Statue or Shark Fin with a dedicated group photo session.',
    perks: [
      '6 scooters eléctricos + cascos higienizados',
      '10% descuento grupal aplicado automáticamente',
      'Paradas fotográficas en Sofía Vergara y Luna del Río',
      'Pago 100% presencial el día de la celebración',
    ],
    perksEn: [
      '6 electric scooters + sanitized helmets',
      'Automatic 10% group discount already applied',
      'Photo stops at Sofía Vergara & Luna del Río',
      '100% pay-in-person on the day of your ride',
    ],
    prefillMessage:
      'Hola, quiero reservar el paquete Cumpleaños frente al Río (6 scooters · 60 min · $243.000 COP). Fecha tentativa: ',
    prefillMessageEn:
      'Hi! I want to book the Riverfront Birthday Ride package (6 scooters · 60 min · $243,000 COP). Preferred date: ',
  },
  {
    id: 'tour-turistas-vip',
    tierLabel: 'Turismo Internacional · 8 scooters',
    tierLabelEn: 'International Visitors · 8 scooters',
    title: 'Grupo Turístico VIP (ES / EN)',
    titleEn: 'VIP Tourist Group Tour (EN / ES)',
    scooters: 8,
    durationLabel: '90 min · Anfitrión bilingüe',
    durationLabelEn: '90 min · Bilingual Host',
    priceCop: 324000,
    priceDisplay: '$324.000',
    priceDisplayEn: '$324,000',
    featured: true,
    serviceId: 'ruta-atardecer',
    summary:
      'Diseñado para familias viajeras, visitantes de crucero y grupos extranjeros que quieren conocer lo mejor del Gran Malecón con guía en español o inglés.',
    summaryEn:
      'Built for traveling families, cruise visitors, and foreign groups exploring the Gran Malecón with an English/Spanish local host.',
    perks: [
      '8 scooters + anfitrión bilingüe (Español / Inglés)',
      'Ruta Atardecer Mágico de 90 minutos completa',
      '10% de ahorro grupal + galería digital de recuerdos',
      'Salida flexible en cualquiera de nuestros 4 puntos',
    ],
    perksEn: [
      '8 scooters + bilingual local host (English / Spanish)',
      'Full 90-minute Golden Hour Sunset guided route',
      '10% group savings + digital photo gallery included',
      'Flexible departure from any of our 4 Malecón hubs',
    ],
    prefillMessage:
      'Hola, quiero coordinar el paquete Grupo Turístico VIP (8 scooters · Ruta Atardecer 90 min con anfitrión bilingüe · $324.000 COP). Fecha tentativa: ',
    prefillMessageEn:
      'Hi! I would like to book the VIP Tourist Group Tour (8 scooters · 90-min Sunset Route with English host · $324,000 COP). Preferred date: ',
  },
  {
    id: 'corporativo-malecon',
    tierLabel: 'Empresas · 12 a 30 scooters',
    tierLabelEn: 'Corporate · 12 to 30 scooters',
    title: 'Integración Corporativa',
    titleEn: 'Corporate Team Building',
    scooters: 15,
    durationLabel: '90–120 min · Flota reservada',
    durationLabelEn: '90–120 min · Private Fleet',
    priceCop: null,
    priceDisplay: 'A medida',
    priceDisplayEn: 'Custom Quote',
    serviceId: 'evento',
    summary:
      'Jornada de bienestar empresarial y team building en el Malecón con logística privada, inducción grupal rápida y acompañamiento de seguridad.',
    summaryEn:
      'Corporate wellness & team-building ride along the Magdalena River with private staging, rapid group briefing, and safety escorts.',
    perks: [
      'Bloqueo exclusivo de flota (12 a 30 scooters)',
      'Check-in ágil en estación Puerta de Oro (Calle 78)',
      'Guías de cierre, fotos corporativas y factura',
      'Reprogramación garantizada sin recargo por lluvia',
    ],
    perksEn: [
      'Exclusive fleet staging (12 to 30 scooters)',
      'Fast group check-in at Puerta de Oro (Calle 78)',
      'Safety escorts, team photography & invoicing',
      'Free rain reschedule guarantee included',
    ],
    prefillMessage:
      'Hola, necesitamos cotización para una Integración Corporativa (15+ scooters en el Gran Malecón). Empresa y fecha tentativa: ',
    prefillMessageEn:
      'Hi! We need a quote for a Corporate Team Building event (15+ scooters at Gran Malecón). Company & preferred date: ',
  },
];

export function getEventPackageById(id: string | null | undefined): EventPackage | null {
  if (!id) return null;
  return EVENT_PACKAGES.find((p) => p.id === id) ?? null;
}

export function buildEventPackageWhatsAppUrl(pkgId: string, lang: 'es' | 'en' = 'es'): string {
  const pkg = getEventPackageById(pkgId) ?? EVENT_PACKAGES[0];
  const msg = lang === 'en' ? pkg.prefillMessageEn : pkg.prefillMessage;
  return `https://wa.me/573117012068?text=${encodeURIComponent(msg)}`;
}
