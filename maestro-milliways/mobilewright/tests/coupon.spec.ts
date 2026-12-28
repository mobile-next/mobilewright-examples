import { test, expect } from '@mobilewright/test';
import { openMenu, addDish } from './helpers';

const UNKNOWN_COUPON = 'ZAPHOD';
const COUPON = 'MARVIN';

test('Only the MARVIN coupon gives a discount', async ({ screen }) => {
  await openMenu(screen);
  await addDish(screen, 'Ameglian Major Cow');
  await screen.getByText(/^View Order.*$/).tap();

  await screen.getByLabel('Coupon code').fill(UNKNOWN_COUPON);
  // The Return key closes the keyboard, so that it does not cover the Apply button.
  await screen.pressButton('ENTER');
  await screen.getByText('Apply').tap();
  await expect(screen.getByText('Invalid coupon code')).toBeVisible({ timeout: 15_000 });
  await expect(screen.getByText(`Coupon ${UNKNOWN_COUPON}`)).toBeHidden();

  await screen.getByLabel('Coupon code').fill(COUPON);
  // The Return key closes the keyboard, so that it does not cover the Apply button.
  await screen.pressButton('ENTER');
  await screen.getByText('Apply').tap();
  await expect(screen.getByText(`Coupon ${COUPON}`)).toBeVisible({ timeout: 15_000 });
  await expect(screen.getByText('-₭20.00')).toBeVisible();
  await expect(screen.getByText('₭15.00')).toBeVisible();
  await expect(screen.getByText('Apply')).toBeHidden();
});
