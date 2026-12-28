# maestro-milliways

Maestro flows for [Milliways](https://github.com/mobile-next/Milliways), the Mobile Next demo app, and the same tests in [Mobilewright](https://github.com/mobile-next/mobilewright).

Use this example to see Maestro flows before and after a migration:

- The Maestro flows are in [`.maestro/`](./.maestro). They use subflows, parameters, a tag, `repeat`, `copyTextFrom`, a deep link, and a location permission.
- The Mobilewright tests are in [`mobilewright/`](./mobilewright). A coding agent wrote them from the flows with the `mobilewright-migrate-from-maestro` skill.

Both run on an iOS simulator, so you need a Mac with Xcode.

## Get the app

Download the simulator build of Milliways 1.0.10 into `builds/`:

```sh
mkdir -p builds
curl -L -o builds/Milliways-simulator.zip \
  https://github.com/mobile-next/Milliways/releases/download/1.0.10/Milliways-simulator.zip
```

The coupon test needs a network connection, because Milliways looks up each coupon online.

## Run the Maestro flows

1. Install the [Maestro CLI](https://docs.maestro.dev/getting-started/installing-maestro).
2. Boot a simulator, for example with `xcrun simctl boot "iPhone 17"`.
3. Install the app on the simulator:

   ```sh
   unzip -o -q builds/Milliways-simulator.zip -d builds
   xcrun simctl install booted builds/Milliways.app
   ```

4. Run the flows:

   ```sh
   maestro test .maestro
   ```

## Run the Mobilewright tests

Mobilewright doesn't start a simulator. Boot one first. Mobilewright installs the app from `builds/Milliways-simulator.zip`.

```sh
cd mobilewright
npm install
npx mobilewright test
```

If more than one simulator is booted, set `MOBILEWRIGHT_DEVICE_ID` to the identifier of one simulator. The config reads this variable.

## The tests

| Maestro | Mobilewright |
| --- | --- |
| `.maestro/order.yaml` | `mobilewright/tests/order.spec.ts` |
| `.maestro/quantity.yaml` | `mobilewright/tests/quantity.spec.ts` |
| `.maestro/coupon.yaml` | `mobilewright/tests/coupon.spec.ts` |
| `.maestro/age-check.yaml` | `mobilewright/tests/age-check.spec.ts` |
| `.maestro/deep-link.yaml` | `mobilewright/tests/deep-link.spec.ts` |
| `.maestro/restaurant.yaml` | `mobilewright/tests/restaurant.spec.ts` |
| `.maestro/subflows/*.yaml` | `mobilewright/tests/helpers.ts` |

`mobilewright/tests/smoke.spec.ts` has no Maestro version. The skill writes it first, to check the config.

## What the migration changed

- **No `launchApp`.** The test runner installs the app, and starts the app again before each test.
- **Subflows are functions.** `runFlow` with `env` became a call such as `addDish(screen, 'Coffee')`.
- **`tapOn` and `inputText` are one `fill()`.** `eraseText` is gone, because `fill()` replaces the text.
- **Text patterns.** Maestro text such as `View Order.*` became the regular expression `/^View Order.*$/`.
- **Loops and conditions are TypeScript.** `repeat` became a `for` loop, and `runFlow` with `when: visible` became an `if`.
- **Clean state.** `launchApp` with `clearState: true` became `app.clearData()` and `device.launchApp()` in `test.beforeEach`.

One Maestro feature has no equivalent in Mobilewright. `restaurant.yaml` grants the location permission with `permissions: { location: always }`. Mobilewright doesn't grant permissions. The test answers the permission prompt with `screen.on('dialog', (dialog) => dialog.accept())`, which presses **Allow While Using App**.
