import { buildStationMapsUrl, getPickupPoint, type PickupPointId } from './pickupPoints';
import { formatDateEs, formatTime12 } from './bookingValidation';

export interface PassUtilityInput {
  code: string;
  planName: string;
  durationMinutes: number;
  date: string;
  time: string;
  qty: number;
  helmetSizes: string[];
  totalPrice: number;
  pickupPoint?: PickupPointId | string;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function toUtcIcsStamp(dateObj: Date): string {
  return (
    `${dateObj.getUTCFullYear()}` +
    `${pad2(dateObj.getUTCMonth() + 1)}` +
    `${pad2(dateObj.getUTCDate())}T` +
    `${pad2(dateObj.getUTCHours())}` +
    `${pad2(dateObj.getUTCMinutes())}` +
    `${pad2(dateObj.getUTCSeconds())}Z`
  );
}

function escapeIcsText(raw: string): string {
  return raw.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

/**
 * Generates an RFC 5545 compliant .ics calendar reminder in Colombia time (America/Bogota, UTC-5).
 */
export function buildCalendarIcsContent(pass: PassUtilityInput, lang: 'es' | 'en' = 'es'): string {
  const [y, m, d] = pass.date.split('-').map((n) => parseInt(n, 10));
  const [hh, mm] = pass.time.split(':').map((n) => parseInt(n, 10));
  // Colombia is permanently UTC-5 (no DST)
  const startUtcMs = Date.UTC(y, m - 1, d, hh + 5, mm, 0);
  const endUtcMs = startUtcMs + Math.max(30, pass.durationMinutes) * 60 * 1000;

  const startDate = new Date(startUtcMs);
  const endDate = new Date(endUtcMs);
  const stampDate = new Date(startUtcMs - 3600 * 1000);

  const station = getPickupPoint(pass.pickupPoint);
  const mapsUrl = buildStationMapsUrl(station.id);
  const stationLabel = lang === 'en' ? station.nameEn : station.name;
  const totalCop = `$${pass.totalPrice.toLocaleString('es-CO')} COP`;

  const summary =
    lang === 'en'
      ? `ScooterCoop · ${pass.planName} (${pass.code})`
      : `ScooterCoop · ${pass.planName} (${pass.code})`;

  const location = `${stationLabel}, Gran Malecón del Río, Barranquilla, Colombia`;

  const descriptionLines =
    lang === 'en'
      ? [
          `Reservation Code: ${pass.code}`,
          `Plan: ${pass.planName} (${pass.durationMinutes} min)`,
          `Pickup Hub: ${stationLabel} (${station.kmLabel})`,
          `Scooters: ${pass.qty} | Helmets: ${pass.helmetSizes.join(', ')}`,
          `Pay in person at station: ${totalCop} (Cash, Card, Nequi, Daviplata - No online payment)`,
          `Directions: ${mapsUrl}`,
          `WhatsApp Support: +57 311 701 2068`,
        ]
      : [
          `Código de reserva: ${pass.code}`,
          `Plan: ${pass.planName} (${pass.durationMinutes} min)`,
          `Punto de salida: ${stationLabel} (${station.kmLabel})`,
          `Scooters: ${pass.qty} | Cascos: ${pass.helmetSizes.join(', ')}`,
          `Pago presencial en estación: ${totalCop} (Efectivo, Nequi, Daviplata o datáfono - Sin cobro en línea)`,
          `Cómo llegar: ${mapsUrl}`,
          `WhatsApp de soporte: +57 311 701 2068`,
        ];

  const alarmDesc =
    lang === 'en'
      ? `Your ScooterCoop ride at ${stationLabel} starts in 30 minutes.`
      : `Tu recorrido ScooterCoop en ${stationLabel} inicia en 30 minutos.`;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ScooterCoop//Gran Malecon Booking//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${pass.code}@scootercoop.com`,
    `DTSTAMP:${toUtcIcsStamp(stampDate)}`,
    `DTSTART:${toUtcIcsStamp(startDate)}`,
    `DTEND:${toUtcIcsStamp(endDate)}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `DESCRIPTION:${escapeIcsText(descriptionLines.join('\n'))}`,
    'BEGIN:VALARM',
    'TRIGGER:-PT30M',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText(alarmDesc)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function triggerCalendarDownload(pass: PassUtilityInput, lang: 'es' | 'en' = 'es'): void {
  const ics = buildCalendarIcsContent(pass, lang);
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ScooterCoop-${pass.code}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/**
 * Renders an offline high-resolution boarding pass PNG with the embedded QR matrix and triggers download.
 */
export async function downloadOfflinePassPng(
  pass: PassUtilityInput,
  qrSvgMarkup: string,
  lang: 'es' | 'en' = 'es'
): Promise<boolean> {
  if (typeof document === 'undefined') return false;
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 1220;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  const station = getPickupPoint(pass.pickupPoint);
  const stationName = lang === 'en' ? station.nameEn : station.name;

  // Clean crisp background
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Outer card frame
  const drawRoundRect = (x: number, y: number, w: number, h: number, r: number) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  };

  drawRoundRect(48, 48, 804, 1124, 32);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#E2E8F0';
  ctx.stroke();

  // Deep Navy Header Band
  ctx.save();
  drawRoundRect(48, 48, 804, 240, 32);
  ctx.clip();
  ctx.fillStyle = '#071426';
  ctx.fillRect(48, 48, 804, 240);

  ctx.fillStyle = '#38BDF8';
  ctx.font = '600 20px monospace';
  ctx.fillText(
    lang === 'en' ? 'SCOOTERCOOP · GRAN MALECÓN PASS' : 'SCOOTERCOOP · COMPROBANTE DE RESERVA',
    92,
    108
  );

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 44px sans-serif';
  ctx.fillText(pass.code, 92, 170);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '500 22px sans-serif';
  ctx.fillText(
    lang === 'en'
      ? 'Reservation only · Pay in person at arrival'
      : 'Solo reserva apartada · Pago 100% presencial',
    92,
    218
  );

  ctx.fillStyle = '#38BDF8';
  ctx.font = '700 20px monospace';
  ctx.textAlign = 'right';
  ctx.fillText(station.kmLabel, 808, 108);
  ctx.textAlign = 'left';
  ctx.restore();

  // Dashed ticket divider
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 2;
  ctx.setLineDash([10, 10]);
  ctx.beginPath();
  ctx.moveTo(84, 316);
  ctx.lineTo(816, 316);
  ctx.stroke();
  ctx.setLineDash([]);

  // Render QR SVG onto canvas
  const svgBlob = new Blob([qrSvgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const svgUrl = URL.createObjectURL(svgBlob);

  await new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = () => {
      // Subtle QR container
      drawRoundRect(265, 352, 370, 370, 24);
      ctx.fillStyle = '#F1F5F9';
      ctx.fill();
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.drawImage(img, 290, 377, 320, 320);
      URL.revokeObjectURL(svgUrl);
      resolve();
    };
    img.onerror = () => {
      URL.revokeObjectURL(svgUrl);
      resolve();
    };
    img.src = svgUrl;
  });

  // Details table
  const rows: [string, string][] = [
    [lang === 'en' ? 'Plan / Tour' : 'Plan / Ruta', `${pass.planName} (${pass.durationMinutes} min)`],
    [lang === 'en' ? 'Pickup Hub' : 'Punto de salida', `${stationName} (${station.kmLabel})`],
    [lang === 'en' ? 'Date & Time' : 'Fecha y salida', `${formatDateEs(pass.date)} · ${formatTime12(pass.time)}`],
    [
      lang === 'en' ? 'Scooters & Helmets' : 'Scooters y cascos',
      `${pass.qty} scooter(s) · ${pass.helmetSizes.join(', ')}`,
    ],
    [
      lang === 'en' ? 'Pay at station' : 'Pago presencial',
      `$${pass.totalPrice.toLocaleString('es-CO')} COP`,
    ],
  ];

  let y = 782;
  rows.forEach(([label, value], idx) => {
    ctx.fillStyle = '#64748B';
    ctx.font = '500 22px sans-serif';
    ctx.fillText(label, 92, y);

    ctx.fillStyle = idx === rows.length - 1 ? '#1D4ED8' : '#0B1F3A';
    ctx.font = idx === rows.length - 1 ? '800 28px sans-serif' : '700 23px sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(value, 808, y);
    ctx.textAlign = 'left';

    if (idx < rows.length - 1) {
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(92, y + 22);
      ctx.lineTo(808, y + 22);
      ctx.stroke();
    }
    y += 64;
  });

  // Footer note
  ctx.fillStyle = '#475569';
  ctx.font = '500 18px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(
    lang === 'en'
      ? 'WhatsApp +57 311 701 2068 · 15 km/h · Helmet & 5-min Briefing Included'
      : 'WhatsApp +57 311 701 2068 · 15 km/h · Casco e inducción incluidos',
    450,
    1126
  );

  const pngUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = pngUrl;
  link.download = `ScooterCoop-${pass.code}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
}
