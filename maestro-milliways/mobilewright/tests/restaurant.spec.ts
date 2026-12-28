import { test, expect } from '@mobilewright/test';

// launchApp with clearState: true
test.use({ autoAppLaunch: false });

test.beforeEach(async ({ app, device }) => {
  await app.clearData();
  await device.launchApp(app.bundleId);
});

test.afterEach(async ({ device }) => {
  await device.setGeolocation(null);
});

test('The nearest restaurant follows the location', async ({ screen, device }) => {
  // TODO(maestro): launchApp with permissions: { location: always }. Mobilewright has no
  // command that grants a permission. This handler accepts the permission dialog when the
  // app asks ("Allow While Using App", not "Always").
  screen.on('dialog', (dialog) => dialog.accept());
  await device.setGeolocation({ latitude: 51.5074, longitude: -0.1278 });
  await screen.getByTestId('person.circle').tap();
  await screen.getByTestId('find-restaurant').tap();
  await screen.getByTestId('use-my-location').tap();
  await expect(screen.getByTestId('nearest-name')).toHaveText('Milliways London');
  await expect(screen.getByText('Less than 1 km away')).toBeVisible();
});
