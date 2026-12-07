import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const r = (rel: string) => fileURLToPath(new URL(rel, import.meta.url));

/**
 * Bundled library build (Rollup, via Vite's library mode). Declarations are
 * produced by `tsconfig.build.json`'s separate `tsc --emitDeclarationOnly` pass.
 */
export default defineConfig({
  build: {
    lib: {
      entry: {
        index: r("src/index.ts"),
        test: r("src/test/index.ts"),
      },
      formats: ["es"],
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    rollupOptions: {
      external: ["zod", "@sudobility/gltf_types"],
    },
    sourcemap: true,
    minify: false,
  },
});
