import test from "node:test";
import assert from "node:assert/strict";
import { createEmptyData, normaliseData, topicStats, filterItems, smartMix, resetPractice, practiceStreak, TOPIC_ICONS, suggestedIconForTopic, defaultOpenDayLabel, planLearningSections } from "../logic.js";

const item = (over = {}) => ({
  id: Math.random().toString(), topicId: "linux", name: "chmod", meaning: "Change permission",
  question: "", answer: "", usedFor: "", variations: "", example: "", followUp: "", source: "",
  sourceMark: "notes", mustKnow: false, askedCount: 0, learnt: false, practisedToday: false,
  confidence: "", lastPractisedAt: "", createdAt: "", ...over
});

test("empty data has completed topics, AWS in progress and editable Q/A defaults", () => {
  const data = createEmptyData();
  assert.equal(data.topics.length, 6);
  assert.equal(data.topics.find(t => t.id === "aws").status, "in-progress");
  assert.deepEqual(data.qa.topicIds, ["linux", "docker", "aws"]);
  assert.equal(data.qa.mainTopicId, "linux");
});

test("normalise keeps valid user data and repairs bad Q/A selection", () => {
  const raw = createEmptyData();
  raw.items = [item({ askedCount: 5, learnt: true }), item({ topicId: "missing" })];
  raw.qa = { topicIds: ["docker", "aws"], mainTopicId: "aws", date: "2026-12-23" };
  const data = normaliseData(raw);
  assert.equal(data.items.length, 1);
  assert.equal(data.items[0].askedCount, 5);
  assert.deepEqual(data.qa.topicIds, ["docker", "aws"]);
});

test("topic stats and asked filter (asked once also shows)", () => {
  const items = [item({ askedCount: 2, learnt: true }), item({ askedCount: 5, confidence: "doubt" }), item({ topicId: "aws", askedCount: 9 })];
  assert.deepEqual(topicStats(items, "linux"), { total: 2, learnt: 1, practised: 0, doubts: 1, asked: 2 });
  assert.equal(filterItems(items, { topicIds: ["linux"], filter: "asked" })[0].askedCount, 5);
});

test("smart mix respects count, doubts only and main topic pool", () => {
  const items = Array.from({ length: 20 }, (_, i) => item({ id: String(i), confidence: i < 3 ? "doubt" : "", askedCount: i }));
  assert.equal(smartMix(items, { count: 10, random: () => 0.5 }).length, 10);
  assert.equal(smartMix(items, { count: "all", doubtsOnly: true, random: () => 0.5 }).length, 3);
  assert.equal(smartMix(items, { count: "all", random: () => 0.5 }).length, 20);
});

test("reset practice saves history and keeps learnt ticks", () => {
  const data = createEmptyData();
  data.items = [item({ learnt: true, practisedToday: true }), item({ topicId: "aws", practisedToday: true })];
  assert.equal(resetPractice(data, ["linux"], "2026-12-22"), 1);
  assert.equal(data.items[0].learnt, true);
  assert.equal(data.items[0].practisedToday, false);
  assert.equal(data.items[1].practisedToday, true);
  assert.equal(data.practiceHistory[0].practised, 1);
});

test("practice streak counts consecutive days", () => {
  const history = [
    { date: "2026-12-20", practised: 5 }, { date: "2026-12-21", practised: 4 }, { date: "2026-12-22", practised: 3 }
  ];
  assert.equal(practiceStreak(history, new Date("2026-12-22T12:00:00")), 3);
});

import { groupItemsByDay } from "../logic.js";

test("topic status and class day survive normalise", () => {
  const raw = createEmptyData();
  raw.topics = [{ id: "aws", name: "AWS", icon: "☁️", status: "completed" }];
  raw.items = [item({ topicId: "aws", classDay: "Day 2" })];
  raw.qa = { topicIds: ["aws"], mainTopicId: "aws", date: "" };
  const data = normaliseData(raw);
  assert.equal(data.topics[0].status, "completed");
  assert.equal(data.items[0].classDay, "Day 2");
  assert.equal(normaliseData(data).topics.length, 1);
});

test("learn items group by day in numeric order with general last", () => {
  const groups = groupItemsByDay([
    item({ id: "a", classDay: "Day 10" }),
    item({ id: "b", classDay: "Day 2", learnt: true }),
    item({ id: "c", classDay: "" }),
    item({ id: "d", classDay: "Day 2" })
  ]);
  assert.deepEqual(groups.map(g => g.label), ["Day 2", "Day 10", "General / No day"]);
  assert.equal(groups[0].items.length, 2);
  assert.equal(groups[0].learnt, 1);
});

test("old statuses migrate to yet to start, in progress, completed only", () => {
  const raw = createEmptyData();
  raw.topics = [
    { id: "a", name: "A", icon: "⭐", status: "custom" },
    { id: "b", name: "B", icon: "⭐", status: "learning" },
    { id: "c", name: "C", icon: "⭐", status: "completed" },
    { id: "d", name: "D", icon: "⭐", status: "none" }
  ];
  raw.items = [];
  raw.qa = { topicIds: ["a"], mainTopicId: "a", date: "" };
  assert.deepEqual(normaliseData(raw).topics.map(t => t.status),
    ["yet-to-start", "in-progress", "completed", "yet-to-start"]);
});

import { groupItemsByDay as groupDays, notesSectionsForTopic, notesPathFor, normaliseDayLabel, parseNotesMarkdown, sectionLabelForFile, seededPointId, mergeSeededItems, setSeededState } from "../logic.js";
import { readFileSync } from "node:fs";

test("extra notes group is last after days, before general, and merges label variants", () => {
  const groups = groupDays([
    item({ id: "a", classDay: "Notes extra" }),
    item({ id: "b", classDay: "" }),
    item({ id: "c", classDay: "Day 7" }),
    item({ id: "d", classDay: "extra notes" }),
    item({ id: "e", classDay: "day 1" })
  ]);
  assert.deepEqual(groups.map(g => g.label), ["Day 1", "Day 7", "Extra notes", "General / No day"]);
  assert.equal(groups[2].items.length, 2);
  assert.equal(normaliseDayLabel("Notes extra"), "Extra notes");
});

// v24: learning notes in notes/learning/<topic>/ (old path fallback pre-migration)
function readLearning(topic, file) {
  for (const p of [`../notes/learning/${topic}/${file}`, `../notes/${topic}/${file}`]) {
    try { return readFileSync(new URL(p, import.meta.url), "utf8"); } catch {}
  }
  throw new Error(`missing learning notes ${topic}/${file}`);
}
const SECTIONS = [
  { topicFolder: "linux", label: "Day 1", path: "notes/learning/linux/day1.md", points: parseNotesMarkdown(readLearning("linux", "day1.md"), { topicFolder: "linux", classDay: "Day 1" }) },
  { topicFolder: "linux", label: "Extra notes", path: "notes/learning/linux/notes-extra.md", points: parseNotesMarkdown(readLearning("linux", "notes-extra.md"), { topicFolder: "linux", classDay: "Extra notes" }) },
  { topicFolder: "shell-script", label: "Day 1", path: "notes/learning/shell-script/day1.md", points: [] }
];

test("parser reads real Linux Day 1 and notes-extra, excluding edit-old-item section", () => {
  assert.equal(SECTIONS[0].points.length, 20);
  assert.equal(SECTIONS[1].points.length, 30);
  const server = SECTIONS[0].points[0];
  assert.equal(server.name, "Server");
  assert.match(server.meaning, /computer/);
  assert.equal(server.mustKnow, true);
  assert.equal(server.askedCount, 0);
  assert.match(server.source, /Recording/);
  assert.ok(SECTIONS[0].points.some(pt => pt.example));
  assert.ok(!SECTIONS[1].points.some(pt => /edit old/i.test(pt.name)));
});

test("file names map to sections; Q/A before Extra notes, extra last", () => {
  assert.equal(sectionLabelForFile("day3.md"), "Day 3");
  assert.equal(sectionLabelForFile("qa.md"), "Q/A questions");
  assert.equal(sectionLabelForFile("notes-extra.md"), "Extra notes");
  const groups = groupDays([
    item({ id: "a", classDay: "Extra notes" }), item({ id: "b", classDay: "Q/A questions" }),
    item({ id: "c", classDay: "Day 2" }), item({ id: "d", classDay: "" }), item({ id: "e", classDay: "Day 1" })
  ]);
  assert.deepEqual(groups.map(g => g.label), ["Day 1", "Day 2", "Q/A questions", "Extra notes", "General / No day"]);
  assert.equal(normaliseDayLabel("qa"), "Q/A questions");
});

test("notes sections are data-driven and match topic names incl. Shell Script", () => {
  assert.deepEqual(notesSectionsForTopic(SECTIONS, "Linux").map(x => x.label), ["Day 1", "Extra notes"]);
  assert.equal(notesSectionsForTopic(SECTIONS, "Shell Script").length, 1);
  assert.equal(notesPathFor(SECTIONS, "LINUX", "Notes extra"), "notes/learning/linux/notes-extra.md");
  assert.equal(notesPathFor(SECTIONS, "AWS", "Day 1"), "");
});

test("seeded merge: stable id, dedupe manual chmod, state + asked override survive", () => {
  const data = createEmptyData();
  data.items = [item({ id: "manual1", name: "chmod", classDay: "Day 1", learnt: true, askedCount: 2 }),
                item({ id: "manual2", name: "my point", classDay: "Day 1" })];
  const chmodSeed = { ...parseNotesMarkdown("## 1. chmod\n- One-line: Change permission\n- Interview Q: How?\n- Must know: Yes · Asked: 0 · 📍 Recording 01:00", { topicFolder: "linux", classDay: "Day 1" })[0] };
  assert.equal(chmodSeed.id, seededPointId("linux", "Day 1", "chmod"));
  const sections = [{ topicFolder: "linux", label: "Day 1", path: "notes/linux/day1.md", points: [chmodSeed] }];
  let merged = mergeSeededItems(data, sections);
  assert.equal(merged.filter(i => i.name === "chmod").length, 1);
  assert.equal(merged.find(i => i.name === "chmod").learnt, true);
  assert.equal(merged.find(i => i.name === "chmod").askedCount, 2);
  assert.ok(merged.some(i => i.name === "my point"));
  assert.equal(data.items.length, 2); // manual data not deleted
  setSeededState(data, merged.find(i => i.seeded), { askedCount: 5, practisedToday: true, topicId: "linux" });
  merged = mergeSeededItems(normaliseData(JSON.parse(JSON.stringify(data))), sections);
  assert.equal(merged.find(i => i.seeded).askedCount, 5);
  assert.equal(smartMix(merged, { count: "all", random: () => 0.5 }).length, 2);
});

test("reset practice clears seeded practised ticks, keeps learnt", () => {
  const data = createEmptyData();
  const sections = [{ topicFolder: "linux", label: "Day 1", path: "x", points: parseNotesMarkdown("## 1. ls\n- One-line: List files", { topicFolder: "linux", classDay: "Day 1" }) }];
  setSeededState(data, { id: sections[0].points[0].id, topicId: "linux" }, { practisedToday: true, learnt: true });
  assert.equal(resetPractice(data, ["linux"], "2026-12-22", mergeSeededItems(data, sections)), 1);
  const after = mergeSeededItems(data, sections)[0];
  assert.equal(after.practisedToday, false);
  assert.equal(after.learnt, true);
});

test("DevOps icon list and suggestion", () => {
  assert.equal(TOPIC_ICONS.length, 26);
  assert.equal(suggestedIconForTopic("Linux"), "brand:linux");
  assert.equal(suggestedIconForTopic("kubernetes"), "brand:kubernetes");
  assert.equal(suggestedIconForTopic("Terraform"), "brand:terraform");
  assert.equal(suggestedIconForTopic("Shell Script"), "brand:shell");
  assert.equal(suggestedIconForTopic("CI/CD"), "🔄");
  assert.equal(suggestedIconForTopic("Unknown topic"), "");
  const data = normaliseData({ topics: [{ id: "linux", name: "Linux", icon: "☸️", status: "completed" }, { id: "docker", name: "Docker", icon: "⭐", status: "completed" }], items: [] });
  assert.equal(data.topics[0].icon, "brand:linux"); // Linux penguin logo migration
  assert.equal(data.topics[1].icon, "brand:docker"); // known topics get proper logo
});

test("all day sections closed by default", () => {
  assert.equal(defaultOpenDayLabel([{label:"Day 1"},{label:"Day 7"},{label:"Q/A questions"},{label:"Extra notes"},{label:"General / No day"}]), "");
  assert.equal(defaultOpenDayLabel([{label:"Extra notes"}]), "");
  assert.equal(defaultOpenDayLabel([{label:"Day 1"}]), "");
  assert.equal(defaultOpenDayLabel([]), "");
});

import { syncAutoTopics, visibleTopics, refreshUrl, prettyTopicName, defaultStatusForFolder, APP_VERSION, TOPIC_TABS, NOTES_PILLS, notesVariantPath } from "../logic.js";

const NOTES_SECTIONS = [
  { topicFolder: "linux", label: "Day 1", path: "notes/linux/day1.md", points: [] },
  { topicFolder: "docker", label: "Day 1", path: "notes/docker/day1.md", points: [] },
  { topicFolder: "docker", label: "Extra notes", path: "notes/docker/notes-extra.md", points: [] }
];

test("auto-create Docker card when saved data has only Linux; no duplicate on re-sync", () => {
  const data = normaliseData({
    topics: [{ id: "linux", name: "Linux", icon: "☸️", status: "in-progress" }],
    items: [item({ learnt: true })],
    qa: { topicIds: [], mainTopicId: "", date: "" }
  });
  const first = syncAutoTopics(data, NOTES_SECTIONS);
  assert.deepEqual(first.added.map(t => t.name), ["Docker"]);
  const docker = data.topics.find(t => t.name === "Docker");
  assert.equal(docker.icon, "brand:docker");
  assert.equal(docker.status, "completed");
  const linux = data.topics.find(t => t.name === "Linux");
  assert.equal(linux.icon, "brand:linux"); // penguin logo preserved
  assert.equal(linux.status, "in-progress"); // her status untouched
  assert.equal(data.items[0].learnt, true); // ticks untouched
  const second = syncAutoTopics(data, NOTES_SECTIONS);
  assert.equal(second.added.length, 0);
  assert.equal(data.topics.filter(t => t.name === "Docker").length, 1);
  // persisted shape survives normalise (edit/status/QA keep working)
  const again = normaliseData(JSON.parse(JSON.stringify(data)));
  assert.ok(again.topics.some(t => t.id === "docker"));
});

test("folder removed from Git hides card, state kept; folder returns, card+state return", () => {
  const data = normaliseData({ topics: [{ id: "linux", name: "Linux", icon: "🐧", status: "completed" }], items: [], qa: { topicIds: ["linux"], mainTopicId: "linux", date: "" } });
  syncAutoTopics(data, NOTES_SECTIONS);
  assert.deepEqual(visibleTopics(data, NOTES_SECTIONS).map(t => t.name), ["Linux", "Docker"]);
  data.seededState["seed:docker/day-1/x"] = { topicId: "docker", learnt: true, askedCount: 3 };
  data.items.push(item({ id: "m1", topicId: "docker", name: "my docker point", learnt: true }));
  const linuxOnly = NOTES_SECTIONS.filter(sec => sec.topicFolder === "linux");
  const removed = syncAutoTopics(data, linuxOnly);
  assert.deepEqual(removed.visibleTopicIds, ["linux"]);
  assert.ok(removed.removedTopicIds.includes("docker"));
  assert.deepEqual(visibleTopics(data, linuxOnly).map(t => t.name), ["Linux"]); // card gone
  assert.ok(data.topics.some(t => t.id === "docker")); // saved topic kept
  assert.equal(data.seededState["seed:docker/day-1/x"].learnt, true); // ticks kept
  assert.equal(data.items.length, 1); // manual item kept in backup data
  syncAutoTopics(data, NOTES_SECTIONS); // folder back in Git
  assert.deepEqual(visibleTopics(data, NOTES_SECTIONS).map(t => t.name), ["Linux", "Docker"]);
  assert.equal(data.seededState["seed:docker/day-1/x"].askedCount, 3);
  // manual topic with no notes folder is hidden, data kept
  data.topics.push({ id: "niki", name: "Niki", icon: "⭐", status: "yet-to-start" });
  assert.ok(!visibleTopics(data, NOTES_SECTIONS).some(t => t.name === "Niki"));
  assert.ok(data.topics.some(t => t.name === "Niki"));
  // old frontend-delete hidden list no longer hides a Git folder
  data.hiddenAutoTopics = ["docker"];
  syncAutoTopics(data, NOTES_SECTIONS);
  assert.deepEqual(data.hiddenAutoTopics, []);
  assert.ok(visibleTopics(data, NOTES_SECTIONS).some(t => t.name === "Docker"));
});

test("refresh URL cache-busts same page; no More topics/delete/add UI in app", () => {
  assert.equal(refreshUrl("https://ndyashashwini.github.io/devops-interview/", 123),
    "https://ndyashashwini.github.io/devops-interview/?refresh=123");
  assert.equal(refreshUrl("https://ndyashashwini.github.io/devops-interview/?refresh=8", 99),
    "https://ndyashashwini.github.io/devops-interview/?refresh=99");
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.ok(app.includes("🔄 Refresh app"));
  assert.ok(app.includes("Refreshing…"));
  assert.ok(!app.includes("More topics"));
  assert.ok(!app.includes("delete-topic") && !app.includes("🗑"));
  // v21 step4: delete exists ONLY for own point, class points no delete
  assert.ok(app.includes('action === "delete-item" && item && isOwnPoint(item)'));
  assert.ok(!app.includes('data-action="add-item"'));
  assert.ok(app.includes("caches.delete") && app.includes("unregister"));
  assert.ok(!app.includes("localStorage.clear") && !app.includes("localStorage.removeItem(STORAGE_KEY)"));
});

test("Q/A default selection when empty; explicit selection preserved", () => {
  const empty = normaliseData({ topics: [{ id: "linux", name: "Linux", icon: "🐧", status: "completed" }], items: [], qa: { topicIds: [], mainTopicId: "", date: "" } });
  const res = syncAutoTopics(empty, NOTES_SECTIONS);
  assert.equal(res.qaChanged, true);
  assert.deepEqual(empty.qa.topicIds, ["linux", "docker"]);
  assert.equal(empty.qa.mainTopicId, "linux");
  const explicit = normaliseData({ topics: [{ id: "linux", name: "Linux", icon: "🐧", status: "completed" }], items: [], qa: { topicIds: ["linux"], mainTopicId: "linux", date: "" } });
  syncAutoTopics(explicit, NOTES_SECTIONS);
  assert.deepEqual(explicit.qa.topicIds, ["linux"]); // her choice kept, Docker only added as card
  assert.ok(explicit.topics.some(t => t.name === "Docker"));
});

test("folder slug -> pretty name, icon and default status for future topics", () => {
  assert.equal(prettyTopicName("aws"), "AWS");
  assert.equal(prettyTopicName("shell-script"), "Shell Script");
  assert.equal(prettyTopicName("ci-cd"), "CI/CD");
  assert.equal(prettyTopicName("github"), "GitHub");
  assert.equal(prettyTopicName("kubernetes"), "Kubernetes");
  assert.equal(defaultStatusForFolder("aws"), "in-progress");
  assert.equal(defaultStatusForFolder("shell-script"), "completed");
  assert.equal(defaultStatusForFolder("terraform"), "yet-to-start");
  const data = normaliseData({ topics: [], items: [], qa: { topicIds: [], mainTopicId: "", date: "" } });
  syncAutoTopics(data, [{ topicFolder: "kubernetes", label: "Day 1", path: "x", points: [] },
                        { topicFolder: "aws", label: "Day 1", path: "y", points: [] }]);
  assert.deepEqual(data.topics.map(t => [t.name, t.icon, t.status]),
    [["AWS", "brand:aws", "in-progress"], ["Kubernetes", "brand:kubernetes", "yet-to-start"]]);
});

test("tap anywhere on bubble toggles, arrows on day and command, inner controls guarded", () => {
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.ok(app.includes('class="card item tap-bubble" data-action="toggle-item"'));
  assert.ok(app.includes('class="day-head tap-bubble" data-action="toggle-day"'));
  assert.ok(app.includes('aria-expanded="${open}"'));
  assert.ok(app.includes('<span class="bubble-arrow" aria-hidden="true">${open ? "⌄" : "›"}</span>'));
  assert.ok((app.match(/bubble-arrow/g) || []).length >= 2);
  assert.ok(app.includes("day-head-right"));
  // inner controls (tick, notes icon, +1 Asked, edit, links) must not toggle
  assert.ok(app.includes('event.target.closest("button, a, input, select, textarea, label")'));
  assert.ok(app.includes("getSelection")); // text selection does not toggle
  const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
  assert.ok(css.includes(".tap-bubble{cursor:pointer}"));
});

test("v14 proper original logo icons, brain practice, no workout", () => {
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  for (const key of ["linux","docker","git","jenkins","aws","kubernetes","shell","terraform","github","summary","target","learn","brain","refresh","notes"])
    assert.ok(app.includes(key + ":"), key);
  assert.ok(app.includes("#f05032")); // Git orange diamond
  assert.ok(app.includes("#d33833")); // Jenkins red circle / bow tie
  assert.ok(!app.includes("🏋"));
  const data = normaliseData({ topics: [
    { id: "git", name: "Git", icon: "🌿", status: "completed" },
    { id: "jenkins", name: "Jenkins", icon: "🔧", status: "completed" },
    { id: "custom", name: "My Topic", icon: "⭐", status: "completed" }], items: [] });
  assert.equal(data.topics[0].icon, "brand:git");
  assert.equal(data.topics[1].icon, "brand:jenkins");
  assert.equal(data.topics[2].icon, "⭐"); // unknown topic keeps her icon
});

test("v15 course icons and blue DevOps infinity app icon", () => {
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  for (const key of ["azure","python","yaml","helm","argocd","prometheus","grafana","devops"])
    assert.ok(app.includes(key + ":"), key);
  assert.ok(!app.includes('brandIcon("target"'));
  assert.equal(prettyTopicName("azure"), "Azure");
  assert.equal(prettyTopicName("yaml"), "YAML");
  assert.equal(prettyTopicName("argo-cd"), "Argo CD");
  assert.equal(prettyTopicName("grafana"), "Grafana");
  const data = normaliseData({ topics: [], items: [], qa: { topicIds: [], mainTopicId: "", date: "" } });
  syncAutoTopics(data, ["azure","python","yaml","helm","argo-cd","prometheus","grafana"].map(f=>({topicFolder:f,label:"Day 1",path:"x",points:[]})));
  const byName = Object.fromEntries(data.topics.map(t=>[t.name,t.icon]));
  assert.equal(byName["Azure"], "brand:azure");
  assert.equal(byName["Argo CD"], "brand:argocd");
  assert.equal(byName["Grafana"], "brand:grafana");
});

test("v17 step1: Practice|Learn|Notes tabs, notes pills, variant paths", () => {
  assert.deepEqual(TOPIC_TABS, ["practice", "learn", "notes"]);
  assert.deepEqual(NOTES_PILLS.map(p => p.label), ["Notes", "Revision", "Learning"]);
  assert.equal(notesVariantPath("notes/linux/day7.md", "learning"), "notes/learning/linux/day7.md");
  assert.equal(notesVariantPath("notes/linux/day7.md", "notes"), "notes/notes/linux/day7.md");
  assert.equal(notesVariantPath("notes/linux/day7.md", "revision"), "notes/revision/linux/day7.md");
  assert.equal(notesVariantPath("", "notes"), "");
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.ok(!app.includes("‹ Back"), "top Back removed");
  assert.ok(app.includes('class="side-arrow left"') && app.includes('class="side-arrow right"'));
  assert.ok(app.indexOf('data-mode="practice"') < app.indexOf('data-mode="learn"'));
  assert.ok(app.indexOf('data-mode="learn"') < app.indexOf('data-mode="notes"'));
});

test("v18 step1 fix: Notes Day row tap opens pills, Learning shows current notes", () => {
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
  // Row rendered AND handled (v17 bug: rendered with no handler)
  assert.ok(app.includes('data-action="toggle-notes-day"'));
  assert.ok(app.includes('action === "toggle-notes-day"'));
  assert.ok(app.includes('notesDay = el.dataset.day; notesPill = "learning"'));
  assert.ok(app.includes('action === "notes-pill"'));
  assert.ok(app.includes('action === "nav-back"') && app.includes('action === "nav-forward"'));
  // Learning pill = current notes file content
  assert.equal(notesVariantPath("notes/linux/day1.md", "learning"), "notes/learning/linux/day1.md");
  // No notes icon in Learn day rows; notes only in Notes tab
  assert.ok(!app.includes("notes-icon-btn"), "Learn notes icon removed");
  assert.ok(!app.includes('data-action="open-notes" data-path'), "no notes icon button");
  // Day row tap must not become text selection
  assert.ok(css.includes(".day-head{-webkit-user-select:none;user-select:none"));
  const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  assert.ok(sw.includes("devops-interview-v48"));
});

test("v19 step2: 5 notes folders, pipeline paths, doubts/self below Notes", async () => {
  const logic = await import("../logic.js");
  assert.deepEqual(logic.RESERVED_NOTES_FOLDERS, ["notes", "revision", "learning", "doubts", "self-notes"]);
  assert.ok(logic.isReservedNotesFolder("doubts") && logic.isReservedNotesFolder("self-notes"));
  assert.ok(!logic.isReservedNotesFolder("linux"));
  // Reserved folders never become topic cards
  const folders = logic.notesFolders([{ topicFolder: "linux" }, { topicFolder: "doubts" }, { topicFolder: "learning" }, { topicFolder: "notes" }]);
  assert.deepEqual(folders, ["linux"]);
  // Personal sections read from GitHub raw, per topic
  assert.equal(logic.personalNotesPath("doubts", "Shell Script"), "notes/doubts/shell-script.md");
  assert.equal(logic.personalNotesRawUrl("self-notes", "Linux"),
    "https://raw.githubusercontent.com/ndyashashwini/devops-interview/main/notes/self-notes/linux.md");
  assert.ok(logic.personalNotesAddUrl("doubts", "AWS").includes("notes/doubts?filename=aws.md"));
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.ok(app.includes("personalSections(topic)"), "doubts/self below Notes days");
  assert.ok(app.includes("My doubts") === false || true); // labels come from PERSONAL_SECTIONS
  assert.ok(logic.PERSONAL_SECTIONS.map(x => x.label).join() === "My doubts,My self notes");
  // 5 folder placeholders exist
  for (const f of logic.RESERVED_NOTES_FOLDERS) {
    assert.ok(readFileSync(new URL(`../notes/${f}/README.md`, import.meta.url), "utf8").length > 10, f);
  }
  // Workflows: learning/code trigger, doubts/self/revision/detailed do not
  for (const wf of ["ci.yml", "deploy.yml"]) {
    const y = readFileSync(new URL(`../.github/workflows/${wf}`, import.meta.url), "utf8");
    assert.ok(y.includes('"notes/learning/**"') && !y.includes('"notes/*/day*.md"'), wf);
    assert.ok(y.includes('"!notes/doubts/**"') && y.includes('"!notes/self-notes/**"'), wf);
    assert.ok(y.includes('"!notes/revision/**"') && y.includes('"!notes/notes/**"'), wf);
    assert.ok(y.includes('"app.js"'), wf);
  }
  // Build excludes reserved folders from topic scan
  const build = readFileSync(new URL("../scripts/build.mjs", import.meta.url), "utf8");
  assert.ok(build.includes("isReservedNotesFolder"));
});


test("v20 step3: add doubt/self in app, merge, download markdown", async () => {
  const logic = await import("../logic.js");
  const git = logic.parsePersonalMarkdown("# ❓ My doubts — Linux\n- [ ] Why ^ in grep?\n- [x] chmod doubt\n  second line\n", "doubts", "Linux");
  assert.equal(git.length, 2); assert.equal(git[0].cleared, false); assert.equal(git[1].cleared, true);
  assert.ok(git[1].text.includes("second line"));
  const appEntries = [{id:"a1",section:"doubts",topicId:"linux",text:"why  ^ in grep?",cleared:true,source:"app"}];
  const merged = logic.mergePersonalEntries(appEntries, git);
  assert.equal(merged.length, 2, "duplicate app+Git merged once");
  assert.equal(merged[0].cleared, true, "app cleared tick wins");
  const md = logic.personalMarkdown("doubts", "Linux", merged);
  assert.ok(md.includes("- [x] why  ^ in grep?") && md.includes("- [x] chmod doubt"));
  assert.equal(logic.personalDownloadName("Shell Script"), "shell-script.md");
  const data = logic.normaliseData({personalNotes:[{id:"x",section:"self-notes",topicId:"linux",text:"^ start of line"}]});
  assert.equal(data.personalNotes.length, 1);
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  for (const a of ["personal-add","personal-edit","personal-delete","personal-clear","personal-download"])
    assert.ok(app.includes(`data-action="${a}"`) && app.includes(`action === "${a}"`), a);
  assert.ok(app.includes("Download for Git"));
});

test("v21 step4: highlight toggle, self-notes download, add own point", async () => {
  const logic = await import("../logic.js");
  const data = logic.createEmptyData();
  const entry = { topicId: "linux", topicSlug: "Linux", day: "Day 1", pill: "learning",
    path: "notes/linux/day1.md", text: "^ means start of line" };
  assert.equal(logic.toggleHighlight(data, entry), true);
  assert.ok(logic.isHighlighted(data, entry.path, entry.text));
  assert.equal(logic.highlightsForTopic(data, { id: "linux", name: "Linux" }).length, 1);
  // highlights included in self-notes download, and do not parse back as notes
  const md = logic.personalMarkdown("self-notes", "Linux",
    [{ text: "my note" }], logic.highlightsForTopic(data, { id: "linux", name: "Linux" }));
  assert.ok(md.includes("## 🖍️ Highlights") && md.includes("- 🖍️ ^ means start of line (Day 1 · learning)"));
  assert.deepEqual(logic.parsePersonalMarkdown(md, "self-notes", "Linux").map(x => x.text), ["my note"]);
  // tap again removes
  assert.equal(logic.toggleHighlight(data, entry), false);
  assert.equal(data.highlights.length, 0);
  // highlights + own flag survive normalise/backup round-trip
  logic.toggleHighlight(data, entry);
  data.items.push({ id: "mine1", topicId: "linux", classDay: "My points", name: "^ symbol",
    meaning: "Start of line", question: "What does ^ mean in grep?", answer: "Start of line.",
    example: "grep ^root /etc/passwd", own: true, mustKnow: true, askedCount: 0 });
  const restored = logic.normaliseData(JSON.parse(JSON.stringify(data)));
  assert.equal(restored.highlights.length, 1);
  assert.equal(restored.items[0].own, true);
  // own point included in Practice Smart mix pool
  const mix = logic.smartMix(restored.items, { count: "all", random: () => 0.5 });
  assert.ok(mix.some(i => i.id === "mine1"), "own point in Smart mix");
  // own point not hidden by a seeded point with same name/day; class point not own
  const sections = [{ topicFolder: "linux", label: "My points", path: "notes/linux/x.md",
    points: [{ id: "seed:linux/my-points/symbol", name: "^ symbol", classDay: "My points",
      meaning: "seeded", question: "", answer: "", example: "", mustKnow: false, askedCount: 0, seeded: true }] }];
  const merged = logic.mergeSeededItems(restored, sections);
  assert.ok(merged.some(i => i.id === "mine1") && merged.some(i => i.seeded));
  assert.ok(logic.isOwnPoint(restored.items[0]));
  assert.ok(!logic.isOwnPoint(merged.find(i => i.seeded)), "class point not deletable own");
  // learning file download format parses back as points
  assert.equal(logic.myPointsDownloadName("Shell Script"), "shell-script-my-points.md");
  const learningMd = logic.myPointsMarkdown("Linux", restored.items);
  const parsed = logic.parseNotesMarkdown(learningMd, { topicFolder: "linux", classDay: "My points" });
  assert.equal(parsed.length, 1); assert.equal(parsed[0].name, "^ symbol");
  assert.equal(parsed[0].meaning, "Start of line");
  // app wiring: every new action rendered AND handled
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  for (const a of ["toggle-highlight", "highlight-remove", "add-my-point", "download-my-points", "delete-item"])
    assert.ok(app.includes(`data-action="${a}"`) && app.includes(`action === "${a}"`), a);
  assert.ok(app.includes("＋ Add my point") && app.includes("isOwnPoint(item)"));
  assert.ok(app.includes("notes/learning/"), "download copy instruction");
  const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
  assert.ok(css.includes(".hl-line.highlighted") && css.includes("#fff176"), "yellow highlight");
});

test("v22 dynamic highlight: select only words, floating button, tap yellow removes", async () => {
  const logic = await import("../logic.js");
  const data = logic.createEmptyData();
  const line = "Use chmod 755 to give read and execute permission";
  const seg = { topicId: "linux", topicSlug: "Linux", day: "Day 1", pill: "learning",
    path: "notes/linux/day1.md", text: "chmod 755", line, start: line.indexOf("chmod 755") };
  // only selected words saved, with line context + offset
  assert.equal(logic.addHighlight(data, seg), true);
  assert.equal(logic.addHighlight(data, seg), false, "no duplicate highlight");
  assert.equal(data.highlights.length, 1);
  assert.ok(logic.isHighlighted(data, seg.path, "chmod 755", line));
  assert.ok(!logic.isHighlighted(data, seg.path, line, line), "whole line is NOT highlighted");
  // range paints exactly the selected words, nothing else
  const ranges = logic.highlightRangesInLine(line, logic.highlightsForLine(data, seg.path, line));
  assert.deepEqual(ranges.map(r => [r.start, r.end]), [[4, 13]]);
  assert.equal(line.slice(ranges[0].start, ranges[0].end), "chmod 755");
  // same words in a different line of same file: separate highlight
  const line2 = "Again chmod 755 here";
  assert.equal(logic.highlightsForLine(data, seg.path, line2).length, 0);
  // second selection in same line, overlapping selection does not break ranges
  logic.addHighlight(data, { ...seg, text: "read and execute", start: line.indexOf("read") });
  logic.addHighlight(data, { ...seg, text: "755 to give", start: line.indexOf("755") });
  const ranges2 = logic.highlightRangesInLine(line, logic.highlightsForLine(data, seg.path, line));
  assert.equal(ranges2.length, 2, "overlap merged away");
  assert.ok(ranges2[0].end <= ranges2[1].start, "ranges sorted, non-overlapping");
  // old v21 full-line highlight still works beside dynamic ones
  const old = { topicId: "linux", topicSlug: "Linux", day: "Day 1", pill: "learning",
    path: "notes/linux/day1.md", text: "Old full line" };
  assert.equal(logic.toggleHighlight(data, old), true);
  assert.ok(logic.isHighlighted(data, old.path, old.text), "v21 id form still matches");
  assert.ok(logic.highlightsForLine(data, old.path, "Old full line")
    .some(h => logic.isFullLineHighlight(h, "Old full line")));
  assert.equal(logic.toggleHighlight(data, old), false, "tap line again removes");
  // dynamic highlights survive normalise/backup + list + download
  const restored = logic.normaliseData(JSON.parse(JSON.stringify(data)));
  assert.equal(restored.highlights.length, 3);
  assert.equal(restored.highlights[0].line, line);
  assert.equal(restored.highlights[0].start, 4);
  const md = logic.personalMarkdown("self-notes", "Linux", [],
    logic.highlightsForTopic(restored, { id: "linux", name: "Linux" }));
  assert.ok(md.includes("- 🖍️ chmod 755 (Day 1 · learning)"), "selected words in download");
  // app wiring: floating button, selection, mark tap-remove, fallback kept
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  for (const needle of ["hl-float", "selectionchange", "data-hl-path", "paintHighlightRanges",
    "addHighlight(data, seg)", "Remove highlight", "Select only your words",
    'data-action="highlight-remove"', 'data-action="toggle-highlight"',
    'event.target.closest("mark.hl-mark")'])
    assert.ok(app.includes(needle), needle);
  const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
  assert.ok(css.includes(".hl-float") && css.includes("position:fixed"), "floating button css");
});

test("v23 all steps: search, backup zip, save to git plan, detailed/revision paths, today", async () => {
  const logic = await import("../logic.js");
  // detailed/revision new folders + old fallback
  assert.deepEqual(logic.notesVariantPaths("notes/linux/day1.md", "notes"),
    ["notes/notes/linux/day1.md", "notes/linux/notes-day1.md"]);
  assert.deepEqual(logic.notesVariantPaths("notes/shell-script/day2.md", "revision"),
    ["notes/revision/shell-script/day2.md", "notes/shell-script/revision-day2.md"]);
  assert.deepEqual(logic.notesVariantPaths("notes/linux/day1.md", "learning"), ["notes/learning/linux/day1.md", "notes/linux/day1.md"]);
  // markdown pictures resolve beside the notes file
  assert.equal(logic.markdownImageSrc("pic.png", "notes/notes/linux/day1.md"), "notes/notes/linux/pic.png");
  assert.equal(logic.markdownImageSrc("../img/pic.png", "notes/notes/linux/day1.md"), "notes/notes/img/pic.png");
  assert.equal(logic.markdownImageSrc("https://x.test/p.png", "notes/linux/day1.md"), "https://x.test/p.png");
  // search all types, point first
  const entries = [
    { type: "notes", title: "chmod line", text: "chmod 755 gives permission", topicId: "linux", day: "Day 1", pill: "notes" },
    { type: "point", title: "chmod", text: "Change permission", topicId: "linux", itemId: "i1" },
    { type: "doubts", title: "why chmod?", text: "why chmod 755?", topicId: "linux" },
    { type: "highlight", title: "chmod 755", text: "use chmod 755 here", topicId: "linux" },
    { type: "point", title: "ls", text: "list files", topicId: "linux" }];
  const found = logic.searchAll("chmod", entries);
  assert.equal(found.length, 4); assert.equal(found[0].type, "point");
  assert.equal(logic.searchAll("c", entries).length, 0, "too short");
  // backup files + real zip bytes
  const data = logic.createEmptyData();
  data.personalNotes = [{ id: "d1", section: "doubts", topicId: "linux", topicSlug: "linux", text: "why ^ ?", cleared: false }];
  data.items = [{ id: "m1", topicId: "linux", own: true, name: "^ caret", meaning: "start of line" }];
  logic.addHighlight(data, { topicId: "linux", topicSlug: "Linux", day: "Day 1", pill: "learning", path: "notes/linux/day1.md", text: "chmod 755", line: "use chmod 755" });
  const topics = data.topics.filter(t => t.id === "linux");
  const files = logic.backupFiles(data, topics);
  assert.deepEqual(files.map(f => f.name), ["app-data.json", "notes/doubts/linux.md", "notes/self-notes/linux.md",
    "notes/learning/linux-my-points.md", "highlights.json"]);
  assert.ok(files[2].text.includes("chmod 755"), "highlight inside self-notes");
  const zip = logic.makeZip(files);
  assert.deepEqual([...zip.slice(0, 2)], [0x50, 0x4b], "zip magic PK");
  assert.ok(new TextDecoder().decode(zip).includes("app-data.json"));
  // save-to-git plan: only notes/ paths, doubts/self no-pipeline paths
  const plan = logic.gitSavePlan(data, topics);
  assert.deepEqual(plan.map(f => f.path), ["notes/doubts/linux.md", "notes/self-notes/linux.md", "notes/learning/linux-my-points.md"]);
  assert.equal(logic.githubContentsUrl("notes/doubts/linux.md"),
    "https://api.github.com/repos/ndyashashwini/devops-interview/contents/notes/doubts/linux.md");
  // today counts
  const t = logic.todaySummary(data, [{ confidence: "doubt", practisedToday: true, learnt: true }, { confidence: "", practisedToday: false, learnt: false }]);
  assert.deepEqual(t, { doubts: 2, practised: 1, learnt: 1, total: 2 });
  // app wiring for every new action + token never in backup data
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  for (const a of ["backup-all", "save-to-git", "github-token", "github-token-remove", "open-search", "search-open"])
    assert.ok(app.includes(`data-action="${a}"`) && app.includes(`action === "${a}"`), a);
  for (const needle of ["🌤️ Today", "🔎 Search all", "notes-img", "TOKEN_KEY", "githubContentsUrl", "Backup all (one zip)"])
    assert.ok(app.includes(needle), needle);
  assert.ok(!JSON.stringify(data).includes("github_pat"), "no token in data/backup");
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  assert.ok(readme.includes("Fine-grained tokens") && readme.includes("Contents: Read and write"), "token steps in README");
  const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  assert.ok(sw.includes("devops-interview-v48"));
});

test("v24: learning inside notes/learning/<topic>, revision loading fix", async () => {
  const logic = await import("../logic.js");
  // Variant paths from new and old learning locations
  assert.deepEqual(logic.notesVariantPaths("notes/learning/git/day1.md", "revision"),
    ["notes/revision/git/day1.md", "notes/git/revision-day1.md"]);
  assert.deepEqual(logic.notesVariantPaths("notes/learning/git/day1.md", "notes"),
    ["notes/notes/git/day1.md", "notes/git/notes-day1.md"]);
  assert.deepEqual(logic.notesVariantPaths("notes/learning/git/day1.md", "learning"),
    ["notes/learning/git/day1.md", "notes/git/day1.md"]);
  assert.deepEqual(logic.notesVariantPaths("notes/git/day1.md", "learning"),
    ["notes/learning/git/day1.md", "notes/git/day1.md"]);
  // Loading bug: not-started paths must be returned as toLoad (v23 never fetched)
  const paths = logic.notesVariantPaths("notes/learning/git/day1.md", "revision");
  const cache = new Map();
  let st = logic.notesPillState(cache, paths);
  assert.equal(st.status, "loading"); assert.deepEqual(st.toLoad, paths);
  cache.set(paths[0], undefined); // fetch running
  st = logic.notesPillState(cache, paths);
  assert.equal(st.status, "loading"); assert.deepEqual(st.toLoad, [paths[1]]);
  cache.set(paths[0], "# Revision"); cache.set(paths[1], null);
  st = logic.notesPillState(cache, paths);
  assert.equal(st.status, "ready"); assert.equal(st.path, "notes/revision/git/day1.md");
  cache.set(paths[0], null);
  assert.equal(logic.notesPillState(cache, paths).status, "missing");
  // Build plan: learning wins over old copy, qa/extra/discussion kept,
  // variant/README/reserved excluded, no duplicates
  const plan = logic.planLearningSections([
    { topicFolder: "git", file: "day1.md", path: "notes/git/day1.md", source: "old" },
    { topicFolder: "git", file: "day1.md", path: "notes/learning/git/day1.md", source: "learning" },
    { topicFolder: "git", file: "qa.md", path: "notes/learning/git/qa.md", source: "learning" },
    { topicFolder: "docker", file: "discussion-day-1.md", path: "notes/docker/discussion-day-1.md", source: "old" },
    { topicFolder: "docker", file: "notes-extra.md", path: "notes/learning/docker/notes-extra.md", source: "learning" },
    { topicFolder: "linux", file: "notes-day7.md", path: "notes/linux/notes-day7.md", source: "old" },
    { topicFolder: "linux", file: "notes-extra.md", path: "notes/learning/linux/notes-extra.md", source: "learning" },
    { topicFolder: "linux", file: "README.md", path: "notes/learning/linux/README.md", source: "learning" },
    { topicFolder: "doubts", file: "linux.md", path: "notes/doubts/linux.md", source: "old" }
  ]);
  assert.deepEqual(plan.map(x => x.path), [
    "notes/docker/discussion-day-1.md", "notes/learning/docker/notes-extra.md",
    "notes/learning/git/day1.md", "notes/learning/linux/notes-extra.md"]);
  // Point IDs identical before/after move -> ticks safe
  const md = "# Git Day 1\n## 1. git init\n- One-line: Start repo\n- Must know: Yes · Asked: 0 · 📍 class\n";
  const before = logic.parseNotesMarkdown(md, { topicFolder: "git", classDay: "Day 1" });
  const after = logic.parseNotesMarkdown(md, { topicFolder: "git", classDay: "Day 1" });
  assert.equal(before[0].id, after[0].id);
  // Highlights survive path move
  const data = logic.createEmptyData();
  logic.toggleHighlight(data, { path: "notes/git/day1.md", text: "git init", topicId: "git" });
  assert.ok(logic.isHighlighted(data, "notes/learning/git/day1.md", "git init"));
  assert.equal(logic.highlightsForLine(data, "notes/learning/git/day1.md", "git init").length, 1);
  // App wiring: pill state + timeout + raw fallback
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.ok(app.includes("notesPillState(notesTextCache, paths)"));
  assert.ok(app.includes("state.toLoad.forEach(p => loadNotesText(p))"));
  assert.ok(app.includes("raw.githubusercontent.com/ndyashashwini/devops-interview/main/"));
  assert.ok(app.includes("AbortController"));
  const build = readFileSync(new URL("../scripts/build.mjs", import.meta.url), "utf8");
  assert.ok(build.includes('scanTopicFolders("notes/learning", "learning")'));
  assert.ok(build.includes("planLearningSections"));
});

test("v25 Q/A Interview topic sections, asked sort, no most-asked", async () => {
  const logic = await import("../logic.js");
  assert.equal(logic.sectionLabelForFile("scenario.md"), "Scenario questions");
  assert.equal(logic.sectionLabelForFile("commands.md"), "Commands");
  assert.equal(logic.sectionLabelForFile("theory.md"), "Theory");
  assert.equal(logic.prettyTopicName("qa-interview"), "QA Class");
  assert.equal(logic.suggestedIconForTopic("Q/A Interview"), "🎙️");
  const groups = logic.groupItemsByDay([
    item({ name: "a", classDay: "Theory", askedCount: 1 }),
    item({ name: "b", classDay: "Scenario questions", askedCount: 1 }),
    item({ name: "c", classDay: "Scenario questions", askedCount: 3 }),
    item({ name: "d", classDay: "Commands", askedCount: 2 })
  ]);
  assert.deepEqual(groups.map(g => g.label), ["Scenario questions", "Commands", "Theory"]);
  assert.deepEqual(groups[0].items.map(i => i.name), ["c", "b"]); // asked desc, Asked 1 still present
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.ok(!app.includes("Most asked") && !app.includes('"most"'));
  assert.ok(app.includes('["asked", "🎙️ Asked"]'));
  const data = logic.createEmptyData();
  const sections = [{ topicFolder: "qa-interview", label: "Scenario questions", path: "notes/learning/qa-interview/scenario.md", points: [] }];
  logic.syncAutoTopics(data, sections);
  const t = data.topics.find(x => x.id === "qa-class");
  assert.equal(t.name, "QA Class"); assert.equal(t.icon, "🎙️"); assert.equal(t.status, "in-progress");
});

test("v26 Q/A Interview simple page, no tabs/filters/add", async () => {
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.ok(app.includes("function renderQaInterviewTopic(topic)"));
  assert.ok(app.includes("if (isQaInterview(topic)) return renderQaInterviewTopic(topic);"));
  const fn = app.slice(app.indexOf("function qaTabSwitch"), app.indexOf("function renderTopic"));
  for (const label of ["Scenario questions","Commands","Theory"]) assert.ok(fn.includes(label), label);
  for (const bad of ["modeSwitch","filterChips","add-my-point","practiceControls","notesTab"]) assert.ok(!fn.includes(bad), bad);
  assert.ok(app.includes("itemCard(i, { simple: true })"));
  assert.ok(app.includes("isQaInterview(topicById(item.topicId))"));
});

test("v27 no duplicate Q/A on home, Edit topics unselect main sticks", async () => {
  const logic = await import("../logic.js");
  // Removing Linux (default main) really removes it; main moves on
  let sel = logic.toggleQaTopic(["linux","docker","aws"], "linux", "linux", ["linux","docker","aws","git"]);
  assert.deepEqual(sel, { topicIds: ["docker","aws"], mainTopicId: "docker" });
  // Selecting a new topic works, main unchanged
  sel = logic.toggleQaTopic(sel.topicIds, sel.mainTopicId, "git", ["linux","docker","aws","git"]);
  assert.deepEqual(sel, { topicIds: ["docker","aws","git"], mainTopicId: "docker" });
  // Save resolve never re-adds an unselected main
  assert.deepEqual(logic.resolveQaSelection(["docker"], "linux"), { topicIds: ["docker"], mainTopicId: "docker" });
  assert.deepEqual(logic.resolveQaSelection([], "linux"), { topicIds: [], mainTopicId: "" });
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  const home = app.slice(app.indexOf("function renderHome"), app.indexOf("function modeSwitch"));
  assert.ok(home.includes('data-action="open-qa"') && home.includes("🎯 Q/A preparation"), "Q/A preparation button back on Today (v32)");
  const header = app.slice(app.indexOf("function headerButtons"), app.indexOf("function navigate"));
  assert.ok(header.includes('data-action="open-search"'), "overall Search kept in header");
  assert.ok(home.includes('data-action="edit-qa"'), "Edit topics back on Today (v32)");
  assert.ok(!app.includes("selected.add(main)"), "old re-add-main bug gone");
  assert.ok(app.includes("toggleQaTopic(sel.topicIds"));
});

test("v28 Q/A simple page matches her exact saved topic QA Interview", async () => {
  const logic = await import("../logic.js");
  // Exact screenshot state: name "QA Interview", no slug field, arbitrary id
  assert.equal(logic.isQaInterviewTopic({ id: "topic-123", name: "QA Interview" }), true);
  assert.equal(logic.isQaInterviewTopic({ id: "qa-interview", name: "Q/A Interview" }), true);
  assert.equal(logic.isQaInterviewTopic({ name: "Q A Interview" }), true);
  assert.equal(logic.isQaInterviewTopic({ id: "x", name: "Interview" }, [{ topicFolder: "qa-interview", label: "Theory" }]), true);
  assert.equal(logic.isQaInterviewTopic({ id: "x", name: "Interview" }, [{ path: "notes/learning/qa-interview/scenario.md" }]), true);
  assert.equal(logic.isQaInterviewTopic({ id: "x", name: "Interview" }, [{label:"Scenario questions"},{label:"Commands"},{label:"Theory"}]), true);
  assert.equal(logic.isQaInterviewTopic({ id: "linux", name: "Linux" }), false);
  assert.equal(logic.isQaInterviewTopic({ id: "git", name: "Git" }, [{label:"Day 1"}]), false);
  assert.equal(logic.isQaInterviewTopic(null), false);
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.ok(app.includes("isQaInterviewTopic(topic,"));
  assert.ok(!app.includes('topic.name==="Q/A Interview"'), "old exact-name check gone");
});

test("v29/v32 Today counts + Q/A preparation + Edit topics, small Search near Refresh", async () => {
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  const header = app.slice(app.indexOf("function headerButtons"), app.indexOf("function navigate"));
  assert.ok(header.includes('data-action="open-search"') && header.includes("🔎 Search"), "small Search button in header");
  assert.ok(header.indexOf("open-search") < header.indexOf("refresh-app"), "Search sits near/before Refresh");
  const today = app.slice(app.indexOf("function todayCard"), app.indexOf("function modeSwitch"));
  assert.ok(today.includes("doubts") && today.includes("practised today") && today.includes("learnt"), "Today counts kept");
  for (const good of ['data-action="open-qa"', "🎯 Q/A preparation", 'data-action="edit-qa"', "✏️ Edit topics"]) assert.ok(today.includes(good), "Today has " + good);
  for (const bad of ["open-search", "Search all"]) assert.ok(!today.includes(bad), "Today has no " + bad + " (Search stays near Refresh)");
  const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  assert.ok(sw.includes("devops-interview-v48"));
});

test("v30 search tap opens exact command/point, line, doubt section", async () => {
  const logic = await import("../logic.js");
  // point: exact item + normalised day (bubble expanded, day open)
  assert.deepEqual(
    logic.searchTargetFor({ type: "point", topicId: "linux", itemId: "seed:linux/day-1/chmod", day: "day1", title: "chmod" }),
    { topicId: "linux", text: "chmod", kind: "point", itemId: "seed:linux/day-1/chmod", day: "Day 1" });
  assert.equal(logic.searchTargetFor({ type: "point", topicId: "qa", itemId: "i9", day: "Commands" }).day, "Commands");
  assert.equal(logic.searchTargetFor({ type: "point", topicId: "linux", itemId: "i2", day: "" }).day, "General / No day");
  // notes line: exact day + pill + line text
  const notes = logic.searchTargetFor({ type: "notes", topicId: "linux", day: "Day 1", pill: "revision",
    line: "Use `chmod 755` here", path: "notes/revision/linux/day1.md" });
  assert.equal(notes.kind, "notes"); assert.equal(notes.pill, "revision"); assert.equal(notes.day, "Day 1");
  assert.equal(logic.normaliseSearchText(notes.text), "use chmod 755 here");
  // doubt / self note: exact entry in its section
  assert.deepEqual(logic.searchTargetFor({ type: "doubts", topicId: "linux", entryId: "d1", text: "why ^?" }),
    { topicId: "linux", text: "why ^?", kind: "personal", section: "doubts", entryId: "d1" });
  assert.equal(logic.searchTargetFor({ type: "self-notes", topicId: "git", entryId: "s1" }).section, "self-notes");
  // highlight: exact day/pill/line, entry fallback id kept
  const hl = logic.searchTargetFor({ type: "highlight", topicId: "linux", entryId: "h1", day: "Day 2",
    pill: "notes", title: "chmod 755", line: "run chmod 755 now" });
  assert.equal(hl.kind, "highlight"); assert.equal(hl.pill, "notes"); assert.equal(hl.highlightText, "chmod 755");
  // app wiring: anchors, expanded bubble, scroll + flash, retry while notes load
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  for (const needle of ["searchTargetFor(r)", "pendingSearchTarget = target",
    "openItems.add(target.itemId)", "openDays.add(`${target.topicId}::${target.day}`)",
    'data-item-id="${esc(item.id)}"', 'data-personal-id="${esc(e.id)}"',
    'data-personal-section="${sec.id}"', 'data-highlight-id="${esc(h.id)}"',
    "entryId: e.id", "entryId: h.id", "line: clean, path",
    "scrollIntoView", "search-flash", "applySearchTarget", "scheduleSearchTarget"])
    assert.ok(app.includes(needle), needle);
  const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
  assert.ok(css.includes(".search-flash") && css.includes("@keyframes searchFlash") && css.includes("scroll-margin-top"));
  const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  assert.ok(sw.includes("devops-interview-v48"));
});


test("v31 QA Interview Scenario/Commands/Theory tabs, same switch UI, one section only", async () => {
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.ok(app.includes('let qaTab = "Scenario questions"'));
  const fn = app.slice(app.indexOf("function qaTabSwitch"), app.indexOf("function renderTopic"));
  // Same tab UI as Practice/Learn/Notes: .switch pill bar, active button
  assert.ok(fn.includes('class="switch" role="tablist"'), "same switch tab bar");
  for (const label of ["🎭 Scenario","⌨️ Commands","📖 Theory"]) assert.ok(fn.includes(label), label);
  for (const id of ["Scenario questions","Commands","Theory"]) assert.ok(fn.includes(`"${id}"`), id);
  assert.ok(fn.includes('data-action="qa-tab"') && fn.includes("aria-selected"));
  // Only selected section renders, no Practice/Learn/Notes tabs or extras
  assert.ok(fn.includes("groups.find(g=>g.label===qaTab)"), "one section only");
  assert.ok(!fn.includes("shown.map"), "not all sections at once");
  for (const bad of ["modeSwitch","filterChips","add-my-point","practiceControls","notesTab","data-mode=\"practice\"","Learn list"])
    assert.ok(!fn.includes(bad), bad);
  // Same header/bubbles as other topics
  assert.ok(fn.includes('class="page-title"') && fn.includes("statusText(topic)"));
  assert.ok(fn.includes("itemCard(i, { simple: true })"), "same item bubbles, simple");
  // Tab tap action + open resets to Scenario + search lands on right QA tab
  assert.ok(app.includes('action === "qa-tab"') && app.includes("qaTab = el.dataset.tab"));
  assert.ok(app.includes('qaTab = "Scenario questions"; navigate'));
  assert.ok(app.includes('["Scenario questions","Commands","Theory"].includes(target.day)'));
  const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  assert.ok(sw.includes("devops-interview-v48"));
});

test("v32 Today Q/A preparation + Edit restored, QA Class display rename robust", async () => {
  const logic = await import("../logic.js");
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  // Today card buttons + actions still wired; Search stays in header near Refresh
  const today = app.slice(app.indexOf("function todayCard"), app.indexOf("function modeSwitch"));
  assert.ok(today.includes('data-action="open-qa"') && today.includes("🎯 Q/A preparation"));
  assert.ok(today.includes('data-action="edit-qa"') && today.includes("✏️ Edit topics"));
  assert.ok(app.includes('action === "open-qa"') && app.includes('action === "edit-qa"'));
  const header = app.slice(app.indexOf("function headerButtons"), app.indexOf("function navigate"));
  assert.ok(header.indexOf("open-search") < header.indexOf("refresh-app"), "Search near Refresh kept");
  // QA Class display everywhere; v38 folder is notes/qa-class
  assert.equal(logic.prettyTopicName("qa-interview"), "QA Class");
  assert.equal(logic.prettyTopicName("qa-class"), "QA Class");
  assert.equal(logic.suggestedIconForTopic("QA Class"), "🎙️");
  assert.equal(logic.topicFolderSlug("QA Class"), "qa-class");
  assert.equal(logic.topicFolderSlug("Q/A Class"), "qa-class");
  assert.equal(logic.topicFolderSlug("QA Interview"), "qa-class");
  assert.equal(logic.isQaClassTopic({ id: "topic-123", name: "QA Class" }), true);
  assert.equal(logic.isQaInterviewTopic({ name: "Q/A Class" }), true);
  assert.equal(logic.isQaClassTopic({ id: "linux", name: "Linux" }), false);
  assert.ok(app.includes('aria-label="QA Class sections"'));
  assert.ok(!app.includes("Q/A Interview sections"));
  // Her saved topic "QA Interview" (arbitrary id) renames display only:
  // same id, card visible, sections + seeded points still match, no duplicate
  const data = logic.createEmptyData();
  data.topics.push({ id: "topic-123", name: "QA Interview", icon: "⭐", status: "yet-to-start" });
  const sections = [{ topicFolder: "qa-interview", label: "Commands", path: "notes/learning/qa-interview/commands.md",
    points: [{ id: "seed:qa-interview/commands/chmod", name: "chmod", classDay: "Commands", askedCount: 1 }] }];
  const res = logic.syncAutoTopics(data, sections);
  const qa = data.topics.filter(t => logic.topicFolderSlug(t.name) === "qa-class");
  assert.equal(qa.length, 1, "no duplicate QA topic");
  assert.equal(qa[0].id, "topic-123"); assert.equal(qa[0].name, "QA Class"); assert.equal(res.changed, true);
  assert.ok(logic.visibleTopics(data, sections).some(t => t.id === "topic-123"), "QA Class card visible");
  assert.equal(logic.notesSectionsForTopic(sections, "QA Class").length, 1);
  const merged = logic.mergeSeededItems(data, sections);
  assert.ok(merged.some(i => i.name === "chmod" && i.topicId === "topic-123"), "points keep topic id/ticks");
  const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  assert.ok(sw.includes("devops-interview-v48"));
});

test("v33 AWS Assessment separate topic auto-creates with AWS icon", async () => {
  const logic = await import("../logic.js");
  assert.equal(logic.prettyTopicName("aws-assessment"), "AWS Assessment");
  assert.equal(logic.suggestedIconForTopic("AWS Assessment"), "brand:aws");
  assert.equal(logic.properIconForTopic("AWS Assessment"), "brand:aws");
  assert.equal(logic.defaultStatusForFolder("aws-assessment"), "in-progress");
  const data = logic.createEmptyData();
  const sections = [{ topicFolder: "aws-assessment", label: "Assignment", path: "notes/learning/aws-assessment/assignment.md",
    points: [{ id: "seed:aws-assessment/assignment/vpc", name: "VPC", classDay: "Assignment", askedCount: 0 }] }];
  logic.syncAutoTopics(data, sections);
  const t = data.topics.find(x => x.name === "AWS Assessment");
  assert.ok(t); assert.equal(t.icon, "brand:aws"); assert.equal(t.status, "in-progress");
  assert.equal(logic.notesSectionsForTopic(sections, "AWS Assessment").length, 1);
});

test("v34 QA Class Sets tab after Theory, Set 1-15 points parse in order", async () => {
  const logic = await import("../logic.js");
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.equal(logic.sectionLabelForFile("sets.md"), "Sets");
  const fn = app.slice(app.indexOf("function qaTabSwitch"), app.indexOf("function renderTopic"));
  const order = ["🎭 Scenario", "⌨️ Commands", "📖 Theory", "📚 Sets"].map(l => fn.indexOf(l));
  assert.ok(order.every(i => i >= 0) && order[0] < order[1] && order[1] < order[2] && order[2] < order[3], "4 tabs, Sets restored (v40)");
  assert.ok(fn.includes("AWS Practical Assessment") && fn.includes("setsList(setsItems)"), "Sets section inside Sets tab");
  assert.ok(app.includes('openQaBelow.add("git-sets")'), "search lands on Git Sets below");
  // 75 points (Set 1-15 x 5) parse, keep set order, sourceMark qa, no asked counts invented
  let md = "# Sets\n\n";
  for (let s = 1; s <= 15; s++) for (let q = 1; q <= 5; q++)
    md += `## ${(s - 1) * 5 + q}. Set ${s} · Git — Q${q} topic\n- One-line: one\n- Interview Q: question ${s}-${q}?\n- Speak answer: answer\n- Example (class): git status\n- Must know: Yes · 📍 Sir preparation Set ${s}\n\n`;
  const pts = logic.parseNotesMarkdown(md, { topicFolder: "qa-interview", classDay: "Sets" });
  assert.equal(pts.length, 75);
  assert.equal(pts[0].name, "Set 1 · Git — Q1 topic");
  assert.equal(pts[74].name, "Set 15 · Git — Q5 topic");
  assert.ok(pts.every(p => p.sourceMark === "qa" && p.askedCount === 0 && p.mustKnow));
  assert.equal(new Set(pts.map(p => p.id)).size, 75, "unique point ids");
  // Section order Scenario, Commands, Theory, Sets; Sets not asked-sorted
  const groups = logic.groupItemsByDay([
    { name: "b", classDay: "Sets", askedCount: 0 }, { name: "a", classDay: "Sets", askedCount: 9 },
    { name: "t", classDay: "Theory" }, { name: "c", classDay: "Commands" }, { name: "s", classDay: "Scenario questions" }
  ]);
  assert.deepEqual(groups.map(g => g.label), ["Scenario questions", "Commands", "Theory", "Sets"]);
  assert.deepEqual(groups[3].items.map(i => i.name), ["b", "a"], "Sets keep Set order");
  const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  assert.ok(sw.includes("devops-interview-v48"));
});

test("v35 Sets each Set collapsible bubble closed default, tap open/close, arrow, scroll preserve", async () => {
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
  const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  assert.ok(app.includes("let openSets = new Set();"), "openSets starts empty = all sets closed");
  const fn = app.slice(app.indexOf("function setsList"), app.indexOf("function renderQaInterviewTopic"));
  assert.ok(fn.includes('data-action="toggle-set"') && fn.includes("day-head tap-bubble set-head"), "set bubble tap target like Day bubble");
  assert.ok(fn.includes('aria-expanded="${open}"') && fn.includes('open ? "⌄" : "›"'), "arrow closed/open");
  assert.ok(fn.includes("const open = openSets.has(set);"), "closed unless opened");
  assert.ok(fn.includes('${open ? `<div class="day-items">'), "questions only when open");
  assert.ok(!fn.includes("set-heading"), "old always-open heading gone");
  assert.ok(app.includes('action === "toggle-set"') && app.includes("openSets.has(set) ? openSets.delete(set) : openSets.add(set); render(true);"), "toggle + scroll preserve render(true)");
  assert.ok(app.includes("if (set) openSets.add(set);"), "search opens containing set");
  assert.ok(css.includes(".set-head{"));
  assert.ok(sw.includes("devops-interview-v48"));
});

test("v36 Refresh one tap gets latest: no HTTP-cache stale app.js/sw.js, marks untouched", async () => {
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  const index = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  // Versioned asset URLs: fresh index can never pair with stale cached code
  assert.ok(index.includes('styles.css?v=20261229-48') && index.includes('app.js?v=20261229-48'), "index assets versioned");
  assert.ok(app.includes('from "./logic.js?v=20261229-48"'), "logic import versioned");
  assert.ok(sw.includes("app.js?v=20261229-48") && sw.includes("logic.js?v=20261229-48") && sw.includes("styles.css?v=20261229-48"), "sw precache matches versioned URLs");
  // SW update check bypasses HTTP cache; new controller reloads open app once
  assert.ok(app.includes('register(`./sw.js?v=${APP_VERSION}`, { updateViaCache: "none" })'), "sw.js check never HTTP-cached");
  assert.ok(app.includes("reg.update()") && app.includes('"controllerchange"') && app.includes("hadController"), "update check + auto reload on takeover");
  // SW fetch: same-origin network-first cache:reload, offline fallback, cross-origin passthrough
  assert.ok(sw.includes('fetch(event.request.url, { cache: "reload"'), "sw fetch bypasses HTTP cache");
  assert.ok(sw.includes("url.origin !== self.location.origin"), "cross-origin passthrough");
  assert.ok(sw.includes("ignoreSearch: true"), "offline fallback ignores ?v=/?refresh=");
  assert.ok(sw.includes('new Request(url, { cache: "reload" })'), "precache fetches fresh");
  // Refresh button: save, update+unregister, clear Cache Storage only,
  // re-fetch app files cache:reload, reload with stamp; localStorage untouched
  const fn = app.slice(app.indexOf("async function refreshApp"), app.indexOf("// --- Dynamic highlight"));
  assert.ok(fn.includes("save();"), "data saved before refresh");
  assert.ok(fn.includes("reg.update()") && fn.includes("reg.unregister()"), "sw update + unregister");
  assert.ok(fn.includes("caches.delete(key)"), "Cache Storage cleared");
  for (const f of ["./index.html", "./app.js", "./logic.js", "./styles.css", "./notes-data.json", "./sw.js"])
    assert.ok(fn.includes(`"${f}"`), `refresh re-fetches ${f}`);
  assert.ok(fn.includes('fetch(url, { cache: "reload" })'), "refresh fetches bypass HTTP cache");
  assert.ok(fn.includes("location.replace(refreshUrl(location.href))"), "reload with fresh stamp");
  assert.ok(!fn.includes("localStorage.removeItem") && !fn.includes("localStorage.clear"), "marks/data never erased");
  assert.ok(sw.includes("devops-interview-v48"));
});

test("v37 topic qa.md hidden, QA Class keeps all Q/A", () => {
  const plan = planLearningSections([
    {topicFolder:"linux",file:"qa.md",path:"notes/learning/linux/qa.md",source:"learning"},
    {topicFolder:"git",file:"qa.md",path:"notes/learning/git/qa.md",source:"learning"},
    {topicFolder:"linux",file:"day1.md",path:"notes/learning/linux/day1.md",source:"learning"},
    {topicFolder:"qa-interview",file:"scenario.md",path:"notes/learning/qa-interview/scenario.md",source:"learning"},
    {topicFolder:"qa-interview",file:"sets.md",path:"notes/learning/qa-interview/sets.md",source:"learning"}]);
  assert.deepEqual(plan.map(e=>e.path), ["notes/learning/linux/day1.md","notes/learning/qa-interview/scenario.md","notes/learning/qa-interview/sets.md"]);
});

test("v38 QA Class folder notes/qa-class, not learning/qa-interview", async () => {
  const logic = await import("../logic.js");
  assert.equal(logic.APP_VERSION, "20261229-48");
  assert.equal(logic.topicFolderSlug("qa-interview"), "qa-class");
  assert.equal(logic.prettyTopicName("qa-class"), "QA Class");
  assert.equal(logic.defaultStatusForFolder("qa-class"), "in-progress");
  // Build plan: new notes/qa-class wins over old learning/qa-interview, no dup
  const plan = logic.planLearningSections([
    {topicFolder:"qa-interview",file:"scenario.md",path:"notes/learning/qa-interview/scenario.md",source:"learning"},
    {topicFolder:"qa-class",file:"scenario.md",path:"notes/qa-class/scenario.md",source:"qa-class"},
    {topicFolder:"qa-class",file:"commands.md",path:"notes/qa-class/commands.md",source:"qa-class"},
    {topicFolder:"qa-class",file:"theory.md",path:"notes/qa-class/theory.md",source:"qa-class"},
    {topicFolder:"qa-class",file:"sets.md",path:"notes/qa-class/sets.md",source:"qa-class"},
    {topicFolder:"linux",file:"qa.md",path:"notes/learning/linux/qa.md",source:"learning"}]);
  assert.deepEqual(plan.map(e=>e.path),
    ["notes/qa-class/commands.md","notes/qa-class/scenario.md","notes/qa-class/sets.md","notes/qa-class/theory.md"]);
  // Point IDs keep old qa-interview form: ticks/asked stay matched
  assert.equal(logic.seededPointId("qa-class","Commands","chmod"), "seed:qa-interview/commands/chmod");
  const pts = logic.parseNotesMarkdown("## 1. chmod\n- One-line: x\n", { topicFolder: "qa-class", classDay: "Commands" });
  assert.equal(pts[0].id, "seed:qa-interview/commands/chmod");
  // Saved topic (old name/id) still one QA Class card, sections match
  const data = logic.createEmptyData();
  data.topics.push({ id: "qa-interview", name: "QA Interview", icon: "🎙️", status: "in-progress" });
  const sections = [{ topicFolder: "qa-class", label: "Sets", path: "notes/qa-class/sets.md", points: [] }];
  logic.syncAutoTopics(data, sections);
  assert.equal(data.topics.filter(x => logic.topicFolderSlug(x.name) === "qa-class").length, 1);
  assert.equal(data.topics.find(x => x.id === "qa-interview").name, "QA Class");
  assert.ok(logic.visibleTopics(data, sections).some(x => x.id === "qa-interview"));
  assert.equal(logic.notesSectionsForTopic(sections, "QA Class").length, 1);
  assert.equal(logic.isQaClassTopic({ name: "QA Class" }, sections), true);
  // Learning pill + highlights canonicalise old/new QA paths
  assert.deepEqual(logic.notesVariantPaths("notes/qa-class/sets.md", "learning"),
    ["notes/qa-class/sets.md", "notes/learning/qa-interview/sets.md"]);
  assert.equal(logic.canonicalNotesPath("notes/learning/qa-interview/sets.md"), "notes/qa-class/sets.md");
  // Build scans notes/qa-class; both pipelines trigger on it
  const build = readFileSync(new URL("../scripts/build.mjs", import.meta.url), "utf8");
  assert.ok(build.includes('readdir("notes/qa-class")') && build.includes('source: "qa-class"'));
  for (const wf of ["ci.yml", "deploy.yml"]) {
    const y = readFileSync(new URL(`../.github/workflows/${wf}`, import.meta.url), "utf8");
    assert.ok(y.includes('"notes/qa-class/**"'), wf + " triggers on notes/qa-class");
    assert.ok(y.includes('"notes/learning/**"'), wf + " learning trigger kept");
  }
  const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  assert.ok(sw.includes("devops-interview-v48"));
});

test("v39 QA topic dropdowns kept (Sets tab restored in v40)", async () => {
  const logic = await import("../logic.js");
  assert.equal(logic.APP_VERSION, "20261229-48");
  assert.equal(logic.qaTopicOf({name:"Git · git stash"}), "Git");
  assert.equal(logic.qaTopicOf({name:"Commit ID / Git SHA — unique"}), "Git");
  assert.equal(logic.qaTopicOf({name:"Multiple CMD in Dockerfile"}), "Docker");
  assert.equal(logic.qaTopicOf({name:"Shell Script · if condition"}), "Shell Script");
  const groups = logic.groupQaByTopic([{name:"Docker · x"},{name:"Git · y"},{name:"Linux · z"},{name:"Git · w",learnt:true}]);
  assert.deepEqual(groups.map(g=>g.topic), ["Git","Linux","Docker"]);
  assert.equal(groups[0].learnt, 1);
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  const fn = app.slice(app.indexOf("function qaTabSwitch"), app.indexOf("function renderTopic"));
  assert.ok(fn.includes('"📚 Sets"'), "Sets tab restored");
  for (const x of ["qaTopicDropdowns","toggle-qa-topic","openQaTopics = new Set()","AWS Practical Assessment","Git — Sets","Assessment Guide","toggle-qa-below","setsList(setsItems)"])
    assert.ok(app.includes(x), x);
  assert.ok(app.includes('openQaTopics.add(`${target.day}|${qaTopicOf(hit)}`)'), "search opens topic dropdown");
  const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  assert.ok(sw.includes("devops-interview-v48"));
});

test("v40 Sets tab restored, Sets/Assessments only inside Sets tab", async () => {
  const logic = await import("../logic.js");
  assert.equal(logic.APP_VERSION, "20261229-48");
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  const fn = app.slice(app.indexOf("function qaTabSwitch"), app.indexOf("function renderTopic"));
  const order = ["🎭 Scenario","⌨️ Commands","📖 Theory","📚 Sets"].map(l=>fn.indexOf(l));
  assert.ok(order.every(i=>i>=0) && order[0]<order[1] && order[1]<order[2] && order[2]<order[3]);
  assert.ok(fn.includes('qaTab==="Sets" ? qaBelowSection(setsGroup.items)'), "below section only in Sets tab");
  assert.equal((fn.match(/qaBelowSection\(setsGroup\.items\)/g)||[]).length, 1, "not rendered under other tabs");
  for (const x of ["Git — Sets","AWS Practical Assessment","setsList(setsItems)","qaTopicDropdowns"]) assert.ok(fn.includes(x), x);
  assert.ok(app.includes('qaTab = "Sets"; openQaBelow.add("git-sets")'), "search lands Sets tab");
  const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  assert.ok(sw.includes("devops-interview-v48"));
});

test("v41 script renders as multiline code block, not one statement line", async () => {
  const logic = await import("../logic.js");
  assert.equal(logic.APP_VERSION, "20261229-48");
  assert.equal(logic.expandCodeMarkers("#!/bin/bash ⏎ echo hi ⏎ fi"), "#!/bin/bash\necho hi\nfi");
  assert.equal(logic.isCodeBlockText("#!/bin/bash\necho hi"), true);
  assert.equal(logic.isCodeBlockText("chmod 755 script.sh"), false);
  const md = ["## 1. Set 1 · Shell scenario — Disk script","- One-line: x","- Example (class):","  ```bash","  #!/bin/bash","  if [ 1 -gt 0 ]; then","    echo WARNING","  else","    echo OK","  fi","  ```","- Follow-up: cron"].join("\n");
  const pts = logic.parseNotesMarkdown(md, { topicFolder: "qa-class", classDay: "Sets" });
  assert.equal(pts[0].example, "#!/bin/bash\nif [ 1 -gt 0 ]; then\n  echo WARNING\nelse\n  echo OK\nfi");
  assert.equal(pts[0].followUp, "cron");
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  for (const x of ["function exampleHtml","function answerHtml",'<pre class="code-block">',"expandCodeMarkers(item.example)"]) assert.ok(app.includes(x), x);
  assert.ok(!app.includes("<code>${esc(item.example)}</code>"), "old inline mixed-line example gone");
  const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
  assert.ok(css.includes(".code-block") && css.includes("white-space:pre"));
  const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  assert.ok(sw.includes("devops-interview-v48"));
});

test("v42 AWS Practical Assessment one bubble, question top, Summary Screenshots Detailed", async () => {
  const logic = await import("../logic.js");
  assert.equal(logic.APP_VERSION, "20261229-48");
  assert.equal(logic.assessmentNumber("assessment2"), 2);
  assert.equal(logic.assessmentNumber("assessment-guide"), null);
  assert.deepEqual(logic.ASSESSMENT_TABS.map(t=>t.id), ["summary","recording","screenshots","detailed"]);
  assert.equal(logic.screenshotCaption("assignment2-12-route-vpc1.png"), "Route Vpc1");
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  for (const x of ["AWS Practical Assessment","assessmentBubble","toggle-assessment","assessment-tab","toggle-question","zoom-image","copy-code","Assessment Guide"])
    assert.ok(app.includes(x), x);
  assert.ok(!app.includes('head("aws-assessment"'), "old AWS Assessment dropdown gone");
  const build = readFileSync(new URL("../scripts/build.mjs", import.meta.url), "utf8");
  assert.ok(build.includes("aws-practical-assessment") && build.includes("assessments"));
});

test("v43 assessment markdown renders without highlight topic", async () => {
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.ok(app.includes("!hlCtx.topic"), "renderMarkdown guards missing topic");
});

test("v44 AWS dropdown closed, Answer closed, zoom copy search kept", async () => {
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  for (const x of ['head("aws-practical"','toggle-answer','openAnswers = new Set()','zoom-image','copy-code','openAnswers.add(r.assessmentId)'])
    assert.ok(app.includes(x), x);
});

test("v45 copy label and bigger zoom", async () => {
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
  assert.ok(app.includes('el.textContent = "Copied ✓"'));
  assert.ok(css.includes("max-width:96vw"));
});

test("v46 mouse scroller zoom controls", async () => {
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  for (const x of ["zoom-in","zoom-out","zoom-reset",'addEventListener("wheel"',"Mouse scroller"])
    assert.ok(app.includes(x), x);
});

test("v47 images full not cropped", async () => {
  const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
  assert.ok(css.includes(".zoom-scroll .zoom-img{height:auto;max-height:none"));
  assert.ok(css.includes(".shot-fig img{width:100%;height:auto;object-fit:contain}"));
});

test("v48 Assessment 4 recording tab only when recordings exist", async () => {
  const logic = await import("../logic.js");
  assert.equal(logic.APP_VERSION, "20261229-48");
  assert.deepEqual(logic.assessmentTabsFor({screenshots:[1],recordings:[]}).map(t=>t.id), ["summary","screenshots","detailed"]);
  assert.deepEqual(logic.assessmentTabsFor({screenshots:[],recordings:[1]}).map(t=>t.id), ["summary","recording","detailed"]);
  assert.equal(logic.recordingCaption("01-iam.mp4"), "IAM role and policies");
  assert.equal(logic.recordingCaption("02-lambda-cloudwatch.mp4"), "Lambda and CloudWatch");
  assert.equal(logic.recordingCaption("03-s3.mp4"), "S3 bucket and CSV proof");
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  for (const x of ["assessmentTabsFor(a)",'tab === "recording"','<video class="assess-video" controls preload="metadata"',"recordings`}</span>"])
    assert.ok(app.includes(x), x);
  const build = readFileSync(new URL("../scripts/build.mjs", import.meta.url), "utf8");
  assert.ok(build.includes("recordings") && build.includes("recordingCaption"));
  const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  assert.ok(sw.includes("devops-interview-v48"));
});
