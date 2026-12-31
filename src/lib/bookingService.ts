import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  Timestamp,
  where,
  writeBatch,
  updateDoc,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import { DEFAULT_PICKUP_POINT_ID, isValidPickupPointId, type PickupPointId } from './pickupPoints';

export const MAX_UNITS_PER_SLOT = 12;

export const PLAN_CATALOG = {
  '30min': { id: '30min', name: 'Recorrido Esencial', durationMinutes: 30, price: 25000 },
  '40min': { id: '40min', name: 'Paseo Malecón', durationMinutes: 40, price: 35000 },
  '60min': { id: '60min', name: 'Gran Travesía', durationMinutes: 60, price: 45000 },
  'ruta-cultura': { id: 'ruta-cultura', name: 'Ruta Cultura Barranquillera', durationMinutes: 75, price: 40000 },
  'ruta-atardecer': { id: 'ruta-atardecer', name: 'Ruta Atardecer Mágico', durationMinutes: 90, price: 45000 },
  'ruta-completa': { id: 'ruta-completa', name: 'Ruta Completa del Malecón', durationMinutes: 120, price: 55000 },
} as const;

export type PlanId = keyof typeof PLAN_CATALOG;
export type ReservationStatus = 'pending' | 'in_route' | 'completed' | 'cancelled';

export interface PricingBreakdown {
  unitPrice: number;
  subtotal: number;
  discountCode: string;
  discountLabel: string;
  discountAmount: number;
  totalPrice: number;
}

export function calculatePricing(planId: PlanId, qty: number, rawCoupon: string): PricingBreakdown {
  const plan = PLAN_CATALOG[planId] || PLAN_CATALOG['40min'];
  const safeQty = Math.min(10, Math.max(1, Math.floor(qty)));
  const subtotal = plan.price * safeQty;
  const normalizedCoupon = rawCoupon.trim().toUpperCase();

  let discountPct = 0;
  let appliedCode = '';
  let discountLabel = 'Sin descuento';

  if (normalizedCoupon === 'SEGUNDAVUELTA10') {
    discountPct = 0.1;
    appliedCode = 'SEGUNDAVUELTA10';
    discountLabel = 'Cupón 10% (Segunda vuelta)';
  } else if (normalizedCoupon === 'MALECON15') {
    discountPct = 0.15;
    appliedCode = 'MALECON15';
    discountLabel = 'Cupón 15% (Promoción especial)';
  } else if (safeQty >= 5) {
    discountPct = 0.1;
    appliedCode = 'GRUPO5+';
    discountLabel = 'Tarifa grupal 10% (5+ scooters)';
  }

  const discountAmount = Math.round(subtotal * discountPct);
  const totalPrice = Math.max(0, subtotal - discountAmount);

  return {
    unitPrice: plan.price,
    subtotal,
    discountCode: appliedCode,
    discountLabel,
    discountAmount,
    totalPrice,
  };
}

export function buildSlotId(date: string, time: string): string {
  return `${date}_${time.replace(':', '-')}`;
}

export function generateReservationCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `SC-${suffix}`;
}

export interface CreateBookingInput {
  planId: PlanId;
  date: string;
  time: string;
  pickupPoint?: PickupPointId;
  qty: number;
  couponCode: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  docType: 'CC' | 'CE' | 'Pasaporte' | 'TI';
  docNumber: string;
  helmetSizes: string[];
  notes: string;
  adultConfirmed: boolean;
  waiverAccepted: boolean;
}

export interface PublicPassRecord {
  code: string;
  planId: PlanId;
  planName: string;
  durationMinutes: number;
  date: string;
  time: string;
  slotId: string;
  pickupPoint: PickupPointId;
  qty: number;
  discountLabel: string;
  totalPrice: number;
  helmetSizes: string[];
  status: ReservationStatus;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
  startedAt?: Timestamp | null;
  endsAt?: Timestamp | null;
}

export interface ReservationRecord {
  id: string;
  code: string;
  planId: PlanId;
  planName: string;
  durationMinutes: number;
  date: string;
  time: string;
  slotId: string;
  pickupPoint?: PickupPointId;
  qty: number;
  unitPrice: number;
  discountCode: string;
  discountAmount: number;
  totalPrice: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  docType: 'CC' | 'CE' | 'Pasaporte' | 'TI';
  docNumber: string;
  helmetSizes: string[];
  adultConfirmed: boolean;
  waiverAccepted: boolean;
  notes: string;
  status: ReservationStatus;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
  startedAt?: Timestamp | null;
  endsAt?: Timestamp | null;
}

export interface FleetUnitRecord {
  id: string;
  code: string;
  model: 'Urbano Standard' | 'Pro Autonomía';
  batteryPct: number;
  status: 'available' | 'in_use' | 'maintenance';
  updatedAt?: Timestamp | null;
}

const SLOT_TIMES = [
  '14:00', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
  '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00',
];

export async function getSlotCapacitiesForDate(date: string): Promise<Record<string, number>> {
  const path = 'slotCapacities';
  try {
    const snaps = await Promise.all(
      SLOT_TIMES.map((time) => getDoc(doc(db, path, buildSlotId(date, time))))
    );
    const map: Record<string, number> = {};
    snaps.forEach((docSnap, idx) => {
      if (docSnap.exists()) {
        const d = docSnap.data();
        if (typeof d.bookedUnits === 'number') {
          map[SLOT_TIMES[idx]] = d.bookedUnits;
        }
      }
    });
    return map;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function createBookingTransaction(input: CreateBookingInput): Promise<PublicPassRecord> {
  const plan = PLAN_CATALOG[input.planId] || PLAN_CATALOG['40min'];
  const safeQty = Math.min(10, Math.max(1, Math.floor(input.qty)));
  const slotId = buildSlotId(input.date, input.time);
  const pickupPoint: PickupPointId = isValidPickupPointId(input.pickupPoint)
    ? input.pickupPoint
    : DEFAULT_PICKUP_POINT_ID;
  const code = generateReservationCode();
  const pricing = calculatePricing(input.planId, safeQty, input.couponCode);
  const safeHelmets = input.helmetSizes.slice(0, safeQty).map((s) => (['S', 'M', 'L'].includes(s) ? s : 'M'));
  if (!safeHelmets.length) safeHelmets.push('M');

  const resRef = doc(db, 'reservations', code);
  const passRef = doc(db, 'publicPasses', code);
  const slotRef = doc(db, 'slotCapacities', slotId);

  try {
    await runTransaction(db, async (transaction) => {
      const slotSnap = await transaction.get(slotRef);
      const currentBooked = slotSnap.exists() ? Number(slotSnap.data().bookedUnits || 0) : 0;
      const maxUnits = slotSnap.exists() ? Number(slotSnap.data().maxUnits || MAX_UNITS_PER_SLOT) : MAX_UNITS_PER_SLOT;

      if (currentBooked + safeQty > maxUnits) {
        const remaining = Math.max(0, maxUnits - currentBooked);
        throw new Error(`CAPACITY_EXCEEDED:${remaining}`);
      }

      if (slotSnap.exists()) {
        transaction.update(slotRef, {
          bookedUnits: currentBooked + safeQty,
          updatedAt: serverTimestamp(),
        });
      } else {
        transaction.set(slotRef, {
          slotDate: input.date,
          slotTime: input.time,
          bookedUnits: safeQty,
          maxUnits: MAX_UNITS_PER_SLOT,
          updatedAt: serverTimestamp(),
        });
      }

      transaction.set(resRef, {
        code,
        planId: plan.id,
        planName: plan.name,
        durationMinutes: plan.durationMinutes,
        date: input.date,
        time: input.time,
        slotId,
        pickupPoint,
        qty: safeQty,
        unitPrice: pricing.unitPrice,
        discountCode: pricing.discountCode,
        discountAmount: pricing.discountAmount,
        totalPrice: pricing.totalPrice,
        customerName: input.customerName.trim().slice(0, 100),
        customerPhone: input.customerPhone.trim().slice(0, 30),
        customerEmail: input.customerEmail.trim().slice(0, 120),
        docType: input.docType,
        docNumber: input.docNumber.trim().slice(0, 30),
        helmetSizes: safeHelmets,
        adultConfirmed: true,
        waiverAccepted: true,
        notes: input.notes.trim().slice(0, 400),
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        startedAt: null,
        endsAt: null,
      });

      transaction.set(passRef, {
        code,
        planId: plan.id,
        planName: plan.name,
        durationMinutes: plan.durationMinutes,
        date: input.date,
        time: input.time,
        slotId,
        pickupPoint,
        qty: safeQty,
        discountLabel: pricing.discountLabel,
        totalPrice: pricing.totalPrice,
        helmetSizes: safeHelmets,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        startedAt: null,
        endsAt: null,
      });
    });

    return {
      code,
      planId: plan.id,
      planName: plan.name,
      durationMinutes: plan.durationMinutes,
      date: input.date,
      time: input.time,
      slotId,
      pickupPoint,
      qty: safeQty,
      discountLabel: pricing.discountLabel,
      totalPrice: pricing.totalPrice,
      helmetSizes: safeHelmets,
      status: 'pending',
      startedAt: null,
      endsAt: null,
    };
  } catch (error) {
    if (error instanceof Error && error.message.startsWith('CAPACITY_EXCEEDED:')) {
      throw error;
    }
    handleFirestoreError(error, OperationType.WRITE, `reservations/${code}`);
  }
}

export async function lookupPublicPass(code: string): Promise<PublicPassRecord | null> {
  const cleanCode = code.trim().toUpperCase();
  if (!/^SC-[A-Z0-9]+$/.test(cleanCode)) return null;
  const path = `publicPasses/${cleanCode}`;
  try {
    const snap = await getDoc(doc(db, 'publicPasses', cleanCode));
    if (!snap.exists()) return null;
    const raw = snap.data() as Partial<PublicPassRecord>;
    return {
      ...(raw as PublicPassRecord),
      pickupPoint: isValidPickupPointId(raw.pickupPoint) ? raw.pickupPoint : DEFAULT_PICKUP_POINT_ID,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function cancelPublicPassTransaction(code: string): Promise<PublicPassRecord> {
  const cleanCode = code.trim().toUpperCase();
  const passRef = doc(db, 'publicPasses', cleanCode);
  let updatedPass: PublicPassRecord | null = null;

  try {
    await runTransaction(db, async (transaction) => {
      const passSnap = await transaction.get(passRef);
      if (!passSnap.exists()) {
        throw new Error('PASS_NOT_FOUND');
      }
      const data = passSnap.data() as PublicPassRecord;
      if (data.status !== 'pending') {
        throw new Error('PASS_NOT_MODIFIABLE');
      }

      const slotRef = doc(db, 'slotCapacities', data.slotId);
      const slotSnap = await transaction.get(slotRef);

      transaction.update(passRef, {
        status: 'cancelled',
        updatedAt: serverTimestamp(),
      });

      if (slotSnap.exists()) {
        const current = Number(slotSnap.data().bookedUnits || 0);
        const nextBooked = Math.max(0, current - Number(data.qty || 1));
        if (nextBooked < current) {
          transaction.update(slotRef, {
            bookedUnits: nextBooked,
            updatedAt: serverTimestamp(),
          });
        }
      }

      updatedPass = {
        ...data,
        pickupPoint: isValidPickupPointId(data.pickupPoint) ? data.pickupPoint : DEFAULT_PICKUP_POINT_ID,
        status: 'cancelled',
      };
    });

    if (!updatedPass) throw new Error('PASS_NOT_FOUND');
    return updatedPass;
  } catch (error) {
    if (error instanceof Error && (error.message === 'PASS_NOT_FOUND' || error.message === 'PASS_NOT_MODIFIABLE')) {
      throw error;
    }
    handleFirestoreError(error, OperationType.UPDATE, `publicPasses/${cleanCode}`);
  }
}

export async function reschedulePublicPassTransaction(input: {
  code: string;
  newDate: string;
  newTime: string;
  newPickupPoint: PickupPointId;
}): Promise<PublicPassRecord> {
  const cleanCode = input.code.trim().toUpperCase();
  const safePoint: PickupPointId = isValidPickupPointId(input.newPickupPoint)
    ? input.newPickupPoint
    : DEFAULT_PICKUP_POINT_ID;
  const newSlotId = buildSlotId(input.newDate, input.newTime);
  const passRef = doc(db, 'publicPasses', cleanCode);
  let updatedPass: PublicPassRecord | null = null;

  try {
    await runTransaction(db, async (transaction) => {
      const passSnap = await transaction.get(passRef);
      if (!passSnap.exists()) {
        throw new Error('PASS_NOT_FOUND');
      }
      const data = passSnap.data() as PublicPassRecord;
      if (data.status !== 'pending') {
        throw new Error('PASS_NOT_MODIFIABLE');
      }

      const qty = Math.min(10, Math.max(1, Number(data.qty || 1)));
      const oldSlotRef = doc(db, 'slotCapacities', data.slotId);
      const newSlotRef = doc(db, 'slotCapacities', newSlotId);
      const isSameSlot = data.slotId === newSlotId;

      const oldSlotSnap = await transaction.get(oldSlotRef);
      const newSlotSnap = isSameSlot ? oldSlotSnap : await transaction.get(newSlotRef);

      if (!isSameSlot) {
        const newBooked = newSlotSnap.exists() ? Number(newSlotSnap.data().bookedUnits || 0) : 0;
        const maxUnits = newSlotSnap.exists()
          ? Number(newSlotSnap.data().maxUnits || MAX_UNITS_PER_SLOT)
          : MAX_UNITS_PER_SLOT;

        if (newBooked + qty > maxUnits) {
          throw new Error(`CAPACITY_EXCEEDED:${Math.max(0, maxUnits - newBooked)}`);
        }

        if (newSlotSnap.exists()) {
          transaction.update(newSlotRef, {
            bookedUnits: newBooked + qty,
            updatedAt: serverTimestamp(),
          });
        } else {
          transaction.set(newSlotRef, {
            slotDate: input.newDate,
            slotTime: input.newTime,
            bookedUnits: qty,
            maxUnits: MAX_UNITS_PER_SLOT,
            updatedAt: serverTimestamp(),
          });
        }

        if (oldSlotSnap.exists()) {
          const oldBooked = Number(oldSlotSnap.data().bookedUnits || 0);
          const nextOld = Math.max(0, oldBooked - qty);
          if (nextOld < oldBooked) {
            transaction.update(oldSlotRef, {
              bookedUnits: nextOld,
              updatedAt: serverTimestamp(),
            });
          }
        }
      } else if (!oldSlotSnap.exists()) {
        transaction.set(newSlotRef, {
          slotDate: input.newDate,
          slotTime: input.newTime,
          bookedUnits: qty,
          maxUnits: MAX_UNITS_PER_SLOT,
          updatedAt: serverTimestamp(),
        });
      }

      transaction.update(passRef, {
        date: input.newDate,
        time: input.newTime,
        slotId: newSlotId,
        pickupPoint: safePoint,
        updatedAt: serverTimestamp(),
      });

      updatedPass = {
        ...data,
        date: input.newDate,
        time: input.newTime,
        slotId: newSlotId,
        pickupPoint: safePoint,
      };
    });

    if (!updatedPass) throw new Error('PASS_NOT_FOUND');
    return updatedPass;
  } catch (error) {
    if (
      error instanceof Error &&
      (error.message === 'PASS_NOT_FOUND' ||
        error.message === 'PASS_NOT_MODIFIABLE' ||
        error.message.startsWith('CAPACITY_EXCEEDED:'))
    ) {
      throw error;
    }
    handleFirestoreError(error, OperationType.UPDATE, `publicPasses/${cleanCode}`);
  }
}

export async function listAdminReservations(): Promise<ReservationRecord[]> {
  const path = 'reservations';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(80));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ReservationRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateReservationStatus(
  reservation: ReservationRecord,
  nextStatus: ReservationStatus
): Promise<void> {
  const code = reservation.code;
  const resRef = doc(db, 'reservations', code);
  const passRef = doc(db, 'publicPasses', code);
  const slotRef = doc(db, 'slotCapacities', reservation.slotId);

  try {
    const batch = writeBatch(db);
    let startedAtUpdate: Timestamp | null = reservation.startedAt ?? null;
    let endsAtUpdate: Timestamp | null = reservation.endsAt ?? null;

    if (nextStatus === 'in_route') {
      const nowMs = Date.now();
      startedAtUpdate = Timestamp.fromMillis(nowMs);
      endsAtUpdate = Timestamp.fromMillis(nowMs + reservation.durationMinutes * 60 * 1000);
    }

    batch.update(resRef, {
      status: nextStatus,
      startedAt: startedAtUpdate,
      endsAt: endsAtUpdate,
      updatedAt: serverTimestamp(),
    });

    batch.update(passRef, {
      status: nextStatus,
      startedAt: startedAtUpdate,
      endsAt: endsAtUpdate,
      updatedAt: serverTimestamp(),
    });

    if (nextStatus === 'cancelled' && reservation.status !== 'cancelled') {
      const slotSnap = await getDoc(slotRef);
      if (slotSnap.exists()) {
        const current = Number(slotSnap.data().bookedUnits || 0);
        batch.update(slotRef, {
          bookedUnits: Math.max(0, current - reservation.qty),
          updatedAt: serverTimestamp(),
        });
      }
    }

    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `reservations/${code}`);
  }
}

export async function listFleetUnits(): Promise<FleetUnitRecord[]> {
  const path = 'fleetUnits';
  try {
    const q = query(collection(db, path), orderBy('code', 'asc'), limit(24));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<FleetUnitRecord, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function seedInitialFleet(): Promise<void> {
  const units: Omit<FleetUnitRecord, 'id' | 'updatedAt'>[] = [
    { code: 'SC-01', model: 'Urbano Standard', batteryPct: 98, status: 'available' },
    { code: 'SC-02', model: 'Urbano Standard', batteryPct: 95, status: 'available' },
    { code: 'SC-03', model: 'Urbano Standard', batteryPct: 91, status: 'available' },
    { code: 'SC-04', model: 'Urbano Standard', batteryPct: 88, status: 'available' },
    { code: 'SC-05', model: 'Urbano Standard', batteryPct: 84, status: 'available' },
    { code: 'SC-06', model: 'Urbano Standard', batteryPct: 79, status: 'available' },
    { code: 'SC-07', model: 'Pro Autonomía', batteryPct: 100, status: 'available' },
    { code: 'SC-08', model: 'Pro Autonomía', batteryPct: 96, status: 'available' },
    { code: 'SC-09', model: 'Pro Autonomía', batteryPct: 92, status: 'available' },
    { code: 'SC-10', model: 'Pro Autonomía', batteryPct: 89, status: 'available' },
    { code: 'SC-11', model: 'Pro Autonomía', batteryPct: 45, status: 'maintenance' },
    { code: 'SC-12', model: 'Urbano Standard', batteryPct: 94, status: 'available' },
  ];

  try {
    const batch = writeBatch(db);
    units.forEach((unit) => {
      batch.set(doc(db, 'fleetUnits', unit.code), {
        ...unit,
        updatedAt: serverTimestamp(),
      });
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'fleetUnits');
  }
}

export async function updateFleetUnitState(
  unitId: string,
  status: FleetUnitRecord['status'],
  batteryPct: number
): Promise<void> {
  const path = `fleetUnits/${unitId}`;
  try {
    await updateDoc(doc(db, 'fleetUnits', unitId), {
      status,
      batteryPct: Math.max(0, Math.min(100, Math.round(batteryPct))),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
