import { expect } from '@mobilewright/test';
import type { Locator, Screen } from 'mobilewright';
import { DeliveryPage } from './delivery-page';

export class OrderPage {
  readonly title: Locator;
  readonly emptyOrder: Locator;
  readonly couponCode: Locator;
  readonly applyCoupon: Locator;
  readonly couponError: Locator;
  readonly placeOrderButton: Locator;

  constructor(private readonly screen: Screen) {
    this.title = screen.getByRole('text', { name: 'Your Order' });
    this.emptyOrder = screen.getByRole('text', { name: 'Your order is empty' });
    this.couponCode = screen.getByRole('textfield', { name: 'Coupon code' });
    this.applyCoupon = screen.getByRole('button', { name: 'Apply' });
    this.couponError = screen.getByRole('text', { name: 'Invalid coupon code' });
    this.placeOrderButton = screen.getByRole('button', { name: 'Place Order' });
  }

  async waitUntilLoaded(): Promise<this> {
    await expect(this.title).toBeVisible();
    return this;
  }

  /** An order line such as '3 × ₭38.00'. */
  line(text: string): Locator {
    return this.screen.getByRole('text', { name: text });
  }

  /**
   * The text after the text `label`. The Appium suite reads these amounts with
   * the XPath axis `following-sibling`. Mobilewright has no sibling locator, and
   * the rows of the order have no element of their own, so this reads every
   * text on the screen in order.
   *
   * The list of texts can change while this reads it, for example during the
   * transition from the menu. A read then fails after 1 second, and
   * `expect.poll()` calls this function again.
   */
  private async textAfter(label: string): Promise<string | undefined> {
    const texts: string[] = [];
    for (const text of await this.screen.getByRole('text').all()) {
      texts.push(await text.getText({ timeout: 1_000 }));
    }
    const index = texts.indexOf(label);
    return index === -1 ? undefined : texts[index + 1];
  }

  /** The amount in the row that starts with 'Total'. Use it with `expect.poll()`. */
  total(): Promise<string | undefined> {
    return this.textAfter('Total');
  }

  /** The amount in the coupon row, for example '-₭20.00'. Use it with `expect.poll()`. */
  discount(code: string): Promise<string | undefined> {
    return this.textAfter(`Coupon ${code}`);
  }

  async applyCouponCode(code: string): Promise<void> {
    await this.couponCode.fill(code);
    await this.applyCoupon.tap();
  }

  async placeOrder(): Promise<DeliveryPage> {
    await this.placeOrderButton.tap();
    return new DeliveryPage(this.screen).waitUntilLoaded();
  }
}
