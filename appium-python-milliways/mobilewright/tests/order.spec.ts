import { test, expect } from '../fixtures';
import { WelcomePage } from '../pages/welcome-page';

test('order a meal and get it delivered', async ({ screen, welcome }) => {
  const menu = await welcome.startOrder();
  await menu.addDish('Ameglian Major Cow');
  await menu.addDish('Coffee');
  await expect(menu.orderBar).toHaveText('View Order, 2 items, ₭39.50');

  const order = await menu.viewOrder();
  await expect.poll(() => order.total(), { timeout: 10_000 }).toBe('₭39.50');

  const delivery = await order.placeOrder();
  await expect(delivery.onItsWay).toHaveText('Your Ameglian Major Cow is on its way!');
  await expect(delivery.countdown).toBeVisible();

  await delivery.close();
  await new WelcomePage(screen).waitUntilLoaded();
});

test('new order starts with an empty cart', async ({ welcome }) => {
  const menu = await welcome.startOrder();
  await menu.expectNoOrderBar();

  const order = await menu.openCart();
  await expect(order.emptyOrder).toBeVisible();
});

test('order is kept while the app is in the background', async ({ screen, device, app, welcome }) => {
  const menu = await welcome.startOrder();
  await menu.addDish('Green Salad');

  // Appium: driver.background_app(3). Mobilewright has no call for it, so the
  // test presses HOME, waits 3 seconds and brings the app to the foreground.
  await screen.pressButton('HOME');
  await expect.poll(async () => (await device.getForegroundApp()).bundleId).not.toBe(app.bundleId);
  await new Promise((resolve) => setTimeout(resolve, 3_000));
  await device.launchApp(app.bundleId);

  await expect(menu.orderBar).toHaveText('View Order, 1 items, ₭22.00');
});
