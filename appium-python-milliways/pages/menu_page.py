from appium.webdriver.common.appiumby import AppiumBy

from pages.base_page import BasePage
from pages.dish_page import DishPage
from pages.order_page import OrderPage


class MenuPage(BasePage):
    MAIN_DISHES = (AppiumBy.ACCESSIBILITY_ID, "MAIN DISHES")
    VIEW_ORDER = (AppiumBy.XPATH, "//XCUIElementTypeButton[starts-with(@label, 'View Order')]")
    # SwiftUI gives an icon button the name of its SF Symbol as its identifier.
    SHOPPING_CART = (AppiumBy.ACCESSIBILITY_ID, "cart")
    SHIPPING_NOTE = "* Shipping beyond 5 light-years distance might cost extra"

    def wait_until_loaded(self) -> "MenuPage":
        self.find(self.MAIN_DISHES)
        return self

    def open_dish(self, name) -> DishPage:
        self.scroll_to(self.by_label(name))
        self.tap(self.by_label(name))
        return DishPage(self.driver).wait_until_loaded()

    def add_dish(self, name, quantity=1) -> "MenuPage":
        dish = self.open_dish(name)
        dish.set_quantity(quantity)
        dish.add_to_order()
        return self

    def order_summary(self) -> str:
        """The label of the order bar, for example 'View Order, 2 items, ₭39.50'."""
        return self.find(self.VIEW_ORDER).get_attribute("label")

    def has_order_bar(self, timeout=2) -> bool:
        return self.is_visible(self.VIEW_ORDER, timeout)

    def view_order(self) -> OrderPage:
        self.tap(self.VIEW_ORDER)
        return OrderPage(self.driver).wait_until_loaded()

    def open_cart(self) -> OrderPage:
        self.tap(self.SHOPPING_CART)
        return OrderPage(self.driver).wait_until_loaded()

    def scroll_to_shipping_note(self):
        self.scroll_to(self.by_label(self.SHIPPING_NOTE))
        return self.find(self.by_label(self.SHIPPING_NOTE))
