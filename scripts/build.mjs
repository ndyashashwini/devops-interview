import { cp, mkdir, rm, readdir, readFile, writeFile } from "node:fs/promises";
import { parseNotesMarkdown, sectionLabelForFile, isReservedNotesFolder, planLearningSections } from "../logic.js";

// v24: learning-points notes live in notes/learning/<topic>/*.md.
// Old notes/<topic>/*.md still scanned as fallback during migration;
// same topic+file in both -> learning copy wins, no duplicate points,
// point IDs unchanged so her ✓ Learnt/Practised marks stay matched.
// Detailed (notes/notes/), revision, doubts, self-notes never make points.
// v38: QA Class lives directly in notes/qa-class/ (scenario/commands/
// theory/sets.md) — NOT inside notes/learning/, not qa-interview.
const entries = [];
async function scanTopicFolders(base, source) {
  let folders = [];
  try { folders = (await readdir(base, { withFileTypes: true })).filter(d => d.isDirectory() && !isReservedNotesFolder(d.name) && !(base === "notes" && d.name === "qa-class")).map(d => d.name).sort(); } catch {}
  for (const topicFolder of folders) {
    let files = [];
    try { files = (await readdir(`${base}/${topicFolder}`)).filter(f => f.endsWith(".md")).sort(); } catch {}
    for (const file of files) entries.push({ topicFolder, file, path: `${base}/${topicFolder}/${file}`, source });
  }
}
// v38: QA Class folder first (wins over any old qa-interview copy).
try {
  for (const file of (await readdir("notes/qa-class")).filter(f => f.endsWith(".md")).sort())
    entries.push({ topicFolder: "qa-class", file, path: `notes/qa-class/${file}`, source: "qa-class" });
} catch {}
await scanTopicFolders("notes/learning", "learning");
await scanTopicFolders("notes", "old");

const sections = [];
for (const { topicFolder, file, path } of planLearningSections(entries)) {
  const label = sectionLabelForFile(file);
  const md = await readFile(path, "utf8");
  const points = parseNotesMarkdown(md, { topicFolder, classDay: label });
  sections.push({ topicFolder, label, path, points });
  console.log(`${path}: ${points.length} points (${label})`);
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
