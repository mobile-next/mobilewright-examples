import { test, expect } from '@mobilewright/test';

test('order total is the sum of the items added', async ({ screen }) => {
  const unitPrice = 22;
  const quantity = 2;

  await screen.getByRole('button', { name: 'New Order' }).tap();

  // Open Green Salad and raise the quantity to 2
  await screen.getByText('Green Salad').tap();
  await expect(screen.getByTestId('quantity-value')).toHaveText('1');
  await screen.getByTestId('quantity-increase').tap();
  await expect(screen.getByTestId('quantity-value')).toHaveText(String(quantity));
  await screen.getByRole('button', { name: 'Add to Order' }).tap();

  // Open the order
  await screen.getByText('View Order').tap();
  await expect(screen.getByText('Your Order')).toBeVisible();

  // The line total appears on the Green Salad line and in the Total row
  const lineTotal = `₭${(unitPrice * quantity).toFixed(2)}`;
  await expect(screen.getByText(`${quantity} × ₭${unitPrice.toFixed(2)}`)).toBeVisible();
  await expect(screen.getByText('Total')).toBeVisible();
  expect(await screen.getByText(lineTotal).count()).toBeGreaterThanOrEqual(2);
});
