import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";

const lessonPaths = {
  id: new URL(
    "../../../src/content/lessons/id/glb-posisi-kecepatan-konstan.md",
    import.meta.url,
  ),
  en: new URL(
    "../../../src/content/lessons/en/uniform-linear-motion-position-constant-velocity.md",
    import.meta.url,
  ),
};

const mathPattern = /<math\\b[^>]*>/g;
const displayMathPattern =
  /<math\\b[^>]*display="block"[^>]*>([\\s\\S]*?)<\\/math>/g;
const wrapperPattern = /<div class="lesson-equation"[^>]*>/g;
const semanticPattern = /<(mi|mn|mo|msub|msup|mfrac)\\b/;
const accessibleNamePattern = /aria-label="[^"]+"/;

async function readLesson(locale: keyof typeof lessonPaths) {
  return readFile(lessonPaths[locale], "utf8");
}

describe("accessible lesson equations", () => {
  it.each(["id", "en"] as const)(
    "gives every %s MathML expression an accessible name",
    async (locale) => {
      const content = await readLesson(locale);
      const mathTags = content.match(mathPattern) ?? [];
      const allHaveNames = mathTags.every((tag) =>
        accessibleNamePattern.test(tag),
      );

      expect(mathTags).not.toHaveLength(0);
      expect(allHaveNames).toBe(true);
    },
  );

  it.each(["id", "en"] as const)(
    "uses structured MathML and keyboard-scrollable display regions in %s",
    async (locale) => {
      const content = await readLesson(locale);
      const matches = [...content.matchAll(displayMathPattern)];
      const formulas = matches.map((match) => match[1] ?? "");
      const wrappers = content.match(wrapperPattern) ?? [];
      const allStructured = formulas.every((formula) =>
        semanticPattern.test(formula),
      );
      const allKeyboardScrollable = wrappers.every((wrapper) => {
        return (
          wrapper.includes('tabindex="0"') &&
          wrapper.includes('role="region"') &&
          wrapper.includes("aria-label=")
        );
      });

      expect(formulas).not.toHaveLength(0);
      expect(formulas).toHaveLength(wrappers.length);
      expect(allStructured).toBe(true);
      expect(allKeyboardScrollable).toBe(true);
    },
  );

  it("uses Indonesian accessible names in the Indonesian lesson", async () => {
    const content = await readLesson("id");
    const labels = [...content.matchAll(/aria-label="([^"]+)"/g)].map(
      (match) => match[1] ?? "",
    );
    const englishLabels = [
      "Equation display. Scroll horizontally if needed.",
      "displacement equals final position minus initial position",
      "time",
      "velocity",
    ];

    for (const label of englishLabels) {
      expect(labels).not.toContain(label);
    }

    expect(labels).toContain(
      "perpindahan sama dengan posisi akhir dikurangi posisi awal",
    );
  });
});
