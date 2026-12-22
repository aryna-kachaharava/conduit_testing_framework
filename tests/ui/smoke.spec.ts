import { test, expect } from "@playwright/test";

test("UI Smoke Test", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Sign in" })).toBeVisible();
});
