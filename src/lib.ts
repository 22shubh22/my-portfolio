import { getCollection, getEntry, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;

export async function getProfile() {
  const entry = await getEntry("profile", "me");
  if (!entry) throw new Error('src/data/profile.yaml must have a top-level "me:" key');
  return entry.data;
}

/** Published projects: featured first, then `order`, then newest year. */
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection("projects", (p) => !p.data.draft);
  return all.sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      (a.data.order ?? Infinity) - (b.data.order ?? Infinity) ||
      b.data.year - a.data.year,
  );
}

export async function getExperience() {
  const all = await getCollection("experience");
  return all.sort((a, b) => b.data.start.getTime() - a.data.start.getTime());
}

export const isExternal = (url: string) => /^https?:/.test(url);
export const withBase = (path: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, "")}${path}`;
