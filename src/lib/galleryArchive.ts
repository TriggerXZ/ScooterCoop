export type GalleryCategoryId = 'todos' | 'malecon' | 'experiencias' | 'cultura' | 'equipo';

export interface GalleryFilterTab {
  id: GalleryCategoryId;
  label: string;
}

export const GALLERY_FILTER_TABS: GalleryFilterTab[] = [
  { id: 'todos', label: 'Todas' },
  { id: 'malecon', label: 'Malecón' },
  { id: 'experiencias', label: 'Experiencias' },
  { id: 'cultura', label: 'Cultura' },
  { id: 'equipo', label: 'Flota y Equipo' },
];

export interface GalleryFrameMeta {
  id: string;
  mediaKey:
    | 'galleryLunaNight'
    | 'experienceGoldenMoment'
    | 'experienceCulturalTour'
    | 'galleryCaimanGastronomy'
    | 'monumentFin'
    | 'heroMalecon'
    | 'fleetDetail'
    | 'safetyKit'
    | 'maleconAerial'
    | 'serviceInduction';
  category: Exclude<GalleryCategoryId, 'todos'>;
  categoryLabel: string;
  title: string;
  desc: string;
  sector: string;
  km: number;
  lightHour: string;
  recommendedPlanId: string;
  recommendedPlanLabel: string;
  /** Desktop 12-column span in "Todas" editorial bento mode */
  bentoSpan: 'wide' | 'half' | 'third';
}

export const GALLERY_ARCHIVE_META: GalleryFrameMeta[] = [
  {
    id: 'gal-luna-night',
    mediaKey: 'galleryLunaNight',
    category: 'malecon',
    categoryLabel: 'Malecón',
    title: 'Luna del Río en Hora Azul',
    desc: 'Flota alineada junto al mirador fluvial frente a la noria panorámica iluminada sobre el Magdalena.',
    sector: 'Sector Recreodeportivo',
    km: 1.8,
    lightHour: '7:15 PM · Nocturna',
    recommendedPlanId: 'ruta-completa',
    recommendedPlanLabel: 'Ruta Completa',
    bentoSpan: 'wide',
  },
  {
    id: 'gal-caiman-friends',
    mediaKey: 'galleryCaimanGastronomy',
    category: 'experiencias',
    categoryLabel: 'Experiencias',
    title: 'Pausa en Caimán del Río',
    desc: 'Parada gastronómica y fotografía entre palmeras y terrazas abiertas frente al corredor fluvial.',
    sector: 'Caimán del Río',
    km: 0.9,
    lightHour: '4:40 PM · Tarde',
    recommendedPlanId: '40min',
    recommendedPlanLabel: 'Paseo 40 min',
    bentoSpan: 'third',
  },
  {
    id: 'gal-golden-overlook',
    mediaKey: 'experienceGoldenMoment',
    category: 'experiencias',
    categoryLabel: 'Experiencias',
    title: 'Hora Dorada con Anfitrión',
    desc: 'Grupo reunido en mirador panorámico mientras el cielo coral del Caribe se refleja sobre el río.',
    sector: 'Mirador Sector Nativo',
    km: 3.5,
    lightHour: '5:45 PM · Atardecer',
    recommendedPlanId: 'ruta-atardecer',
    recommendedPlanLabel: 'Ruta Atardecer',
    bentoSpan: 'half',
  },
  {
    id: 'gal-cultural-monuments',
    mediaKey: 'experienceCulturalTour',
    category: 'cultura',
    categoryLabel: 'Cultura',
    title: 'Recorrido Cultural Norte a Sur',
    desc: 'Travesía guiada a 15 km/h fija pasando junto a los hitos monumentales del Gran Malecón.',
    sector: 'Plaza de las Luces',
    km: 2.6,
    lightHour: '4:15 PM · Tarde',
    recommendedPlanId: 'ruta-cultura',
    recommendedPlanLabel: 'Ruta Cultura',
    bentoSpan: 'half',
  },
  {
    id: 'gal-cockpit-detail',
    mediaKey: 'fleetDetail',
    category: 'equipo',
    categoryLabel: 'Flota y Equipo',
    title: 'Cabina Digital a 15 km/h Fija',
    desc: 'Pantalla clara, acelerador progresivo y autonomía real de 75 km verificada antes de cada salida.',
    sector: 'Estación Puerta de Oro',
    km: 0.0,
    lightHour: '3:30 PM · Revisión',
    recommendedPlanId: '30min',
    recommendedPlanLabel: 'Plan 30 min',
    bentoSpan: 'third',
  },
  {
    id: 'gal-fin-twilight',
    mediaKey: 'monumentFin',
    category: 'cultura',
    categoryLabel: 'Cultura',
    title: 'Monumento Aleta del Tiburón',
    desc: 'Hito de 36 metros en el extremo sur del corredor, parada estelar de la Ruta Cultura y Gran Travesía.',
    sector: 'Extremo Sur · Km 5.0',
    km: 5.0,
    lightHour: '6:10 PM · Crepúsculo',
    recommendedPlanId: '60min',
    recommendedPlanLabel: 'Gran Travesía 60 min',
    bentoSpan: 'third',
  },
  {
    id: 'gal-safety-kit',
    mediaKey: 'safetyKit',
    category: 'equipo',
    categoryLabel: 'Flota y Equipo',
    title: 'Kit de Seguridad Certificado',
    desc: 'Cascos higienizados tras cada turno e incluidos sin costo adicional en todas las modalidades.',
    sector: 'Estación Puerta de Oro',
    km: 0.0,
    lightHour: '3:00 PM · Estación',
    recommendedPlanId: '40min',
    recommendedPlanLabel: 'Paseo 40 min',
    bentoSpan: 'third',
  },
  {
    id: 'gal-malecon-aerial',
    mediaKey: 'maleconAerial',
    category: 'malecon',
    categoryLabel: 'Malecón',
    title: 'Corredor Iluminado al Caer la Noche',
    desc: 'Cinco kilómetros continuos de senderos planos y bien iluminados para rodar hasta las 10:00 PM.',
    sector: 'Corredor Fluvial Completo',
    km: 3.0,
    lightHour: '7:45 PM · Nocturna',
    recommendedPlanId: 'ruta-completa',
    recommendedPlanLabel: 'Ruta Completa',
    bentoSpan: 'wide',
  },
  {
    id: 'gal-induction-station',
    mediaKey: 'serviceInduction',
    category: 'equipo',
    categoryLabel: 'Flota y Equipo',
    title: 'Inducción Práctica de 5 Minutos',
    desc: 'Acompañamiento personalizado antes de iniciar tu cronómetro para rodar seguro desde el primer metro.',
    sector: 'Estación Puerta de Oro',
    km: 0.0,
    lightHour: '4:00 PM · Salida',
    recommendedPlanId: '30min',
    recommendedPlanLabel: 'Plan 30 min',
    bentoSpan: 'third',
  },
];

export const PHOTO_SPOTS_GUIDE = [
  {
    km: 'Km 0.0',
    title: 'Estación Puerta de Oro',
    bestTime: '3:30 PM – 4:30 PM',
    tip: 'Foto inicial con la flota alineada y el horizonte abierto del río antes de arrancar.',
  },
  {
    km: 'Km 1.8',
    title: 'Luna del Río',
    bestTime: '6:15 PM – 8:30 PM',
    tip: 'La noria iluminada en azul y blanco refleja sobre el agua para tomas nocturnas nítidas.',
  },
  {
    km: 'Km 2.6 – 3.5',
    title: 'Sofía Vergara y Shakira',
    bestTime: '4:00 PM – 5:30 PM',
    tip: 'Luz lateral cálida sobre las esculturas sin contraluz fuerte para retratos grupales.',
  },
  {
    km: 'Km 5.0',
    title: 'Aleta del Tiburón',
    bestTime: '5:30 PM – 6:30 PM',
    tip: 'Ángulo abierto desde la explanada sur capturando los 36 metros bajo cielo dorado.',
  },
] as const;

export function filterGalleryItems<T extends { category: string }>(
  items: T[],
  category: GalleryCategoryId
): T[] {
  if (category === 'todos') return [...items];
  return items.filter((item) => item.category === category);
}

export function computeCategoryCounts<T extends { category: string }>(
  items: T[]
): Record<GalleryCategoryId, number> {
  const counts: Record<GalleryCategoryId, number> = {
    todos: items.length,
    malecon: 0,
    experiencias: 0,
    cultura: 0,
    equipo: 0,
  };

  for (const item of items) {
    if (item.category in counts) {
      counts[item.category as Exclude<GalleryCategoryId, 'todos'>] += 1;
    }
  }
  return counts;
}

export function stepLightboxIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return (((current + delta) % total) + total) % total;
}

export function computeKmProgressPct(km: number): number {
  const clamped = Math.max(0, Math.min(5, km));
  return Math.round((clamped / 5) * 100);
}
