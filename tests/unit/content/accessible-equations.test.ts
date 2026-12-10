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

describe("accessible lesson equations", () => {
  it.each(["id", "en"] as const)(
    "gives every %s MathML expression an accessible name",
    async (locale) => {
      const content = await readLesson(locale);
      const mathTags = content.match(/<math\b[^>]*>/g) ?? [];
      const allHaveNames = mathTags.every((tag) =>
        tag.includes("aria-label="),
      );

      expect(mathTags.length).toBeGreaterThan(0);
      expect(allHaveNames).toBe(true);
    },
  );

  it.each(["id", "en"] as const)(
    "uses structured MathML and keyboard-scrollable display regions in %s",
    async (locale) => {
      const content = await readLesson(locale);
      const displayMath = [
        ...content.matchAll(
          /<math\b[^>]*display="block"[^>]*>([\s\\S]*?)<\/math>/g,
        ),
      ].map((match) => match[1] ?? "");
      const wrappers =
        content.match(/<div class="lesson-equation"[^>]*>/g) ?? [];
      const allStructured = displayMath.every((markup) =>
        /<(mi|mn|mo|msub|msup|mfrac)\b/.test(markup),
      );
      const allKeyboardScrollable = wrappers.every(
        (wrapper) =>
          wrapper.includes('tabindex="0"') &&
          wrapper.includes('role="region"') &&
          wrapper.includes("aria-label="),
      );

      expect(displayMath.length).toBeGreaterThan(0);
      expect(displayMath.length).toBe(wrappers.length);
      expect(allStructured).toBe(true);
      expect(allKeyboardScrollable).toBe(true);
    },
  );

  it("uses Indonesian accessible names in the Indonesian lesson", async () => {
    const content = await readLesson("id");
    const labels = [...content.matchAll(/aria-label="([^"]+)"/g)].map(
      (match) => match[1] ?? "",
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
