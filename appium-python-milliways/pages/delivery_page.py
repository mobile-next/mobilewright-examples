from appium.webdriver.common.appiumby import AppiumBy

from pages.base_page import BasePage


class DeliveryPage(BasePage):
    ON_ITS_WAY = BasePage.static_text_containing("is on its way")
    COUNTDOWN = BasePage.static_text_containing("minutes for delivery")
    CLOSE = (AppiumBy.XPATH, "//XCUIElementTypeButton[@label='Close']")

    def wait_until_loaded(self) -> "DeliveryPage":
        self.find(self.ON_ITS_WAY)
        return self

    def message(self) -> str:
        return self.text_of(self.ON_ITS_WAY)

    def has_countdown(self) -> bool:
        return self.is_visible(self.COUNTDOWN)

    def close(self):
        self.tap(self.CLOSE)
