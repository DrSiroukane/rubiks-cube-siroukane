import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { offlinePlugin } from "./scripts/offlinePlugin.js";

export default defineConfig({
  base: "/rubiks-cube-siroukane/",
  plugins: [react(), offlinePlugin()],
  worker: { format: "es" },
  test: {
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
    testTimeout: 20_000,
  },
});
