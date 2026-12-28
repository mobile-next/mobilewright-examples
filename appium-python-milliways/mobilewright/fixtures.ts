import { test as base, expect } from '@mobilewright/test';
import { WelcomePage } from './pages/welcome-page';

/**
 * `welcome` is the fixture of the same name in conftest.py. The test runner
 * launches the app before each test, so there is no `driver` and no `fresh_app`.
 */
export const test = base.extend<{ welcome: WelcomePage }>({
  welcome: async ({ screen }, use) => {
    await use(await new WelcomePage(screen).waitUntilLoaded());
  },
});

export { expect };
