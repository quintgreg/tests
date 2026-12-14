import { copyFile } from "node:fs/promises";
import { build } from "esbuild";

await build({
  entryPoints: { app: "src/main.js" },
  outdir: "dist",
  bundle: true,
  format: "iife",
  target: ["es2022"],
  minify: true,
  logLevel: "info",
});

await copyFile("src/index.html", "dist/index.html");
