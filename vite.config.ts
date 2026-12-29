import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative paths, so the build works at a domain root and in a subfolder (GitHub Pages).
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: { rollupOptions: { input: ["index.html", "cv.html"] } },
});
