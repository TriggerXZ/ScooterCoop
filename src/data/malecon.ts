export interface MaleconStop {
  id: string;
  km: number;
  title: string;
  shortTitle: string;
  sector: string;
  hasScooterPoint?: boolean;
  pointCode?: string;
  zoneType: 'station' | 'open_ride' | 'shared_pedestrian' | 'monument';
  zoneLabel: string;
  speedLimitKmH: number;
  rideMinutesFromStart: number;
  batteryDropPct: number;
  summary: string;
  photoTip: string;
  recommendedPlanId: string;
}

// Orden geográfico real Norte → Sur del Gran Malecón + 4 puntos operativos ScooterCoop
export const MALECON_STOPS: MaleconStop[] = [
  {
    id: 'caiman-del-rio',
    km: 0.0,
    title: 'Caimán del Río · Calle 78',
    shortTitle: 'Caimán (Cll 78)',
    sector: 'Sector Puerta de Oro · Vía 40 con Calle 78',
    hasScooterPoint: true,
    pointCode: 'Punto 1',
    zoneType: 'station',
    zoneLabel: 'Punto ScooterCoop #1 · Salida e inducción',
    speedLimitKmH: 15,
    rideMinutesFromStart: 0,
    batteryDropPct: 0,
    summary:
      'Punto base norte junto a Puerta de Oro y el mercado gastronómico Caimán del Río en la entrada de la Calle 78. Aquí recibes tu casco certificado, validas tu pase QR y haces la inducción práctica de 5 minutos.',
    photoTip: 'Terrazas de Caimán del Río y muelle frente al Magdalena con luz dorada de 5:00 PM a 6:30 PM.',
    recommendedPlanId: '30min',
  },
  {
    id: 'sofia-vergara',
    km: 1.1,
    title: 'Estatua de Sofía Vergara ("La Toti")',
    shortTitle: 'Sofía Vergara',
    sector: 'Plaza de las Luces · Manglares del Río',
    hasScooterPoint: true,
    pointCode: 'Punto 2',
    zoneType: 'monument',
    zoneLabel: 'Punto ScooterCoop #2 · Parada cultural',
    speedLimitKmH: 15,
    rideMinutesFromStart: 6,
    batteryDropPct: 2,
    summary:
      'Escultura monumental de 7.5 metros en bronce en la Plaza de las Luces. Contamos con punto operativo ScooterCoop en La Toti para asistencia rápida, salidas y pausas fotográficas.',
    photoTip: 'Toma frontal desde la plazoleta abierta para capturar la estatua completa y la brisa del río.',
    recommendedPlanId: '30min',
  },
  {
    id: 'luna-del-rio',
    km: 2.0,
    title: 'Luna del Río · El Cubo',
    shortTitle: 'Luna del Río',
    sector: 'Pabellón de Cristal · Madriguera del Río',
    hasScooterPoint: true,
    pointCode: 'Punto 3',
    zoneType: 'open_ride',
    zoneLabel: 'Punto ScooterCoop #3 · El Cubo',
    speedLimitKmH: 15,
    rideMinutesFromStart: 11,
    batteryDropPct: 3,
    summary:
      'Noria panorámica de 65 metros junto a El Cubo (Pabellón de Cristal) y la Madriguera del Río. Nuestro tercer punto ScooterCoop te atiende directamente en este tramo recreodeportivo.',
    photoTip: 'Encuadre amplio con la rueda Luna del Río iluminada al caer la tarde detrás del Pabellón de Cristal.',
    recommendedPlanId: '30min',
  },
  {
    id: 'calle-72',
    km: 2.8,
    title: 'Acceso Calle 72 · A Bocas del Río',
    shortTitle: 'Calle 72',
    sector: 'Entrada Calle 72 · Zona A Bocas del Río',
    hasScooterPoint: true,
    pointCode: 'Punto 4',
    zoneType: 'shared_pedestrian',
    zoneLabel: 'Punto ScooterCoop #4 · Entrada Calle 72',
    speedLimitKmH: 15,
    rideMinutesFromStart: 15,
    batteryDropPct: 4,
    summary:
      'Nuestro cuarto punto operativo en el acceso vehicular y peatonal de la Calle 72 junto a A Bocas del Río, conexión directa hacia el tramo sur y la Estatua de Shakira.',
    photoTip: 'Vista abierta hacia los muelles gastronómicos y el cambio de paisaje hacia los jardines del sur.',
    recommendedPlanId: '40min',
  },
  {
    id: 'shakira',
    km: 3.5,
    title: 'Estatua de Shakira',
    shortTitle: 'Shakira',
    sector: 'Sector Nativo · Jardines del Río',
    hasScooterPoint: false,
    zoneType: 'monument',
    zoneLabel: 'Parada cultural · Máx. 15 km/h',
    speedLimitKmH: 15,
    rideMinutesFromStart: 19,
    batteryDropPct: 5,
    summary:
      'Monumento de 6.5 metros rodeado de zonas verdes poco después de pasar la Calle 72. Destino ideal para el plan de 40 minutos con pausas cómodas para fotos.',
    photoTip: 'Encuadre vertical bajo la escultura en bronce rodeada de jardines con vista al Magdalena.',
    recommendedPlanId: '40min',
  },
  {
    id: 'aleta-tiburon',
    km: 5.0,
    title: 'Monumento Aleta del Tiburón',
    shortTitle: 'Aleta Tiburón',
    sector: 'Extremo Sur · Ventana de Campeones',
    hasScooterPoint: false,
    zoneType: 'monument',
    zoneLabel: 'Destino sur 5.0 km · Máx. 15 km/h',
    speedLimitKmH: 15,
    rideMinutesFromStart: 27,
    batteryDropPct: 7,
    summary:
      'Estructura monumental de 36 metros en la Ventana de Campeones, extremo sur del Gran Malecón. Alcanzas ida y vuelta completa (10 km) en Gran Travesía (60 min) o Ruta Completa.',
    photoTip: 'Plano abierto con la aleta iluminada en azul al atardecer o en la noche junto al Jardín del Río.',
    recommendedPlanId: '60min',
  },
];

export interface ScooterOperatingPoint {
  id: string;
  code: string;
  name: string;
  landmark: string;
  access: string;
  km: number;
}

export const SCOOTERCOOP_POINTS: ScooterOperatingPoint[] = [
  {
    id: 'pt-78',
    code: 'Punto 1',
    name: 'Entrada Calle 78 · Caimán del Río',
    landmark: 'Puerta de Oro y mercado gastronómico Caimán del Río',
    access: 'Ingreso principal Vía 40 con Calle 78 y parqueadero Gran Malecón',
    km: 0.0,
  },
  {
    id: 'pt-toti',
    code: 'Punto 2',
    name: 'La Toti · Estatua de Sofía Vergara',
    landmark: 'Plaza de las Luces y Manglares del Río',
    access: 'Sobre el corredor central frente a la Plaza de las Luces',
    km: 1.1,
  },
  {
    id: 'pt-cubo',
    code: 'Punto 3',
    name: 'El Cubo · Luna del Río',
    landmark: 'Pabellón de Cristal, Madriguera del Río y rueda Luna del Río',
    access: 'Contiguo al Pabellón de Cristal junto a la rueda panorámica',
    km: 2.0,
  },
  {
    id: 'pt-72',
    code: 'Punto 4',
    name: 'Entrada Calle 72 · A Bocas del Río',
    landmark: 'A Bocas del Río y acceso directo hacia Estatua de Shakira',
    access: 'Ingreso por la Calle 72 hacia el Gran Malecón',
    km: 2.8,
  },
];

export interface FleetSpec {
  id: 'standard' | 'pro';
  name: string;
  tag: string;
  idealFor: string;
  topSpeed: string;
  range: string;
  battery: string;
  braking: string;
  tires: string;
  lighting: string;
  maxLoad: string;
  weight: string;
}

export const FLEET_SPECS: FleetSpec[] = [
  {
    id: 'standard',
    name: 'ScooterCoop Urbano S1',
    tag: 'Ágil y ligero · Planes 30 y 40 min',
    idealFor:
      'Principiantes, familias y recorridos relajados desde Caimán del Río (Calle 78) pasando por Sofía Vergara, Luna del Río y hasta Shakira.',
    topSpeed: '15 km/h (velocidad máxima fija)',
    range: '75 km reales por carga',
    battery: 'Litio 48V de largo alcance (>85% al salir)',
    braking: 'Freno regenerativo E-ABS + disco trasero',
    tires: '10" antipinchazos de alto agarre',
    lighting: 'Faro LED delantero + stop trasero dinámico',
    maxLoad: '110 kg',
    weight: '15.2 kg · Chasis aluminio marino',
  },
  {
    id: 'pro',
    name: 'ScooterCoop Travesía Pro',
    tag: 'Doble suspensión · 60 min y Rutas Guiadas',
    idealFor:
      'Travesías completas de extremo a extremo hasta la Aleta del Tiburón (Ventana de Campeones) con máximo confort en plataforma.',
    topSpeed: '15 km/h (control crucero fijo)',
    range: '75 km reales por carga',
    battery: 'Litio 48V alta capacidad · BMS inteligente',
    braking: 'Doble freno de disco ventilado + E-ABS',
    tires: '10.5" doble suspensión delantera y trasera',
    lighting: 'Faro gran angular + direccionales laterales',
    maxLoad: '125 kg',
    weight: '18.5 kg · Estabilidad reforzada',
  },
];

export const ARRIVAL_MODES = [
  {
    id: 'transmetro',
    label: 'Transmetro',
    eta: '5 min a pie desde parada',
    summary: 'Llegada práctica y sin preocuparte por parqueo usando la ruta alimentadora hacia la Vía 40.',
    steps: [
      'Toma la ruta alimentadora Transmetro A8-1 Paraíso desde la estación Joe Arroyo.',
      'Desciende en la parada frente al Centro de Eventos Puerta de Oro sobre la Vía 40.',
      'Camina hacia el río por la entrada de la Calle 78 hasta nuestro punto base junto a Caimán del Río.',
    ],
    mapHint: 'Parada Puerta de Oro · Vía 40 con Calle 78',
  },
  {
    id: 'car',
    label: 'Vehículo Particular',
    eta: 'Parqueadero a 120 m',
    summary: 'Acceso directo por la Vía 40 con ingreso por Calle 78 o Calle 72 y zonas de estacionamiento vigilado.',
    steps: [
      'Conduce por la Vía 40 hasta la intersección con Calle 78 (o ingresa por la Calle 72).',
      'Estaciona en el parqueadero público Gran Malecón / Puerta de Oro.',
      'Cruza hacia el corredor fluvial; nos encuentras justo en el punto Calle 78 frente a Caimán del Río.',
    ],
    mapHint: 'Waze / Maps: ScooterCoop Malecón Calle 78 · Puerta de Oro',
  },
  {
    id: 'taxi',
    label: 'Taxi o App / A Pie',
    eta: 'Descenso directo',
    summary: 'Punto de descenso cómodo en la entrada de la Calle 78 o en la entrada de la Calle 72.',
    steps: [
      'Indica como destino exacto: "Gran Malecón del Río, entrada Calle 78 con Vía 40" (o Calle 72).',
      'Desciende en la bahía peatonal habilitada junto a Puerta de Oro y Caimán del Río.',
      'Camina 2 minutos hacia el mirador del río donde te espera nuestro equipo con cascos listos.',
    ],
    mapHint: 'Coordenadas base Calle 78: 11.0041, -74.8070',
  },
];
