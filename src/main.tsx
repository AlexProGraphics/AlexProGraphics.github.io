import { hydrateRoot, createRoot } from "react-dom/client";
import "@fontsource/bodoni-moda/latin-400.css";
import "@fontsource/bodoni-moda/latin-400-italic.css";
import "@fontsource/source-serif-4/latin-400.css";
import App from "./App";
import "./styles.css";
const root = document.getElementById("root")!;
// Vite serves the Spanish template as a fallback for /en.html in development.
const lang =
  /\/en\.html$/.test(window.location.pathname) ||
  document.documentElement.lang === "en"
    ? "en"
    : "es";
document.documentElement.lang = lang;
if (root.querySelector("main")) hydrateRoot(root, <App lang={lang} />);
else createRoot(root).render(<App lang={lang} />);
