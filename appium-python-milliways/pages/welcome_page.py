from appium.webdriver.common.appiumby import AppiumBy

from pages.base_page import BasePage
from pages.menu_page import MenuPage


class WelcomePage(BasePage):
    TITLE = (AppiumBy.ACCESSIBILITY_ID, "Welcome to Milliways")
    NEW_ORDER = (AppiumBy.ACCESSIBILITY_ID, "New Order")

    def wait_until_loaded(self) -> "WelcomePage":
        self.find(self.TITLE)
        return self

    def start_order(self) -> MenuPage:
        self.tap(self.NEW_ORDER)
        return MenuPage(self.driver).wait_until_loaded()
