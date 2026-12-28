import { expect } from '@mobilewright/test';
import type { Locator, Screen } from 'mobilewright';

export class DeliveryPage {
  readonly onItsWay: Locator;
  readonly countdown: Locator;
  readonly closeButton: Locator;

  constructor(screen: Screen) {
    this.onItsWay = screen.getByRole('text', { name: /is on its way/ });
    this.countdown = screen.getByRole('text', { name: /minutes for delivery/ });
    this.closeButton = screen.getByRole('button', { name: 'Close' });
  }

  async waitUntilLoaded(): Promise<this> {
    await expect(this.onItsWay).toBeVisible();
    return this;
  }

  async close(): Promise<void> {
    await this.closeButton.tap();
  }
}
