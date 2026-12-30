import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computePricePerMinute,
  computePricingQuote,
  ONLINE_MAX_SCOOTERS,
  PLAN_COMPARISON_ROWS,
} from './pricingMath';

test('standard individual estimate calculates exact subtotal and COP per minute', () => {
  const quote = computePricingQuote({ planId: '40min', qty: 2 });
  assert.equal(quote.subtotal, 60000);
  assert.equal(quote.discountAmount, 0);
  assert.equal(quote.totalPrice, 60000);
  assert.equal(quote.effectiveUnitPrice, 30000);
  assert.equal(quote.pricePerMinute, 750);
  assert.equal(quote.scootersUntilGroupDiscount, 3);
  assert.equal(quote.groupUnlockPct, 40);
  assert.equal(quote.isCorporateTier, false);
  assert.equal(quote.actionHref, '/reservas?plan=40min&qty=2');
});

test('automatic 10% group discount activates strictly at 5 scooters', () => {
  const four = computePricingQuote({ planId: '40min', qty: 4 });
  assert.equal(four.hasGroupDiscount, false);
  assert.equal(four.discountAmount, 0);
  assert.equal(four.scootersUntilGroupDiscount, 1);

  const five = computePricingQuote({ planId: '40min', qty: 5 });
  assert.equal(five.hasGroupDiscount, true);
  assert.equal(five.discountCode, 'GRUPO5+');
  assert.equal(five.subtotal, 150000);
  assert.equal(five.discountAmount, 15000);
  assert.equal(five.totalPrice, 135000);
  assert.equal(five.groupUnlockPct, 100);
  assert.equal(five.scootersUntilGroupDiscount, 0);
  assert.equal(five.actionHref, '/reservas?plan=40min&qty=5');
});

test('coupon validation supports SEGUNDAVUELTA10, MALECON15 precedence, and invalid codes safely', () => {
  const returnCoupon = computePricingQuote({
    planId: '60min',
    qty: 2,
    couponCode: ' segundavuelta10 ',
  });
  assert.equal(returnCoupon.couponStatus, 'applied');
  assert.equal(returnCoupon.discountAmount, 8000);
  assert.equal(returnCoupon.totalPrice, 72000);

  const promo15 = computePricingQuote({
    planId: 'ruta-atardecer',
    qty: 6,
    couponCode: 'MALECON15',
  });
  assert.equal(promo15.couponStatus, 'applied');
  assert.equal(promo15.discountRate, 0.15);
  assert.equal(promo15.discountAmount, 36000);
  assert.equal(promo15.totalPrice, 204000);

  const badCoupon = computePricingQuote({
    planId: '30min',
    qty: 5,
    couponCode: 'NOEXISTE',
  });
  assert.equal(badCoupon.couponStatus, 'invalid');
  // Automatic group discount still protects 5+ riders even if coupon is invalid
  assert.equal(badCoupon.discountCode, 'GRUPO5+');
  assert.equal(badCoupon.discountAmount, 12500);
  assert.equal(badCoupon.totalPrice, 112500);
});

test('quantities above online slot cap route cleanly to corporate quote', () => {
  const ten = computePricingQuote({ planId: 'ruta-completa', qty: ONLINE_MAX_SCOOTERS });
  assert.equal(ten.isCorporateTier, false);
  assert.equal(ten.actionHref, '/reservas?plan=ruta-completa&qty=10');

  const twelve = computePricingQuote({ planId: 'ruta-completa', qty: 12 });
  assert.equal(twelve.isCorporateTier, true);
  assert.equal(twelve.actionHref, '/contacto?servicio=evento&qty=12');
  assert.equal(twelve.totalPrice, 540000);
});

test('fleet specs remain locked at 15 km/h and 75 km autonomy across all pricing calculations', () => {
  const q = computePricingQuote({ planId: '60min', qty: 1 });
  assert.equal(q.maxSpeedKmh, 15);
  assert.equal(q.autonomyKm, 75);
  assert.equal(q.batteryUsedPct, 13);
  assert.equal(q.batteryRemainingPct, 87);
  assert.equal(computePricePerMinute(25000, 30), 833);
  assert.ok(PLAN_COMPARISON_ROWS.length >= 6);
});
