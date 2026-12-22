import { cp, mkdir, rm } from "node:fs/promises";
await rm("dist", { recursive: true, force: true });
await mkdir("dist/icons", { recursive: true });
for (const file of ["index.html", "styles.css", "app.js", "logic.js", "manifest.webmanifest", "sw.js"]) {
  await cp(file, `dist/${file}`);
}
await cp("icons/icon-192.png", "dist/icons/icon-192.png");
await cp("icons/icon-512.png", "dist/icons/icon-512.png");
await cp("notes", "dist/notes", { recursive: true });
console.log("Build complete: dist/");
