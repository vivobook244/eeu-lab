import { expect, test } from "@playwright/test";

test("draft Indonesian physics topics are not publicly generated", async ({ page }) => {
  const response = await page.goto("/id/physics/mechanics/gerak-lurus-beraturan/");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Halaman tidak ditemukan" })).toBeVisible();
});

test("draft English physics topics are not publicly generated", async ({ page }) => {
  const response = await page.goto("/en/physics/mechanics/uniform-linear-motion/");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});

test("laboratory directory does not link to draft topic pages", async ({ page }) => {
  for (const route of ["/id/labs/", "/en/labs/"]) {
    await page.goto(route);
    await expect(page.locator('a[href*="/physics/"]')).toHaveCount(0);
  }
});
