import { cpSync, mkdirSync, rmSync } from "node:fs";
rmSync("preview", { recursive: true, force: true });
mkdirSync("preview");
cpSync("dist", "preview", { recursive: true });
