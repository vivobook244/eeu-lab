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

async function readLesson(locale: keyof typeof lessonPaths) {
  return readFile(lessonPaths[locale], "utf8");
}

// prettier-ignore
describe("accessible lesson equations", () => {
  it.each(["id", "en"] as const)(
    "gives every %s MathML expression an accessible name",
    async (locale) => {
      const content = await readLesson(locale);
      const mathElements = content.match(/<math\b[^>]*>/g) ?? [];

      expect(mathElements.length).toBeGreaterThan(0);
      expect(
        mathElements.every((element) => /aria-label="[^"]+"/.test(element)),
      ).toBe(true);
    },
  );

  it.each(["id", "en"] as const)(
    "wraps every %s display equation in a keyboard-scrollable region",
    async (locale) => {
      const content = await readLesson(locale);
      const displayMath = [
        ...content.matchAll(
          /<math\b[^>]*display="block"[^>]*>([\s\S]*?)<\/math>/g,
        ),
      ].map(([, markup]) => markup ?? "");
      const wrappers =
        content.match(/<div class="lesson-equation"[^>]*>/g) ?? [];

      expect(displayMath.length).toBeGreaterThan(0);
      expect(displayMath).toHaveLength(wrappers.length);
      expect(
        displayMath.every((markup) =>
          /<(mi|mn|mo|msub|msup|mfrac)\b/.test(markup),
        ),
      ).toBe(true);
      expect(
        wrappers.every(
          (wrapper) =>
            /tabindex="0"/.test(wrapper) &&
            /role="region"/.test(wrapper) &&
            /aria-label="[^"]+"/.test(wrapper),
        ),
      ).toBe(true);
    },
  );

  it("uses Indonesian accessible names in the Indonesian lesson", async () => {
    const content = await readLesson("id");
    const labels = [...content.matchAll(/aria-label="([^"]+)"/g)].map(
      ([, label]) => label,
    );

    expect(labels).not.toContain(
      "Equation display. Scroll horizontally if needed.",
    );
    expect(labels).not.toContain(
      "displacement equals final position minus initial position",
    );
    expect(labels).not.toContain("time");
    expect(labels).not.toContain("velocity");
    expect(labels).toContain(
      "perpindahan sama dengan posisi akhir dikurangi posisi awal",
    );
  });
});
