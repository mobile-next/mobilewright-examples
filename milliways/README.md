# milliways

Mobilewright tests for [Milliways](https://github.com/mobile-next/Milliways), the Mobilewright demo app, on an iOS simulator and on Android. Use this example when you have no app of your own to test.

| Test | What it does |
|---|---|
| `tests/home.spec.ts` | Checks the welcome message on the home screen |
| `tests/order.spec.ts` | Adds two Green Salads to an order and checks the total |

## Download the app

Download the build for your platform into `apps/`. The config installs it on the device before the tests start.

For an iOS simulator:

```sh
curl -L --create-dirs -o apps/Milliways-simulator.zip https://github.com/mobile-next/Milliways/releases/latest/download/Milliways-simulator.zip
```

For an Android emulator or an Android device:

```sh
curl -L --create-dirs -o apps/Milliways.apk https://github.com/mobile-next/Milliways/releases/latest/download/Milliways.apk
```

## Run

Boot a simulator or an emulator first. Then install the dependencies:

```sh
npm install
```

Run the project for your platform:

```sh
# iOS simulator
npx mobilewright test --project ios

# Android emulator or Android device
npx mobilewright test --project android
```

`npx mobilewright show-report` opens the HTML report of the last run.
