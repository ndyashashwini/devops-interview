import { cp, mkdir, rm, readdir, readFile, writeFile } from "node:fs/promises";
import { parseNotesMarkdown, sectionLabelForFile, isReservedNotesFolder, planLearningSections, assessmentNumber, screenshotCaption, recordingCaption } from "../logic.js";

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
// v42: AWS Practical Assessment manifest + guide points.
// Guide points keep old seed IDs (aws-assessment/assignment) so
// her Learnt/Practised marks stay matched; they now live under
// QA Class, no separate AWS Assessment topic.
const assessments = [];
const assessBase = "notes/qa-class/aws-practical-assessment";
try {
  const folders = (await readdir(assessBase, { withFileTypes: true }))
    .filter(d => d.isDirectory() && assessmentNumber(d.name) !== null)
    .map(d => d.name).sort((a, b) => assessmentNumber(a) - assessmentNumber(b));
  for (const folder of folders) {
    const dir = `${assessBase}/${folder}`;
    let title = `Assessment ${assessmentNumber(folder)}`;
    try {
      const q = await readFile(`${dir}/question.md`, "utf8");
      const h = q.match(/^#\s+(.+)$/m); if (h) title = h[1].trim();
    } catch {}
    let screenshots = [];
    try {
      screenshots = (await readdir(`${dir}/screenshots`)).filter(f => /\.png$/i.test(f)).sort()
        .map(file => ({ file, path: `${dir}/screenshots/${file}`, caption: screenshotCaption(file) }));
    } catch {}
    let recordings = [];
    try {
      recordings = (await readdir(`${dir}/recordings`)).filter(f => /\.mp4$/i.test(f)).sort()
        .map(file => ({ file, path: `${dir}/recordings/${file}`, caption: recordingCaption(file) }));
    } catch {}
    assessments.push({ id: folder, number: assessmentNumber(folder), title,
      questionPath: `${dir}/question.md`, summaryPath: `${dir}/summary.md`,
      detailedPath: `${dir}/detailed.md`, screenshots, recordings });
    console.log(`${dir}: ${screenshots.length} screenshots, ${recordings.length} recordings`);
  }
  const guideMd = await readFile(`${assessBase}/assessment-guide/points.md`, "utf8");
  const guidePoints = parseNotesMarkdown(guideMd, { topicFolder: "aws-assessment", classDay: "Assignment" });
  sections.push({ topicFolder: "qa-class", label: "Assessment Guide",
    path: `${assessBase}/assessment-guide/points.md`, points: guidePoints });
  console.log(`assessment guide: ${guidePoints.length} points`);
} catch (e) { console.log("No AWS Practical Assessment folder yet", e.message); }
const notesData = JSON.stringify({ generatedAt: new Date().toISOString(), sections, assessments });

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
