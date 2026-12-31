export type ArrivalRouteId = 'car' | 'taxi' | 'transmetro' | 'walk';

export interface ArrivalRoute {
  id: ArrivalRouteId;
  label: string;
  shortLabel: string;
  eta: string;
  walkDistance: string;
  accessPoint: string;
  summary: string;
  steps: [string, string, string];
  mapHint: string;
  anchorX: number;
  anchorY: number;
}

export interface StationStatus {
  isOpen: boolean;
  closingSoon: boolean;
  isWeekend: boolean;
  statusLabel: string;
  detailText: string;
  todayHours: string;
}

export interface StationAmenity {
  id: 'induction' | 'helmets' | 'battery' | 'rain';
  title: string;
  detail: string;
}

export const STATION_COORDS = {
  lat: 11.0041,
  lng: -74.8070,
  display: '11.0041° N, 74.8070° W',
  copyText: '11.0041, -74.8070',
  kmLabel: 'Km 0.0 · Calle 78 · Caimán del Río',
  addressShort: 'Gran Malecón del Río · Sector Puerta de Oro',
  addressFull: 'Vía 40 con calle 78 (y acceso Calle 72), Barranquilla',
  phoneDisplay: '+57 311 701 2068',
  phoneHref: 'tel:+573117012068',
  whatsappHref:
    'https://wa.me/573117012068?text=Hola%20ScooterCoop%2C%20necesito%20indicaciones%20para%20llegar%20a%20la%20estaci%C3%B3n%20en%20Calle%2078%20Puerta%20de%20Oro.',
  email: 'scootercoopinfo@gmail.com',
  mapsUrl: 'https://maps.google.com/?q=11.0041,-74.8070',
  wazeUrl: 'https://waze.com/ul?ll=11.0041,-74.8070&navigate=yes',
} as const;

export const OPERATING_HOURS = [
  { label: 'Lunes a Viernes', hours: '3:00 PM – 10:00 PM', openHour: 15, closeHour: 22 },
  { label: 'Sábados y Domingos', hours: '2:00 PM – 11:00 PM', openHour: 14, closeHour: 23 },
] as const;

export const ARRIVAL_ROUTES: ArrivalRoute[] = [
  {
    id: 'car',
    label: 'Vehículo particular',
    shortLabel: 'Vehículo',
    eta: '2 min a pie',
    walkDistance: '120 m desde parqueadero',
    accessPoint: 'Parqueadero Puerta de Oro · Cll 78',
    summary:
      'Acceso vehicular directo por la Vía 40 con ingreso por Calle 78 (o por la Calle 72) y estacionamiento vigilado junto a Puerta de Oro.',
    steps: [
      'Conduce por la Vía 40 hasta la intersección señalizada de la calle 78.',
      'Ingresa al parqueadero del Gran Malecón / Puerta de Oro o bahías autorizadas.',
      'Cruza hacia el corredor fluvial por el paso de la calle 78 hasta nuestro punto base junto a Caimán del Río.',
    ],
    mapHint: 'Destino en Waze o Maps: Puerta de Oro · Vía 40 con Calle 78',
    anchorX: 256,
    anchorY: 138,
  },
  {
    id: 'taxi',
    label: 'Taxi o App',
    shortLabel: 'Taxi / App',
    eta: '1 min a pie',
    walkDistance: '80 m desde bahía',
    accessPoint: 'Bahía peatonal Calle 78',
    summary:
      'Descenso directo y cómodo junto a la entrada de la calle 78 (o por la calle 72 si prefieres iniciar más al sur del corredor).',
    steps: [
      'Fija como destino exacto: "Gran Malecón del Río, entrada Calle 78 con Vía 40".',
      'Desciende en la bahía peatonal autorizada junto a Puerta de Oro y Caimán del Río.',
      'Camina recto 80 metros hacia el río Magdalena; nos verás junto a la ciclovía en el Punto 1.',
    ],
    mapHint: 'Punto de descenso: Entrada Calle 78 · Puerta de Oro (11.0041, -74.8070)',
    anchorX: 274,
    anchorY: 224,
  },
  {
    id: 'transmetro',
    label: 'Transmetro',
    shortLabel: 'Transmetro',
    eta: '5 min a pie',
    walkDistance: '350 m desde parada',
    accessPoint: 'Parada A8-1 Vía 40',
    summary:
      'Opción práctica sin preocuparte por parqueo usando la ruta alimentadora hacia el corredor de la Vía 40.',
    steps: [
      'Aborda la ruta alimentadora Transmetro A8-1 Paraíso desde la estación Joe Arroyo.',
      'Baja en la parada frente al Centro de Eventos Puerta de Oro sobre la Vía 40.',
      'Camina 350 metros hacia el oriente por la calle 78 hasta la estación ScooterCoop en Caimán del Río.',
    ],
    mapHint: 'Parada de referencia: Transmetro A8-1 · Puerta de Oro / Calle 78',
    anchorX: 112,
    anchorY: 312,
  },
  {
    id: 'walk',
    label: 'Bici o a pie',
    shortLabel: 'Bici / A pie',
    eta: '4 puntos en pista',
    walkDistance: '0 m de desvío',
    accessPoint: 'Calle 78 · La Toti · El Cubo · Calle 72',
    summary:
      'Si ya recorres el Gran Malecón a pie o en bici, puedes encontrarnos en cualquiera de nuestros 4 puntos activos sobre la franja fluvial.',
    steps: [
      'Punto 1 en entrada Calle 78 (junto a Caimán del Río) y Punto 2 en La Toti (Estatua de Sofía Vergara).',
      'Punto 3 en El Cubo (Pabellón de Cristal cerca de la rueda Luna del Río).',
      'Punto 4 en la entrada de la Calle 72 junto a A Bocas del Río, a pocos metros de Shakira.',
    ],
    mapHint: '4 puntos operativos sobre la franja del Gran Malecón · Km 0.0 a Km 2.8',
    anchorX: 468,
    anchorY: 368,
  },
];

export const STATION_AMENITIES: StationAmenity[] = [
  {
    id: 'induction',
    title: 'Zona de práctica inicial',
    detail: 'Inducción guiada de 5 minutos en tramo despejado antes de iniciar tu conteo.',
  },
  {
    id: 'helmets',
    title: 'Cascos en 3 tallas',
    detail: 'Cascos certificados e higienizados después de cada salida incluidos en todos los planes.',
  },
  {
    id: 'battery',
    title: 'Flota verificada >85%',
    detail: 'Cada scooter sale con autonomía de 75 km y velocidad máxima fija de 15 km/h.',
  },
  {
    id: 'rain',
    title: 'Respaldo por clima',
    detail: 'Si llueve antes o durante tu turno, reprogramamos tu salida sin recargo.',
  },
];

export function formatHour12(hour24: number): string {
  const normalized = ((hour24 % 24) + 24) % 24;
  const suffix = normalized >= 12 ? 'PM' : 'AM';
  const hour12 = normalized % 12 === 0 ? 12 : normalized % 12;
  return `${hour12}:00 ${suffix}`;
}

export function getStationStatus(
  dayOfWeek: number,
  hour24: number,
  minute = 0
): StationStatus {
  const safeDay = ((Math.trunc(dayOfWeek) % 7) + 7) % 7;
  const isWeekend = safeDay === 0 || safeDay === 6;
  const openHour = isWeekend ? 14 : 15;
  const closeHour = isWeekend ? 23 : 22;
  const todayHours = isWeekend ? '2:00 PM – 11:00 PM' : '3:00 PM – 10:00 PM';

  const minutesNow = hour24 * 60 + minute;
  const openMin = openHour * 60;
  const closeMin = closeHour * 60;

  if (minutesNow >= openMin && minutesNow < closeMin) {
    const remainingMin = closeMin - minutesNow;
    const closingSoon = remainingMin <= 60;
    return {
      isOpen: true,
      closingSoon,
      isWeekend,
      statusLabel: closingSoon ? 'Última hora de atención' : 'Abierto ahora',
      detailText: `Atención hoy hasta las ${formatHour12(closeHour)}`,
      todayHours,
    };
  }

  if (minutesNow < openMin) {
    return {
      isOpen: false,
      closingSoon: false,
      isWeekend,
      statusLabel: 'Abre hoy',
      detailText: `Apertura hoy a las ${formatHour12(openHour)}`,
      todayHours,
    };
  }

  const nextDay = (safeDay + 1) % 7;
  const nextIsWeekend = nextDay === 0 || nextDay === 6;
  const nextOpenHour = nextIsWeekend ? 14 : 15;

  return {
    isOpen: false,
    closingSoon: false,
    isWeekend,
    statusLabel: 'Cerrado por hoy',
    detailText: `Abre mañana a las ${formatHour12(nextOpenHour)}`,
    todayHours,
  };
}

export function getArrivalRoute(id: string): ArrivalRoute {
  return ARRIVAL_ROUTES.find((route) => route.id === id) ?? ARRIVAL_ROUTES[0];
}

export function getColombiaClockParts(now: Date = new Date()): {
  dayOfWeek: number;
  hour24: number;
  minute: number;
} {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Bogota',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '15';
    const minuteStr = parts.find((p) => p.type === 'minute')?.value ?? '0';

    const dayMap: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };
    const parsedHour = parseInt(hourStr, 10);
    return {
      dayOfWeek: dayMap[weekdayStr] ?? 1,
      hour24: parsedHour === 24 ? 0 : parsedHour,
      minute: parseInt(minuteStr, 10) || 0,
    };
  } catch {
    const bogotaMs = now.getTime() - 5 * 60 * 60 * 1000;
    const d = new Date(bogotaMs);
    return {
      dayOfWeek: d.getUTCDay(),
      hour24: d.getUTCHours(),
      minute: d.getUTCMinutes(),
    };
  }
}
