export type RiderProfileFlag = 'beginner' | 'calm' | 'minor' | 'full_route';

export interface ServiceRecommendation {
  planId: '30min' | '40min' | '60min' | 'ruta-completa';
  modelId: 'standard' | 'pro';
  modelName: string;
  title: string;
  copy: string;
  durationLabel: string;
  priceCop: number;
  speedLimitKmH: number;
  rangeKm: number;
  reachKm: number;
  reachStopName: string;
  comfortScore: number; // 0-100 visual gauge arc percentage
  inductionMinutes: number;
  bookingHref: string;
}

export function recommendServiceProfile(flags: Iterable<RiderProfileFlag>): ServiceRecommendation {
  const selected = new Set<RiderProfileFlag>(flags);

  if (selected.has('full_route')) {
    if (selected.has('beginner') || selected.has('minor')) {
      return {
        planId: 'ruta-completa',
        modelId: 'pro',
        modelName: 'Travesía Pro',
        title: 'Ruta Completa Guiada · 120 min',
        copy: 'Te acompañamos con anfitrión en pista para recorrer de norte a sur los 5.0 km hasta la Aleta del Tiburón a velocidad fija de 15 km/h.',
        durationLabel: '120 min · Con anfitrión',
        priceCop: 50000,
        speedLimitKmH: 15,
        rangeKm: 75,
        reachKm: 5.0,
        reachStopName: 'Aleta del Tiburón',
        comfortScore: 96,
        inductionMinutes: 5,
        bookingHref: '/reservas?plan=ruta-completa',
      };
    }

    return {
      planId: '60min',
      modelId: 'pro',
      modelName: 'Travesía Pro',
      title: 'Gran Travesía · Travesía Pro (60 min)',
      copy: 'Con 75 km de autonomía real y doble suspensión 10.5", completas los 10 km ida y vuelta hasta la Aleta del Tiburón con comodidad total.',
      durationLabel: '60 min · Autónomo',
      priceCop: 40000,
      speedLimitKmH: 15,
      rangeKm: 75,
      reachKm: 5.0,
      reachStopName: 'Aleta del Tiburón',
      comfortScore: 92,
      inductionMinutes: 5,
      bookingHref: '/reservas?plan=60min',
    };
  }

  if (selected.has('minor')) {
    return {
      planId: selected.has('calm') ? '40min' : '30min',
      modelId: 'standard',
      modelName: 'Urbano S1',
      title: 'Velocidad 15 km/h · Supervisión Adulta',
      copy: 'Iniciamos con inducción práctica de 5 minutos en zona plana, chasis ligero Urbano S1, velocidad fija controlada de 15 km/h y casco certificado.',
      durationLabel: selected.has('calm') ? '40 min · Familiar' : '30 min · Familiar',
      priceCop: selected.has('calm') ? 30000 : 25000,
      speedLimitKmH: 15,
      rangeKm: 75,
      reachKm: selected.has('calm') ? 2.6 : 1.8,
      reachStopName: selected.has('calm') ? 'Estatua de Sofía Vergara' : 'Luna del Río',
      comfortScore: 84,
      inductionMinutes: 5,
      bookingHref: selected.has('calm') ? '/reservas?plan=40min' : '/reservas?plan=30min',
    };
  }

  if (selected.has('beginner')) {
    const isCalm = selected.has('calm');
    return {
      planId: isCalm ? '30min' : '40min',
      modelId: 'standard',
      modelName: 'Urbano S1',
      title: 'Urbano S1 · Ritmo Seguro 15 km/h',
      copy: 'Asignamos el modelo ágil Urbano S1 (15.2 kg) con inducción personalizada de 5 minutos frente a Puerta de Oro y aceleración progresiva suave.',
      durationLabel: isCalm ? '30 min · Inducción guiada' : '40 min · Inducción guiada',
      priceCop: isCalm ? 25000 : 30000,
      speedLimitKmH: 15,
      rangeKm: 75,
      reachKm: isCalm ? 1.8 : 2.6,
      reachStopName: isCalm ? 'Luna del Río' : 'Estatua de Sofía Vergara',
      comfortScore: isCalm ? 82 : 88,
      inductionMinutes: 5,
      bookingHref: isCalm ? '/reservas?plan=30min' : '/reservas?plan=40min',
    };
  }

  if (selected.has('calm')) {
    return {
      planId: '40min',
      modelId: 'standard',
      modelName: 'Urbano S1',
      title: 'Paseo Fotográfico · 40 min',
      copy: 'Tiempo ideal para detenerte con calma en Caimán del Río, Luna del Río y Plaza de las Luces sin afán y con 75 km de autonomía disponible.',
      durationLabel: '40 min · Paradas foto',
      priceCop: 30000,
      speedLimitKmH: 15,
      rangeKm: 75,
      reachKm: 2.6,
      reachStopName: 'Estatua de Sofía Vergara',
      comfortScore: 86,
      inductionMinutes: 5,
      bookingHref: '/reservas?plan=40min',
    };
  }

  return {
    planId: '40min',
    modelId: 'standard',
    modelName: 'Urbano S1',
    title: 'Paseo Malecón · Tope 15 km/h',
    copy: 'Recorrido equilibrado de 40 minutos hasta Luna del Río y Sofía Vergara con acompañamiento en pista e inducción incluida.',
    durationLabel: '40 min · Más elegido',
    priceCop: 30000,
    speedLimitKmH: 15,
    rangeKm: 75,
    reachKm: 2.6,
    reachStopName: 'Estatua de Sofía Vergara',
    comfortScore: 85,
    inductionMinutes: 5,
    bookingHref: '/reservas?plan=40min',
  };
}
