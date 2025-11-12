import { defineConfig, Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { createServer } from "./server"; // keep if you have it

const root = path.resolve(__dirname);
const clientDir = path.resolve(__dirname, "client");
const sharedDir = path.resolve(__dirname, "shared");

export default defineConfig(() => ({
  // Ensure Vite treats the project root as the web root
  root,

  server: {
    host: "127.0.0.1",
    port: 8080,

    // Allow Vite to serve/read files from these directories
    fs: {
      allow: [root, clientDir, sharedDir],
      deny: [".env", ".env.*", "*.{crt,pem}", "**/.git/**", "server/**"],
    },

    // Optional: tighten HMR overlay to avoid noisy stack traces
    hmr: { overlay: true },
  },

  build: {
    outDir: "dist/spa",
    emptyOutDir: true,
  },

  resolve: {
    alias: {
      "@": clientDir,
      "@shared": sharedDir,
    },
  },

  plugins: [react(), expressPlugin()],
}));

function expressPlugin(): Plugin {
  return {
    name: "express-plugin",
    apply: "serve",
    configureServer(vite) {
      // Mount your Express app only under /api to avoid intercepting HTML/assets
      const app = createServer();
      vite.middlewares.use("/api", app);
    },
  };
}