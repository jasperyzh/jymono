import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["packages--/util/**/*.test.ts"],
    alias: {
      "astro:content": "packages--/util/__mocks__/astro:content.ts",
    },
  },
});
