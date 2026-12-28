import { expect } from '@mobilewright/test';
import type { Locator, Screen } from 'mobilewright';

export class DishPage {
  readonly addToOrderButton: Locator;
  readonly quantityDecrease: Locator;
  readonly quantityIncrease: Locator;
  readonly quantityValue: Locator;

  constructor(screen: Screen) {
    this.addToOrderButton = screen.getByRole('button', { name: 'Add to Order' });
    this.quantityDecrease = screen.getByTestId('quantity-decrease');
    this.quantityIncrease = screen.getByTestId('quantity-increase');
    this.quantityValue = screen.getByTestId('quantity-value');
  }

  async waitUntilLoaded(): Promise<this> {
    await expect(this.addToOrderButton).toBeVisible();
    return this;
  }

  async quantity(): Promise<number> {
    return Number(await this.quantityValue.getText());
  }

  async increase(): Promise<void> {
    await this.quantityIncrease.tap();
  }

  async decrease(): Promise<void> {
    await this.quantityDecrease.tap();
  }

  async setQuantity(quantity: number): Promise<void> {
    for (let current = await this.quantity(); current < quantity; current++) {
      await this.increase();
    }
    await expect(this.quantityValue).toHaveText(String(quantity));
  }

  /** Adds the dish. The sheet closes, unless the dish needs an age check first. */
  async addToOrder(): Promise<void> {
    await this.addToOrderButton.tap();
  }
}
