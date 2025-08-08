import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

const DEV = process.env.NODE_ENV === "development";
const allowedHosts = DEV ? true : undefined;

export default defineConfig({
  server: {
    port: 3000,
    allowedHosts,
  },
  build: {
    sourcemap: false,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  plugins: [tsConfigPaths(), tanstackStart({ customViteReactPlugin: true }), react()],
});
