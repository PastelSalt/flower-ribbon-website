// @ts-check
import { defineConfig } from "astro/config";

// Static site, no backend. Deployed on Vercel at https://flower-ribbon.vercel.app/
export default defineConfig({
  site: "https://flower-ribbon.vercel.app",
  output: "static",
  trailingSlash: "ignore",
  build: { inlineStylesheets: "auto" },
  devToolbar: { enabled: false },
});
