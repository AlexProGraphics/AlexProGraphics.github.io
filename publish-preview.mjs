import { cpSync, rmSync } from "node:fs";
// Only this generated, branch-local directory is served by the preview CDN.
rmSync("preview-c", { recursive: true, force: true });
cpSync("dist", "preview-c", { recursive: true });
