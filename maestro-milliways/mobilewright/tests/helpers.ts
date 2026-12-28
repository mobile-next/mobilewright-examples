import { expect } from '@mobilewright/test';
import type { Screen } from 'mobilewright';

// .maestro/subflows/open-menu.yaml. The test runner starts the app again before each test.
export async function openMenu(screen: Screen) {
  await screen.getByText('New Order').tap();
  await expect(screen.getByText('MAIN DISHES')).toBeVisible();
}

// .maestro/subflows/add-dish.yaml. Adds one dish from the menu to the order.
export async function addDish(screen: Screen, dish: string) {
  await screen.getByText(dish).scrollIntoViewIfNeeded();
  await screen.getByText(dish).tap();
  await screen.getByText('Add to Order').tap();
  await expect(screen.getByText(/^View Order.*$/)).toBeVisible();
}
