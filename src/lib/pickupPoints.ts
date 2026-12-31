export type PickupPointId = 'calle-78' | 'la-toti' | 'el-cubo' | 'calle-72';

export interface PickupPoint {
  id: PickupPointId;
  shortName: string;
  name: string;
  nameEn: string;
  sector: string;
  sectorEn: string;
  kmLabel: string;
  landmark: string;
  landmarkEn: string;
  accessNote: string;
  accessNoteEn: string;
  lat: number;
  lng: number;
  badge?: string;
  badgeEn?: string;
}

export const DEFAULT_PICKUP_POINT_ID: PickupPointId = 'calle-78';

export const PICKUP_POINTS: PickupPoint[] = [
  {
    id: 'calle-78',
    shortName: 'Calle 78 · Caimán',
    name: 'Calle 78 · Caimán del Río',
    nameEn: 'Calle 78 · Caimán del Río',
    sector: 'Sector Puerta de Oro',
    sectorEn: 'Puerta de Oro Sector',
    kmLabel: 'Km 0.0',
    landmark: 'Junto al mercado gastronómico Caimán del Río',
    landmarkEn: 'Next to Caimán del Río food market',
    accessNote: 'Acceso directo desde Vía 40 con calle 78 y parqueadero',
    accessNoteEn: 'Direct entry from Vía 40 & Calle 78 with parking',
    lat: 11.0156,
    lng: -74.7905,
    badge: 'Estación principal',
    badgeEn: 'Main Hub',
  },
  {
    id: 'la-toti',
    shortName: 'La Toti · Sofía Vergara',
    name: 'La Toti · Estatua Sofía Vergara',
    nameEn: 'La Toti · Sofía Vergara Statue',
    sector: 'Plaza de las Luces',
    sectorEn: 'Plaza de las Luces',
    kmLabel: 'Km 0.9',
    landmark: 'Frente a la escultura de Sofía Vergara',
    landmarkEn: 'Right in front of Sofía Vergara statue',
    accessNote: 'Ideal si ya estás paseando por la zona norte del Malecón',
    accessNoteEn: 'Ideal if you are already strolling the north boardwalk',
    lat: 11.0112,
    lng: -74.7868,
  },
  {
    id: 'el-cubo',
    shortName: 'El Cubo · Luna del Río',
    name: 'El Cubo · Rueda Luna del Río',
    nameEn: 'El Cubo · Luna del Río Wheel',
    sector: 'Zona Panorámica Central',
    sectorEn: 'Central Panoramic Zone',
    kmLabel: 'Km 1.8',
    landmark: 'Junto a la noria panorámica Luna del Río',
    landmarkEn: 'Next to the Luna del Río Ferris Wheel',
    accessNote: 'Punto medio perfecto para recorrer hacia norte o sur',
    accessNoteEn: 'Midpoint hub to ride either north or south',
    lat: 11.0068,
    lng: -74.7834,
  },
  {
    id: 'calle-72',
    shortName: 'Calle 72 · Acceso Sur',
    name: 'Calle 72 · A Bocas del Río',
    nameEn: 'Calle 72 · South Entrance',
    sector: 'Acceso Calle 72 / Sector Nativo',
    sectorEn: 'Calle 72 Access / Native Sector',
    kmLabel: 'Km 2.9',
    landmark: 'Entrada vehicular de la Calle 72 hacia Shakira',
    landmarkEn: 'Calle 72 entrance near Shakira statue',
    accessNote: 'El más cercano a la Estatua de Shakira y Aleta del Tiburón',
    accessNoteEn: 'Closest hub to Shakira Statue & Shark Fin monument',
    lat: 11.0014,
    lng: -74.7796,
  },
];

export const VALID_PICKUP_POINT_IDS: PickupPointId[] = PICKUP_POINTS.map((p) => p.id);

export function isValidPickupPointId(value: string | null | undefined): value is PickupPointId {
  return Boolean(value && VALID_PICKUP_POINT_IDS.includes(value as PickupPointId));
}

export function getPickupPoint(id?: string | null): PickupPoint {
  const found = PICKUP_POINTS.find((p) => p.id === id);
  return found ?? PICKUP_POINTS[0];
}

export function buildStationMapsUrl(pointId?: string | null): string {
  const point = getPickupPoint(pointId);
  return `https://www.google.com/maps/dir/?api=1&destination=${point.lat},${point.lng}&travelmode=driving`;
}
