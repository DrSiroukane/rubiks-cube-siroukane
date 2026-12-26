import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { offlinePlugin } from "./scripts/offlinePlugin.js";
import { pagesPlugin } from "./scripts/pagesPlugin.js";

export default defineConfig({
  base: "/rubiks-cube-siroukane/",
  plugins: [react(), pagesPlugin(), offlinePlugin()],
  worker: { format: "es" },
  test: {
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
    testTimeout: 20_000,
  },
});
