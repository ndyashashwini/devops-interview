import { cp, mkdir, rm, readdir, readFile, writeFile } from "node:fs/promises";
import { parseNotesMarkdown, sectionLabelForFile, isReservedNotesFolder } from "../logic.js";

// Scan notes/<topic>/*.md and generate notes-data.json so the app
// auto-creates day sections + points. Push a new notes file -> pipeline
// rebuilds -> app updates. No code change needed for new days/topics.
const sections = [];
let topicFolders = [];
try { topicFolders = (await readdir("notes", { withFileTypes: true })).filter(d => d.isDirectory() && !isReservedNotesFolder(d.name)).map(d => d.name).sort(); } catch {} // 5 reserved folders are not topics
for (const topicFolder of topicFolders) {
  const files = (await readdir(`notes/${topicFolder}`)).filter(f => f.endsWith(".md")).sort();
  for (const file of files) {
    const label = sectionLabelForFile(file);
    const md = await readFile(`notes/${topicFolder}/${file}`, "utf8");
    const points = parseNotesMarkdown(md, { topicFolder, classDay: label });
    sections.push({ topicFolder, label, path: `notes/${topicFolder}/${file}`, points });
    console.log(`notes/${topicFolder}/${file}: ${points.length} points (${label})`);
  }
}
const notesData = JSON.stringify({ generatedAt: new Date().toISOString(), sections });

await rm("dist", { recursive: true, force: true });
await mkdir("dist/icons", { recursive: true });
for (const file of ["index.html", "styles.css", "app.js", "logic.js", "manifest.webmanifest", "sw.js"]) {
  await cp(file, `dist/${file}`);
}
await cp("icons/icon-192.png", "dist/icons/icon-192.png");
await cp("icons/icon-512.png", "dist/icons/icon-512.png");
try { await cp("notes", "dist/notes", { recursive: true }); } catch {}
await writeFile("dist/notes-data.json", notesData);
await writeFile("notes-data.json", notesData); // for local `npm start`
console.log(`Build complete: dist/ (${sections.reduce((n, s) => n + s.points.length, 0)} notes points)`);
