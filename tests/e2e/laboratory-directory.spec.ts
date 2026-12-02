import { expect, test } from "@playwright/test";

test("Indonesian laboratory directory excludes draft records", async ({ page }) => {
  await page.goto("/id/labs/");

  await expect(page).toHaveTitle("Laboratorium Fisika — EEU LAB");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Laboratorium fisika");
  await expect(
    page.getByRole("heading", { name: "Laboratorium pertama sedang disiapkan" }),
  ).toBeVisible();
  await expect(page.getByText("Laboratorium Mekanika", { exact: true })).toHaveCount(0);
  await expect(
    page.locator("section[aria-labelledby='laboratory-empty-title'] a"),
  ).toHaveAttribute("href", "/id/#principles");

  const navigation = page.getByRole("navigation", { name: "Navigasi utama" });
  await expect(navigation.getByRole("link", { name: "Laboratorium" })).toHaveAttribute(
    "href",
    "/id/labs/",
  );
  await expect(navigation.locator('a[aria-current="page"]')).toHaveText("Laboratorium");
});

test("English laboratory directory excludes draft records", async ({ page }) => {
  await page.goto("/en/labs/");

  await expect(page).toHaveTitle("Physics Laboratories — EEU LAB");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Physics laboratories");
  await expect(
    page.getByRole("heading", { name: "The first laboratory is being prepared" }),
  ).toBeVisible();
  await expect(page.getByText("Mechanics Lab", { exact: true })).toHaveCount(0);
  await expect(
    page.locator("section[aria-labelledby='laboratory-empty-title'] a"),
  ).toHaveAttribute("href", "/en/#principles");

  const navigation = page.getByRole("navigation", { name: "Primary navigation" });
  await expect(navigation.getByRole("link", { name: "Laboratories" })).toHaveAttribute(
    "href",
    "/en/labs/",
  );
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
