import { test, expect } from "@playwright/test";

test("API SMoke Test", async ({ request }) => {
  const response = await request.get("tags");
  expect(response.status()).toBe(200);
});
