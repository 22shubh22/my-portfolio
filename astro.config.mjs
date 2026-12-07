// @ts-check
import { defineConfig } from "astro/config";

// Served from the custom domain shubhamgoyal.in (see public/CNAME), so no `base` path.
export default defineConfig({
  site: "https://shubhamgoyal.in",
});
