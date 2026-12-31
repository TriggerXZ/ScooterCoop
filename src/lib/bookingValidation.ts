export type SlotWindowId = 'afternoon' | 'sunset' | 'night';

export interface SlotPeriodMeta {
  id: SlotWindowId;
  label: string;
  rangeLabel: string;
  vibe: string;
}

export const SLOT_PERIODS: SlotPeriodMeta[] = [
  { id: 'afternoon', label: 'Tarde', rangeLabel: '2:00 – 4:30 PM', vibe: 'Brisa fresca' },
  { id: 'sunset', label: 'Atardecer', rangeLabel: '5:00 – 6:00 PM', vibe: 'Hora dorada' },
  { id: 'night', label: 'Noche', rangeLabel: '6:30 – 9:00 PM', vibe: 'Malecón iluminado' },
];

export interface TimeSlotMeta {
  value: string;
  label: string;
  shortLabel: string;
  window: SlotWindowId;
  weekendOnly?: boolean;
}

export const BOOKING_TIME_SLOTS: TimeSlotMeta[] = [
  { value: '14:00', label: '2:00 PM (Sáb–Dom)', shortLabel: '2:00 PM', window: 'afternoon', weekendOnly: true },
  { value: '15:00', label: '3:00 PM', shortLabel: '3:00 PM', window: 'afternoon' },
  { value: '15:30', label: '3:30 PM', shortLabel: '3:30 PM', window: 'afternoon' },
  { value: '16:00', label: '4:00 PM', shortLabel: '4:00 PM', window: 'afternoon' },
  { value: '16:30', label: '4:30 PM', shortLabel: '4:30 PM', window: 'afternoon' },
  { value: '17:00', label: '5:00 PM · Atardecer', shortLabel: '5:00 PM', window: 'sunset' },
  { value: '17:30', label: '5:30 PM · Atardecer', shortLabel: '5:30 PM', window: 'sunset' },
  { value: '18:00', label: '6:00 PM · Atardecer', shortLabel: '6:00 PM', window: 'sunset' },
  { value: '18:30', label: '6:30 PM', shortLabel: '6:30 PM', window: 'night' },
  { value: '19:00', label: '7:00 PM', shortLabel: '7:00 PM', window: 'night' },
  { value: '19:30', label: '7:30 PM', shortLabel: '7:30 PM', window: 'night' },
  { value: '20:00', label: '8:00 PM', shortLabel: '8:00 PM', window: 'night' },
  { value: '20:30', label: '8:30 PM', shortLabel: '8:30 PM', window: 'night' },
  { value: '21:00', label: '9:00 PM', shortLabel: '9:00 PM', window: 'night' },
];

export function getSlotsByWindow(windowId: SlotWindowId): TimeSlotMeta[] {
  return BOOKING_TIME_SLOTS.filter((slot) => slot.window === windowId);
}

export const PASS_STATUS_LABELS: Record<string, string> = {
  pending: 'Reserva apartada · Pago presencial en estación',
  in_route: 'En ruta en el Malecón',
  completed: 'Recorrido finalizado',
  cancelled: 'Cancelada',
};

export interface SlotAvailability {
  booked: number;
  remaining: number;
  maxUnits: number;
  occupancyPct: number;
  soldOut: boolean;
}

export function getSlotAvailability(
  slotTime: string,
  bookedMap: Record<string, number>,
  maxUnits = 12
): SlotAvailability {
  const safeMax = Math.max(1, maxUnits);
  const booked = Math.min(safeMax, Math.max(0, Math.floor(bookedMap[slotTime] || 0)));
  const remaining = Math.max(0, safeMax - booked);
  const occupancyPct = Math.round((booked / safeMax) * 100);
  return {
    booked,
    remaining,
    maxUnits: safeMax,
    occupancyPct,
    soldOut: remaining === 0,
  };
}

export interface Step1ValidationResult {
  valid: boolean;
  errors: {
    plan?: string;
    date?: string;
    time?: string;
  };
}

export function validateBookingStep1(input: {
  planId: string;
  date: string;
  time: string;
  qty: number;
  bookedInSlot: number;
  maxUnits?: number;
}): Step1ValidationResult {
  const errors: Step1ValidationResult['errors'] = {};
  const maxUnits = input.maxUnits ?? 12;

  if (!input.planId) {
    errors.plan = 'Selecciona un plan o ruta para continuar.';
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) {
    errors.date = 'Selecciona una fecha válida.';
  }
  if (!/^\d{2}:\d{2}$/.test(input.time)) {
    errors.time = 'Selecciona una hora disponible.';
  } else {
    const remaining = Math.max(0, maxUnits - Math.max(0, input.bookedInSlot));
    if (remaining < input.qty) {
      errors.time = `Solo quedan ${remaining} scooters en esta franja; ajusta cantidad u hora.`;
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface Step2ValidationResult {
  valid: boolean;
  errors: {
    name?: string;
    phone?: string;
    docNumber?: string;
    waiver?: string;
  };
}

export function validateBookingStep2(input: {
  name: string;
  phone: string;
  docNumber: string;
  adultConfirmed: boolean;
  waiverAccepted: boolean;
}): Step2ValidationResult {
  const errors: Step2ValidationResult['errors'] = {};
  const cleanName = input.name.trim();
  const phoneDigits = input.phone.replace(/\D/g, '');
  const cleanDoc = input.docNumber.trim();

  if (cleanName.length < 2 || cleanName.length > 100) {
    errors.name = 'Ingresa tu nombre completo (mínimo 2 caracteres).';
  }
  if (phoneDigits.length < 7 || input.phone.trim().length > 30) {
    errors.phone = 'Ingresa un número válido (mínimo 7 dígitos).';
  }
  if (cleanDoc.length < 4 || cleanDoc.length > 30) {
    errors.docNumber = 'Ingresa tu documento (entre 4 y 30 caracteres).';
  }
  if (!input.adultConfirmed || !input.waiverAccepted) {
    errors.waiver = 'Debes aceptar ambas confirmaciones de seguridad para emitir tu pase digital.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validatePassCodeFormat(rawCode: string): { valid: boolean; normalized: string } {
  const normalized = rawCode.trim().toUpperCase();
  return {
    valid: /^SC-[A-Z0-9]{4,17}$/.test(normalized),
    normalized,
  };
}

export function formatTime12(time24: string): string {
  if (!/^\d{2}:\d{2}$/.test(time24)) return '—';
  const [hStr, mStr] = time24.split(':');
  const h = parseInt(hStr, 10);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${mStr} ${ampm}`;
}

export function formatDateEs(isoDate: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return '—';
  const [y, m, d] = isoDate.split('-').map((n) => parseInt(n, 10));
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('es-CO', { weekday: 'short', day: 'numeric', month: 'short' });
}

export function formatCountdown(remainingSeconds: number): string {
  const safe = Math.max(0, Math.floor(remainingSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
