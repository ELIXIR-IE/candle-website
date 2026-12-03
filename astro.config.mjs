// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// SITE_URL and BASE_PATH are set by the GitHub Pages workflow from
// actions/configure-pages, so the site works at
// https://elixir-ie.github.io/candle-website/ today and at a custom domain
// later with no code edits. Locally they fall back to the dev server at "/".
const site = process.env.SITE_URL || "http://localhost:4321";
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  site,
  base,
  trailingSlash: "ignore",
  // Keep source whitespace: compression drops the space before a link that
  // starts on a new line ("wrong?Tell us").
  compressHTML: false,
  // The 404 page is left out of the sitemap.
  integrations: [sitemap({ filter: (page) => !/\/404\/?$/.test(page) })],
});
