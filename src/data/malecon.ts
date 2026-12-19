export interface MaleconStop {
  id: string;
  km: number;
  title: string;
  sector: string;
  zoneType: 'station' | 'open_ride' | 'shared_pedestrian' | 'monument';
  zoneLabel: string;
  speedLimitKmH: number;
  rideMinutesFromStart: number;
  batteryDropPct: number;
  summary: string;
  photoTip: string;
  recommendedPlanId: string;
}

// Orden geográfico oficial Norte → Sur desde Puerta de Oro hasta Aleta del Tiburón
export const MALECON_STOPS: MaleconStop[] = [
  {
    id: 'puerta-de-oro',
    km: 0.0,
    title: 'Estación Puerta de Oro',
    sector: 'Sector 1 · Vía 40 con Calle 79',
    zoneType: 'station',
    zoneLabel: 'Salida e inducción · Máx. 10 km/h',
    speedLimitKmH: 10,
    rideMinutesFromStart: 0,
    batteryDropPct: 0,
    summary: 'Punto de partida en el extremo norte del Gran Malecón. Aquí recibes tu casco certificado, validas tu código QR y realizas la práctica inicial de 5 minutos.',
    photoTip: 'Vista abierta hacia el inicio norte del corredor y la estructura de Puerta de Oro.',
    recommendedPlanId: '30min',
  },
  {
    id: 'caiman-del-rio',
    km: 0.9,
    title: 'Caimán del Río',
    sector: 'Sector 1 · Mercado Gastronómico',
    zoneType: 'shared_pedestrian',
    zoneLabel: 'Zona gastronómica · Máx. 15 km/h',
    speedLimitKmH: 15,
    rideMinutesFromStart: 5,
    batteryDropPct: 1,
    summary: 'Corredor gastronómico contiguo a Puerta de Oro con terrazas abiertas frente al río Magdalena y flujo peatonal constante.',
    photoTip: 'Terrazas iluminadas reflejándose sobre el río entre 5:30 PM y 7:30 PM.',
    recommendedPlanId: '30min',
  },
  {
    id: 'luna-del-rio',
    km: 1.8,
    title: 'Luna del Río',
    sector: 'Sector Recreodeportivo · Pabellón de Cristal',
    zoneType: 'open_ride',
    zoneLabel: 'Velocidad fija · 15 km/h',
    speedLimitKmH: 15,
    rideMinutesFromStart: 10,
    batteryDropPct: 2,
    summary: 'Noria de observación de 65 metros ubicada detrás del Pabellón de Cristal, conectada por un tramo amplio y continuo ideal para rodar al ritmo del río.',
    photoTip: 'Encuadre amplio con la rueda panorámica completa iluminada al caer la tarde.',
    recommendedPlanId: '40min',
  },
  {
    id: 'sofia-vergara',
    km: 2.6,
    title: 'Estatua de Sofía Vergara',
    sector: 'Plaza de las Luces · Sector Recreodeportivo',
    zoneType: 'monument',
    zoneLabel: 'Parada cultural · 15 km/h',
    speedLimitKmH: 15,
    rideMinutesFromStart: 14,
    batteryDropPct: 3,
    summary: 'Escultura monumental de 7.5 metros en bronce en la Plaza de las Luces. Punto perfecto de pausa fotográfica a mitad del corredor recreodeportivo.',
    photoTip: 'Toma frontal desde la plazoleta para capturar la altura completa y el cielo caribeño.',
    recommendedPlanId: '40min',
  },
  {
    id: 'shakira',
    km: 3.5,
    title: 'Estatua de Shakira',
    sector: 'Sector Nativo · Jardines del Río',
    zoneType: 'monument',
    zoneLabel: 'Parada cultural · 15 km/h',
    speedLimitKmH: 15,
    rideMinutesFromStart: 19,
    batteryDropPct: 5,
    summary: 'Monumento de 6.5 metros rodeado de zonas verdes en el Sector Nativo, tramo tranquilo con brisa directa del Magdalena.',
    photoTip: 'Encuadre vertical bajo la escultura en bronce con vista hacia los senderos arborizados.',
    recommendedPlanId: '60min',
  },
  {
    id: 'aleta-tiburon',
    km: 5.0,
    title: 'Monumento Aleta del Tiburón',
    sector: 'Extremo Sur · Ventana de Campeones',
    zoneType: 'monument',
    zoneLabel: 'Destino sur 5.0 km · Máx. 15 km/h',
    speedLimitKmH: 15,
    rideMinutesFromStart: 27,
    batteryDropPct: 7,
    summary: 'Estructura icónica de 36 metros en el extremo sur del conjunto del Malecón. Alcanza ida y vuelta completa (10 km) en Gran Travesía (60 min) o Ruta Completa.',
    photoTip: 'Plano abierto con la estructura iluminada en azul al atardecer o en la noche.',
    recommendedPlanId: '60min',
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
    idealFor: 'Principiantes, familias y recorridos relajados entre Puerta de Oro, Caimán del Río y Luna del Río.',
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
    idealFor: 'Travesías completas de extremo a extremo hasta la Aleta del Tiburón con máximo confort en plataforma.',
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
      'Camina 350 metros hacia el río por el acceso peatonal principal hasta nuestra estación azul marino.',
    ],
    mapHint: 'Parada Puerta de Oro · Vía 40 con Calle 79',
  },
  {
    id: 'car',
    label: 'Vehículo Particular',
    eta: 'Parqueadero a 120 m',
    summary: 'Acceso directo por la Vía 40 con amplias zonas de estacionamiento vigilado en Puerta de Oro.',
    steps: [
      'Conduce por la Vía 40 hasta la intersección con Calle 79.',
      'Ingresa al parqueadero público del Centro de Eventos Puerta de Oro o bahías autorizadas.',
      'Cruza hacia la franja peatonal del río; nuestra base está ubicada junto al acceso norte del Malecón.',
    ],
    mapHint: 'Waze / Maps: ScooterCoop Malecón Puerta de Oro',
  },
  {
    id: 'taxi',
    label: 'Taxi o App / A Pie',
    eta: 'Descenso directo',
    summary: 'Punto de descenso cómodo justo en la entrada peatonal frente al Malecón.',
    steps: [
      'Indica como destino exacto: "Gran Malecón del Río, entrada Puerta de Oro, Calle 79 con Vía 40".',
      'Desciende en la bahía peatonal habilitada junto a la glorieta de acceso.',
      'Camina 2 minutos hacia el mirador del río donde te espera nuestro equipo con cascos listos.',
    ],
    mapHint: 'Coordenadas: 11.0041, -74.8070',
  },
];
