import { test as base, expect } from '../fixtures';
import type { OrderPage } from '../pages/order-page';

/** `order` is an order of one Ameglian Major Cow, for ₭35.00. */
const test = base.extend<{ order: OrderPage }>({
  order: async ({ welcome }, use) => {
    const menu = await welcome.startOrder();
    await menu.addDish('Ameglian Major Cow');
    await use(await menu.viewOrder());
  },
});

test('unknown coupon is rejected', async ({ order }) => {
  await order.applyCouponCode('ZAPHOD');

  await expect(order.couponError).toBeVisible();
  await expect.poll(() => order.total(), { timeout: 10_000 }).toBe('₭35.00');
});

test('marvin coupon takes 20 off', async ({ order }) => {
  await order.applyCouponCode('MARVIN');

  await expect.poll(() => order.discount('MARVIN'), { timeout: 10_000 }).toBe('-₭20.00');
  await expect.poll(() => order.total(), { timeout: 10_000 }).toBe('₭15.00');
});
