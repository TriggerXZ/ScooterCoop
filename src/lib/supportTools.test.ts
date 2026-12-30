import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampContactQty,
  estimateContactQuote,
  filterBlogPosts,
  filterFaqCatalog,
  formatSpanishDate,
  normalizeSearchText,
  resolveContactServiceParam,
  validateContactForm,
} from './supportTools';

test('resolveContactServiceParam resolves aliases and ignores unknown values', () => {
  assert.equal(resolveContactServiceParam('alquiler'), '40min');
  assert.equal(resolveContactServiceParam('tour-grupal'), 'ruta-atardecer');
  assert.equal(resolveContactServiceParam('corporativo'), 'evento');
  assert.equal(resolveContactServiceParam('60min'), '60min');
  assert.equal(resolveContactServiceParam('inexistente'), '');
});

test('estimateContactQuote applies 10% group discount at 5–10 scooters and routes 11+ to custom quote', () => {
  const single = estimateContactQuote('40min', 2);
  assert.equal(single.visible, true);
  assert.equal(single.discountPct, 0);
  assert.equal(single.total, 60000);

  const group = estimateContactQuote('40min', 5);
  assert.equal(group.discountPct, 10);
  assert.equal(group.subtotal, 150000);
  assert.equal(group.discountAmount, 15000);
  assert.equal(group.total, 135000);

  const corp = estimateContactQuote('40min', 12);
  assert.equal(corp.isCustom, true);
  assert.equal(corp.priceText, 'A cotizar');

  assert.equal(clampContactQty('99'), 30);
  assert.equal(clampContactQty('-4'), 1);
});

test('validateContactForm enforces nombre, apellido and valid email', () => {
  assert.equal(validateContactForm({ nombre: 'A', apellido: 'Pérez', email: 'a@b.co' }).ok, false);
  assert.equal(validateContactForm({ nombre: 'Ana', apellido: 'P', email: 'a@b.co' }).ok, false);
  assert.equal(validateContactForm({ nombre: 'Ana', apellido: 'Pérez', email: 'mal-correo' }).ok, false);
  assert.equal(validateContactForm({ nombre: 'Ana', apellido: 'Pérez', email: 'ana@correo.com' }).ok, true);
});

test('filterFaqCatalog performs accent-insensitive Spanish search and category filtering', () => {
  const sample = [
    {
      category: 'Reservas y Tarifas',
      items: [{ question: '¿Aceptan Nequi?', answer: 'Sí, recibimos Nequi y Daviplata.' }],
    },
    {
      category: 'Seguridad, Velocidad y Ubicación',
      items: [
        {
          question: '¿Cuál es la velocidad máxima y autonomía?',
          answer: 'Velocidad fija de 15 km/h y 75 km reales por batería.',
        },
      ],
    },
  ];

  assert.equal(normalizeSearchText('Batería y Ubicación'), 'bateria y ubicacion');
  const byAccentFree = filterFaqCatalog(sample, 'bateria');
  assert.equal(byAccentFree.totalCount, 1);
  assert.equal(byAccentFree.groups[0].category, 'Seguridad, Velocidad y Ubicación');

  const byCat = filterFaqCatalog(sample, '', 'Reservas y Tarifas');
  assert.equal(byCat.totalCount, 1);
  assert.equal(byCat.groups[0].items[0].question, '¿Aceptan Nequi?');
});

test('filterBlogPosts filters by category and formatSpanishDate avoids timezone shift', () => {
  const posts = [
    { slug: 'a', category: 'Rutas Turísticas' },
    { slug: 'b', category: 'Historia' },
  ];
  assert.equal(filterBlogPosts(posts, 'all').length, 2);
  assert.equal(filterBlogPosts(posts, 'Historia').length, 1);
  assert.match(formatSpanishDate('2026-03-10', 'short'), /10/);
});
