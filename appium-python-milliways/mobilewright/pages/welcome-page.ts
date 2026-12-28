import { expect } from '@mobilewright/test';
import type { Locator, Screen } from 'mobilewright';
import { MenuPage } from './menu-page';

export class WelcomePage {
  readonly title: Locator;
  readonly newOrder: Locator;

  constructor(private readonly screen: Screen) {
    this.title = screen.getByRole('text', { name: 'Welcome to Milliways' });
    this.newOrder = screen.getByRole('button', { name: 'New Order' });
  }

  async waitUntilLoaded(): Promise<this> {
    await expect(this.title).toBeVisible();
    return this;
  }

  async startOrder(): Promise<MenuPage> {
    await this.newOrder.tap();
    return new MenuPage(this.screen).waitUntilLoaded();
  }
}
