import { expect } from '@mobilewright/test';
import type { Locator, Screen } from 'mobilewright';
import { DishPage } from './dish-page';
import { OrderPage } from './order-page';

export class MenuPage {
  readonly mainDishes: Locator;
  /** The order bar. Its label is, for example, 'View Order, 2 items, ₭39.50'. */
  readonly orderBar: Locator;
  readonly shoppingCart: Locator;
  readonly shippingNote: Locator;

  constructor(private readonly screen: Screen) {
    this.mainDishes = screen.getByRole('text', { name: 'MAIN DISHES' });
    this.orderBar = screen.getByRole('button', { name: /^View Order/ });
    // SwiftUI gives an icon button the identifier of its SF Symbol.
    this.shoppingCart = screen.getByTestId('cart');
    this.shippingNote = screen.getByRole('text', { name: '* Shipping beyond 5 light-years distance might cost extra' });
  }

  async waitUntilLoaded(): Promise<this> {
    await expect(this.mainDishes).toBeVisible();
    return this;
  }

  async openDish(name: string): Promise<DishPage> {
    // A dish name and its image have the same label, for example 'Coffee'. The role selects the name.
    const dish = this.screen.getByRole('text', { name });
    await dish.scrollIntoViewIfNeeded();
    await dish.tap();
    return new DishPage(this.screen).waitUntilLoaded();
  }

  async addDish(name: string, quantity = 1): Promise<this> {
    const dish = await this.openDish(name);
    await dish.setQuantity(quantity);
    await dish.addToOrder();
    return this;
  }

  /**
   * Checks that the order bar does not appear. The Appium suite gives the bar
   * 2 seconds to appear (has_order_bar), so this waits 2 seconds first.
   */
  async expectNoOrderBar(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 2_000));
    await expect(this.orderBar).toBeHidden();
  }

  async viewOrder(): Promise<OrderPage> {
    await this.orderBar.tap();
    return new OrderPage(this.screen).waitUntilLoaded();
  }

  async openCart(): Promise<OrderPage> {
    await this.shoppingCart.tap();
    return new OrderPage(this.screen).waitUntilLoaded();
  }

  async scrollToShippingNote(): Promise<Locator> {
    await this.shippingNote.scrollIntoViewIfNeeded();
    return this.shippingNote;
  }
}
