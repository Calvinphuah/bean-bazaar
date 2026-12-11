import { defineConfig } from "cypress"

export default defineConfig({
  e2e: {
    // The built game, served by `npm run preview`; the PWA service worker only runs in a build.
    baseUrl: "http://localhost:4173",
    viewportWidth: 1280,
    viewportHeight: 800,
    video: false,
  },
})
