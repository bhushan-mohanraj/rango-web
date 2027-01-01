import { fileURLToPath } from "node:url";
import { defineConfig } from "vite-plus";

const path = (filePath: string) =>
  fileURLToPath(new URL(filePath, import.meta.url));

export default defineConfig({
  root: path("./src"),
  publicDir: path("./public"),
  build: {
    outDir: path("./dist"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path("./src/index.html"),
        playground: path("./src/playground.html"),
      },
    },
  },
  fmt: {
    printWidth: 80,
    ignorePatterns: ["dist/**", "pkg/**", "public/**"],
  },
});
