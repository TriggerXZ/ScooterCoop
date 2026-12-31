import heroMaleconScooter from '../assets/images/hero_malecon_scooter_1797108968393.jpg';
import cockpitTelemetryMacro from '../assets/images/cockpit_telemetry_macro_1798665499598.jpg';
import sunsetGuidedRide from '../assets/images/sunset_guided_ride_1798665500269.jpg';
import safetyHelmetStudio from '../assets/images/safety_helmet_studio_1798665499468.jpg';
import monumentFinTwilight from '../assets/images/monument_fin_twilight_1798665501437.jpg';
import maleconTwilightAerial from '../assets/images/malecon_twilight_aerial_1798665502180.jpg';
import serviceInductionStation from '../assets/images/service_induction_station_1798668494144.jpg';
import serviceCorporateFleet from '../assets/images/service_corporate_fleet_1798668496048.jpg';
import pricingMaleconLineup from '../assets/images/pricing_malecon_lineup_1798669541764.jpg';
import experienceCulturalTour from '../assets/images/experience_cultural_tour_1798670420966.jpg';
import experienceGoldenMoment from '../assets/images/experience_golden_moment_1798670420112.jpg';
import galleryLunaFerrisNight from '../assets/images/gallery_luna_ferris_night_1798671138713.jpg';
import galleryCaimanGastronomy from '../assets/images/gallery_caiman_gastronomy_1798671139730.jpg';
import stationPuertaOroBase from '../assets/images/station_puerta_oro_base_1798673576455.jpg';

export const MEDIA = {
  heroMalecon: heroMaleconScooter.src,
  fleetDetail: cockpitTelemetryMacro.src,
  guidedTourSunset: sunsetGuidedRide.src,
  safetyKit: safetyHelmetStudio.src,
  monumentFin: monumentFinTwilight.src,
  maleconAerial: maleconTwilightAerial.src,
  serviceInduction: serviceInductionStation.src,
  serviceCorporateFleet: serviceCorporateFleet.src,
  pricingLineup: pricingMaleconLineup.src,
  experienceCulturalTour: experienceCulturalTour.src,
  experienceGoldenMoment: experienceGoldenMoment.src,
  galleryLunaNight: galleryLunaFerrisNight.src,
  galleryCaimanGastronomy: galleryCaimanGastronomy.src,
  stationPuertaOro: stationPuertaOroBase.src,
  localAtardecer: sunsetGuidedRide.src,
  localEquipo: '/equipo.jpg',
  localMapa: '/mapa.jpg',
  localTiburon: monumentFinTwilight.src,
  localPaisaje: heroMaleconScooter.src,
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
    id: 'rev-1',
    name: 'María Fernanda Gómez',
    role: 'Visitante local · Sector Puerta de Oro',
    rating: 5,
    date: 'Hace 2 días',
    verified: true,
    helpfulCount: 18,
    text: 'Los scooters están impecables y el equipo te explica todo en cinco minutos antes de salir. Hicimos el plan de 40 minutos al atardecer y la brisa frente al río hace que sea el mejor plan en Barranquilla.',
  },
  {
    id: 'rev-2',
    name: 'Carlos Mendoza',
    role: 'Tour grupal · Bogotá',
    rating: 5,
    date: 'Hace 1 semana',
    verified: true,
    helpfulCount: 24,
    text: 'Reservamos cinco scooters para recorrer desde Puerta de Oro hasta la Aleta del Tiburón. La batería de 75 km rindió de sobra, los cascos estaban limpios y el acompañamiento fue muy atento en todo momento.',
  },
  {
    id: 'rev-3',
    name: 'Ana Lucía Herrera',
    role: 'Ruta Cultura · Medellín',
    rating: 5,
    date: 'Hace 2 semanas',
    verified: true,
    helpfulCount: 12,
    text: 'Nunca había manejado patineta eléctrica y me sentí segura desde el primer metro gracias a la velocidad fija de 15 km/h y la asesoría inicial. Definitivamente repetiremos en la próxima visita.',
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
