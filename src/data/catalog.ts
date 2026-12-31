export const MEDIA = {
  heroMalecon: '/images/hero-malecon-scooter.jpg',
  fleetDetail: '/images/cockpit-telemetry-macro.jpg',
  guidedTourSunset: '/images/sunset-guided-ride.jpg',
  safetyKit: '/images/safety-helmet-studio.jpg',
  monumentFin: '/images/monument-fin-twilight.jpg',
  maleconAerial: '/images/malecon-twilight-aerial.jpg',
  serviceInduction: '/images/service-induction-station.jpg',
  serviceCorporateFleet: '/images/service-corporate-fleet.jpg',
  pricingLineup: '/images/pricing-malecon-lineup.jpg',
  experienceCulturalTour: '/images/experience-cultural-tour.jpg',
  experienceGoldenMoment: '/images/experience-golden-moment.jpg',
  galleryLunaNight: '/images/gallery-luna-ferris-night.jpg',
  galleryCaimanGastronomy: '/images/gallery-caiman-gastronomy.jpg',
  stationPuertaOro: '/images/station-puerta-oro-base.jpg',
  localAtardecer: '/images/sunset-guided-ride.jpg',
  localEquipo: '/equipo.jpg',
  localMapa: '/mapa.jpg',
  localTiburon: '/images/monument-fin-twilight.jpg',
  localPaisaje: '/images/hero-malecon-scooter.jpg',
};

export interface RentalPlan {
  id: string;
  name: string;
  tier: string;
  duration: string;
  price: number;
  featured?: boolean;
  summary: string;
  features: string[];
}

export const RENTAL_PLANS: RentalPlan[] = [
  {
    id: '30min',
    name: 'Recorrido Esencial',
    tier: '30 minutos',
    duration: '30 min',
    price: 25000,
    summary: 'Recorre desde Caimán del Río pasando por Sofía Vergara y Luna del Río, alcanzando incluso el entorno de Shakira a ritmo continuo.',
    features: [
      'Casco certificado e higienizado',
      'Inducción práctica de 5 minutos',
      'Mapa digital con nuestros 4 puntos',
      'Asistencia en pista durante el trayecto',
    ],
  },
  {
    id: '40min',
    name: 'Paseo Malecón',
    tier: '40 minutos',
    duration: '40 min',
    price: 35000,
    featured: true,
    summary: 'El equilibrio perfecto para pasar por Sofía Vergara y Luna del Río y llegar hasta la Estatua de Shakira con pausas para fotos.',
    features: [
      'Casco certificado e higienizado',
      'Inducción práctica personalizada',
      'Guía turístico digital y rutas',
      'Acompañamiento del equipo en ruta',
      'Registro fotográfico en punto panorámico',
    ],
  },
  {
    id: '60min',
    name: 'Gran Travesía',
    tier: '60 minutos',
    duration: '60 min',
    price: 45000,
    summary: 'Recorrido extendido de extremo a extremo por los 5 km del Gran Malecón sin prisas.',
    features: [
      'Casco certificado e higienizado',
      'Inducción técnica completa',
      'Guía digital + acompañamiento prioritario',
      'Sesión de fotos y clips cortos del tour',
      '10% de descuento en tu siguiente visita',
    ],
  },
];

export interface GuidedRoute {
  id: string;
  formValue: string;
  kicker: string;
  title: string;
  duration: string;
  price: number;
  image: string;
  alt: string;
  description: string;
  stops: { name: string; detail: string }[];
}

export const GUIDED_ROUTES: GuidedRoute[] = [
  {
    id: 'cultura',
    formValue: 'ruta-cultura',
    kicker: 'Cultura y Monumentos · 75 min',
    title: 'Ruta Cultura Barranquillera',
    duration: '75 min',
    price: 40000,
    image: MEDIA.localTiburon,
    alt: 'Monumento Aleta del Tiburón en Barranquilla junto al recorrido ScooterCoop',
    description: 'Explora en orden de norte a sur los monumentos e íconos culturales que celebran la identidad de Barranquilla frente al Magdalena.',
    stops: [
      { name: 'Estatua de Sofía Vergara ("La Toti")', detail: 'Escultura de 7.5 metros en la Plaza de las Luces, donde contamos con nuestro Punto 2.' },
      { name: 'Estatua de Shakira', detail: 'Monumento de 6.5 metros en el Sector Nativo luego de pasar el acceso de la Calle 72.' },
      { name: 'Aleta del Tiburón', detail: 'Estructura monumental de 36 metros en la Ventana de Campeones, extremo sur del corredor.' },
    ],
  },
  {
    id: 'atardecer',
    formValue: 'ruta-atardecer',
    kicker: 'Hora Dorada · 90 min',
    title: 'Ruta Atardecer Mágico',
    duration: '90 min',
    price: 45000,
    image: MEDIA.guidedTourSunset,
    alt: 'Grupo recorriendo el malecón en scooters eléctricos durante el atardecer',
    description: 'Recorre la franja fluvial durante la hora dorada y disfruta la brisa fresca mientras cae el sol sobre el Caribe.',
    stops: [
      { name: 'Caimán del Río · Calle 78', detail: 'Salida junto al mercado gastronómico al aire libre frente al río Magdalena.' },
      { name: 'Sofía Vergara y Luna del Río (El Cubo)', detail: 'Paso por Plaza de las Luces y vista frente a la noria panorámica de 65 metros.' },
      { name: 'Miradores hacia Shakira', detail: 'Franja abierta desde Calle 72 hacia el Sector Nativo ideal para fotografías al atardecer.' },
    ],
  },
  {
    id: 'completa',
    formValue: 'ruta-completa',
    kicker: 'Experiencia Integral · 120 min',
    title: 'Ruta Completa del Malecón',
    duration: '120 min',
    price: 55000,
    image: MEDIA.maleconAerial,
    alt: 'Vista panorámica nocturna del corredor del Malecón iluminado junto al río',
    description: 'El recorrido definitivo de extremo a extremo con guía experto, paradas históricas y galería digital de fotografías.',
    stops: [
      { name: 'Circuito Norte a Sur Completo', detail: 'Caimán del Río (Calle 78), Sofía Vergara, Luna del Río (El Cubo), Calle 72, Shakira y Aleta del Tiburón.' },
      { name: 'Sesión Fotográfica en Ruta', detail: 'Tomas dedicadas con iluminación natural en 4 puntos estratégicos.' },
      { name: 'Galería Digital Privada', detail: 'Entrega de recuerdos en alta resolución el mismo día.' },
    ],
  },
];

export const REVIEWS = [
  {
    id: 'rev-intl-1',
    name: 'Emma & David Carter',
    role: 'Austin, Texas (USA) · Ruta Atardecer 90 min',
    roleEn: 'Austin, Texas (USA) · Sunset Tour 90 min',
    rating: 5,
    date: 'Hace 2 días',
    dateEn: '2 days ago',
    verified: true,
    helpfulCount: 31,
    text: 'Nuestro anfitrión bilingüe nos dio una inducción clara en 5 minutos y nos llevó desde Caimán del Río hasta la Estatua de Shakira al atardecer. Reservamos con QR sin pagar adelantado y pagamos con tarjeta en la estación. Lo mejor de Barranquilla.',
    textEn: 'Our bilingual host gave a clear 5-minute briefing and guided us from Caimán del Río to the Shakira Statue at sunset. Booking with the QR pass required zero online prepayment and we paid by card at the hub. Easily our highlight in Barranquilla.',
  },
  {
    id: 'rev-1',
    name: 'María Fernanda Gómez',
    role: 'Barranquilla · Paseo Malecón 40 min',
    roleEn: 'Barranquilla · Malecón Ride 40 min',
    rating: 5,
    date: 'Hace 4 días',
    dateEn: '4 days ago',
    verified: true,
    helpfulCount: 18,
    text: 'Los scooters están impecables y el equipo te explica todo antes de salir. Hicimos el plan de 40 minutos saliendo desde La Toti (Sofía Vergara) y la velocidad fija de 15 km/h hace que cualquiera ruede tranquilo.',
    textEn: 'The scooters are spotless and the crew explains everything before launch. We did the 40-minute ride starting at La Toti (Sofía Vergara) and the 15 km/h speed cap makes it super relaxing for first-timers.',
  },
  {
    id: 'rev-intl-2',
    name: 'Lucas Lindholm',
    role: 'Estocolmo, Suecia · Gran Travesía 60 min',
    roleEn: 'Stockholm, Sweden · Full Boardwalk 60 min',
    rating: 5,
    date: 'Hace 1 semana',
    dateEn: '1 week ago',
    verified: true,
    helpfulCount: 27,
    text: 'Excelente poder elegir el punto de salida en El Cubo junto a la rueda Luna del Río y guardar el pase QR como imagen en el teléfono sin depender de datos móviles. Cascos impecables y ruta súper segura.',
    textEn: 'Loved picking El Cubo next to the Luna del Río Ferris Wheel as our start hub and saving the offline QR pass right to my phone without needing roaming data. Clean helmets and a super safe riverfront path.',
  },
  {
    id: 'rev-2',
    name: 'Carlos Mendoza',
    role: 'Bogotá · Grupo de 6 scooters',
    roleEn: 'Bogotá · Group of 6 scooters',
    rating: 5,
    date: 'Hace 2 semanas',
    dateEn: '2 weeks ago',
    verified: true,
    helpfulCount: 24,
    text: 'Reservamos seis scooters para celebrar un cumpleaños desde Calle 78 hasta la Aleta del Tiburón. Se aplicó el 10% grupal automático, la batería de 75 km rindió de sobra y la atención en pista fue de diez.',
    textEn: 'We booked six scooters for a birthday ride from Calle 78 to the Shark Fin monument. The automatic 10% group discount applied instantly, the 75 km battery lasted effortlessly, and the team was attentive from start to finish.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    src: MEDIA.heroMalecon,
    category: 'malecon',
    categoryLabel: 'Malecón',
    title: 'Corredor Fluvial en Scooter',
    desc: 'Vista despejada del Gran Malecón frente al río Magdalena en horario diurno.',
  },
  {
    id: 'gal-2',
    src: MEDIA.guidedTourSunset,
    category: 'experiencias',
    categoryLabel: 'Experiencias',
    title: 'Travesía al Atardecer',
    desc: 'Recorrido guiado en grupo disfrutando la luz dorada del Caribe.',
  },
  {
    id: 'gal-3',
    src: MEDIA.localTiburon,
    category: 'cultura',
    categoryLabel: 'Cultura',
    title: 'Aleta del Tiburón',
    desc: 'Parada final de nuestra Ruta Cultura en el extremo sur del corredor.',
  },
  {
    id: 'gal-4',
    src: MEDIA.fleetDetail,
    category: 'equipo',
    categoryLabel: 'Flota',
    title: 'Cabina Digital de Precisión',
    desc: 'Velocímetro limitado a 15 km/h, control progresivo y frenado seguro en cada unidad.',
  },
  {
    id: 'gal-5',
    src: MEDIA.maleconAerial,
    category: 'malecon',
    categoryLabel: 'Malecón',
    title: 'Malecón Iluminado al Caer la Tarde',
    desc: 'Senderos iluminados y seguros para rodadas nocturnas hasta las 10:00 PM.',
  },
  {
    id: 'gal-6',
    src: MEDIA.safetyKit,
    category: 'equipo',
    categoryLabel: 'Seguridad',
    title: 'Kit de Seguridad Incluido',
    desc: 'Casco certificado y revisión técnica previa antes de cada salida.',
  },
  {
    id: 'gal-7',
    src: MEDIA.localAtardecer,
    category: 'experiencias',
    categoryLabel: 'Experiencias',
    title: 'Cielo del Caribe sobre el Río',
    desc: 'El momento favorito de nuestros visitantes entre las 5:00 PM y 6:30 PM.',
  },
  {
    id: 'gal-8',
    src: MEDIA.localEquipo,
    category: 'equipo',
    categoryLabel: 'Equipo',
    title: 'Asesores en Estación Puerta de Oro',
    desc: 'Acompañamiento cercano desde la inducción hasta el cierre del recorrido.',
  },
];

export const FAQ_CATEGORIES = [
  {
    category: 'Reservas y Tarifas',
    items: [
      {
        question: '¿Cómo puedo hacer una reserva?',
        answer: 'Puedes apartar tu turno directamente en la página de Reservas con cupos en tiempo real y comprobante QR (sin pago en línea), usar el formulario de Contacto para eventos o escribirnos al +57 311 701 2068.',
      },
      {
        question: '¿Puedo modificar o cancelar mi reserva?',
        answer: 'Sí. Puedes reprogramar o cancelar sin costo hasta 2 horas antes de la hora acordada escribiéndonos por WhatsApp.',
      },
      {
        question: '¿Cuánto dura cada plan de alquiler?',
        answer: 'Ofrecemos tres planes individuales: 30 minutos ($25.000 COP), 40 minutos ($35.000 COP) y 1 hora ($45.000 COP), además de rutas guiadas desde $40.000 COP. El tiempo cuenta desde que inicias el recorrido tras la inducción.',
      },
      {
        question: '¿Qué métodos de pago aceptan?',
        answer: 'No recibimos pagos en línea: siempre pagas de manera presencial al llegar a la estación. Aceptamos efectivo, Nequi, Daviplata y tarjetas débito o crédito.',
      },
    ],
  },
  {
    category: 'Requisitos y Edad',
    items: [
      {
        question: '¿Cuáles son los requisitos para alquilar un scooter?',
        answer: 'Presentar documento de identidad válido (cédula o pasaporte), ser mayor de edad para firmar el acuerdo de uso (menores desde 12 años pueden conducir bajo supervisión de un adulto responsable) y usar el casco incluido durante todo el recorrido.',
      },
      {
        question: '¿Necesito experiencia previa o licencia de conducir?',
        answer: 'No necesitas licencia de conducir ni experiencia previa. Antes de salir te damos una inducción práctica de 5 minutos para que domines aceleración y frenado con total confianza.',
      },
      {
        question: '¿Puedo llevar acompañante en el mismo scooter?',
        answer: 'No, por seguridad y estabilidad cada scooter es estrictamente para una sola persona.',
      },
    ],
  },
  {
    category: 'Seguridad, Velocidad y Ubicación',
    items: [
      {
        question: '¿Cuál es la velocidad máxima y autonomía de los scooters?',
        answer: 'Todos nuestros equipos operan con velocidad máxima fija controlada de 15 km/h y cuentan con 75 km reales de autonomía por batería, garantizando paseos seguros junto a peatones sin quedarte sin carga.',
      },
      {
        question: '¿Qué pasa si llueve durante mi turno?',
        answer: 'Si se presenta lluvia, reprogramamos tu salida sin ningún recargo o te otorgamos saldo a favor para otra fecha. Tu seguridad es prioridad.',
      },
      {
        question: '¿Dónde están ubicados y cuál es el horario?',
        answer: 'Contamos con 4 puntos en el Gran Malecón del Río: entrada Calle 78 (Puerta de Oro / Caimán del Río), La Toti (Estatua de Sofía Vergara), El Cubo (junto a la rueda Luna del Río) y entrada Calle 72 (A Bocas del Río). Atendemos de lunes a viernes de 3:00 PM a 10:00 PM y sábados y domingos de 2:00 PM a 11:00 PM.',
      },
    ],
  },
];

export const BLOG_POSTS = [
  {
    slug: 'que-ver-en-el-malecon-barranquilla',
    title: 'Qué ver en el Malecón de Barranquilla en scooter',
    excerpt: 'Descubre los puntos turísticos más icónicos del Gran Malecón del Río recorriendo sus sectores culturales y miradores en scooter eléctrico.',
    image: MEDIA.localPaisaje,
    date: '2026-03-10',
    category: 'Rutas Turísticas',
    readTime: '5 min lectura',
    author: 'Equipo ScooterCoop',
  },
  {
    slug: 'mejores-horarios-para-visitar-malecon',
    title: 'Los mejores horarios para visitar el Malecón',
    excerpt: 'Te contamos cuál es el mejor momento del día para recorrer el Malecón en scooter, evitar el sol intenso y disfrutar el atardecer.',
    image: MEDIA.localAtardecer,
    date: '2026-03-05',
    category: 'Consejos',
    readTime: '3 min lectura',
    author: 'Equipo ScooterCoop',
  },
  {
    slug: 'beneficios-scooter-electrico',
    title: 'Por qué elegir un scooter eléctrico para turistear',
    excerpt: 'Explora las ventajas ambientales, económicas y prácticas de recorrer el frente fluvial de Barranquilla en movilidad cero emisiones.',
    image: MEDIA.fleetDetail,
    date: '2026-02-28',
    category: 'Movilidad',
    readTime: '4 min lectura',
    author: 'Equipo ScooterCoop',
  },
  {
    slug: 'historia-malecon-rio-barranquilla',
    title: 'Historia y transformación del Malecón del Río',
    excerpt: 'Un recorrido por cómo Barranquilla volvió a mirar hacia el río Magdalena hasta consolidar el corredor público más visitado del Caribe.',
    image: MEDIA.maleconAerial,
    date: '2026-02-20',
    category: 'Historia',
    readTime: '6 min lectura',
    author: 'Equipo ScooterCoop',
  },
];
