import { expect, test } from "@playwright/test";

const routes = [
  { path: "/id/", status: 200, landmarks: 3 },
  { path: "/en/", status: 200, landmarks: 3 },
  { path: "/id/labs/", status: 200, landmarks: 3 },
  { path: "/en/labs/", status: 200, landmarks: 3 },
  { path: "/id/this-route-does-not-exist/", status: 404, landmarks: 1 },
  { path: "/en/this-route-does-not-exist/", status: 404, landmarks: 1 },
] as const;

const viewportWidths = [320, 360, 390, 420, 640, 768, 1024, 1440] as const;

test("localized public pages remain within the viewport across responsive widths", async ({
  page,
}) => {
  for (const width of viewportWidths) {
    await page.setViewportSize({ width, height: 900 });

    for (const route of routes) {
      const response = await page.goto(route.path);
      expect(response?.status(), `${route.path} at ${width}px`).toBe(route.status);

      const layout = await page.evaluate(() => {
        const regions = Array.from(
          document.querySelectorAll("#top > header, #top > main, #top > footer, body > main"),
        ).map((element) => {
          const rect = element.getBoundingClientRect();
          return { left: rect.left, right: rect.right };
        });

        return {
          viewportWidth: document.documentElement.clientWidth,
          documentWidth: document.documentElement.scrollWidth,
          regions,
        };
      });

      expect(layout.documentWidth, `${route.path} overflows at ${width}px`).toBeLessThanOrEqual(
        layout.viewportWidth,
      );
      expect(
        layout.regions.length,
        `${route.path} has an unexpected top-level landmark count`,
      ).toBe(route.landmarks);

      for (const region of layout.regions) {
        expect(
          region.left,
          `${route.path} has a landmark outside the left edge`,
        ).toBeGreaterThanOrEqual(-1);
        expect(
          region.right,
          `${route.path} has a landmark outside the right edge`,
        ).toBeLessThanOrEqual(layout.viewportWidth + 1);
      }

      if (route.status === 200) {
        const desktopNavigation = page.locator("header > div > nav");
        const mobileMenu = page.locator("header details");

        if (width < 640) {
          await expect(desktopNavigation).toBeHidden();
          await expect(mobileMenu).toBeVisible();
        } else {
          await expect(desktopNavigation).toBeVisible();
          await expect(mobileMenu).toBeHidden();
        }
      }
    }
  }
});
