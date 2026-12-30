import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://flamebacklabs.com",
  output: "static",
  build: {
    format: "directory",
  },
});
