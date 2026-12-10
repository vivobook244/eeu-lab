import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { getLessonPublicationIssues } from "../../../src/content/lesson-publication";

const draft = {
  status: "draft" as const,
  scientificReview: { status: "not-reviewed" as const },
  scientificReferences: [],
};

const approved = {
  status: "published" as const,
  scientificReview: {
    status: "approved" as const,
    reviewer: "Physics reviewer",
    reviewedAt: new Date("2026-12-09T00:00:00.000Z"),
  },
  scientificReferences: [{ title: "University Physics" }],
};

describe("getLessonPublicationIssues", () => {
  it("allows drafts without review metadata or references", () => {
    expect(getLessonPublicationIssues(draft)).toEqual([]);
  });

  it("requires approved scientific review for published lessons", () => {
    const issues = getLessonPublicationIssues({
      ...approved,
      scientificReview: { ...approved.scientificReview, status: "in-review" },
    });

    expect(issues).toContainEqual({
      path: "scientificReview.status",
      message: "Published lessons require approved scientific review.",
    });
  });

  it("requires a named reviewer", () => {
    const issues = getLessonPublicationIssues({
      ...approved,
      scientificReview: { ...approved.scientificReview, reviewer: undefined },
    });

    expect(issues).toContainEqual({
      path: "scientificReview",
      message: "Published lessons require a named reviewer and review date.",
    });
  });

  it("requires a review date", () => {
    const issues = getLessonPublicationIssues({
      ...approved,
      scientificReview: { ...approved.scientificReview, reviewedAt: undefined },
    });

    expect(issues).toContainEqual({
      path: "scientificReview",
      message: "Published lessons require a named reviewer and review date.",
    });
  });

  it("requires at least one scientific reference", () => {
    const issues = getLessonPublicationIssues({
      ...approved,
      scientificReferences: [],
    });

    expect(issues).toContainEqual({
      path: "scientificReferences",
      message: "Published lessons require at least one scientific reference.",
    });
  });

  it("allows publication when all release requirements are satisfied", () => {
    expect(getLessonPublicationIssues(approved)).toEqual([]);
  });
});

describe("accessible lesson equations", () => {
  it("provides accessible structured MathML in both lesson drafts", async () => {
    const lessonPaths = [
      new URL("../../../src/content/lessons/id/glb-posisi-kecepatan-konstan.md", import.meta.url),
      new URL(
        "../../../src/content/lessons/en/uniform-linear-motion-position-constant-velocity.md",
        import.meta.url,
      ),
    ];

    for (const path of lessonPaths) {
      const content = await readFile(path, "utf8");
      const mathTags = content.match(/<math\b[^>]*>/g) ?? [];
      const displayMath = [
        ...content.matchAll(/<math\b[^>]*display="block"[^>]*>([\s\S]*?)<\/math>/g),
      ];
      const equationRegions = [
        ...content.matchAll(
          /<div class="lesson-equation"([^>]*)>([\s\S]*?)<\/div>/g,
        ),
      ];
      const expectedRegionLabel = path.pathname.includes("/id/")
        ? "Persamaan. Geser secara horizontal jika diperlukan."
        : "Equation display. Scroll horizontally if needed.";
      const allowedTextAnnotations = path.pathname.includes("/id/")
        ? ["kelajuan", "rata-rata", "m", "s"]
        : ["speed", "avg", "m", "s"];
      const textAnnotations = [...content.matchAll(/<mtext>([\s\S]*?)<\/mtext>/g)].map(
        (match) => match[1] ?? "",
      );

      expect(mathTags.length).toBeGreaterThan(0);
      mathTags.forEach((tag) => {
        expect(tag).toMatch(/aria-label="[^"]+"/);
      });
      expect(displayMath).toHaveLength(equationRegions.length);
      equationRegions.forEach(([, attributes, body]) => {
        expect(attributes).toContain('tabindex="0"');
        expect(attributes).toContain('role="region"');
        expect(attributes).toContain(`aria-label="${expectedRegionLabel}"`);
        expect(body ?? "").toMatch(/<math\b[^>]*display="block"[^>]*aria-label="[^"]+"/);
      });
      displayMath.forEach((match) => {
        expect(match[1] ?? "").toMatch(/<(mi|mn|mo|msub|msup|mfrac)\b/);
      });
      expect(textAnnotations.every((value) => allowedTextAnnotations.includes(value))).toBe(true);
    }
  });

  it("uses Indonesian accessible names in the Indonesian lesson", async () => {
    const path = new URL(
      "../../../src/content/lessons/id/glb-posisi-kecepatan-konstan.md",
      import.meta.url,
    );
    const content = await readFile(path, "utf8");

    expect(content).not.toContain('aria-label="time"');
    expect(content).not.toContain('aria-label="velocity"');
    expect(content).toContain(
      'aria-label="perpindahan sama dengan posisi akhir dikurangi posisi awal"',
    );
  });
});
