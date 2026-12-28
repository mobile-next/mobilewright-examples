import { test, expect } from '../fixtures';

test('quantity does not go below one', async ({ welcome }) => {
  const menu = await welcome.startOrder();
  const dish = await menu.openDish('Quantum Shrimp Cascade');
  await expect(dish.quantityValue).toHaveText('1');

  await dish.decrease();
  await expect(dish.quantityValue).toHaveText('1');
});

test('quantity multiplies the price', async ({ welcome }) => {
  const menu = await welcome.startOrder();
  await menu.addDish('Quantum Shrimp Cascade', 3);
  await expect(menu.orderBar).toHaveText('View Order, 3 items, ₭114.00');

  const order = await menu.viewOrder();
  await expect(order.line('3 × ₭38.00')).toBeVisible();
  await expect.poll(() => order.total(), { timeout: 10_000 }).toBe('₭114.00');
});
