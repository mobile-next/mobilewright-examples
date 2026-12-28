import { test, expect } from '@mobilewright/test';

test('the app starts on the welcome screen', async ({ screen }) => {
  await expect(screen.getByRole('text', { name: 'Welcome to Milliways' })).toBeVisible();
});
