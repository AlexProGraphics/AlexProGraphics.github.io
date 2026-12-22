import React from "react";
import { hydrateRoot } from "react-dom/client";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/atkinson-hyperlegible/latin-400.css";
import "@fontsource/atkinson-hyperlegible/latin-700.css";
import App from "./App";
import type { Lang } from "./data";
import "./styles.css";
document.documentElement.classList.add("js");
hydrateRoot(
  document.getElementById("root")!,
  <React.StrictMode>
    <App initialLang={document.documentElement.lang as Lang} />
  </React.StrictMode>,
);
