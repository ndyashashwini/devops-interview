export const APP_VERSION = "20261229-48";
export const DATA_VERSION = 2;

// Proper original-style logo icons, stored as brand tokens and drawn as
// inline SVG in app.js (no external files, works offline).
export const PROPER_TOPIC_ICONS = {
  "linux": "brand:linux", "shell script": "brand:shell", "docker": "brand:docker",
  "git": "brand:git", "jenkins": "brand:jenkins", "aws": "brand:aws", "aws assessment": "brand:aws",
  "kubernetes": "brand:kubernetes", "terraform": "brand:terraform", "github": "brand:github",
  "azure": "brand:azure", "python": "brand:python", "yaml": "brand:yaml", "helm": "brand:helm",
  "argo cd": "brand:argocd", "argocd": "brand:argocd", "argo": "brand:argocd",
  "prometheus": "brand:prometheus", "grafana": "brand:grafana"
};
export function properIconForTopic(name){
  return PROPER_TOPIC_ICONS[String(name||"").trim().toLowerCase()] || "";
}

export const DEFAULT_TOPICS = [
  { id: "linux", name: "Linux", icon: "brand:linux", status: "completed" },
  { id: "shell-script", name: "Shell Script", icon: "brand:shell", status: "completed" },
  { id: "docker", name: "Docker", icon: "brand:docker", status: "completed" },
  { id: "git", name: "Git", icon: "brand:git", status: "completed" },
  { id: "jenkins", name: "Jenkins", icon: "brand:jenkins", status: "completed" },
  { id: "aws", name: "AWS", icon: "brand:aws", status: "in-progress" }
];

export const TOPIC_ICONS = [
  ["brand:linux","Linux"],["brand:shell","Shell Script"],["brand:docker","Docker"],["brand:kubernetes","Kubernetes"],["brand:aws","AWS"],
  ["brand:terraform","Terraform"],["brand:git","Git"],["brand:github","GitHub"],["brand:jenkins","Jenkins"],["brand:devops","DevOps"],
  ["brand:azure","Azure"],["brand:python","Python"],["brand:yaml","YAML"],["brand:helm","Helm"],["brand:argocd","Argo CD"],
  ["brand:prometheus","Prometheus"],["brand:grafana","Grafana"],
  ["🔄","CI/CD"],["🚀","Deploy"],["📊","Monitoring"],["🔐","Security"],["🗄️","Database"],
  ["🌐","Networking"],["⚙️","Ansible"],["📦","Artifacts"],["🧪","Testing"]
].map(([icon,label])=>({icon,label}));

export function suggestedIconForTopic(name){
  const n=String(name||"").trim().toLowerCase().replace(/[^a-z0-9]+/g," ");
  const aliases={"shell scripting":"Shell Script","shell":"Shell Script","k8s":"Kubernetes","amazon web services":"AWS","aws assessment":"aws","cicd":"ci cd","github actions":"ci cd","argo":"Argo CD","argocd":"Argo CD","helm chart":"Helm","microsoft azure":"Azure"};
  if(["qa interview","q a interview","qa class","q a class"].includes(n)) return "🎙️";
  const wanted=aliases[n]||n;
  return TOPIC_ICONS.find(x=>x.label.toLowerCase().replace(/[^a-z0-9]+/g," ")===wanted)?.icon||"";
}

export function defaultOpenDayLabel(groups){
  return ""; // all sections closed by default; user tap opens
}

export function createEmptyData() {
  return {
    dataVersion: DATA_VERSION,
    topics: structuredClone(DEFAULT_TOPICS),
    items: [],
    qa: { topicIds: ["linux", "docker", "aws"], mainTopicId: "linux", date: "" },
    practiceHistory: [],
    seededState: {},
    personalNotes: [],
    highlights: [],
    hiddenAutoTopics: []
  };
}

export function normaliseData(raw) {
  const base = createEmptyData();
  if (!raw || typeof raw !== "object") return base;
  const topics = Array.isArray(raw.topics) ? raw.topics.filter(t => t && t.id).map(t => ({
    id: String(t.id),
    name: String(t.name || "Untitled topic"),
    icon: properIconForTopic(t.name) || String(t.icon || "⭐"),
    status: t.status === "completed" ? "completed"
      : (t.status === "in-progress" || t.status === "learning") ? "in-progress"
      : "yet-to-start"
  })) : base.topics;
  const topicIds = new Set(topics.map(t => t.id));
  const items = Array.isArray(raw.items) ? raw.items.filter(i => i && topicIds.has(i.topicId)).map(i => ({
    id: String(i.id || cryptoRandomId()),
    topicId: i.topicId,
    classDay: String(i.classDay || "").trim(),
    name: String(i.name || "Untitled"),
    meaning: String(i.meaning || ""),
    question: String(i.question || ""),
    answer: String(i.answer || ""),
    usedFor: String(i.usedFor || ""),
    variations: String(i.variations || ""),
    example: String(i.example || ""),
    followUp: String(i.followUp || ""),
    source: String(i.source || ""),
    sourceMark: ["notes", "qa", "both", "reference"].includes(i.sourceMark) ? i.sourceMark : "notes",
    mustKnow: Boolean(i.mustKnow),
    askedCount: Math.max(0, Number(i.askedCount) || 0),
    learnt: Boolean(i.learnt),
    practisedToday: Boolean(i.practisedToday),
    confidence: ["confident", "doubt", ""].includes(i.confidence) ? i.confidence : "",
    lastPractisedAt: i.lastPractisedAt || "",
    createdAt: i.createdAt || "",
    own: Boolean(i.own)
  })) : [];
  const personalNotes = Array.isArray(raw.personalNotes) ? raw.personalNotes.filter(x=>x && ["doubts","self-notes"].includes(x.section) && String(x.text||"").trim()).map(x=>({
    id:String(x.id||cryptoRandomId()), section:x.section, topicId:String(x.topicId||""), topicSlug:slugify(x.topicSlug||x.topicId||""),
    text:String(x.text).trim(), cleared:Boolean(x.cleared), createdAt:x.createdAt||"", updatedAt:x.updatedAt||""
  })) : [];
  const highlights = Array.isArray(raw.highlights) ? raw.highlights.filter(x=>x && String(x.text||"").trim()).map(x=>({
    id:String(x.id||highlightId(x.path||"",x.text,x.line||"")), topicId:String(x.topicId||""), topicSlug:slugify(x.topicSlug||x.topicId||""),
    day:String(x.day||""), pill:String(x.pill||""), path:String(x.path||""), text:cleanHighlightText(x.text),
    line:String(x.line||""), start:Number.isFinite(Number(x.start))&&x.start!==""&&x.start!=null?Number(x.start):-1,
    createdAt:x.createdAt||""
  })) : [];
  const qaTopicIds = Array.isArray(raw.qa?.topicIds)
    ? raw.qa.topicIds.filter(id => topicIds.has(id))
    : base.qa.topicIds.filter(id => topicIds.has(id));
  return {
    dataVersion: DATA_VERSION,
    topics,
    items,
    qa: {
      topicIds: qaTopicIds,
      mainTopicId: topicIds.has(raw.qa?.mainTopicId) ? raw.qa.mainTopicId : (qaTopicIds[0] || ""),
      date: String(raw.qa?.date || "")
    },
    practiceHistory: Array.isArray(raw.practiceHistory) ? raw.practiceHistory : [],
    personalNotes,
    highlights,
    seededState: (raw.seededState && typeof raw.seededState === "object" && !Array.isArray(raw.seededState)) ? raw.seededState : {},
    hiddenAutoTopics: Array.isArray(raw.hiddenAutoTopics)
      ? [...new Set(raw.hiddenAutoTopics.map(x => slugify(x)).filter(Boolean))]
      : []
  };
}

export function cryptoRandomId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return "id-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
}

export function topicStats(items, topicId) {
  const list = items.filter(i => i.topicId === topicId);
  return {
    total: list.length,
    learnt: list.filter(i => i.learnt).length,
    practised: list.filter(i => i.practisedToday).length,
    doubts: list.filter(i => i.confidence === "doubt").length,
    asked: list.filter(i => i.askedCount > 0).length
  };
}

export function filterItems(items, { topicIds = null, query = "", filter = "all", mode = "learn" } = {}) {
  const q = query.trim().toLowerCase();
  let list = items.filter(i => !topicIds || topicIds.includes(i.topicId));
  if (q) {
    list = list.filter(i => [i.name, i.meaning, i.question, i.answer, i.usedFor, i.variations, i.example]
      .join(" ").toLowerCase().includes(q));
  }
  if (filter === "asked") list = list.filter(i => i.askedCount > 0).sort((a, b) => b.askedCount - a.askedCount);
  else if (filter === "must") list = list.filter(i => i.mustKnow);
  else if (filter === "doubts") list = list.filter(i => i.confidence === "doubt");
  else if (filter === "remaining") list = list.filter(i => mode === "learn" ? !i.learnt : !i.practisedToday);
  else if (filter === "reference") list = list.filter(i => i.sourceMark === "reference");
  return list;
}

export function smartMix(items, { count = 10, mainTopicId = "", doubtsOnly = false, random = Math.random, now = Date.now() } = {}) {
  let pool = doubtsOnly ? items.filter(i => i.confidence === "doubt") : [...items];
  const scored = pool.map(item => {
    let score = random() * 10;
    if (item.confidence === "doubt") score += 45;
    if (item.mustKnow) score += 18;
    score += Math.min(item.askedCount, 8) * 6;
    if (item.topicId === mainTopicId) score += 16;
    if (!item.lastPractisedAt) score += 14;
    else {
      const days = (now - new Date(item.lastPractisedAt).getTime()) / 86400000;
      score += Math.min(Math.max(days, 0), 14) * 1.6;
    }
    if (item.confidence === "confident") score -= 10;
    if (item.practisedToday) score -= 25;
    return { item, score };
  }).sort((a, b) => b.score - a.score);
  const limit = count === "all" ? scored.length : Math.min(Number(count) || 10, scored.length);
  const picked = scored.slice(0, limit).map(x => x.item);
  // Shuffle final order so brain does not memorise position.
  for (let i = picked.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [picked[i], picked[j]] = [picked[j], picked[i]];
  }
  return picked;
}

export function resetPractice(data, topicIds = null, today = new Date().toISOString().slice(0, 10), mergedItems = null) {
  const scoped = (mergedItems || data.items).filter(i => !topicIds || topicIds.includes(i.topicId));
  const practised = scoped.filter(i => i.practisedToday).length;
  if (practised > 0) {
    data.practiceHistory = data.practiceHistory.filter(h => h.date !== today || h.scope !== (topicIds ? topicIds.join(",") : "all"));
    data.practiceHistory.push({ date: today, scope: topicIds ? topicIds.join(",") : "all", practised, total: scoped.length });
  }
  data.items.filter(i => !topicIds || topicIds.includes(i.topicId)).forEach(i => { i.practisedToday = false; });
  for (const state of Object.values(data.seededState || {})) {
    if (state && (!topicIds || topicIds.includes(state.topicId))) state.practisedToday = false;
  }
  return practised;
}

export function practiceStreak(history, today = new Date()) {
  const days = new Set(history.filter(h => h.practised > 0).map(h => h.date));
  let streak = 0;
  const cursor = new Date(today);
  // Today may not be reset yet; start from yesterday if today is absent.
  if (!days.has(cursor.toISOString().slice(0, 10))) cursor.setDate(cursor.getDate() - 1);
  while (days.has(cursor.toISOString().slice(0, 10))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function normaliseDayLabel(label) {
  const text = String(label || "").trim();
  if (!text) return "General / No day";
  if (/^(notes\s*extra|extra\s*notes)$/i.test(text)) return "Extra notes";
  if (/^(q\/?a(\s*questions)?|qa)$/i.test(text)) return "Q/A questions";
  const day = text.match(/^day\s*(\d+)$/i);
  if (day) return `Day ${Number(day[1])}`;
  return text;
}

export function slugify(text) {
  return String(text || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

// v38: QA Class folder is notes/qa-class/ in Git (directly inside
// notes/, NOT inside notes/learning/, and not qa-interview anymore).
// Every old/new spelling maps to that one folder, so the saved topic
// never hides its card, sections, points or ticks (topic id unchanged).
export function topicFolderSlug(value) {
  const s = slugify(value);
  return ["qa-interview","q-a-interview","qa-class","q-a-class","qaclass","qainterview"].includes(s) ? "qa-class" : s;
}

export function sectionLabelForFile(fileName) {
  const base = String(fileName || "").replace(/\.md$/i, "").toLowerCase();
  const day = base.match(/^day[-_ ]?(\d+)$/);
  if (day) return `Day ${Number(day[1])}`;
  if (base === "qa" || base === "q-a" || base === "qa-questions") return "Q/A questions";
  if (base === "scenario" || base === "scenarios") return "Scenario questions";
  if (base === "commands" || base === "command") return "Commands";
  if (base === "theory") return "Theory";
  if (base === "sets" || base === "set") return "Sets";
  if (base === "notes-extra" || base === "extra-notes") return "Extra notes";
  return base.replace(/[-_]+/g, " ").replace(/\b\w/g, c => c.toUpperCase());
}

export function seededPointId(topicFolder, classDay, name) {
  // v38: QA Class moved qa-interview -> qa-class folder, but point IDs
  // keep the old qa-interview form so her ✓ Learnt/Practised marks and
  // asked counts stay matched after the folder move.
  const folder = topicFolderSlug(topicFolder) === "qa-class" ? "qa-interview" : slugify(topicFolder);
  return `seed:${folder}/${slugify(classDay)}/${slugify(name)}`;
}

const FIELD_MAP = [
  [/^one-line$/i, "meaning"], [/^interview q(uestion)?$/i, "question"],
  [/^(speak )?answer$/i, "answer"], [/^used for$/i, "usedFor"],
  [/^variations?$/i, "variations"], [/^example(\s*\(.*\))?$/i, "example"],
  [/^follow-up$/i, "followUp"]
];

// v41: a script is a script — keep its lines. Old notes used ⏎ for
// "next line"; expand it, and support a fenced code block under a
// bullet (Example/Answer) so scripts stay multiline end to end.
export function expandCodeMarkers(text) {
  return String(text || "").replace(/\s*⏎\s*/g, "\n").trim();
}
export function isCodeBlockText(text) {
  const t = expandCodeMarkers(text);
  return t.includes("\n") || t.startsWith("#!/");
}
export function parseNotesMarkdown(md, { topicFolder = "", classDay = "" } = {}) {
  const points = [];
  let current = null;
  let lastField = null, inFence = false;
  for (const rawLine of String(md).split(/\r?\n/)) {
    if (inFence) {
      if (/^\s*```/.test(rawLine)) { inFence = false; continue; }
      if (current && lastField) current[lastField] = (current[lastField] ? current[lastField] + "\n" : "") + rawLine.replace(/^ {2}/, "");
      continue;
    }
    if (/^\s*```/.test(rawLine) && current && lastField) { inFence = true; continue; }
    const heading = rawLine.match(/^##\s+(\d+)\.\s+(.+?)\s*$/);
    if (heading) { lastField = null;
      current = { name: heading[2].trim(), meaning: "", question: "", answer: "", usedFor: "",
        variations: "", example: "", followUp: "", source: "", mustKnow: false, askedCount: 0 };
      points.push(current);
      continue;
    }
    if (/^##\s+/.test(rawLine)) { current = null; lastField = null; continue; } // e.g. Edit old item section
    if (!current) continue;
    const bullet = rawLine.match(/^\s*-\s+([^:]{1,40}):\s*(.*)$/);
    if (!bullet) continue;
    const label = bullet[1].trim(), value = bullet[2].trim();
    if (/^must know$/i.test(label)) {
      current.mustKnow = /^yes/i.test(value);
      const asked = value.match(/Asked:\s*(\d+)/i);
      if (asked) current.askedCount = Number(asked[1]);
      const src = value.split("📍")[1];
      if (src) current.source = src.trim();
      continue;
    }
    lastField = null;
    for (const [re, key] of FIELD_MAP) if (re.test(label)) { current[key] = expandCodeMarkers(value); lastField = key; break; }
  }
  return points.filter(pt => pt.name).map(pt => ({
    ...pt,
    id: seededPointId(topicFolder, classDay, pt.name),
    classDay,
    sourceMark: ["Q/A questions","Scenario questions","Commands","Theory","Sets"].includes(classDay) ? "qa" : "notes",
    seeded: true
  }));
}

export function notesSectionsForTopic(sections, topicName) {
  const folder = topicFolderSlug(topicName);
  return (sections || []).filter(sec => topicFolderSlug(sec.topicFolder) === folder);
}

// Step 1 (v17): Notes tab pills inside a day.
// Notes = detailed, Revision = summary cute fast glance,
// Learning = learning points (current notes-icon content).
export const NOTES_PILLS = [
  { id: "notes", label: "Notes", hint: "detailed" },
  { id: "revision", label: "Revision", hint: "summary cute" },
  { id: "learning", label: "Learning", hint: "learning points" }
];
export const TOPIC_TABS = ["practice", "learn", "notes"];

// Step 2 (v19): 5 folders inside notes/. These are NOT topics and must
// never auto-create topic cards or points.
export const RESERVED_NOTES_FOLDERS = ["notes", "revision", "learning", "doubts", "self-notes"];
export function isReservedNotesFolder(folder) {
  return RESERVED_NOTES_FOLDERS.includes(slugify(folder));
}
// My doubts / My self notes live in Git, below the Notes days list.
// One file per topic: notes/doubts/<topic>.md, notes/self-notes/<topic>.md
// Read straight from GitHub raw so a doubts/self-notes push shows after
// Refresh with NO pipeline run.
export const PERSONAL_SECTIONS = [
  { id: "doubts", label: "My doubts", icon: "❓", folder: "doubts" },
  { id: "self-notes", label: "My self notes", icon: "✍️", folder: "self-notes" }
];
export const GITHUB_REPO = "ndyashashwini/devops-interview";
export function personalNotesPath(sectionId, topicName) {
  const sec = PERSONAL_SECTIONS.find(x => x.id === sectionId);
  if (!sec || !topicName) return "";
  return `notes/${sec.folder}/${slugify(topicName)}.md`;
}
export function personalNotesRawUrl(sectionId, topicName) {
  const path = personalNotesPath(sectionId, topicName);
  return path ? `https://raw.githubusercontent.com/${GITHUB_REPO}/main/${path}` : "";
}
export function personalNotesAddUrl(sectionId, topicName) {
  const sec = PERSONAL_SECTIONS.find(x => x.id === sectionId);
  if (!sec || !topicName) return "";
  return `https://github.com/${GITHUB_REPO}/new/main/notes/${sec.folder}?filename=${slugify(topicName)}.md`;
}

// Step 3 (v20): add doubt/self note inside app. App-saved entries live in
// data.personalNotes (immediate, included in backup); Download for Git
// makes <topic>.md for notes/doubts/ or notes/self-notes/. GitHub raw
// content is parsed and merged without duplicates (app copy wins, so a
// cleared tick in app overrides the older Git copy of same text).
export function personalEntryKey(text){return String(text||"").trim().toLowerCase().replace(/\s+/g," ");}
export function parsePersonalMarkdown(text, sectionId, topicName){
  const out=[]; let cur=null; let inHighlights=false;
  for(const line of String(text||"").split(/\r?\n/)){
    if(/^#{1,4}\s+/.test(line)){ inHighlights=/highlight/i.test(line); cur=null; continue; }
    if(inHighlights) continue;
    const m=line.match(/^\s*[-*]\s+(?:\[([ xX])\]\s*)?(.*\S)\s*$/);
    if(m){cur={id:`git:${sectionId}:${slugify(topicName)}:${out.length}`,section:sectionId,topicSlug:slugify(topicName),text:m[2].trim(),cleared:/x/i.test(m[1]||""),source:"git"};out.push(cur);}
    else if(cur && /^\s{2,}\S/.test(line)){cur.text+="\n"+line.trim();}
    else if(line.trim() && !line.trim().startsWith("#")){cur=null;}
  }
  return out.filter(x=>x.text);
}
export function mergePersonalEntries(appEntries, gitEntries){
  const seen=new Map();
  for(const e of [...(appEntries||[]),...(gitEntries||[])]){
    const k=personalEntryKey(e.text); if(!k||seen.has(k)) continue;
    seen.set(k,{...e,source:e.source||"app"});
  }
  return [...seen.values()];
}
export function personalMarkdown(sectionId, topicName, entries, highlights=[]){
  const sec=PERSONAL_SECTIONS.find(x=>x.id===sectionId);
  const title=sec?`${sec.icon} ${sec.label}`:sectionId;
  const lines=[`# ${title} — ${topicName}`,""];
  for(const e of entries||[]){
    const parts=String(e.text||"").trim().split(/\r?\n/); if(!parts[0]) continue;
    lines.push(sectionId==="doubts"?`- [${e.cleared?"x":" "}] ${parts[0]}`:`- ${parts[0]}`);
    for(const p of parts.slice(1)) lines.push(`  ${p}`);
  }
  if(sectionId==="self-notes" && (highlights||[]).length){
    lines.push("", "## 🖍️ Highlights", "");
    for(const h of highlights) lines.push(`- 🖍️ ${String(h.text||"").trim()}${h.day?` (${h.day}${h.pill?` · ${h.pill}`:""})`:""}`);
  }
  return lines.join("\n")+"\n";
}
export function personalDownloadName(topicName){return `${slugify(topicName)}.md`;}


// Step 4 (v21) + dynamic highlight fix (v22): highlight only the words
// she selects in Notes/Revision/Learning content -> floating Highlight
// button -> only those words yellow, saved in app data (data.highlights,
// in Backup), tap yellow words removes. Tap a full line still highlights
// the whole line as fallback. Listed in My self notes and included in
// its Download for Git file. A dynamic entry keeps the full line it came
// from (line) + offset (start) so only the selected words re-render
// yellow after Refresh/reopen, even if the same words appear elsewhere.
// Own points: added in Learn, edit/delete own only (class/seeded points
// unchanged, no delete), included in Practice Smart mix, saved in app +
// Download for Git learning file notes/learning/<topic>-my-points.md.
export function cleanHighlightText(text){
  return String(text||"").replace(/\s+/g," ").trim();
}
// v24: learning notes moved notes/<topic>/dayN.md -> notes/learning/<topic>/dayN.md.
// Canonical form treats both as same file, so saved highlights survive the move.
export function canonicalNotesPath(path){
  // v38: QA Class old paths (notes/learning/qa-interview/, notes/qa-interview/)
  // and new notes/qa-class/ are the same file for saved highlights.
  return String(path||"")
    .replace(/^notes\/(?:learning\/)?qa-(?:interview|class)\//, "notes/qa-class/")
    .replace(/^notes\/learning\/([^/]+)\//, "notes/$1/");
}
export function highlightId(path, text, line=""){
  const clean=cleanHighlightText(text).toLowerCase();
  const ctx=cleanHighlightText(line).toLowerCase();
  // Old v21 full-line ids were path|text; keep that form when the line
  // is the text itself so saved full-line highlights still match.
  const p=canonicalNotesPath(path); const raw=ctx && ctx!==clean ? `${p}|${ctx}|${clean}` : `${p}|${clean}`;
  let h=5381; for(let i=0;i<raw.length;i++) h=((h<<5)+h+raw.charCodeAt(i))>>>0;
  return `hl:${h.toString(36)}`;
}
export function addHighlight(data, entry){
  if(!Array.isArray(data.highlights)) data.highlights=[];
  const text=cleanHighlightText(entry.text);
  if(!text) return false;
  const line=String(entry.line||"");
  const id=highlightId(entry.path, text, line);
  if(data.highlights.some(x=>x.id===id)) return false; // already yellow
  data.highlights.push({id, topicId:entry.topicId||"", topicSlug:slugify(entry.topicSlug||entry.topicId||""),
    day:entry.day||"", pill:entry.pill||"", path:entry.path||"", text, line,
    start:Number.isFinite(Number(entry.start))&&entry.start!==""&&entry.start!=null?Number(entry.start):-1,
    createdAt:new Date().toISOString()});
  return true;
}
export function toggleHighlight(data, entry){
  if(!Array.isArray(data.highlights)) data.highlights=[];
  const id=highlightId(entry.path, entry.text, entry.line||"");
  const at=data.highlights.findIndex(x=>x.id===id);
  if(at>=0){ data.highlights.splice(at,1); return false; }
  return addHighlight(data, entry);
}
export function isHighlighted(data, path, text, line=""){
  return (data.highlights||[]).some(x=>x.id===highlightId(path,text,line));
}
// Highlights that belong to one rendered line of one notes file.
// Full-line (v21) entries have no line, or line === text.
export function highlightsForLine(data, path, lineText){
  const line=String(lineText||"");
  return (data.highlights||[]).filter(x=>canonicalNotesPath(x.path)===canonicalNotesPath(path) &&
    (x.line ? x.line===line : cleanHighlightText(x.text)===cleanHighlightText(line)));
}
export function isFullLineHighlight(entry, lineText){
  return !entry.line || cleanHighlightText(entry.text)===cleanHighlightText(lineText);
}
// Plain-text ranges to paint yellow inside one line. Uses the saved
// offset when it still points at the same words, else finds the words.
// Overlapping ranges are merged away so marks never nest/break.
export function highlightRangesInLine(lineText, entries){
  const line=String(lineText||"");
  const ranges=[];
  for(const entry of entries||[]){
    if(isFullLineHighlight(entry,line)) continue;
    const text=cleanHighlightText(entry.text);
    if(!text) continue;
    let start=-1;
    if(Number.isFinite(entry.start) && entry.start>=0 &&
       cleanHighlightText(line.slice(entry.start,entry.start+text.length))===text) start=entry.start;
    else {
      // find first occurrence not already covered by another range
      let from=0;
      while(from<=line.length-text.length){
        const at=line.indexOf(text,from);
        if(at<0) break;
        if(!ranges.some(r=>at<r.end && at+text.length>r.start)){ start=at; break; }
        from=at+1;
      }
    }
    if(start<0) continue;
    const end=start+text.length;
    if(ranges.some(r=>start<r.end && end>r.start)) continue;
    ranges.push({start,end,id:entry.id,text});
  }
  return ranges.sort((a,b)=>a.start-b.start);
}
export function highlightsForTopic(data, topic){
  const slug=slugify(topic?.name||topic||"");
  return (data.highlights||[]).filter(x=>x.topicId===topic?.id || x.topicSlug===slug);
}
export function isOwnPoint(item){ return Boolean(item && item.own && !item.seeded); }
export function myPointsDownloadName(topicName){ return `${slugify(topicName)}-my-points.md`; }
export function myPointsMarkdown(topicName, items){
  const lines=[`# ${topicName} My Points — Learning List`,"",
    `Topic: ${topicName} · Class day: My points · Added by me in app`,""];
  (items||[]).forEach((item,i)=>{
    lines.push(`## ${i+1}. ${item.name}`);
    if(item.meaning) lines.push(`- One-line: ${item.meaning}`);
    if(item.question) lines.push(`- Interview Q: ${item.question}`);
    if(item.answer) lines.push(`- Speak answer: ${item.answer}`);
    if(item.usedFor) lines.push(`- Used for: ${item.usedFor}`);
    if(item.variations) lines.push(`- Variations: ${item.variations}`);
    if(item.example) lines.push(`- Example (mine): ${item.example}`);
    if(item.followUp) lines.push(`- Follow-up: ${item.followUp}`);
    lines.push(`- Must know: ${item.mustKnow?"Yes":"No"} · Asked: ${item.askedCount||0} · 📍 Added by me`);
    lines.push("");
  });
  return lines.join("\n");
}

// v23: Detailed notes live in notes/notes/<topic>/dayN.md and Revision
// cute summary in notes/revision/<topic>/dayN.md (the 5 folders).
// Old beside-the-file names (notes/linux/notes-day1.md) still work as
// fallback, so nothing already pushed breaks.
// v24: learning notes live in notes/learning/<topic>/dayN.md (old
// notes/<topic>/dayN.md still accepted during migration). Detailed =
// notes/notes/<topic>/dayN.md, Revision = notes/revision/<topic>/dayN.md.
export function notesVariantPaths(learningPath, pillId) {
  if (!learningPath) return [];
  const m = String(learningPath).match(/^notes\/(?:learning\/)?([^/]+)\/([^/]+\.md)$/);
  if (!m) return [learningPath];
  const [, topic, file] = m;
  // v38: QA Class files live in notes/qa-class/ (old learning/qa-interview
  // path kept as fallback during the move).
  if (topicFolderSlug(topic) === "qa-class") {
    if (pillId === "learning") return [`notes/qa-class/${file}`, `notes/learning/qa-interview/${file}`];
    return [`notes/${pillId}/qa-class/${file}`, `notes/qa-class/${pillId}-${file}`];
  }
  if (pillId === "learning") return [`notes/learning/${topic}/${file}`, `notes/${topic}/${file}`];
  return [`notes/${pillId}/${topic}/${file}`, `notes/${topic}/${pillId}-${file}`];
}
// v24 fix: pill loading state. Cache Map: missing key = not started,
// undefined value = fetch running, string = loaded, null = not found/error.
// (v23 bug: .get()===undefined was also true for not-started, so the fetch
// never started and Revision/Notes/Learning sat on "Loading…" forever.)
export function notesPillState(cache, paths) {
  const list = paths || [];
  const ready = list.find(p => typeof cache.get(p) === "string");
  if (ready) return { status: "ready", path: ready, toLoad: [] };
  const toLoad = list.filter(p => !cache.has(p));
  const running = list.some(p => cache.has(p) && cache.get(p) === undefined);
  if (toLoad.length || running) return { status: "loading", path: list[0] || "", toLoad };
  return { status: "missing", path: list[0] || "", toLoad: [] };
}
// v24: which files inside a topic folder are learning-points files.
// Detailed/revision beside-the-file variants and README are not points.
export function isLearningNotesFile(file) {
  const f = String(file || "").toLowerCase();
  return f.endsWith(".md") && f !== "readme.md" && !/^(notes|revision)-day\d/.test(f); // notes-extra.md IS learning
}
// v24 build plan: notes/learning/<topic>/*.md first, old notes/<topic>/*.md
// fallback; same topic+file in both -> learning copy wins, no duplicates,
// point IDs unchanged (topicFolder + day label + name), ticks safe.
export function planLearningSections(entries) {
  const byKey = new Map();
  for (const e of entries || []) {
    if (!e || !isLearningNotesFile(e.file) || isReservedNotesFolder(e.topicFolder)) continue;
    // v37: all Q/A lives in QA Class; topic qa.md never makes a Q/A section
    if (/^(qa|q-a|qa-questions)\.md$/i.test(e.file) && topicFolderSlug(e.topicFolder) !== "qa-class") continue;
    // v38: canonical key, so notes/qa-class/scenario.md and the old
    // notes/learning/qa-interview/scenario.md are ONE section, never
    // duplicates; the new qa-class copy wins during the move.
    const key = `${topicFolderSlug(e.topicFolder)}/${String(e.file).toLowerCase()}`;
    const rank = s => s === "qa-class" ? 3 : s === "learning" ? 2 : 1;
    const prev = byKey.get(key);
    if (!prev || rank(e.source) > rank(prev.source)) byKey.set(key, e);
  }
  return [...byKey.values()].sort((a, b) =>
    topicFolderSlug(a.topicFolder).localeCompare(topicFolderSlug(b.topicFolder)) || a.file.localeCompare(b.file, undefined, { numeric: true }));
}
export function notesVariantPath(learningPath, pillId) {
  return notesVariantPaths(learningPath, pillId)[0] || "";
}
// Markdown picture ![alt](pic.png) inside a notes file: relative pictures
// resolve beside that notes file; full web links stay as they are.
export function markdownImageSrc(src, basePath = "") {
  const raw = String(src || "").trim();
  if (!raw || /^(https?:|data:|\/)/i.test(raw)) return raw;
  const dir = String(basePath || "").split("/").slice(0, -1);
  for (const part of raw.split("/")) {
    if (part === "." || part === "") continue;
    else if (part === "..") dir.pop();
    else dir.push(part);
  }
  return dir.join("/");
}

// v23 Search all: one search over points, notes lines, doubts, self
// notes and highlights. App builds entries; every result knows where
// to open (topic + day/pill or point) when tapped.
export function searchAll(query, entries, limit = 60) {
  const q = String(query || "").trim().toLowerCase();
  if (q.length < 2) return [];
  const words = q.split(/\s+/);
  const scored = [];
  for (const e of entries || []) {
    const title = String(e.title || "").toLowerCase();
    const text = String(e.text || "").toLowerCase();
    if (!words.every(w => title.includes(w) || text.includes(w))) continue;
    let score = title.includes(q) ? 0 : title.includes(words[0]) ? 1 : 2;
    if (e.type === "point") score -= 0.5;
    const at = text.indexOf(words[0]);
    const snippet = at >= 0 ? String(e.text).slice(Math.max(0, at - 40), at + 90).replace(/\s+/g, " ").trim() : String(e.text || "").slice(0, 110);
    scored.push({ ...e, snippet, score });
  }
  return scored.sort((a, b) => a.score - b.score || String(a.title).localeCompare(String(b.title))).slice(0, limit);
}

// v30 Search result -> exact place to open. A point result must land on
// that command/point bubble itself (expanded), not just its day. Notes
// and highlight results land on the exact line inside the exact
// day + pill; doubt/self-note results land on that entry in its
// My doubts / My self notes section.
export function normaliseSearchText(text) {
  return String(text || "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\s+/g, " ").trim().toLowerCase();
}
export function searchTargetFor(result = {}) {
  const base = { topicId: result.topicId || "", text: String(result.line || result.text || result.title || "") };
  if (result.type === "point")
    return { ...base, kind: "point", itemId: result.itemId || "", day: normaliseDayLabel(result.day) };
  if (result.type === "doubts" || result.type === "self-notes")
    return { ...base, kind: "personal", section: result.type, entryId: result.entryId || "" };
  if (result.type === "highlight")
    return { ...base, kind: "highlight", entryId: result.entryId || "", day: result.day || "",
      pill: result.pill || "learning", highlightText: String(result.title || "") };
  return { ...base, kind: "notes", day: result.day || "", pill: result.pill || "learning",
    path: result.path || "" };
}

// v23 Backup all, one button: one zip with app-data.json (restore file)
// + doubts/self-notes markdown per topic (highlights inside self-notes)
// + my-points markdown per topic. Token is NEVER in backup.
export function backupFiles(data, topics, personalByTopic = {}) {
  const files = [{ name: "app-data.json", text: JSON.stringify(data, null, 2) }];
  for (const topic of topics || []) {
    const slug = slugify(topic.name);
    const mine = personalByTopic[topic.id] || {};
    const doubts = mine.doubts || (data.personalNotes || []).filter(x => x.section === "doubts" && (x.topicId === topic.id || x.topicSlug === slug));
    const self = mine["self-notes"] || (data.personalNotes || []).filter(x => x.section === "self-notes" && (x.topicId === topic.id || x.topicSlug === slug));
    if (doubts.length) files.push({ name: `notes/doubts/${slug}.md`, text: personalMarkdown("doubts", topic.name, doubts) });
    const highlights = highlightsForTopic(data, topic);
    if (self.length || highlights.length) files.push({ name: `notes/self-notes/${slug}.md`, text: personalMarkdown("self-notes", topic.name, self, highlights) });
    const own = (data.items || []).filter(i => i.topicId === topic.id && i.own);
    if (own.length) files.push({ name: `notes/learning/${myPointsDownloadName(topic.name)}`, text: myPointsMarkdown(topic.name, own) });
  }
  if ((data.highlights || []).length) files.push({ name: "highlights.json", text: JSON.stringify(data.highlights, null, 2) });
  return files;
}
const CRC_TABLE = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
export function crc32(bytes) { let c = 0xffffffff; for (const b of bytes) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
// Small stored (no-compression) zip writer, no library needed.
export function makeZip(files) {
  const enc = new TextEncoder(); const chunks = []; const central = []; let offset = 0;
  const u16 = n => [n & 255, (n >> 8) & 255];
  const u32 = n => [n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >>> 24) & 255];
  for (const f of files || []) {
    const name = enc.encode(f.name); const body = enc.encode(f.text || ""); const crc = crc32(body);
    const local = new Uint8Array([0x50,0x4b,3,4, 20,0, 0,8, 0,0, 0,0, 0,0, ...u32(crc), ...u32(body.length), ...u32(body.length), ...u16(name.length), 0,0, ...name]);
    chunks.push(local, body);
    central.push(new Uint8Array([0x50,0x4b,1,2, 20,0, 20,0, 0,8, 0,0, 0,0, 0,0, ...u32(crc), ...u32(body.length), ...u32(body.length), ...u16(name.length), 0,0, 0,0, 0,0, 0,0, 0,0,0,0, ...u32(offset), ...name]));
    offset += local.length + body.length;
  }
  const centralSize = central.reduce((n, c) => n + c.length, 0);
  const end = new Uint8Array([0x50,0x4b,5,6, 0,0, 0,0, ...u16(central.length), ...u16(central.length), ...u32(centralSize), ...u32(offset), 0,0]);
  const out = new Uint8Array(offset + centralSize + end.length); let at = 0;
  for (const c of [...chunks, ...central, end]) { out.set(c, at); at += c.length; }
  return out;
}

// v23 Save to Git (auto): app writes doubts/self-notes (+highlights) and
// my points straight to GitHub with HER token, pasted once and saved
// only on this device (never in code, repo or backup). Doubts/self
// paths run no pipeline (Step 2 rule); my-points in notes/learning/
// runs pipeline once, same as a learning-notes push.
export function githubContentsUrl(path) {
  return `https://api.github.com/repos/${GITHUB_REPO}/contents/${String(path).split("/").map(encodeURIComponent).join("/")}`;
}
export function gitSavePlan(data, topics, personalByTopic = {}) {
  return backupFiles(data, topics, personalByTopic)
    .filter(f => f.name.startsWith("notes/"))
    .map(f => ({ path: f.name, text: f.text }));
}
export function todaySummary(data, items) {
  const openDoubts = (data.personalNotes || []).filter(x => x.section === "doubts" && !x.cleared).length;
  const pointDoubts = (items || []).filter(i => i.confidence === "doubt").length;
  return { doubts: openDoubts + pointDoubts, practised: (items || []).filter(i => i.practisedToday).length,
    learnt: (items || []).filter(i => i.learnt).length, total: (items || []).length };
}

export function notesPathFor(sections, topicName, label) {
  const wanted = normaliseDayLabel(label);
  return notesSectionsForTopic(sections, topicName).find(sec => normaliseDayLabel(sec.label) === wanted)?.path || "";
}

// Merge seeded notes points with her manual items. Her per-point state for
// seeded points lives in data.seededState keyed by stable seeded id.
export function mergeSeededItems(data, sections) {
  const state = data.seededState || {};
  const manualByKey = new Map();
  for (const item of data.items) {
    manualByKey.set(`${item.topicId}|${normaliseDayLabel(item.classDay)}|${slugify(item.name)}`, item);
  }
  const seeded = [];
  const hiddenManualIds = new Set();
  for (const sec of sections || []) {
    const topic = data.topics.find(t => topicFolderSlug(t.name) === topicFolderSlug(sec.topicFolder) || topicFolderSlug(t.id) === topicFolderSlug(sec.topicFolder));
    if (!topic) continue;
    for (const point of sec.points || []) {
      const dup = manualByKey.get(`${topic.id}|${normaliseDayLabel(point.classDay)}|${slugify(point.name)}`);
      if (dup && !dup.own) hiddenManualIds.add(dup.id); // own point always shows
      const st = state[point.id] || {};
      const fallback = dup || {};
      seeded.push({
        ...point,
        topicId: topic.id,
        learnt: st.learnt ?? Boolean(fallback.learnt),
        practisedToday: st.practisedToday ?? Boolean(fallback.practisedToday),
        confidence: st.confidence ?? fallback.confidence ?? "",
        lastPractisedAt: st.lastPractisedAt ?? fallback.lastPractisedAt ?? "",
        askedCount: st.askedCount ?? Math.max(point.askedCount || 0, fallback.askedCount || 0),
        mustKnow: st.mustKnow ?? (point.mustKnow || Boolean(fallback.mustKnow)),
        createdAt: ""
      });
    }
  }
  const manual = data.items.filter(i => !hiddenManualIds.has(i.id));
  return [...seeded, ...manual];
}

export function setSeededState(data, item, patch) {
  if (!data.seededState) data.seededState = {};
  data.seededState[item.id] = { ...(data.seededState[item.id] || {}), topicId: item.topicId, ...patch };
}

export function groupItemsByDay(items, notesDays = []) {
  const groups = new Map();
  const ensure = label => {
    if (!groups.has(label)) groups.set(label, []);
    return groups.get(label);
  };
  for (const note of notesDays) ensure(normaliseDayLabel(note.label));
  for (const item of items) ensure(normaliseDayLabel(item.classDay)).push(item);
  const dayNumber = label => {
    const match = label.match(/^Day (\d+)$/);
    return match ? Number(match[1]) : null;
  };
  const rank = label => label === "General / No day" ? 7 : label === "Extra notes" ? 6 : label === "Q/A questions" ? 5 : label === "Sets" ? 4 : label === "Theory" ? 3 : label === "Commands" ? 2 : label === "Scenario questions" ? 1 : dayNumber(label) !== null ? 0 : 1;
  return [...groups.entries()]
    .map(([label, groupItems]) => ({
      label,
      items: ["Scenario questions","Commands","Theory","Q/A questions"].includes(label) ? [...groupItems].sort((a,b)=>(b.askedCount||0)-(a.askedCount||0)) : groupItems,
      learnt: groupItems.filter(i => i.learnt).length
    }))
    .sort((a, b) => {
      const ra = rank(a.label), rb = rank(b.label);
      if (ra !== rb) return ra - rb;
      const ad = dayNumber(a.label), bd = dayNumber(b.label);
      if (ad !== null && bd !== null) return ad - bd;
      return a.label.localeCompare(b.label, undefined, { numeric: true });
    });
}

// --- Auto topic cards from notes folders (v9) ---
// Every folder inside notes/ is a topic: notes/linux -> 🐧 Linux card,
// notes/docker -> 🐳 Docker card, notes/aws -> ☁️ AWS later, and so on.
// Days/contents inside the folder already come from notes-data.json.
const TOPIC_FOLDER_NAMES = {
  "linux": "Linux", "docker": "Docker", "aws": "AWS", "shell-script": "Shell Script",
  "aws-assessment": "AWS Assessment", "kubernetes": "Kubernetes", "terraform": "Terraform", "git": "Git", "github": "GitHub",
  "jenkins": "Jenkins", "qa-interview": "QA Class", "qa-class": "QA Class", "devops": "DevOps", "ci-cd": "CI/CD", "python": "Python",
  "azure": "Azure", "yaml": "YAML", "helm": "Helm", "argo-cd": "Argo CD", "argocd": "Argo CD",
  "argo": "Argo CD", "prometheus": "Prometheus", "grafana": "Grafana", "ansible": "Ansible", "monitoring": "Monitoring", "security": "Security",
  "database": "Database", "networking": "Networking", "deploy": "Deploy",
  "artifacts": "Artifacts", "testing": "Testing"
};
const COMPLETED_FOLDERS = new Set(["linux", "docker", "shell-script", "git", "jenkins"]);

export function prettyTopicName(folder) {
  const slug = slugify(folder);
  if (TOPIC_FOLDER_NAMES[slug]) return TOPIC_FOLDER_NAMES[slug];
  return slug.split("-").filter(Boolean)
    .map(w => ["aws", "ci", "cd", "qa", "sql", "api"].includes(w) ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1))
    .join(" ") || "Topic";
}

export function defaultStatusForFolder(folder) {
  const slug = slugify(folder);
  if (COMPLETED_FOLDERS.has(slug)) return "completed";
  if (slug === "aws" || slug === "aws-assessment" || slug === "qa-class" || slug === "qa-interview") return "in-progress";
  return "yet-to-start";
}

// Topic cards shown in the app: only topics whose folder exists in notes/.
// A folder removed from Git -> its card disappears; her saved topic, ticks
// and seeded state stay in data, so if the folder returns, card + state
// return. Manual topics with no notes folder are hidden the same way
// (data kept in backup). sections == null means notes not loaded yet.
export function notesFolders(sections) {
  const order = ["qa-class", "linux", "shell-script", "docker", "git", "jenkins", "aws", "aws-assessment", "azure", "kubernetes", "terraform", "python", "yaml", "helm", "argo-cd", "argocd", "prometheus", "grafana", "github", "devops", "ci-cd"];
  return [...new Set((sections || []).map(sec => topicFolderSlug(sec.topicFolder)).filter(f => f && !isReservedNotesFolder(f)))]
    .sort((a, b) => (order.indexOf(a) === -1 ? 99 : order.indexOf(a)) - (order.indexOf(b) === -1 ? 99 : order.indexOf(b)) || a.localeCompare(b));
}

export function visibleTopics(data, sections) {
  if (!Array.isArray(sections)) return [...data.topics];
  const folders = notesFolders(sections);
  const byFolder = new Map();
  for (const topic of data.topics) {
    const folder = folders.find(f => topicFolderSlug(topic.name) === f || topicFolderSlug(topic.id) === f);
    if (folder && !byFolder.has(folder)) byFolder.set(folder, topic);
  }
  return folders.map(f => byFolder.get(f)).filter(Boolean);
}

// Cache-busting URL for the Refresh app button: same page, fresh copy.
// Only the query changes; localStorage data/ticks are untouched.
export function refreshUrl(href, stamp = Date.now()) {
  const url = new URL(href);
  url.searchParams.set("refresh", String(stamp));
  return url.toString();
}

// Create a topic card for every notes folder that does not have one yet.
// Existing topics are reused untouched (icon/status/ticks preserved).
// GitHub is the only source of topics now: a folder present in Git always
// shows its card (old frontend-delete hidden list is cleared for it), and a
// folder removed from Git hides its card without deleting saved state.
// If Q/A Prep has no visible topic selected, select all notes topics.
export function syncAutoTopics(data, sections) {
  const folders = notesFolders(sections);
  if (!Array.isArray(data.hiddenAutoTopics)) data.hiddenAutoTopics = [];
  const hiddenBefore = data.hiddenAutoTopics.length;
  data.hiddenAutoTopics = data.hiddenAutoTopics.filter(f => !folders.includes(f));
  const added = [];
  let renamed = false;
  for (const folder of folders) {
    const existing = data.topics.find(t => topicFolderSlug(t.name) === folder || topicFolderSlug(t.id) === folder);
    if (existing) {
      // Display-only rename QA Interview -> QA Class; id/ticks untouched.
      if (folder === "qa-class" && existing.name !== "QA Class") { existing.name = "QA Class"; renamed = true; }
      continue;
    }
    const name = prettyTopicName(folder);
    let id = folder;
    if (data.topics.some(t => t.id === id)) id = `${folder}-${Date.now().toString(36)}`;
    const topic = {
      id,
      name,
      icon: suggestedIconForTopic(name) || "⭐",
      status: defaultStatusForFolder(folder)
    };
    data.topics.push(topic);
    added.push(topic);
  }
  const visible = visibleTopics(data, sections);
  const visibleIds = visible.map(t => t.id);
  const removedTopicIds = data.topics.filter(t => !visibleIds.includes(t.id)).map(t => t.id);
  let qaChanged = false;
  const qaVisible = (data.qa.topicIds || []).filter(id => visibleIds.includes(id));
  if (qaVisible.length === 0 && visibleIds.length) {
    data.qa.topicIds = [...visibleIds];
    const linux = visible.find(t => slugify(t.name) === "linux");
    data.qa.mainTopicId = linux ? linux.id : visibleIds[0];
    qaChanged = true;
  }
  return { added, qaChanged, visibleTopicIds: visibleIds, removedTopicIds,
    changed: added.length > 0 || renamed || qaChanged || data.hiddenAutoTopics.length !== hiddenBefore };
}

// v27 Edit topics fix: unselecting the ⭐ Main topic must really remove it.
// Old save re-added main (`if (!selected.has(main)) selected.add(main)`),
// so removing Linux (the default main) never stuck. Main now moves to the
// first still-selected topic; an unselected topic is never re-added.
export function resolveQaSelection(selectedIds, mainId, visibleIds = null) {
  let ids = [...new Set(selectedIds || [])];
  if (visibleIds) ids = ids.filter(id => visibleIds.includes(id));
  const main = ids.includes(mainId) ? mainId : (ids[0] || "");
  return { topicIds: ids, mainTopicId: main };
}
export function toggleQaTopic(selectedIds, mainId, topicId, visibleIds = null) {
  const set = new Set(selectedIds || []);
  set.has(topicId) ? set.delete(topicId) : set.add(topicId);
  return resolveQaSelection([...set], mainId, visibleIds);
}

// v28: robust Q/A Interview match. Her saved topic is named "QA Interview"
// (no slash, no slug field on topics), so exact name/slug checks missed it
// and the simple page never rendered. Match any of id/name/slug/folder/
// source/path, plus the source sections/items, in any spelling.
export function isQaInterviewTopic(topic, related = []) {
  const wanted = new Set(["qa-interview", "q-a-interview", "qa", "interview-qa", "qainterview", "qa-class", "q-a-class", "qaclass", "class-qa"]);
  const norm = v => slugify(v || "");
  const compact = v => String(v || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const values = [];
  if (topic) values.push(topic.id, topic.name, topic.slug, topic.folder, topic.topicFolder, topic.source, topic.path);
  for (const r of related || []) {
    if (!r) continue;
    if (typeof r === "string") values.push(r);
    else values.push(r.topicFolder, r.folder, r.source, r.path, r.topicSlug, r.topicName);
  }
  for (const v of values) {
    if (!v) continue;
    if (wanted.has(norm(v)) || compact(v) === "qainterview" || compact(v) === "qaclass") return true;
    // source paths like notes/qa-class/scenario.md (old qa-interview too)
    if (norm(v).split("-").join("/").includes("qa/interview") || norm(v).split("-").join("/").includes("qa/class") || String(v).toLowerCase().includes("qa-interview") || String(v).toLowerCase().includes("qa-class")) return true;
  }
  // Strong content signal: the three Q/A sections together.
  const labels = new Set((related || []).map(r => typeof r === "string" ? r : (r && (r.label || r.classDay)) || ""));
  if (labels.has("Scenario questions") && labels.has("Commands") && labels.has("Theory")) return true;
  return false;
}

// v32 name for the same robust match (QA Class, folder notes/qa-class since v38).
export const isQaClassTopic = isQaInterviewTopic;

// v39: QA Class topic dropdowns. Topic comes from "Topic ·" name prefix;
// a few Dec 28 points have no prefix, infer those by name.
export const QA_TOPIC_ORDER = ["Git","Linux","Docker","Jenkins","AWS","Shell Script","Kubernetes","Other"];
export function qaTopicOf(item) {
  const name = String(item?.name || "");
  const m = name.match(/^(Git|Linux|Docker|Jenkins|AWS|Shell Script|Kubernetes)\s*·/);
  if (m) return m[1];
  if (/commit id|git sha|push rejected|non-fast-forward/i.test(name)) return "Git";
  if (/docker|dockerfile|\bCMD\b/i.test(name)) return "Docker";
  if (/jenkins/i.test(name)) return "Jenkins";
  if (/\bAWS\b|vpc|ec2/i.test(name)) return "AWS";
  return "Other";
}
export function groupQaByTopic(items) {
  const by = new Map();
  for (const i of items || []) { const t = qaTopicOf(i); if (!by.has(t)) by.set(t, []); by.get(t).push(i); }
  return QA_TOPIC_ORDER.filter(t => by.has(t)).map(t => ({ topic: t, items: by.get(t), learnt: by.get(t).filter(i=>i.learnt).length }));
}

// v42: AWS Practical Assessment inside QA Class -> Sets.
// One bubble per assessment; question on top outside tabs;
// tabs Summary | Screenshots | Detailed. Data lives in
// notes/qa-class/aws-practical-assessment/assessmentN/.
export function assessmentNumber(folder) {
  const m = String(folder || "").match(/^assessment[-_ ]?(\d+)$/i);
  return m ? Number(m[1]) : null;
}
export function screenshotCaption(file) {
  return String(file || "").replace(/\.png$/i, "")
    .replace(/^assignment\d+-\d+-/, "").replace(/[-_]+/g, " ")
    .replace(/\b\w/g, c => c.toUpperCase());
}
export const ASSESSMENT_TABS = [
  { id: "summary", label: "Summary" },
  { id: "recording", label: "Recording" },
  { id: "screenshots", label: "Screenshots" },
  { id: "detailed", label: "Detailed" }
];
export function recordingCaption(file) {
  const name = String(file || "").replace(/\.mp4$/i, "");
  const known = {
    "01-iam": "IAM role and policies",
    "02-lambda-cloudwatch": "Lambda and CloudWatch",
    "03-s3": "S3 bucket and CSV proof"
  };
  return known[name] || name.replace(/^\d+-/, "").replace(/[-_]+/g, " ")
    .replace(/\b\w/g, c => c.toUpperCase());
}
export function assessmentTabsFor(a) {
  return ASSESSMENT_TABS.filter(t =>
    t.id === "recording" ? (a?.recordings?.length > 0)
    : t.id === "screenshots" ? (a?.screenshots?.length > 0)
    : true);
}
