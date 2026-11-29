import { expect, test } from "@playwright/test";

test("homepage presents the EEU LAB identity and learning principles", async ({ page }) => {
  const response = await page.goto("/");

  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle("EEU LAB — Laboratorium Fisika Interaktif");
  const mainHeading = page.getByRole("heading", { level: 1 });
  await expect(mainHeading).toBeVisible();
  await expect(mainHeading).toContainText("EEU LAB");
  await expect(
    page.getByText("Explore. Experiment. Understand.", { exact: true }).first(),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Jelajahi konsep" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Lakukan eksperimen" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Pahami hasilnya" })).toBeVisible();
});

test("hydrated React interaction responds to user input", async ({ page }) => {
  await page.goto("/");

  const interactionStatus = page.locator('[aria-live="polite"]');
  const interactionButton = page.getByRole("button", { name: "Uji interaksi React" });

  await expect(interactionStatus).toContainText("Interaksi berhasil: 0");
  await interactionButton.click();
  await expect(interactionStatus).toContainText("Interaksi berhasil: 1");
});

test("homepage fits the configured viewport without horizontal overflow", async ({ page }) => {
  await page.goto("/");

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );

  expect(hasHorizontalOverflow).toBe(false);
});
