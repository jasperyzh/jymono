// @ts-check
import { defineConfig } from 'astro/config';

import path from "path";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://astro.build/config
export default defineConfig({
    site: "https://exp.jasperyong.com",
    vite: {

        resolve: {
            alias: {
                "@packages--": path.resolve(__dirname, "../packages--"),
            },
        },
    }

});
