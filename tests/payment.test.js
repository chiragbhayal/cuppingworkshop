import test from 'node:test';
import assert from 'node:assert/strict';
import { verifyCheckoutAmount } from '../src/payment.js';

const order = (amount) => ({ amount, razorpay: { amount: amount * 100, currency: 'INR' } });

test('accepts the advertised single and combo amounts in gateway paise', () => {
  for (const total of [699, 1000, 629 * 3, 2499, 2499 * 3]) {
    assert.doesNotThrow(() => verifyCheckoutAmount(order(total), total));
  }
});

test('blocks the old ₹1,699 and ₹7,999 charges', () => {
  assert.throws(() => verifyCheckoutAmount(order(1699), 699), /does not match/);
  assert.throws(() => verifyCheckoutAmount(order(7999), 2499), /does not match/);
});

test('rejects inconsistent gateway paise, currencies and incomplete responses', () => {
  for (const invalid of [undefined, {}, { amount: 699 }, { ...order(699), razorpay: { amount: 699, currency: 'INR' } }, { ...order(699), razorpay: { amount: 69900, currency: 'USD' } }]) {
    assert.throws(() => verifyCheckoutAmount(invalid, 699), /does not match/);
  }
  assert.throws(() => verifyCheckoutAmount(order(0), 0), /does not match/);
});
