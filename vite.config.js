import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  esbuild: {
    // This line removes the 'eval' warnings from the browser console
    logOverride: { "this-is-not-js": "silent" },
  },
});
