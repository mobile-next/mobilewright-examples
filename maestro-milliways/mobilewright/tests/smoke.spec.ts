import { test, expect } from '@mobilewright/test';

test('the first screen shows', async ({ screen }) => {
  await expect(screen.getByText('Welcome to Milliways')).toBeVisible();
});
