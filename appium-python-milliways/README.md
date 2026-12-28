# appium-python-milliways

An Appium test suite in Python for [Milliways](https://github.com/mobile-next/Milliways), the Mobile Next demo app, and the same suite in [Mobilewright](https://github.com/mobile-next/mobilewright).

Use this example to see an Appium suite before and after a migration:

- The Appium suite is in `conftest.py`, `pages/` and `tests/`. It uses `Appium-Python-Client` and `pytest`, with page objects, explicit waits, and accessibility id and XPath locators.
- The Mobilewright suite is in [`mobilewright/`](./mobilewright). A coding agent wrote it from the Appium suite with the `mobilewright-migrate-from-appium` skill. See [Migrate from Appium](https://mobilewright.dev/docs/guides/migrate-from-appium).

Both suites run on an iOS simulator, so you need a Mac with Xcode.

## Get the app

Download the simulator build of Milliways 1.0.10 into `builds/`:

```sh
mkdir -p builds
curl -L -o builds/Milliways-simulator.zip \
  https://github.com/mobile-next/Milliways/releases/download/1.0.10/Milliways-simulator.zip
```

The two coupon tests need a network connection, because Milliways looks up each coupon online.

## Run the Appium suite

1. Install Appium and the XCUITest driver. This suite was tested with Appium 4.1.0 and the XCUITest driver 13.16.0:

   ```sh
   npm install --global appium
   appium driver install xcuitest
   ```

2. Install the Python packages:

   ```sh
   python3 -m venv .venv
   .venv/bin/pip install -r requirements.txt
   ```

3. Start the Appium server in a second terminal:

   ```sh
   appium
   ```

4. Find a simulator that you have, with `xcrun simctl list devices available`. Then run the tests with its name and iOS version:

   ```sh
   IOS_DEVICE_NAME="iPhone 17" IOS_PLATFORM_VERSION=27.3 .venv/bin/pytest
   ```

   Appium boots the simulator and installs the app. The first run builds WebDriverAgent, which takes a few minutes.

To use a simulator that is already booted, set `IOS_UDID` to its identifier. To use a different Appium server or a different app build, set `APPIUM_SERVER_URL` or `MILLIWAYS_APP`.

## Run the Mobilewright suite

Mobilewright doesn't start a simulator. Boot one first, for example with `xcrun simctl boot "iPhone 17"`. The config reads the same `IOS_DEVICE_NAME`, `IOS_PLATFORM_VERSION`, `IOS_UDID` and `MILLIWAYS_APP` variables as the Appium suite. When `IOS_UDID` is set, the config uses only that simulator.

```sh
cd mobilewright
npm install
IOS_DEVICE_NAME="iPhone 17" IOS_PLATFORM_VERSION=27.3 npx mobilewright test
```

## The tests

| Appium | Mobilewright | What it checks |
| --- | --- | --- |
| `tests/test_order.py` | `mobilewright/tests/order.spec.ts` | Order two dishes and get them delivered. A new order starts empty. The order is kept while the app is in the background. |
| `tests/test_quantity.py` | `mobilewright/tests/quantity.spec.ts` | The quantity of a dish doesn't go below 1, and it multiplies the price. |
| `tests/test_coupon.py` | `mobilewright/tests/coupon.spec.ts` | An unknown coupon is rejected. The `MARVIN` coupon takes ₭20.00 off. |
| `tests/test_menu.py` | `mobilewright/tests/menu.spec.ts` | The menu scrolls to the shipping note. The Dark Matter Martini needs an age check. |
| `pages/*.py` | `mobilewright/pages/*.ts` | The page objects. |
| `conftest.py` | `mobilewright/mobilewright.config.ts`, `mobilewright/fixtures.ts` | The capabilities and the `welcome` fixture. |

`mobilewright/tests/smoke.spec.ts` has no Appium version. The skill writes it first, to check the config.

## What the migration changed

- **No driver and no waits.** The test runner connects the device, installs the app, and starts the app again before each test. The `driver` and `fresh_app` fixtures and each `WebDriverWait` are gone. The config sets the 10 seconds of the Appium waits as `actionTimeout` and `expect.timeout`.
- **Locators.** An accessibility id became `getByTestId()` when the element has an identifier (`quantity-value`, `cart`), and `getByRole()` with a name when the id was a label. An XPath with `contains()` or `starts-with()` became a regular expression.
- **Scroll.** `scrollIntoViewIfNeeded()` replaces the loop of `mobile: swipe` calls.
- **No keyboard step.** The Appium page object closes the keyboard before it taps **Apply**, because a tap can miss a button that is still moving. `tap()` waits until its element doesn't move.
- **Alert.** `screen.waitForEvent('dialog')` replaces `switch_to.alert`. The text of the alert is `dialog.title()`.
- **Failure screenshots.** The pytest hook is gone, because the test runner attaches a screenshot of a failed test to the report.

Two Appium features have no direct equivalent in Mobilewright:

- **XPath `following-sibling`.** The Appium suite reads the total as the text after the `Total` label. `OrderPage.textAfter()` in `mobilewright/pages/order-page.ts` reads all the texts on the screen in order.
- **`driver.background_app(3)`.** The Mobilewright test presses the Home button, waits 3 seconds, and launches the app again. `launchApp()` doesn't stop an app that is running.
