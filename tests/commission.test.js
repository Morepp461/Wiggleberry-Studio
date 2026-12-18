import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateLineCommission, commissionRateBps, normalizeRoutePath } from '../src/lib/commission.js';

test('commission uses 10 percent at and below USD 10.00', () => {
  assert.equal(commissionRateBps(0), 1000);
  assert.equal(commissionRateBps(500), 1000);
  assert.equal(commissionRateBps(1000), 1000);
  assert.deepEqual(calculateLineCommission(1000), {
    linePriceCents: 1000,
    rateBps: 1000,
    platformCommissionCents: 100,
    sellerShareCents: 900,
  });
});

test('commission uses 15 percent only above USD 10.00', () => {
  assert.equal(commissionRateBps(1001), 1500);
  assert.deepEqual(calculateLineCommission(1500), {
    linePriceCents: 1500,
    rateBps: 1500,
    platformCommissionCents: 225,
    sellerShareCents: 1275,
  });
});

test('commission rounding uses integer minor units and conserves the line amount', () => {
  const result = calculateLineCommission(5);
  assert.equal(result.platformCommissionCents, 1);
  assert.equal(result.platformCommissionCents + result.sellerShareCents, 5);
});

test('invalid commission inputs are rejected', () => {
  for (const value of [-1, 1.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => commissionRateBps(value), RangeError);
  }
});

test('route normalization handles root and nested paths', () => {
  assert.equal(normalizeRoutePath('/'), 'home');
  assert.equal(normalizeRoutePath('/products/alphabet-adventure/'), 'products/alphabet-adventure');
});
