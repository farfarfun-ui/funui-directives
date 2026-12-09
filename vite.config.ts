import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  publicDir: false,
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/index.ts"),
      name: "FarfarfunUiDirectives",
      fileName: format => `index.${format}.js`,
      cssFileName: "style"
    },
    rollupOptions: {
      treeshake: true,
      external: ["vue", "@farfarfun-ui/utils"],
      output: {
        globals: {
          vue: "Vue",
          "@farfarfun-ui/utils": "FarfarfunUiUtils"
        },
        exports: "named"
      }
    }
  }
});
