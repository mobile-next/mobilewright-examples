import { test, expect } from '@mobilewright/test';
import { openMenu } from './helpers';

const DISH = 'Dark Matter Martini';

test('Dark Matter Martini needs an age check', async ({ screen }) => {
  await openMenu(screen);
  await screen.getByText(DISH).scrollIntoViewIfNeeded();
  await screen.getByText(DISH).tap();
  await screen.getByText('Add to Order').tap();
  await expect(screen.getByText('You must be 18 or older to order a Dark Matter Martini')).toBeVisible();
  await screen.getByText('Cancel').tap();
  await expect(screen.getByText(/^View Order.*$/)).toBeHidden();

  await screen.getByText('Add to Order').tap();
  await screen.getByText("I'm 18 or older").tap();
  await expect(screen.getByText('View Order, 1 items, ₭5.75')).toBeVisible();
});
