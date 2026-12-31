export type SiteLang = 'es' | 'en';

export const TRANSLATIONS: Record<string, { es: string; en: string }> = {
  // Navigation
  'nav.servicios': { es: 'Servicios', en: 'Services' },
  'nav.precios': { es: 'Precios', en: 'Pricing' },
  'nav.experiencias': { es: 'Experiencias', en: 'Guided Tours' },
  'nav.galeria': { es: 'Galería', en: 'Gallery' },
  'nav.ubicacion': { es: 'Ubicación', en: 'Locations' },
  'nav.mas': { es: 'Más', en: 'More' },
  'nav.reservar': { es: 'Reservar', en: 'Book Now' },
  'nav.reservarAhora': { es: 'Reservar Ahora', en: 'Book Now' },
  'nav.subHeader': { es: 'Guía y atención', en: 'Guide & Support' },
  'nav.faq': { es: 'Preguntas Frecuentes', en: 'FAQ & Safety' },
  'nav.faqDesc': { es: 'Requisitos, edades y lluvia', en: 'Requirements, ages & rain policy' },
  'nav.blog': { es: 'Guía del Malecón', en: 'Malecón Guide' },
  'nav.blogDesc': { es: 'Consejos y rutas locales', en: 'Local tips & scenic routes' },
  'nav.contacto': { es: 'Contacto y Eventos', en: 'Contact & Events' },
  'nav.contactoDesc': { es: 'Grupos y cotizaciones', en: 'Birthdays, groups & corporate' },
  'nav.subFooter': { es: '4 puntos en el Malecón', en: '4 Malecón Hubs' },
  'nav.moreSections': { es: 'Más secciones', en: 'More sections' },
  'nav.mobileBanner': { es: 'Gran Malecón del Río · 4 puntos', en: 'Gran Malecón · 4 Pickup Hubs' },

  // Mobile Sticky Quick Bar
  'mobileBar.reserve': { es: 'Reservar · Desde $25k', en: 'Book · From $25k' },
  'mobileBar.whatsapp': { es: 'WhatsApp', en: 'WhatsApp' },
  'mobileBar.lookupQr': { es: 'Ver mi QR', en: 'My QR Pass' },

  // Footer
  'footer.tagline': {
    es: 'Movilidad eléctrica limpia, silenciosa y guiada para recorrer los 5 km del Gran Malecón del Río en Barranquilla.',
    en: 'Clean, quiet electric scooters & bilingual guided tours across all 5 km of Barranquilla’s Gran Malecón riverfront.',
  },
  'footer.explore': { es: 'Explorar', en: 'Explore' },
  'footer.support': { es: 'Atención', en: 'Support' },
  'footer.station': { es: 'Estación Malecón', en: 'Malecón Hubs' },
  'footer.stationTitle': { es: 'Sector Puerta de Oro · 4 puntos', en: 'Puerta de Oro · 4 Active Hubs' },
  'footer.stationSub': { es: 'Vía 40 con calle 78 y acceso calle 72', en: 'Calle 78, La Toti, El Cubo & Calle 72' },
  'footer.bookLink': { es: 'Reservar Scooter', en: 'Book a Scooter' },
  'footer.contactLink': { es: 'Contacto Directo', en: 'Direct Contact' },
  'footer.faqLink': { es: 'Preguntas Frecuentes', en: 'FAQ & Policies' },
  'footer.blogLink': { es: 'Guía del Malecón (Blog)', en: 'Malecón Guide (Blog)' },
  'footer.rights': {
    es: 'Todos los derechos reservados.',
    en: 'All rights reserved.',
  },

  // Home Hero
  'hero.eyebrow': {
    es: 'Gran Malecón del Río · 4 puntos · Atención ES / EN',
    en: 'Gran Malecón Riverfront · 4 Hubs · Bilingual Hosts (EN/ES)',
  },
  'hero.w1': { es: 'Recorre', en: 'Ride' },
  'hero.w2': { es: 'el Malecón', en: 'the Malecón' },
  'hero.w3': { es: 'en movilidad', en: 'on electric' },
  'hero.w4': { es: 'eléctrica', en: 'scooters' },
  'hero.copy': {
    es: 'Alquila un scooter eléctrico de última generación o súmate a una ruta guiada frente al río Magdalena. Velocidad máxima fija de 15 km/h, 75 km de autonomía real e inducción práctica en cinco minutos.',
    en: 'Rent a modern electric scooter or join a bilingual guided tour along the Magdalena River. Safe 15 km/h capped speed, 75 km battery range, helmet included, and a 5-minute hands-on briefing.',
  },
  'hero.ctaPrimary': { es: 'Reservar Recorrido', en: 'Book Your Ride' },
  'hero.ctaSecondary': { es: 'Explorar Rutas', en: 'Explore Guided Tours' },
  'hero.metaHubs': { es: 'Vía 40 con calle 78 · 4 puntos', en: '4 Malecón Hubs · Calle 78 to 72' },
  'hero.metaLicense': { es: 'Sin licencia · Pago presencial', en: 'No license · Pay in person' },
  'hero.metaPrice': { es: 'Desde $25.000 COP', en: 'From $25,000 COP (~$6 USD)' },
  'hero.hudTitle': { es: 'Velocidad fija', en: 'Safe Speed Cap' },
  'hero.captionHub': { es: '4 estaciones en el Gran Malecón', en: '4 Active Hubs on Gran Malecón' },
  'hero.captionTitle': { es: 'Salida inmediata todos los días', en: 'Walk-ins & QR bookings daily' },
  'hero.captionPriceLabel': { es: 'Planes desde', en: 'Rides from' },
  'hero.kpi1': { es: 'Velocidad máxima fija', en: 'Capped safe max speed' },
  'hero.kpi2': { es: 'Autonomía real por carga', en: 'Real range per charge' },
  'hero.kpi3': { es: 'Rutas completadas en el río', en: 'Completed riverfront rides' },
  'hero.kpi4': { es: 'Casco e inducción incluidos', en: 'Helmet & briefing included' },

  // Home Bento
  'bento.eyebrow': { es: 'Ingeniería y respaldo', en: 'Safety & Engineering' },
  'bento.heading': {
    es: 'Diseñado para rodar con seguridad desde el primer minuto',
    en: 'Built for safe, effortless riding from minute one',
  },
  'bento.cta': { es: 'Ver todos los servicios', en: 'View all services' },
  'bento.c1k': { es: '01. Flota de precisión', en: '01. Precision Fleet' },
  'bento.c1t': { es: 'Control digital intuitivo', en: 'Intuitive digital cockpit' },
  'bento.c1p': {
    es: 'Cada unidad integra tablero LED visible bajo el sol del Caribe, aceleración progresiva suave y doble freno E-ABS revisado antes de cada salida.',
    en: 'Every scooter features a sunlit LED speedometer, smooth throttle ramp, and dual E-ABS brakes inspected before every departure.',
  },
  'bento.c2k': { es: '02. Seguridad activa', en: '02. Active Safety' },
  'bento.c2t': { es: 'Rodada tranquila a 15 km/h', en: 'Relaxed 15 km/h cruise' },
  'bento.c2p': {
    es: 'Velocidad máxima fija calibrada para convivir con peatones, casco certificado e higienizado y baterías verificadas sobre el 85% antes de cada turno.',
    en: 'Factory-capped speed ideal for families and first-timers, sanitized certified helmets, and batteries checked above 85% before launch.',
  },
  'bento.c3k': { es: '03. Movilidad limpia', en: '03. Zero Emissions' },
  'bento.c3t': { es: 'Cero emisiones, cero ruido', en: 'Zero emissions, silent glide' },
  'bento.c3p': {
    es: 'Motor 100% eléctrico sin escape ni combustión frente al Magdalena. Nuestra comunidad ya evitó más de 12.5 toneladas de CO₂.',
    en: '100% electric ride with zero exhaust along the Magdalena riverfront. Our riders have already saved over 12.5 tons of CO₂.',
  },
  'bento.c4k': { es: '04. Rutas con anfitrión local', en: '04. Local Guided Routes' },
  'bento.c4t': {
    es: 'De Caimán del Río a la Aleta del Tiburón',
    en: 'From Caimán del Río to the Shark Fin',
  },
  'bento.c4p': {
    es: 'Recorre en orden real de norte a sur los hitos del Malecón saliendo desde la Calle 78 con paradas fotográficas al atardecer y acompañamiento cercano.',
    en: 'Glide north-to-south past Sofía Vergara, Luna del Río Wheel, Shakira Statue, and the Shark Fin with curated sunset photo stops.',
  },
  'bento.c4cta': { es: 'Conocer las 3 rutas guiadas', en: 'See all 3 guided routes' },

  // Home Plans
  'plans.eyebrow': { es: 'Tarifas claras · Pago 100% presencial', en: 'Transparent Rates · Pay In Person' },
  'plans.heading': { es: 'Elige tu modalidad de recorrido', en: 'Choose how you want to ride' },
  'plans.tabRental': { es: 'Alquiler por Tiempo', en: 'Self-Guided Rental' },
  'plans.tabRoutes': { es: 'Rutas Guiadas', en: 'Guided Tours' },
  'plans.mostPopular': { es: 'Más elegido en el Malecón', en: 'Most popular on the Malecón' },
  'plans.bookRoute': { es: 'Reservar Ruta', en: 'Book Guided Tour' },

  // Verified Reviews & Tourist Trust
  'reviews.eyebrow': { es: 'Confianza verificada · Visitantes locales y extranjeros', en: 'Verified Reviews · Locals & International Travelers' },
  'reviews.heading': {
    es: 'Lo que dicen quienes ya rodaron por el Malecón',
    en: 'Trusted by locals and travelers visiting Barranquilla',
  },
  'reviews.ratedCount': { es: 'recorridos calificados', en: 'verified rides' },
  'reviews.trust1Title': { es: 'Anfitriones bilingües', en: 'Bilingual Hosts (EN/ES)' },
  'reviews.trust1Sub': { es: 'Atención en Español e Inglés', en: 'Friendly English & Spanish briefing' },
  'reviews.trust2Title': { es: 'Pago 100% presencial', en: 'No Online Prepayment' },
  'reviews.trust2Sub': { es: 'Efectivo, tarjeta, Nequi o Daviplata', en: 'Pay at station: Cash, Visa/MC or Nequi' },
  'reviews.trust3Title': { es: 'Reprogramación por lluvia', en: 'Free Rain Reschedule' },
  'reviews.trust3Sub': { es: 'Cambios gratis sin penalidad', en: 'Zero-fee rescheduling if it rains' },
  'reviews.trust4Title': { es: '4 puntos en el Malecón', en: '4 Malecón Pickup Hubs' },
  'reviews.trust4Sub': { es: 'Calle 78, La Toti, El Cubo y Calle 72', en: 'Calle 78, La Toti, El Cubo & Calle 72' },
  'reviews.helpful': { es: 'Útil', en: 'Helpful' },

  // Express Events Section
  'events.eyebrow': { es: 'Paquetes express · Sin trámites', en: 'Express Packages · Fast Setup' },
  'events.heading': {
    es: 'Cumpleaños, grupos turísticos y eventos corporativos',
    en: 'Birthdays, international groups & corporate rides',
  },
  'events.sub': {
    es: 'Elige un paquete listo para apartar con 10% de ahorro grupal incluido o solicita una salida privada para tu empresa en menos de 1 minuto.',
    en: 'Pick a ready-made group package with 10% savings built in, or request a private fleet launch for your team in under a minute.',
  },
  'events.btnQuote': { es: 'Cotizar este paquete', en: 'Select This Package' },
  'events.btnWa': { es: 'Coordinar por WhatsApp', en: 'Book via WhatsApp' },

  // Home Closing CTA
  'cta.eyebrow': {
    es: '4 puntos en el Gran Malecón · Calle 78, La Toti, El Cubo y Calle 72',
    en: '4 Gran Malecón Hubs · Calle 78, La Toti, El Cubo & Calle 72',
  },
  'cta.heading': {
    es: 'Reserva tu turno y disfruta el Malecón sin esperas',
    en: 'Reserve your scooter slot & skip the boardwalk line',
  },
  'cta.copy': {
    es: 'Elige tu punto de salida favorito, aparta tus scooters individuales o de grupo y recibe tu pase QR descargable en menos de un minuto.',
    en: 'Pick your closest pickup station, lock your scooters with automatic group discounts, and get an offline QR pass in under 60 seconds.',
  },
  'cta.primary': { es: 'Configurar Reserva', en: 'Book Your Slot' },
  'cta.secondary': { es: 'Cotizar Grupo', en: 'Group Quote' },

  // Reservas Page
  'res.heroEyebrow': {
    es: 'Cupos en tiempo real · 4 puntos · Comprobante QR · Pago 100% presencial',
    en: 'Live Slot Capacity · 4 Hubs · Offline QR Pass · Pay In Person',
  },
  'res.heroTitle': { es: 'Aparta tu turno en el Malecón', en: 'Reserve your Malecón scooter' },
  'res.heroCopy': {
    es: 'Elige en cuál de nuestros 4 puntos deseas salir, verifica disponibilidad al instante y genera tu código QR descargable. Sin pagos en línea: siempre pagas presencialmente al llegar.',
    en: 'Choose any of our 4 boardwalk stations, check live availability, and generate your downloadable QR pass. Zero online payment required — always pay in person when you arrive.',
  },
  'res.tabCreate': { es: 'Nueva Reserva', en: 'New Booking' },
  'res.tabLookup': { es: 'Consultar Mi Pase (QR)', en: 'Manage My Pass (QR)' },
  'res.step1PlanTitle': { es: 'Elige tu plan o ruta guiada', en: '1. Choose your plan or guided tour' },
  'res.stationTitle': { es: '¿En cuál de los 4 puntos deseas iniciar?', en: 'Where on the Malecón do you want to start?' },
  'res.stationSub': {
    es: 'Todos los puntos cuentan con cascos higienizados e inducción de 5 minutos.',
    en: 'All 4 hubs include sanitized helmets and a 5-minute safety briefing.',
  },
  'res.dateSlotTitle': { es: 'Fecha, horario y scooters', en: 'Date, time slot & scooters' },
  'res.dateLabel': { es: 'Fecha del recorrido *', en: 'Ride date *' },
  'res.today': { es: 'Hoy', en: 'Today' },
  'res.tomorrow': { es: 'Mañana', en: 'Tomorrow' },
  'res.qtyLabel': { es: 'Cantidad de scooters (1–10 por reserva)', en: 'Number of scooters (1–10 per booking)' },
  'res.timeLabel': { es: 'Hora de salida *', en: 'Departure time *' },
  'res.timeHint': {
    es: 'Elige primero la jornada (Tarde, Atardecer o Noche) y luego tu hora exacta.',
    en: 'Pick a time window first (Afternoon, Sunset or Night), then select your exact departure.',
  },
  'res.toStep2': { es: 'Continuar al Pre-Check-In', en: 'Continue to Pre-Check-In' },
  'res.summaryTitle': { es: 'Resumen en tiempo real', en: 'Live Booking Summary' },
  'res.summaryStation': { es: 'Punto de salida', en: 'Pickup hub' },
  'res.summaryMode': { es: 'Modalidad', en: 'Plan / Tour' },
  'res.summaryDate': { es: 'Fecha', en: 'Date' },
  'res.summaryTime': { es: 'Franja horaria', en: 'Time slot' },
  'res.summaryTotal': { es: 'Total presencial', en: 'Pay at arrival' },
  'res.summaryNoOnline': { es: 'Sin cobro en línea', en: 'No online charge' },
  'res.submitBtn': { es: 'Apartar Cupo y Generar QR', en: 'Hold Slot & Generate QR' },
  'res.downloadPng': { es: 'Descargar pase QR (PNG)', en: 'Save Offline QR (PNG)' },
  'res.googleMaps': { es: 'Cómo llegar (Google Maps)', en: 'Directions (Google Maps)' },
  'res.addCalendar': { es: 'Guardar en calendario', en: 'Add to Calendar (.ics)' },
  'res.lookupTitle': { es: 'Consulta, reprograma o cancela tu pase digital', en: 'View, reschedule, or cancel your digital pass' },
  'res.lookupBtn': { es: 'Buscar pase', en: 'Find Pass' },
  'res.rescheduleBtn': { es: 'Reprogramar horario o punto', en: 'Reschedule time or hub' },
  'res.cancelBtn': { es: 'Cancelar reserva', en: 'Cancel reservation' },
};

export function normalizeLang(raw: string | null | undefined): SiteLang {
  return raw?.toLowerCase().startsWith('en') ? 'en' : 'es';
}

export function t(key: string, lang: SiteLang = 'es'): string {
  const entry = TRANSLATIONS[key];
  if (!entry) return key;
  return entry[lang] ?? entry.es;
}
