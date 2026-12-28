import { test, expect } from '@mobilewright/test';
import { openMenu, addDish } from './helpers';

test('Order a meal and get it delivered', { tag: '@smoke' }, async ({ screen }) => {
  await openMenu(screen);
  await addDish(screen, 'Ameglian Major Cow');
  await addDish(screen, 'Coffee');
  await expect(screen.getByText('View Order, 2 items, ₭39.50')).toBeVisible();
  await screen.getByText(/^View Order.*$/).tap();
  await expect(screen.getByText('Your Order')).toBeVisible();
  await screen.getByText('Place Order').tap();
  await expect(screen.getByText('Your Ameglian Major Cow is on its way!')).toBeVisible({ timeout: 10_000 });
  await expect(screen.getByText(/^.*minutes for delivery$/)).toBeVisible();
  await screen.screenshot({ path: 'screenshots/delivery.png' });
  await screen.getByText('Close').tap();
  await expect(screen.getByText('Welcome to Milliways')).toBeVisible();
});
