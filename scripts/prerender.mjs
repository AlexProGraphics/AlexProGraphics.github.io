import { build } from "vite";
import { readFileSync, writeFileSync, rmSync } from "node:fs";
await build({
  build: { ssr: "src/render.tsx", outDir: ".prerender", emptyOutDir: true },
});
const { render } = await import("../.prerender/render.js");
const template = readFileSync("dist/index.html", "utf8");
for (const lang of ["es", "en"]) {
  let page = template
    .replace("<!--prerender-->", render(lang))
    .replace('<html lang="es">', `<html lang="${lang}">`);
  if (lang === "en")
    page = page
      .replace("Sistemas con IA</title>", "AI systems</title>")
      .replace(
        "Un LLM propone. El código verifica. Sistemas de IA para flujos reales.",
        "An LLM proposes. Code verifies. AI systems for real workflows.",
      );
  writeFileSync(`dist/${lang === "es" ? "index" : "en"}.html`, page);
}
rmSync(".prerender", { recursive: true, force: true });
