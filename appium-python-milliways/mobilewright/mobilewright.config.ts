import { defineConfig } from 'mobilewright';

// The same environment variables as the Appium suite (conftest.py).
const deviceName = process.env.IOS_DEVICE_NAME ?? 'iPhone 17';
const escaped = deviceName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export default defineConfig({
  testDir: './tests',
  bundleId: 'com.mobilenext.Milliways',
  timeout: 120_000,
  // The Appium suite waits 10 seconds for each element (pages/base_page.py).
  expect: { timeout: 10_000 },
  use: { actionTimeout: 10_000 },
  projects: [
    {
      name: 'ios',
      use: {
        platform: 'ios',
        deviceType: 'simulator',
        // Appium uses only the udid when it is set. If not, it matches the device name exactly:
        // "iPhone 17" is not "iPhone 17 Pro".
        ...(process.env.IOS_UDID
          ? { deviceId: process.env.IOS_UDID }
          : {
              deviceName: new RegExp(`^${escaped}$`),
              osVersion: process.env.IOS_PLATFORM_VERSION ?? '27.3',
            }),
        installApps: process.env.MILLIWAYS_APP ?? '../builds/Milliways-simulator.zip',
      },
    },
  ],
});
