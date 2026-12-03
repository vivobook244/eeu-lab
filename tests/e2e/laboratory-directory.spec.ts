import { expect, test } from "@playwright/test";

test("Indonesian laboratory directory shows the empty state", async ({ page }) => {
  await page.goto("/id/labs/");

  await expect(page).toHaveTitle("Laboratorium Fisika — EEU LAB");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Laboratorium fisika");
  await expect(page.getByText("Laboratorium pertama sedang disiapkan")).toBeVisible();
  await expect(page.getByText("Laboratorium Mekanika", { exact: true })).toHaveCount(0);
  await expect(page.locator(".laboratory-empty-action")).toHaveAttribute("href", "/id/#principles");
});

test("English laboratory directory shows the empty state", async ({ page }) => {
  await page.goto("/en/labs/");

  await expect(page).toHaveTitle("Physics Laboratories — EEU LAB");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Physics laboratories");
  await expect(page.getByText("The first laboratory is being prepared")).toBeVisible();
  await expect(page.getByText("Mechanics Lab", { exact: true })).toHaveCount(0);
  await expect(page.locator(".laboratory-empty-action")).toHaveAttribute("href", "/en/#principles");
});

test("laboratory directory is available from localized navigation", async ({ page }) => {
  await page.goto("/id/");
  const idNavigation = page.getByRole("navigation", { name: "Navigasi utama" });
  const idLaboratoriesLink = idNavigation.getByRole("link", {
    name: "Laboratorium",
    exact: true,
  });
  await expect(idLaboratoriesLink).toHaveAttribute("href", "/id/labs/");

  await page.goto("/en/");
  const enNavigation = page.getByRole("navigation", { name: "Primary navigation" });
  const enLaboratoriesLink = enNavigation.getByRole("link", {
    name: "Laboratories",
    exact: true,
  });
  await expect(enLaboratoriesLink).toHaveAttribute("href", "/en/labs/");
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
