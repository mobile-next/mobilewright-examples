import { test, expect } from '@mobilewright/test';
import { openMenu } from './helpers';

test('Quantity multiplies the price', async ({ screen }) => {
  await openMenu(screen);
  await screen.getByText('Quantum Shrimp Cascade').tap();
  await screen.getByTestId('quantity-decrease').tap();
  const quantity = await screen.getByTestId('quantity-value').getText();
  expect(quantity).toBe('1');
  for (let i = 0; i < 2; i++) {
    await screen.getByTestId('quantity-increase').tap();
  }
  await expect(screen.getByTestId('quantity-value')).toHaveText('3');
  await screen.getByText('Add to Order').tap();
  await screen.getByText(/^View Order.*$/).tap();
  await expect(screen.getByText('3 × ₭38.00')).toBeVisible();
  await expect(screen.getByText('₭114.00')).toBeVisible();
});
