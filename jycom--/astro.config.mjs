// @ts-check
import { defineConfig } from "astro/config";
import path from "path";
import { fileURLToPath } from "url";

import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";
import vue from "@astrojs/vue";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://astro.build/config
export default defineConfig({
  output: "static",
  site: "https://jasperyong.com",
  // markdown: {
  //   syntaxHighlight: "prism",
  // },
  integrations: [
    vue({
      // Vue components are client-side only, reducing server bundle size
      // Components using client:load, client:only, etc. are already optimized
    }),
    sitemap(),
    icon(),
  ],
  vite: {
    plugins: [tailwindcss()],
    css: {
      preprocessorOptions: {
        scss: {
          quietDeps: true,
        },
      },
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
        "@/util": path.resolve(__dirname, "../packages--/util"),
      },
    },
    build: {

      // Minify output
      minify: "esbuild",
      // Reduce chunk size warnings threshold
      chunkSizeWarningLimit: 1000,
    },
    server: {
      host: true, // Allows the server to bind to network IPs
    },
    // Optimize dependencies
    optimizeDeps: {
      include: ["vue"],
      exclude: ["@iconify-json/bi", "@iconify-json/devicon", "@iconify-json/logos", "@iconify-json/skill-icons", "@iconify-json/tabler"],
    },
  },
});
