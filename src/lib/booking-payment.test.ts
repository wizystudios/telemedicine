import { describe, test } from 'node:test';
import { strict as assert } from 'node:assert';
import { initialPaymentStatus } from './booking-payment';

describe('booking payment evidence', () => {
  test('TSh 50,000 cannot become paid without provider confirmation', () => {
    assert.equal(initialPaymentStatus(50000, false), 'pending');
  });
  test('insurance booking awaits claim review', () => {
    assert.equal(initialPaymentStatus(50000, true), 'pending');
  });
});