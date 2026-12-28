import { defineConfig } from 'mobilewright';

export default defineConfig({
  testDir: './tests',
  bundleId: 'com.mobilenext.Milliways',
  reporter: [['html', { open: 'never' }]],
  projects: [
    {
      name: 'ios',
      // Milliways-simulator.zip is a simulator build
      use: { platform: 'ios', deviceType: 'simulator', installApps: './apps/Milliways-simulator.zip' },
    },
    {
      name: 'android',
      use: { platform: 'android', installApps: './apps/Milliways.apk' },
    },
  ],
});
