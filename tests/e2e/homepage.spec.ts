import { expect, test } from "@playwright/test";

test("root URL redirects to the default Indonesian locale", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveURL(/\/id\/$/);
});

test("Indonesian homepage renders localized content and language navigation", async ({ page }) => {
  await page.goto("/id/");

  await expect(page).toHaveTitle("EEU LAB — Laboratorium Fisika Interaktif");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("EEU LAB");
  await expect(
    page.getByText("Pelajari fisika dengan mengeksplorasi konsep", { exact: false }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Jelajahi konsep" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Ganti bahasa ke English" })).toHaveAttribute(
    "href",
    "/en/",
  );
});

test("English homepage renders localized content and language navigation", async ({ page }) => {
  await page.goto("/en/");

  await expect(page).toHaveTitle("EEU LAB — Interactive Physics Laboratory");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("EEU LAB");
  await expect(
    page.getByText("Learn physics by exploring concepts", { exact: false }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Explore concepts" })).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Switch language to Bahasa Indonesia" }),
  ).toHaveAttribute("href", "/id/");
});

test("language switcher navigates between localized homepages", async ({ page }) => {
  await page.goto("/id/");
  await page.getByRole("link", { name: "Ganti bahasa ke English" }).click();
  await expect(page).toHaveURL(/\/en\/$/);
  await page.getByRole("link", { name: "Switch language to Bahasa Indonesia" }).click();
  await expect(page).toHaveURL(/\/id\/$/);
});

test("Indonesian React interaction responds to user input", async ({ page }) => {
  await page.goto("/id/");

  const interactionStatus = page.locator('[aria-live="polite"]');
  const interactionButton = page.getByRole("button", { name: "Uji interaksi React" });

  await expect(interactionStatus).toContainText("Interaksi berhasil: 0");
  await interactionButton.click();
  await expect(interactionStatus).toContainText("Interaksi berhasil: 1");
});

test("English React interaction responds to user input", async ({ page }) => {
  await page.goto("/en/");

  const interactionStatus = page.locator('[aria-live="polite"]');
  const interactionButton = page.getByRole("button", { name: "Test React interaction" });

  await expect(interactionStatus).toContainText("Interactions completed: 0");
  await interactionButton.click();
  await expect(interactionStatus).toContainText("Interactions completed: 1");
});

test("localized homepages fit the configured viewport without horizontal overflow", async ({
  page,
}) => {
  for (const route of ["/id/", "/en/"]) {
    await page.goto(route);

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );

    expect(hasHorizontalOverflow).toBe(false);
  }
});
