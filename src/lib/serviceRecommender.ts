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
        copy: 'Te acompañamos con anfitrión en pista desde Caimán del Río (Calle 78) pasando por Sofía Vergara, Luna del Río y Shakira hasta la Aleta del Tiburón a 15 km/h.',
        durationLabel: '120 min · Con anfitrión',
        priceCop: 55000,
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
      copy: 'Con 75 km de autonomía real y doble suspensión 10.5", completas los 10 km ida y vuelta hasta la Aleta del Tiburón con total estabilidad.',
      durationLabel: '60 min · Autónomo',
      priceCop: 45000,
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
      priceCop: selected.has('calm') ? 35000 : 25000,
      speedLimitKmH: 15,
      rangeKm: 75,
      reachKm: selected.has('calm') ? 3.5 : 2.0,
      reachStopName: selected.has('calm') ? 'Estatua de Shakira' : 'Luna del Río',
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
      copy: 'Asignamos el modelo ágil Urbano S1 (15.2 kg) con inducción personalizada de 5 minutos junto a Caimán del Río (Calle 78) y aceleración progresiva suave.',
      durationLabel: isCalm ? '30 min · Inducción guiada' : '40 min · Inducción guiada',
      priceCop: isCalm ? 25000 : 35000,
      speedLimitKmH: 15,
      rangeKm: 75,
      reachKm: isCalm ? 2.0 : 3.5,
      reachStopName: isCalm ? 'Luna del Río' : 'Estatua de Shakira',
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
      copy: 'Tiempo ideal para detenerte con calma en Caimán del Río, Sofía Vergara, Luna del Río y llegar hasta la Estatua de Shakira sin afán.',
      durationLabel: '40 min · Paradas foto',
      priceCop: 35000,
      speedLimitKmH: 15,
      rangeKm: 75,
      reachKm: 3.5,
      reachStopName: 'Estatua de Shakira',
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
    copy: 'Recorrido equilibrado de 40 minutos pasando por Sofía Vergara y Luna del Río hasta la Estatua de Shakira con acompañamiento e inducción incluida.',
    durationLabel: '40 min · Más elegido',
    priceCop: 35000,
    speedLimitKmH: 15,
    rangeKm: 75,
    reachKm: 3.5,
    reachStopName: 'Estatua de Shakira',
    comfortScore: 85,
    inductionMinutes: 5,
    bookingHref: '/reservas?plan=40min',
  };
}
