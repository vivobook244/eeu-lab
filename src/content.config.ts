import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { locales } from "./i18n/config";

const localeSchema = z.enum(locales);
const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const translationKeySchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const domainSchema = z.enum([
  "mechanics",
  "energy-momentum",
  "waves-optics",
  "electricity-magnetism",
  "gravity-modern-physics",
]);
const statusSchema = z.enum(["draft", "published"]);

const markdownLoader = (base: string) =>
  glob({
    base,
    pattern: "**/*.md",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  });
const labs = defineCollection({
  loader: markdownLoader("./src/content/labs"),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    locale: localeSchema,
    slug: slugSchema,
    translationKey: translationKeySchema,
    domains: z.array(domainSchema).min(1),
    order: z.number().int().nonnegative(),
    status: statusSchema,
  }),
});

const topics = defineCollection({
  loader: markdownLoader("./src/content/topics"),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    locale: localeSchema,
    slug: slugSchema,
    translationKey: translationKeySchema,
    lab: reference("labs"),
    domain: domainSchema,
    order: z.number().int().nonnegative(),
    status: statusSchema,
    learningObjectives: z.array(z.string().min(1)).min(1),
    experimentId: slugSchema.optional(),
  }),
});

const lessons = defineCollection({
  loader: markdownLoader("./src/content/lessons"),
  schema: z
    .object({
      title: z.string().min(1),
      description: z.string().min(1),
      locale: localeSchema,
      slug: slugSchema,
      translationKey: translationKeySchema,
      topic: reference("topics"),
      audience: z.enum(["smp", "sma", "smp-sma"]),
      difficulty: z.enum(["introductory", "intermediate", "advanced"]),
      order: z.number().int().nonnegative(),
      estimatedMinutes: z.number().int().positive(),
      learningObjectives: z.array(z.string().min(1)).min(1),
      prerequisites: z.array(reference("lessons")).default([]),
      relatedExperimentId: slugSchema.optional(),
      scientificReferences: z
        .array(
          z.object({
            title: z.string().min(1),
            authors: z.array(z.string().min(1)).default([]),
            publisher: z.string().min(1),
            year: z.number().int().min(1500).max(2200),
            url: z
              .string()
              .url()
              .refine((value) => value.startsWith("https://"), {
                message: "Scientific references must use HTTPS URLs.",
              }),
            accessedAt: z.coerce.date().optional(),
          }),
        )
        .default([]),
      scientificReview: z
        .object({
          status: z.enum(["not-reviewed", "in-review", "approved"]),
          reviewer: z.string().min(1).optional(),
          reviewedAt: z.coerce.date().optional(),
        })
        .default({ status: "not-reviewed" }),
      status: statusSchema,
    })
    .superRefine((lesson, context) => {
      if (lesson.status !== "published") return;

      if (lesson.scientificReview.status !== "approved") {
        context.addIssue({
          code: "custom",
          path: ["scientificReview", "status"],
          message: "Published lessons require approved scientific review.",
        });
      }

      if (!lesson.scientificReview.reviewer || !lesson.scientificReview.reviewedAt) {
        context.addIssue({
          code: "custom",
          path: ["scientificReview"],
          message: "Published lessons require a named reviewer and review date.",
        });
      }

      if (lesson.scientificReferences.length === 0) {
        context.addIssue({
          code: "custom",
          path: ["scientificReferences"],
          message: "Published lessons require at least one scientific reference.",
        });
      }
    }),
});

const articles = defineCollection({
  loader: markdownLoader("./src/content/articles"),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    locale: localeSchema,
    slug: slugSchema,
    translationKey: translationKeySchema,
    status: statusSchema,
    publishedAt: z.coerce.date().optional(),
    readingMinutes: z.number().int().positive(),
    relatedTopics: z.array(reference("topics")).default([]),
    tags: z.array(z.string().min(1)).default([]),
  }),
});

export const collections = { labs, topics, lessons, articles };
