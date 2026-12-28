from appium.webdriver.common.appiumby import AppiumBy

from pages.base_page import BasePage
from pages.delivery_page import DeliveryPage


class OrderPage(BasePage):
    TITLE = (AppiumBy.ACCESSIBILITY_ID, "Your Order")
    EMPTY_ORDER = (AppiumBy.ACCESSIBILITY_ID, "Your order is empty")
    COUPON_CODE = (AppiumBy.ACCESSIBILITY_ID, "Coupon code")
    APPLY_COUPON = (AppiumBy.XPATH, "//XCUIElementTypeButton[@name='Apply']")
    COUPON_ERROR = (AppiumBy.ACCESSIBILITY_ID, "Invalid coupon code")
    PLACE_ORDER = (AppiumBy.ACCESSIBILITY_ID, "Place Order")
    KEYBOARD = (AppiumBy.CLASS_NAME, "XCUIElementTypeKeyboard")
    # The total is the amount in the row that starts with the "Total" label.
    TOTAL = (AppiumBy.XPATH, "//XCUIElementTypeStaticText[@label='Total']/following-sibling::XCUIElementTypeStaticText")

    def wait_until_loaded(self) -> "OrderPage":
        self.find(self.TITLE)
        return self

    def is_empty(self) -> bool:
        return self.is_visible(self.EMPTY_ORDER)

    def has_line(self, text) -> bool:
        """True when the order shows a line such as '3 × ₭38.00'."""
        return self.is_visible(self.static_text(text))

    def total(self) -> str:
        return self.text_of(self.TOTAL)

    def apply_coupon(self, code):
        # The Return key closes the keyboard. If the keyboard is still moving, the tap can miss the button.
        self.type_text(self.COUPON_CODE, code + "\n")
        self.wait_until_gone(self.KEYBOARD)
        self.tap(self.APPLY_COUPON)

    def has_coupon_error(self) -> bool:
        return self.is_visible(self.COUPON_ERROR)

    def discount(self, code) -> str:
        """The amount in the coupon row, for example '-₭20.00'."""
        row = f"//XCUIElementTypeStaticText[@label='Coupon {code}']/following-sibling::XCUIElementTypeStaticText"
        return self.text_of((AppiumBy.XPATH, row))

    def place_order(self) -> DeliveryPage:
        self.tap(self.PLACE_ORDER)
        return DeliveryPage(self.driver).wait_until_loaded()
