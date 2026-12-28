import { test, expect } from '@mobilewright/test';

test('home screen shows the welcome message', async ({ screen }) => {
  await expect(screen.getByText('Welcome to Milliways')).toBeVisible();
});
