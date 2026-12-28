from appium.webdriver.common.appiumby import AppiumBy
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait

DEFAULT_TIMEOUT = 10


class BasePage:
    def __init__(self, driver):
        self.driver = driver
        self.wait = WebDriverWait(driver, DEFAULT_TIMEOUT)

    def find(self, locator):
        return self.wait.until(EC.visibility_of_element_located(locator))

    def tap(self, locator):
        self.wait.until(EC.element_to_be_clickable(locator)).click()

    def type_text(self, locator, text):
        field = self.find(locator)
        field.clear()
        field.send_keys(text)

    def text_of(self, locator) -> str:
        return self.find(locator).text

    def is_visible(self, locator, timeout=DEFAULT_TIMEOUT) -> bool:
        try:
            WebDriverWait(self.driver, timeout).until(EC.visibility_of_element_located(locator))
            return True
        except Exception:
            return False

    def wait_until_gone(self, locator):
        self.wait.until(EC.invisibility_of_element_located(locator))

    def scroll_to(self, locator, max_swipes=10):
        """Swipe up until the element is on the screen."""
        for _ in range(max_swipes):
            if self.is_visible(locator, timeout=1):
                return
            self.driver.execute_script("mobile: swipe", {"direction": "up"})
        if self.is_visible(locator, timeout=1):
            return
        raise AssertionError(f"{locator} is not on the screen after {max_swipes} swipes")

    @staticmethod
    def by_label(label):
        return (AppiumBy.ACCESSIBILITY_ID, label)

    @staticmethod
    def static_text(text):
        return (AppiumBy.XPATH, f"//XCUIElementTypeStaticText[@label='{text}']")

    @staticmethod
    def static_text_containing(text):
        return (AppiumBy.XPATH, f"//XCUIElementTypeStaticText[contains(@label, '{text}')]")
