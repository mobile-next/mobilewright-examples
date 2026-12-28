# mobilewright-examples

Example projects for [mobilewright](https://github.com/mobile-next/mobilewright), end-to-end testing for iOS and Android apps.

| Example | Platform | What it shows |
|---|---|---|
| [android-custom-activity](https://github.com/mobile-next/mobilewright-examples/tree/main/android-custom-activity) | Android | Launching a specific activity directly with `launchApp(..., { activity })` |
| [appium-python-milliways](https://github.com/mobile-next/mobilewright-examples/tree/main/appium-python-milliways) | iOS | An Appium suite in Python (pytest, page objects) for the Milliways demo app, and the same suite after a migration to mobilewright |
| [flutter](https://github.com/mobile-next/mobilewright-examples/tree/main/flutter) | iOS, Android | A Flutter app for checking what mobilewright sees in Flutter UIs (Semantics, keys, icon-only buttons) |
| [maestro-milliways](https://github.com/mobile-next/mobilewright-examples/tree/main/maestro-milliways) | iOS | Maestro YAML flows for the Milliways demo app, and the same tests after a migration to mobilewright |
| [sauce-labs-my-demo-app](https://github.com/mobile-next/mobilewright-examples/tree/main/sauce-labs-my-demo-app) | Android | Tests for the Sauce Labs demo app: catalog sorting, cart, login, checkout validation, mocked geolocation |
| [web-tests-on-desktop-and-mobile](https://github.com/mobile-next/mobilewright-examples/tree/main/web-tests-on-desktop-and-mobile) | Web, iOS, Android | One login test shared between Playwright on desktop Chrome and mobilewright on a mobile webview |

Each directory has its own `package.json` (the flutter one is an app, not a test project). To run one:

```sh
cd <example>
npm install
npx mobilewright test
```

In the two Milliways examples, the mobilewright project is in `<example>/mobilewright`, and you download the app first. See the README of each example.
