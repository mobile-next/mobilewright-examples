import { defineConfig } from 'mobilewright';

export default defineConfig({
  testDir: './tests',
  bundleId: 'com.mobilenext.Milliways',
  timeout: 60_000,
  expect: {
    // Maestro retries an assertion for 7 seconds.
    timeout: 10_000,
  },
  use: {
    actionTimeout: 10_000,
  },
  projects: [
    {
      name: 'ios',
      use: {
        platform: 'ios',
        deviceType: 'simulator',
        // Set MOBILEWRIGHT_DEVICE_ID to choose one simulator when several are booted.
        deviceId: process.env.MOBILEWRIGHT_DEVICE_ID,
        installApps: '../builds/Milliways-simulator.zip',
      },
    },
  ],
});
