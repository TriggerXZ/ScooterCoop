export interface ContactServiceOption {
  id: string;
  label: string;
  unitPrice: number;
  category: 'alquiler' | 'ruta' | 'evento';
}

export const CONTACT_SERVICES: ContactServiceOption[] = [
  { id: '30min', label: 'Alquiler 30 minutos ($25.000)', unitPrice: 25000, category: 'alquiler' },
  { id: '40min', label: 'Alquiler 40 minutos ($30.000)', unitPrice: 30000, category: 'alquiler' },
  { id: '60min', label: 'Alquiler 1 hora ($40.000)', unitPrice: 40000, category: 'alquiler' },
  { id: 'ruta-cultura', label: 'Ruta Cultura ($35.000)', unitPrice: 35000, category: 'ruta' },
  { id: 'ruta-atardecer', label: 'Ruta Atardecer ($40.000)', unitPrice: 40000, category: 'ruta' },
  { id: 'ruta-completa', label: 'Ruta Completa ($50.000)', unitPrice: 50000, category: 'ruta' },
  { id: 'evento', label: 'Evento corporativo / Grupos (+10 scooters)', unitPrice: 0, category: 'evento' },
];

const SERVICE_ALIASES: Record<string, string> = {
  alquiler: '40min',
  tour: 'ruta-atardecer',
  'tour-grupal': 'ruta-atardecer',
  corporativo: 'evento',
  grupos: 'evento',
};

export function normalizeSearchText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function resolveContactServiceParam(raw: string | null): string {
  if (!raw) return '';
  const cleaned = raw.trim().toLowerCase();
  const mapped = SERVICE_ALIASES[cleaned] || cleaned;
  const found = CONTACT_SERVICES.find((s) => s.id === mapped);
  return found ? found.id : '';
}

export function clampContactQty(raw: string | number | null | undefined): number {
  const n = typeof raw === 'number' ? raw : parseInt(String(raw ?? '1'), 10);
  if (!Number.isFinite(n) || Number.isNaN(n)) return 1;
  return Math.min(30, Math.max(1, Math.trunc(n)));
}

export interface ContactQuoteEstimate {
  visible: boolean;
  isCustom: boolean;
  qty: number;
  unitPrice: number;
  subtotal: number;
  discountPct: number;
  discountAmount: number;
  total: number;
  priceText: string;
  noteText: string;
}

export function estimateContactQuote(serviceId: string, rawQty: number): ContactQuoteEstimate {
  const qty = clampContactQty(rawQty);
  const service = CONTACT_SERVICES.find((s) => s.id === serviceId);

  if (!service) {
    return {
      visible: false,
      isCustom: false,
      qty,
      unitPrice: 0,
      subtotal: 0,
      discountPct: 0,
      discountAmount: 0,
      total: 0,
      priceText: '$0 COP',
      noteText: 'Incluye casco certificado e inducción inicial.',
    };
  }

  if (service.id === 'evento' || service.unitPrice === 0 || qty >= 11) {
    return {
      visible: true,
      isCustom: true,
      qty,
      unitPrice: service.unitPrice,
      subtotal: 0,
      discountPct: 0,
      discountAmount: 0,
      total: 0,
      priceText: 'A cotizar',
      noteText:
        qty >= 11
          ? `${qty} scooters · Tarifa preferencial corporativa con guía y logística dedicada.`
          : 'Prepararemos una propuesta a medida según tamaño del grupo y horario.',
    };
  }

  const subtotal = service.unitPrice * qty;
  const discountPct = qty >= 5 ? 10 : 0;
  const discountAmount = Math.round(subtotal * (discountPct / 100));
  const total = subtotal - discountAmount;

  return {
    visible: true,
    isCustom: false,
    qty,
    unitPrice: service.unitPrice,
    subtotal,
    discountPct,
    discountAmount,
    total,
    priceText: `$${total.toLocaleString('es-CO')} COP`,
    noteText:
      discountPct > 0
        ? `${qty} scooters · 10% dcto. grupal aplicado (ahorras $${discountAmount.toLocaleString('es-CO')}).`
        : `${qty} ${qty === 1 ? 'scooter' : 'scooters'} · Incluye casco certificado e inducción.`,
  };
}

export interface ContactValidationResult {
  ok: boolean;
  error?: string;
}

export function validateContactForm(fields: {
  nombre: string;
  apellido: string;
  email: string;
}): ContactValidationResult {
  const nombre = fields.nombre.trim();
  const apellido = fields.apellido.trim();
  const email = fields.email.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (nombre.length < 2) {
    return { ok: false, error: 'Ingresa tu nombre (mínimo 2 caracteres).' };
  }
  if (apellido.length < 2) {
    return { ok: false, error: 'Ingresa tu apellido (mínimo 2 caracteres).' };
  }
  if (!emailValid) {
    return { ok: false, error: 'Ingresa un correo electrónico válido para poder responderte.' };
  }
  return { ok: true };
}

export interface FaqItemLike {
  question: string;
  answer: string;
}

export interface FaqCategoryLike {
  category: string;
  items: FaqItemLike[];
}

export function filterFaqCatalog<T extends FaqCategoryLike>(
  categories: T[],
  rawQuery: string,
  activeCategory: string = 'all'
): { groups: Array<{ category: string; items: FaqItemLike[] }>; totalCount: number } {
  const q = normalizeSearchText(rawQuery);
  const groups: Array<{ category: string; items: FaqItemLike[] }> = [];
  let totalCount = 0;

  for (const group of categories) {
    if (activeCategory !== 'all' && group.category !== activeCategory) {
      continue;
    }
    const matching = group.items.filter((item) => {
      if (!q) return true;
      const haystack = normalizeSearchText(`${item.question} ${item.answer} ${group.category}`);
      return haystack.includes(q);
    });
    if (matching.length > 0) {
      groups.push({ category: group.category, items: matching });
      totalCount += matching.length;
    }
  }

  return { groups, totalCount };
}

export interface BlogPostLike {
  slug: string;
  category: string;
}

export function filterBlogPosts<T extends BlogPostLike>(
  posts: T[],
  activeCategory: string = 'all'
): T[] {
  if (!activeCategory || activeCategory === 'all') return posts;
  return posts.filter((post) => post.category === activeCategory);
}

export function formatSpanishDate(isoDate: string, monthFormat: 'short' | 'long' = 'short'): string {
  const normalized = isoDate.includes('T') ? isoDate : `${isoDate}T12:00:00`;
  const parsed = new Date(normalized);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('es-CO', {
    day: 'numeric',
    month: monthFormat,
    year: 'numeric',
  });
}
