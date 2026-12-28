import { test as base, expect, APIRequestContext } from '@playwright/test';
import { registerUser } from '../api/users';

type Fixtures = {
  user: Awaited<ReturnType<typeof registerUser>>;
  authRequest: APIRequestContext;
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
  authRequest: async ({ playwright, baseURL, user }, use) => {
    const context = await playwright.request.newContext({
      baseURL: process.env.API_URL,
      extraHTTPHeaders: { Authorization: `Token ${user.token}` },
    });
    await use(context);
    await context.dispose();
  },
});
export { expect };
