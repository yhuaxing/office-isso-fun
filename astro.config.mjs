import { copyFileSync, readFileSync } from "node:fs";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

// Keep the existing index and publish the complete URL list at a stable direct path.
const directSitemap = {
  name: "direct-sitemap",
  hooks: {
    "astro:build:done": ({ dir }) => {
      const index = readFileSync(new URL("sitemap-index.xml", dir), "utf8");
      const only = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)];
      if (only.length !== 1 || !only[0][1].endsWith("/sitemap-0.xml")) {
        throw new Error("Multiple sitemap parts detected. Use the index before publishing.");
      }
      copyFileSync(new URL("sitemap-0.xml", dir), new URL("sitemap.xml", dir));
    },
  },
};

export default defineConfig({
  site: "https://office.isso.fun",
  integrations: [sitemap(), directSitemap],
  vite: {
    cacheDir: ".vite",
    resolve: {
      alias: {
        "@": new URL("./src", import.meta.url).pathname
      }
    }
  }
});
