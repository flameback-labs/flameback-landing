import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://flamebacklabs.com",
  output: "static",
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  redirects: {
    "/research/": "/thesis/",
    "/deployments/": "/",
    "/company/": "/",
  },
});
