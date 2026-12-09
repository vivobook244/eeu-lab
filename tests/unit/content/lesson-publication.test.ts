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
