import { expect, test } from "@playwright/test";

test("root URL redirects to the default Indonesian locale", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveURL(/\/id\/$/);
});

test("Indonesian homepage renders its learning-led content and language navigation", async ({
  page,
}) => {
  await page.goto("/id/");

  await expect(page).toHaveTitle("EEU LAB — Laboratorium Fisika Interaktif");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Jangan hanya menghafal fisika. Jelajahi cara kerjanya.",
  );
  await expect(
    page.getByRole("heading", { name: "Dari rasa ingin tahu menuju pemahaman" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Lebih dari sekadar melihat animasi" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Memahami gerak lurus" })).toBeVisible();
  await expect(page.getByText("SEDANG DIKEMBANGKAN")).toBeVisible();
  await expect(page.getByRole("link", { name: "Ganti bahasa ke English" })).toHaveAttribute(
    "href",
    "/en/",
  );
});

test("English homepage renders its learning-led content and language navigation", async ({
  page,
}) => {
  await page.goto("/en/");

  await expect(page).toHaveTitle("EEU LAB — Interactive Physics Laboratory");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Don't just memorize physics. Explore how it works.",
  );
  await expect(
    page.getByRole("heading", { name: "From curiosity to understanding" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "More than watching an animation" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Understanding linear motion" })).toBeVisible();
  await expect(page.getByText("IN DEVELOPMENT")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Switch language to Bahasa Indonesia" }),
  ).toHaveAttribute("href", "/id/");
});

test("homepage calls to action navigate to real sections", async ({ page }) => {
  await page.goto("/id/");

  await page.getByRole("link", { name: "Mulai dari cara belajar" }).click();
  await expect(page).toHaveURL(/#principles$/);
  await expect(page.locator("#principles")).toBeVisible();

  await page.getByRole("link", { name: "Lihat laboratorium pertama" }).click();
  await expect(page).toHaveURL(/#first-lab$/);
  await expect(page.locator("#first-lab")).toBeVisible();
});

test("homepage explains planned capabilities without presenting them as live controls", async ({
  page,
}) => {
  await page.goto("/en/");

  const capabilities = page.locator("#capabilities");
  await expect(capabilities.getByRole("article")).toHaveCount(3);
  await expect(capabilities.getByText("Variables and initial conditions")).toBeVisible();
  await expect(page.locator("#first-lab")).toContainText("IN DEVELOPMENT");
  await expect(page.getByRole("button")).toHaveCount(0);
});

test("language switcher navigates between localized homepages", async ({ page }) => {
  await page.goto("/id/");
  await page.getByRole("link", { name: "Ganti bahasa ke English" }).click();
  await expect(page).toHaveURL(/\/en\/$/);
  await page.getByRole("link", { name: "Switch language to Bahasa Indonesia" }).click();
  await expect(page).toHaveURL(/\/id\/$/);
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

  await menu.locator("summary").click();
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
  await expect(navigation.getByRole("link", { name: "Home" })).toHaveAttribute(
    "href",
    "/en/",
  );
  await expect(navigation.getByRole("link", { name: "Learning approach" })).toHaveAttribute(
    "href",
    "/en/#principles",
  );
  await expect(navigation.getByRole("link", { name: "Laboratories" })).toHaveAttribute(
    "href",
    "/en/labs/",
  );
});

test("shared footer provides localized section and top links", async ({ page }) => {
  await page.goto("/id/");

  const footer = page.locator("footer");
  await expect(footer.getByRole("link", { name: "Cara belajar" })).toHaveAttribute(
    "href",
    "/id/#principles",
  );
  await expect(footer.getByRole("link", { name: "Laboratorium" })).toHaveAttribute(
    "href",
    "/id/labs/",
  );
  await expect(footer.getByRole("link", { name: "Kembali ke atas" })).toHaveAttribute(
    "href",
    "/id/#top",
  );
});

test("Indonesian laboratory directory shows the honest empty state and excludes drafts", async ({
  page,
}) => {
  await page.goto("/id/labs/");

  await expect(page).toHaveTitle("Laboratorium Fisika — EEU LAB");
  await expect(
    page.getByRole("heading", { level: 1, name: "Laboratorium fisika" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Laboratorium pertama sedang disiapkan" }),
  ).toBeVisible();
  await expect(page.getByText("Laboratorium Mekanika", { exact: true })).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Pelajari cara belajar EEU LAB" }),
  ).toHaveAttribute(
    "href",
    "/id/#principles",
  );
  const navigation = page.getByRole("navigation", { name: "Navigasi utama" });
  await expect(navigation.getByRole("link", { name: "Laboratorium" })).toHaveAttribute(
    "aria-current",
    "page",
  );
});

test("English laboratory directory shows localized empty state and excludes drafts", async ({
  page,
}) => {
  await page.goto("/en/labs/");

  await expect(page).toHaveTitle("Physics Laboratories — EEU LAB");
  await expect(
    page.getByRole("heading", { level: 1, name: "Physics laboratories" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "The first laboratory is being prepared" }),
  ).toBeVisible();
  await expect(page.getByText("Mechanics Lab", { exact: true })).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Explore the EEU LAB learning approach" }),
  ).toHaveAttribute(
    "href",
    "/en/#principles",
  );
});

test("mobile laboratory directory is readable without horizontal overflow", async ({ page }) => {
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
