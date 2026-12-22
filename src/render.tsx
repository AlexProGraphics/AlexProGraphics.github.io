import { renderToString } from "react-dom/server";
import App from "./App";
import type { Lang } from "./data";
export const render = (lang: Lang) => renderToString(<App lang={lang} />);
