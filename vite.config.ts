import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteStaticCopy } from "vite-plugin-static-copy";
import path from "path";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
const config = {
  root: "project",
  mode: "production",
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    sourcemap: true,
    minify: true,
  },
  define: { "process.env.NODE_ENV": '"production"' },
  esbuild: { jsx: "automatic", jsxImportSource: "react" },
  plugins: [
    react(),
    viteStaticCopy({
      targets: [
        { src: "./assets/*", dest: "assets" },
        { src: "./public/assets/*", dest: "public/assets" },
      ],
      silent: true,
    }),
  ],
  resolve: {},
};
config.plugins.push(tailwindcss());
config.plugins.push(tsconfigPaths());
export default defineConfig(config);
