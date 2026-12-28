from appium.webdriver.common.appiumby import AppiumBy
from selenium.webdriver.support import expected_conditions as EC

from pages.base_page import BasePage


class DishPage(BasePage):
    ADD_TO_ORDER = (AppiumBy.ACCESSIBILITY_ID, "Add to Order")
    QUANTITY_DECREASE = (AppiumBy.ACCESSIBILITY_ID, "quantity-decrease")
    QUANTITY_INCREASE = (AppiumBy.ACCESSIBILITY_ID, "quantity-increase")
    QUANTITY_VALUE = (AppiumBy.ACCESSIBILITY_ID, "quantity-value")

    def wait_until_loaded(self) -> "DishPage":
        self.find(self.ADD_TO_ORDER)
        return self

    def quantity(self) -> int:
        return int(self.text_of(self.QUANTITY_VALUE))

    def increase(self):
        self.tap(self.QUANTITY_INCREASE)

    def decrease(self):
        self.tap(self.QUANTITY_DECREASE)

    def set_quantity(self, quantity):
        for _ in range(quantity - self.quantity()):
            self.increase()

    def add_to_order(self):
        """Add the dish. The sheet closes, unless the dish needs an age check first."""
        self.tap(self.ADD_TO_ORDER)

    def age_check(self):
        """The alert that the Dark Matter Martini shows before it is added."""
        return self.wait.until(EC.alert_is_present())
