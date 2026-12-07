import { defineCollection, z } from "astro:content";
import { glob, file } from "astro/loaders";

const link = z.object({ label: z.string(), url: z.string() });

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.number(),
      summary: z.string(),
      highlights: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      stack: z.array(z.string()).default([]),
      links: z.array(link).default([]),
      cover: image().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      order: z.number().optional(),
    }),
});

const experience = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/experience" }),
  schema: z.object({
    company: z.string(),
    title: z.string(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(), // leave out for "Present"
  }),
});

const profile = defineCollection({
  loader: file("./src/data/profile.yaml"),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    tagline: z.string(),
    location: z.string().default(""),
    email: z.string().email(),
    resumeUrl: z.string().default(""),
    links: z.array(link).default([]),
    about: z.array(z.string()).default([]),
    skills: z.array(z.string()).default([]),
    // Business details for Meta Business verification. Must match the Udyam certificate exactly.
    business: z
      .object({
        name: z.string(),
        type: z.string().default(""),
        proprietor: z.string().default(""),
        udyam: z.string().default(""),
        address: z.string().default(""),
        phone: z.string().default(""),
        email: z.string().default(""),
        metaVerification: z.string().default(""),
      })
      .optional(),
  }),
});

export const collections = { projects, experience, profile };
