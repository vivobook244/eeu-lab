import { expect, test } from "@playwright/test";

test("Indonesian GLB preview runs, pauses, and resets the simulation", async ({ page }) => {
  await page.goto("/id/labs/gerak-lurus/");

  await expect(page).toHaveTitle("Pratinjau Laboratorium Gerak Lurus — EEU LAB");
  const title = page.getByRole("heading", { level: 1, name: "Eksperimen Gerak Lurus" });
  await expect(title).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, follow");
  await expect(page.getByTestId("simulation-status")).toHaveText("Siap");
  await expect(page.getByLabel("Kecepatan awal (m/s)")).toHaveValue("2");
  await expect(page.getByRole("checkbox", { name: "Aktifkan batas jarak" })).not.toBeChecked();
  await page.getByLabel("Kecepatan awal (m/s)").fill("4");
  await page.getByRole("button", { name: "Terapkan parameter" }).click();
  await expect(page.getByTestId("simulation-velocity")).toHaveAttribute("data-value", "4");
  await expect(page.getByTestId("simulation-time")).toHaveAttribute("data-value", "0");
  await expect(page.getByTestId("simulation-object")).toBeVisible();

  await page.getByTestId("simulation-start").click();
  const time = page.getByTestId("simulation-time");
  await expect.poll(async () => Number(await time.getAttribute("data-value"))).toBeGreaterThan(0);
  const position = page.getByTestId("simulation-position");
  const readPosition = async () => Number(await position.getAttribute("data-value"));
  await expect.poll(readPosition).toBeGreaterThan(0);

  await page.getByTestId("simulation-pause").click();
  await expect(page.getByTestId("simulation-status")).toHaveText("Dijeda");
  const pausedTime = await time.getAttribute("data-value");
  await page.waitForTimeout(150);
  await expect(time).toHaveAttribute("data-value", pausedTime ?? "0");

  await page.getByTestId("simulation-reset").click();
  await expect(page.getByTestId("simulation-status")).toHaveText("Siap");
  await expect(time).toHaveAttribute("data-value", "0");
});

test("optional travel-distance limit stops the run and reset restores the experiment", async ({
  page,
}) => {
  await page.goto("/id/labs/gerak-lurus/");

  await page.getByRole("checkbox", { name: "Aktifkan batas jarak" }).check();
  const distanceInput = page.getByLabel("Jarak tempuh maksimum (m)");
  await expect(distanceInput).toHaveValue("10");
  await distanceInput.fill("1");
  await page.getByRole("button", { name: "Terapkan parameter" }).click();

  await page.getByTestId("simulation-start").click();
  await expect(page.getByTestId("simulation-status")).toHaveText("Batas jarak tercapai");
  await expect(page.getByTestId("simulation-position")).toHaveAttribute("data-value", "1");
  const completedTime = await page.getByTestId("simulation-time").getAttribute("data-value");
  await page.waitForTimeout(150);
  await expect(page.getByTestId("simulation-time")).toHaveAttribute(
    "data-value",
    completedTime ?? "0",
  );

  await page.getByTestId("simulation-reset").click();
  await expect(page.getByTestId("simulation-status")).toHaveText("Siap");
  await expect(page.getByTestId("simulation-time")).toHaveAttribute("data-value", "0");
});
test("GLBB mode exposes acceleration and applies signed initial conditions", async ({ page }) => {
  await page.goto("/id/labs/gerak-lurus/");

  await page.getByTestId("model-glbb").click();
  const accelerationInput = page.locator('input[name="accelerationMPerS2"]');
  await expect(accelerationInput).toHaveValue("1");
  await page.getByLabel("Kecepatan awal (m/s)").fill("-2");
  await accelerationInput.fill("-1.5");
  await page.getByRole("button", { name: "Terapkan parameter" }).click();

  await expect(page.getByTestId("simulation-velocity")).toHaveAttribute("data-value", "-2");
  await expect(page.getByTestId("simulation-acceleration")).toHaveAttribute("data-value", "-1.5");
  await expect(page.getByTestId("simulation-status")).toHaveText("Siap");
});

test("English preview exposes localized controls and the GLBB model", async ({ page }) => {
  await page.goto("/en/labs/linear-motion/");

  await expect(page).toHaveTitle("Linear Motion Laboratory Preview — EEU LAB");
  const title = page.getByRole("heading", { level: 1, name: "Linear Motion Experiment" });
  await expect(title).toBeVisible();
  await expect(page.getByRole("button", { name: "Start simulation" })).toBeVisible();
  await expect(page.getByTestId("kinematics-concept-panel")).toContainText("FORMULAS AND CONCEPTS");
  await page.getByTestId("model-glbb").click();
  await expect(page.locator('input[name="accelerationMPerS2"]')).toHaveValue("1");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, follow");
});

test("concept panel switches between the GLB and GLBB equations", async ({ page }) => {
  await page.goto("/id/labs/gerak-lurus/");

  const concepts = page.getByTestId("kinematics-concept-panel");
  await expect(concepts).toContainText("x(t) = x₀ + v × t");
  await expect(concepts).toContainText("a(t) = 0");

  await page.getByTestId("model-glbb").click();
  await expect(concepts).toContainText("x(t) = x₀ + v₀ × t + ½ × a × t²");
  await expect(concepts).toContainText("v(t) = v₀ + a × t");
  await expect(concepts).toContainText("Percepatan negatif tidak selalu berarti benda melambat.");
});

test("guided scenarios load model presets and allow learner-owned observation checks", async ({
  page,
}) => {
  await page.goto("/id/labs/gerak-lurus/");

  const guided = page.getByTestId("guided-experiment-panel");
  await expect(guided).toContainText("Kecepatan tetap ke arah positif");
  await expect(guided).not.toContainText("Percepatan positif dari keadaan diam");

  await guided.getByTestId("load-guided-scenario-glb-negative-velocity").click();
  await expect(page.locator('input[name="initialPositionM"]')).toHaveValue("5");
  await expect(page.locator('input[name="initialVelocityMPerS"]')).toHaveValue("-2");
  await expect(page.getByTestId("simulation-velocity")).toHaveAttribute("data-value", "-2");
  await expect(page.getByTestId("simulation-time")).toHaveAttribute("data-value", "0");
  await expect(page.getByTestId("measurement-step")).toHaveAttribute("data-value", "0");

  const completed = guided.getByTestId("complete-guided-scenario-glb-negative-velocity");
  await expect(completed).toBeEnabled();
  await completed.check();
  await expect(completed).toBeChecked();
  await guided.getByTestId("load-guided-scenario-glb-negative-velocity").click();
  await expect(completed).not.toBeChecked();

  await page.getByTestId("model-glbb").click();
  await guided.getByTestId("load-guided-scenario-glbb-slow-reverse").click();
  await expect(guided).toContainText("Melambat lalu berbalik arah");
  await expect(page.locator('input[name="initialVelocityMPerS"]')).toHaveValue("4");
  await expect(page.locator('input[name="accelerationMPerS2"]')).toHaveValue("-1");
  await expect(page.getByTestId("simulation-velocity")).toHaveAttribute("data-value", "4");
  await expect(page.getByTestId("simulation-acceleration")).toHaveAttribute("data-value", "-1");
  await expect(page.getByTestId("simulation-time")).toHaveAttribute("data-value", "0");
  await expect(page.getByTestId("measurement-step")).toHaveAttribute("data-value", "0");
});

test("English guided challenge controls are keyboard accessible", async ({ page }) => {
  await page.goto("/en/labs/linear-motion/");

  const guided = page.getByTestId("guided-experiment-panel");
  const loadButton = guided.getByTestId("load-guided-scenario-glb-constant-positive");
  await expect(loadButton).toHaveAccessibleName("Use this setup");
  await loadButton.focus();
  await expect(loadButton).toBeFocused();
  await page.keyboard.press("Enter");

  await expect(page.locator('input[name="initialVelocityMPerS"]')).toHaveValue("2");
  const completed = guided.getByTestId("complete-guided-scenario-glb-constant-positive");
  await expect(completed).toHaveAccessibleName("I have observed the result");
  await completed.focus();
  await page.keyboard.press("Space");
  await expect(completed).toBeChecked();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, follow");
});

test("mobile experiment preview has no horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/id/labs/gerak-lurus/");
  await expect(page.getByTestId("simulation-viewport")).toBeVisible();

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(hasHorizontalOverflow).toBe(false);
});

test("records fixed-step measurements and syncs graph selection", async ({ page }) => {
  await page.goto("/id/labs/gerak-lurus/");

  const chart = page.getByTestId("kinematics-chart");
  const step = page.getByTestId("measurement-step");
  const simulationTime = page.getByTestId("simulation-time");
  const measurementTime = page.getByTestId("measurement-time");
  const readSimulationTime = () => simulationTime.getAttribute("data-value").then(Number);
  const readMeasurementStep = () => step.getAttribute("data-value").then(Number);
  const readMeasurementTime = () => measurementTime.getAttribute("data-value").then(Number);

  await expect(chart).toBeVisible();
  await expect(step).toHaveAttribute("data-value", "0");
  await page.getByTestId("simulation-start").click();
  await expect.poll(readSimulationTime).toBeGreaterThan(0.2);
  await page.getByTestId("simulation-pause").click();
  await expect(page.getByTestId("simulation-status")).toHaveText("Dijeda");
  await expect.poll(readMeasurementStep).toBeGreaterThan(0);

  const currentTime = await readSimulationTime();
  await expect.poll(readMeasurementTime).toBe(currentTime);
  await expect(chart.locator('[data-quantity="position"]')).toBeVisible();
  await expect(chart.locator('[data-quantity="velocity"]')).toBeVisible();
  await expect(chart.locator('[data-quantity="acceleration"]')).toBeVisible();

  await expect(chart).toHaveAttribute("aria-keyshortcuts", "ArrowLeft ArrowRight Home End Escape");
  await expect(chart).toHaveAttribute("aria-describedby", /.+/);
  await expect(chart).toHaveClass(/focus-visible:ring-2/);
  await chart.focus();
  await expect(chart).toBeFocused();
  await page.keyboard.press("Home");
  await expect(step).toHaveAttribute("data-value", "0");
  await expect(measurementTime).toHaveAttribute("data-value", "0");

  await page.keyboard.press("ArrowRight");
  await expect(step).toHaveAttribute("data-value", "1");
  await expect(measurementTime).not.toHaveAttribute("data-value", "0");
  await expect(chart.locator('[role="status"]')).toContainText("Posisi");

  await page.keyboard.press("End");
  await expect(measurementTime).toHaveAttribute("data-value", String(currentTime));
  await page.keyboard.press("Escape");
  await expect(measurementTime).toHaveAttribute("data-value", String(currentTime));

  await page.getByTestId("simulation-reset").click();
  await expect(step).toHaveAttribute("data-value", "0");
  await expect(page.getByTestId("measurement-position")).toHaveAttribute("data-value", "0");
});

test("localized experiment works at narrow mobile widths", async ({ page }) => {
  const routes = ["/id/labs/gerak-lurus/", "/en/labs/linear-motion/"];
  const viewports = [
    { width: 360, height: 800 },
    { width: 390, height: 844 },
  ];

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);

    for (const route of routes) {
      await page.goto(route);
      await expect(page.getByTestId("simulation-viewport")).toBeVisible();
      await expect(page.getByTestId("kinematics-chart")).toBeVisible();
      await expect(page.getByTestId("guided-experiment-panel")).toBeVisible();

      const viewportWidth = await page.evaluate(() => document.documentElement.clientWidth);
      const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);

      expect(documentWidth).toBeLessThanOrEqual(viewportWidth);
    }
  }
});

test("keyboard-only workflow configures, runs, inspects, and resets both localized experiments", async ({
  page,
}) => {
  const routes = ["/id/labs/gerak-lurus/", "/en/labs/linear-motion/"];

  for (const route of routes) {
    await page.goto(route);

    const glbButton = page.getByTestId("model-glb");
    const glbbButton = page.getByTestId("model-glbb");
    await glbButton.focus();
    await expect(glbButton).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(glbbButton).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(glbbButton).toHaveAttribute("aria-pressed", "true");

    const positionInput = page.locator('input[name="initialPositionM"]');
    const velocityInput = page.locator('input[name="initialVelocityMPerS"]');
    const accelerationInput = page.locator('input[name="accelerationMPerS2"]');
    await positionInput.focus();
    await page.keyboard.press("Tab");
    await expect(velocityInput).toBeFocused();
    await page.keyboard.press("Control+A");
    await page.keyboard.type("-2");
    await page.keyboard.press("Tab");
    await expect(accelerationInput).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByTestId("simulation-velocity")).toHaveAttribute("data-value", "-2");

    const startButton = page.getByTestId("simulation-start");
    await startButton.focus();
    await page.keyboard.press("Enter");
    const simulationTime = page.getByTestId("simulation-time");
    const readSimulationTime = () => simulationTime.getAttribute("data-value").then(Number);
    await expect.poll(readSimulationTime).toBeGreaterThan(0.1);

    const pauseButton = page.getByTestId("simulation-pause");
    await pauseButton.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByTestId("measurement-step")).not.toHaveAttribute("data-value", "0");

    const chart = page.getByTestId("kinematics-chart");
    await chart.focus();
    await page.keyboard.press("Home");
    await expect(page.getByTestId("measurement-step")).toHaveAttribute("data-value", "0");
    await page.keyboard.press("ArrowRight");
    await expect(page.getByTestId("measurement-step")).toHaveAttribute("data-value", "1");

    const resetButton = page.getByTestId("simulation-reset");
    await resetButton.focus();
    await page.keyboard.press("Enter");
    await expect(simulationTime).toHaveAttribute("data-value", "0");
    await expect(page.getByTestId("measurement-step")).toHaveAttribute("data-value", "0");
  }
});
