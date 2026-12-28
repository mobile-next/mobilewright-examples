import { test, expect } from '@mobilewright/test';

test('A link opens a dish with a quantity', async ({ screen, device, app }) => {
  await device.openUrl('milliways://menu/coffee?quantity=3');
  // iOS asks before it opens a link in the app.
  if (await screen.getByText('Open').isVisible({ timeout: 2_000 })) {
    await screen.getByText('Open').tap();
  }
  await expect(screen.getByTestId('quantity-value')).toHaveText('3');
  await screen.getByText('Add to Order').tap();
  await expect(screen.getByText('View Order, 3 items, ₭13.50')).toBeVisible();
  await screen.pressButton('HOME');
  await device.launchApp(app.bundleId);
  await expect(screen.getByText('View Order, 3 items, ₭13.50')).toBeVisible();
});
