import { test as base, expect, APIRequestContext } from '@playwright/test';
import { registerUser } from '../api/users';
import { Page } from '@playwright/test';

type Fixtures = {
  user: Awaited<ReturnType<typeof registerUser>>;
  authRequest: APIRequestContext;
  authPage: Page;
};

export const test = base.extend<Fixtures>({
  user: async ({ playwright }, use) => {
    const api = await playwright.request.newContext({
      baseURL: process.env.API_URL,
    });
    const user = await registerUser(api);
    await api.dispose();
    await use(user);
  },
  authRequest: async ({ playwright, user }, use) => {
    const context = await playwright.request.newContext({
      baseURL: process.env.API_URL,
      extraHTTPHeaders: { Authorization: `Token ${user.token}` },
    });
    await use(context);
    await context.dispose();
  },
  authPage: async ({ page, user }, use) => {
    await page.addInitScript((token) => localStorage.setItem('jwtToken', token), user.token);
    await use(page);
  },
});
export { expect };
