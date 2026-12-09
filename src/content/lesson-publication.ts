export type LessonPublicationInput = {
  status: "draft" | "published";
  scientificReview: {
    status: "not-reviewed" | "in-review" | "approved";
    reviewer?: string | undefined;
    reviewedAt?: Date | undefined;
  };
  scientificReferences: readonly unknown[];
};

export type LessonPublicationIssue = {
  path: "scientificReview.status" | "scientificReview" | "scientificReferences";
  message: string;
};

export function getLessonPublicationIssues(
  lesson: LessonPublicationInput,
): LessonPublicationIssue[] {
  if (lesson.status !== "published") return [];

  const issues: LessonPublicationIssue[] = [];

  if (lesson.scientificReview.status !== "approved") {
    issues.push({
      path: "scientificReview.status",
      message: "Published lessons require approved scientific review.",
    });
  }

  if (!lesson.scientificReview.reviewer || !lesson.scientificReview.reviewedAt) {
    issues.push({
      path: "scientificReview",
      message: "Published lessons require a named reviewer and review date.",
    });
  }

  if (lesson.scientificReferences.length === 0) {
    issues.push({
      path: "scientificReferences",
      message: "Published lessons require at least one scientific reference.",
    });
  }

  return issues;
}
