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

test("localized homepages expose canonical, hreflang, and social metadata", async ({ page }) => {
  const expected = [
    {
      route: "/id/",
      canonical: "https://eeu-lab.vercel.app/id/",
      locale: "id_ID",
      title: "EEU LAB — Laboratorium Fisika Interaktif",
    },
    {
      route: "/en/",
      canonical: "https://eeu-lab.vercel.app/en/",
      locale: "en_US",
      title: "EEU LAB — Interactive Physics Laboratory",
    },
  ];

  for (const item of expected) {
    await page.goto(item.route);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", item.canonical);
    await expect(page.locator('link[rel="alternate"][hreflang="id"]')).toHaveAttribute(
      "href",
      "https://eeu-lab.vercel.app/id/",
    );
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute(
      "href",
      "https://eeu-lab.vercel.app/en/",
    );
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
      "href",
      "https://eeu-lab.vercel.app/id/",
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      item.canonical,
    );
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
      "content",
      item.locale,
    );
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", item.title);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "index, follow");
  }
});

test("sitemap lists only the two published localized homepages", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toMatch(/(?:application|text)\/xml/);

  const sitemap = await response.text();
  expect(sitemap).toContain("<loc>https://eeu-lab.vercel.app/id/</loc>");
  expect(sitemap).toContain("<loc>https://eeu-lab.vercel.app/en/</loc>");
  expect(sitemap).toContain('hreflang="x-default"');
  expect(sitemap).not.toContain("draft");
  expect(sitemap).not.toContain("https://eeu-lab.vercel.app/</loc>");
});

test("robots.txt allows public crawling and advertises the sitemap", async ({ request }) => {
  const response = await request.get("/robots.txt");
  expect(response.ok()).toBe(true);
  const robots = await response.text();

  expect(robots).toContain("User-agent: *");
  expect(robots).toContain("Allow: /");
  expect(robots).toContain("Sitemap: https://eeu-lab.vercel.app/sitemap.xml");
});

test("unknown Indonesian routes return the custom 404 page", async ({ page }) => {
  const response = await page.goto("/id/labs/this-laboratory-does-not-exist/");

  expect(response?.status()).toBe(404);
  await expect(page).toHaveTitle("404 — Halaman tidak ditemukan | EEU LAB");
  await expect(page.getByRole("heading", { name: "Halaman tidak ditemukan" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Kembali ke beranda" })).toHaveAttribute(
    "href",
    "/id/",
  );
});

test("unknown English routes return the bilingual custom 404 page", async ({ page }) => {
  const response = await page.goto("/en/physics/mechanics/this-topic-does-not-exist/");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Back to homepage" })).toHaveAttribute(
    "href",
    "/en/",
  );
});

test("the custom 404 page is excluded from search indexing", async ({ page }) => {
  await page.goto("/id/this-route-does-not-exist/");

  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, follow");
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(0);
});


test("mobile navigation disclosure opens and exposes localized destinations", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/id/");

  const menu = page.locator("header details");
  await expect(menu).not.toHaveAttribute("open", "");

  await page.getByRole("button", { name: "Buka menu navigasi" }).click();
  await expect(page.getByRole("navigation", { name: "Navigasi mobile" })).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "Navigasi mobile" }).getByRole("link", {
      name: "Cara belajar",
    }),
  ).toHaveAttribute("href", "/id/#principles");
});

test("desktop navigation exposes the real homepage sections", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/en/");

  const navigation = page.getByRole("navigation", { name: "Primary navigation" });
  await expect(navigation).toBeVisible();
  await expect(navigation.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/en/");
  await expect(navigation.getByRole("link", { name: "Learning approach" })).toHaveAttribute(
    "href",
    "/en/#principles",
  );
});

test("shared footer provides localized section and top links", async ({ page }) => {
  await page.goto("/id/");

  const footer = page.locator("footer");
  await expect(footer.getByRole("link", { name: "Cara belajar" })).toHaveAttribute(
    "href",
    "/id/#principles",
  );
  await expect(footer.getByRole("link", { name: "Kembali ke atas" })).toHaveAttribute(
    "href",
    "/id/#top",
  );
});
