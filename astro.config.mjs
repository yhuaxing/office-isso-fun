import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://office.isso.fun",
  vite: {
    cacheDir: ".vite",
    resolve: {
      alias: {
        "@": new URL("./src", import.meta.url).pathname
      }
    }
  }
});
