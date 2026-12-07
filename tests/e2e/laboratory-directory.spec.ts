import { expect, test } from "@playwright/test";

test("Indonesian laboratory directory shows the empty state", async ({ page }) => {
  await page.goto("/id/labs/");

  await expect(page).toHaveTitle("Laboratorium Fisika — EEU LAB");
  await expect(page.locator("#top > header")).toBeVisible();
  await expect(page.locator("#top > footer")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Laboratorium fisika");
  await expect(page.getByText("Laboratorium pertama sedang disiapkan")).toBeVisible();
  await expect(page.getByText("Laboratorium Mekanika", { exact: true })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Pelajari cara belajar EEU LAB" })).toHaveAttribute(
    "href",
    "/id/#principles",
  );
  await expect(page.getByRole("link", { name: "Coba pratinjau interaktif GLB/GLBB" })).toHaveAttribute(
    "href",
    "/id/labs/gerak-lurus/",
  );
});

test("English laboratory directory shows the empty state", async ({ page }) => {
  await page.goto("/en/labs/");

  await expect(page).toHaveTitle("Physics Laboratories — EEU LAB");
  await expect(page.locator("#top > header")).toBeVisible();
  await expect(page.locator("#top > footer")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Physics laboratories");
  await expect(page.getByText("The first laboratory is being prepared")).toBeVisible();
  await expect(page.getByText("Mechanics Lab", { exact: true })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Explore the EEU LAB learning approach" })).toHaveAttribute(
    "href",
    "/en/#principles",
  );
  await expect(page.getByRole("link", { name: "Try the interactive GLB/GLBB preview" })).toHaveAttribute(
    "href",
    "/en/labs/linear-motion/",
  );
});

test("laboratory directory is available from localized navigation", async ({ page }) => {
  await page.goto("/id/");
  await expect(page.locator('header nav a[href="/id/labs/"]')).toHaveCount(2);

  await page.goto("/en/");
  await expect(page.locator('header nav a[href="/en/labs/"]')).toHaveCount(2);
});

test("mobile laboratory directory has no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  for (const route of ["/id/labs/", "/en/labs/"]) {
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(hasHorizontalOverflow).toBe(false);
  }
});
