import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";

const lessonPaths = {
  id: new URL("../../../src/content/lessons/id/glb-posisi-kecepatan-konstan.md", import.meta.url),
  en: new URL(
    "../../../src/content/lessons/en/uniform-linear-motion-position-constant-velocity.md",
    import.meta.url,
  ),
};

const displayMathPattern = /<math\b[^>]*display="block"[^>]*>([\s\S]*?)<\/math>/g;
const wrapperPattern = /<div class="lesson-equation"[^>]*>/g;
const semanticPattern = /<(mi|mn|mo|msub|msup|mfrac)\b/;

async function verifyAccessibleMarkup(locale: keyof typeof lessonPaths) {
  const content = await readFile(lessonPaths[locale], "utf8");
  const mathTags = content.match(/<math\b[^>]*>/g) ?? [];
  const displayMath = [...content.matchAll(displayMathPattern)];
  const wrappers = content.match(wrapperPattern) ?? [];

  expect(mathTags.length).toBeGreaterThan(0);
  mathTags.forEach((tag) => {
    expect(tag).toMatch(/aria-label="[^"]+"/);
  });

  expect(displayMath).toHaveLength(wrappers.length);
  displayMath.forEach((match) => {
    expect(match[1] ?? "").toMatch(semanticPattern);
  });

  wrappers.forEach((wrapper) => {
    expect(wrapper).toContain('tabindex="0"');
    expect(wrapper).toContain('role="region"');
    expect(wrapper).toContain("aria-label=");
  });
}

describe("accessible lesson equations", () => {
  it("provides accessible MathML in the Indonesian lesson", async () => {
    await verifyAccessibleMarkup("id");
  });

  it("provides accessible MathML in the English lesson", async () => {
    await verifyAccessibleMarkup("en");
  });

  it("uses Indonesian accessible names in the Indonesian lesson", async () => {
    const content = await readFile(lessonPaths.id, "utf8");
    const labels = [...content.matchAll(/aria-label="([^"]+)"/g)].map(
      (match) => match[1] ?? "",
    );
    const englishLabels = [
      "Equation display. Scroll horizontally if needed.",
      "displacement equals final position minus initial position",
      "time",
      "velocity",
    ];

    englishLabels.forEach((label) => {
      expect(labels).not.toContain(label);
    });
    expect(labels).toContain("perpindahan sama dengan posisi akhir dikurangi posisi awal");
  });
});
