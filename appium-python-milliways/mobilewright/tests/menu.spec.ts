import { test, expect } from '../fixtures';

const MARTINI = 'Dark Matter Martini';
const AGE_CHECK = 'You must be 18 or older to order a Dark Matter Martini';

test('menu ends with the shipping note', async ({ welcome }) => {
  const menu = await welcome.startOrder();

  const note = await menu.scrollToShippingNote();
  await expect(note).toBeVisible();
});

test('martini is added after the age check', async ({ screen, welcome }) => {
  const menu = await welcome.startOrder();
  const dish = await menu.openDish(MARTINI);
  await dish.addToOrder();

  const dialog = await screen.waitForEvent('dialog');
  // Appium's alert.text is the title of this alert. The alert has no message.
  expect(dialog.title()).toBe(AGE_CHECK);
  await dialog.accept();

  await expect(menu.orderBar).toHaveText('View Order, 1 items, ₭5.75');
});

test('martini is not added when the age check is cancelled', async ({ screen, welcome }) => {
  const menu = await welcome.startOrder();
  const dish = await menu.openDish(MARTINI);
  await dish.addToOrder();

  const dialog = await screen.waitForEvent('dialog');
  await dialog.dismiss();

  await expect(dish.quantityValue).toHaveText('1');
  await menu.expectNoOrderBar();
});
