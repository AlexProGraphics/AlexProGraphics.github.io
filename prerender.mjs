import { createServer } from "vite";
import { renderToString } from "react-dom/server";
import { createElement } from "react";
import { readFileSync, writeFileSync } from "node:fs";
const vite = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
  optimizeDeps: { noDiscovery: true, include: [] },
});
try {
  const { default: App } = await vite.ssrLoadModule("/src/App.tsx");
  const template = readFileSync("dist/index.html", "utf8");
  for (const lang of ["es", "en"]) {
    const html = renderToString(createElement(App, { initialLang: lang }));
    writeFileSync(
      lang === "es" ? "dist/index.html" : "dist/en.html",
      template
        .replace('lang="es"', `lang="${lang}"`)
        .replace("<!--app-html-->", html),
    );
  }
} finally {
  await vite.close();
}
