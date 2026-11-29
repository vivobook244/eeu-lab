import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const localeSchema = z.enum(["id", "en"]);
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

const labs = defineCollection({
  loader: glob({
    base: "./src/content/labs",
    pattern: "**/*.md",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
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
  loader: glob({
    base: "./src/content/topics",
    pattern: "**/*.md",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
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

const articles = defineCollection({
  loader: glob({
    base: "./src/content/articles",
    pattern: "**/*.md",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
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

export const collections = { labs, topics, articles };
