import os
from pathlib import Path

import pytest
from appium import webdriver
from appium.options.ios import XCUITestOptions
from selenium.common.exceptions import WebDriverException

from pages.welcome_page import WelcomePage

ROOT = Path(__file__).parent
BUNDLE_ID = "com.mobilenext.Milliways"
APPIUM_SERVER_URL = os.environ.get("APPIUM_SERVER_URL", "http://127.0.0.1:4723")
APP_PATH = os.environ.get("MILLIWAYS_APP", str(ROOT / "builds" / "Milliways-simulator.zip"))


def ios_options() -> XCUITestOptions:
    options = XCUITestOptions()
    options.platform_name = "iOS"
    options.automation_name = "XCUITest"
    options.device_name = os.environ.get("IOS_DEVICE_NAME", "iPhone 17")
    options.platform_version = os.environ.get("IOS_PLATFORM_VERSION", "27.3")
    options.app = APP_PATH
    options.bundle_id = BUNDLE_ID
    options.new_command_timeout = 120
    if os.environ.get("IOS_UDID"):
        options.udid = os.environ["IOS_UDID"]
    return options


@pytest.fixture(scope="session")
def driver():
    """One Appium session for the test run. The session installs the app."""
    driver = webdriver.Remote(APPIUM_SERVER_URL, options=ios_options())
    driver.implicitly_wait(0)
    yield driver
    driver.quit()


@pytest.fixture(autouse=True)
def fresh_app(driver):
    """Start each test from the welcome screen, with an empty order."""
    driver.terminate_app(BUNDLE_ID)
    driver.activate_app(BUNDLE_ID)
    yield


@pytest.fixture
def welcome(driver) -> WelcomePage:
    return WelcomePage(driver).wait_until_loaded()


@pytest.hookimpl(hookwrapper=True)
def pytest_runtest_makereport(item, call):
    """Save a screenshot when a test fails."""
    outcome = yield
    report = outcome.get_result()
    if report.when != "call" or not report.failed:
        return
    driver = item.funcargs.get("driver")
    if driver is None:
        return
    try:
        screenshots = ROOT / "screenshots"
        screenshots.mkdir(exist_ok=True)
        driver.get_screenshot_as_file(str(screenshots / f"{item.name}.png"))
    except (OSError, WebDriverException) as error:
        # A screenshot that fails must not stop the test run.
        print(f"No screenshot for {item.name}: {error}")
