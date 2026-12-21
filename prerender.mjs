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
  const html = renderToString(createElement(App));
  writeFileSync(
    "dist/index.html",
    readFileSync("dist/index.html", "utf8").replace("<!--app-html-->", html),
  );
} finally {
  await vite.close();
}
