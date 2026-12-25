import test from "node:test";
import assert from "node:assert/strict";
import { createEmptyData, normaliseData, topicStats, filterItems, smartMix, resetPractice, practiceStreak, TOPIC_ICONS, suggestedIconForTopic, defaultOpenDayLabel } from "../logic.js";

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

test("topic stats and most-asked filter", () => {
  const items = [item({ askedCount: 2, learnt: true }), item({ askedCount: 5, confidence: "doubt" }), item({ topicId: "aws", askedCount: 9 })];
  assert.deepEqual(topicStats(items, "linux"), { total: 2, learnt: 1, practised: 0, doubts: 1, mostAsked: 1 });
  assert.equal(filterItems(items, { topicIds: ["linux"], filter: "most" })[0].askedCount, 5);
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

const SECTIONS = [
  { topicFolder: "linux", label: "Day 1", path: "notes/linux/day1.md", points: parseNotesMarkdown(readFileSync(new URL("../notes/linux/day1.md", import.meta.url), "utf8"), { topicFolder: "linux", classDay: "Day 1" }) },
  { topicFolder: "linux", label: "Extra notes", path: "notes/linux/notes-extra.md", points: parseNotesMarkdown(readFileSync(new URL("../notes/linux/notes-extra.md", import.meta.url), "utf8"), { topicFolder: "linux", classDay: "Extra notes" }) },
  { topicFolder: "shell-script", label: "Day 1", path: "notes/shell-script/day1.md", points: [] }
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
  assert.equal(notesPathFor(SECTIONS, "LINUX", "Notes extra"), "notes/linux/notes-extra.md");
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

import { syncAutoTopics, visibleTopics, refreshUrl, prettyTopicName, defaultStatusForFolder } from "../logic.js";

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

test("refresh URL cache-busts same page; no More topics, delete own items only", () => {
  assert.equal(refreshUrl("https://ndyashashwini.github.io/devops-interview/", 123),
    "https://ndyashashwini.github.io/devops-interview/?refresh=123");
  assert.equal(refreshUrl("https://ndyashashwini.github.io/devops-interview/?refresh=8", 99),
    "https://ndyashashwini.github.io/devops-interview/?refresh=99");
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.ok(app.includes("🔄 Refresh app"));
  assert.ok(app.includes("Refreshing…"));
  assert.ok(!app.includes("More topics"));
  assert.ok(!app.includes("delete-topic") && !app.includes("delete-item") && !app.includes("🗑"));
  assert.ok(!app.includes('data-action="add-item"')); // class points from Git; own points via add-own-point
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

test("v16 architect design: nav, today, notes personal layer, images, readiness", async () => {
  const { readinessPercent, revisionDueItems, resolveNotesImagePath, APP_VERSION } = await import("../logic.js");
  assert.equal(APP_VERSION, "20261225-16");
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  for (const label of ["Today", "Topics", "Practice", "Notes", "Summary",
    "Start 20 min", "Q/A 4 PM • 7 PM", "Detailed", "Cute notes", "Practice points",
    "My doubts", "My notes", "Highlights", "Add my own point", "caret symbol",
    "Highlight selected", "Interview readiness", "bottom-nav"])
    assert.ok(app.includes(label), label);
  assert.ok(!app.includes('"Doubts"]') && !app.includes('["doubts", "❓", "Doubts"]')); // nav is Notes, not Doubts
  assert.ok(app.includes("resolveNotesImagePath")); // markdown pictures inside topic
  assert.ok(app.includes("delete-own-point") && app.includes("item.own")); // delete own only
  const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
  assert.ok(css.includes(".bottom-nav") && css.includes(".notes-body img") && css.includes("mark{"));
  const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
  assert.ok(sw.includes("devops-interview-v16"));
  // personal layer survives normalise (migration from v15 data)
  const migrated = normaliseData({ topics: [{ id: "linux", name: "Linux", icon: "brand:linux", status: "completed" }],
    items: [{ id: "own1", topicId: "linux", name: "^ caret symbol", meaning: "Start of line", own: true, learnt: true }],
    qa: { topicIds: ["linux"], mainTopicId: "linux", date: "" },
    seededState: { "seed:linux/day-7/ssh-keygen": { learnt: true, askedCount: 1 } },
    personal: { doubts: [{ id: "d1", text: "Why private key never copy?", topicId: "linux", cleared: false }],
      notes: [{ id: "n1", title: "Mine", text: "extra", topicId: "linux" }],
      highlights: [{ id: "h1", text: "Private key stays", topicId: "linux" }] } });
  assert.equal(migrated.personal.doubts[0].text, "Why private key never copy?");
  assert.equal(migrated.personal.notes.length, 1);
  assert.equal(migrated.personal.highlights.length, 1);
  assert.equal(migrated.items[0].own, true);
  assert.equal(migrated.seededState["seed:linux/day-7/ssh-keygen"].learnt, true); // ticks safe
  const fresh = normaliseData(null);
  assert.deepEqual(fresh.personal, { doubts: [], notes: [], highlights: [] });
  assert.equal(readinessPercent([{ learnt: true, confidence: "confident", practisedToday: true }]), 100);
  assert.equal(readinessPercent([{ learnt: false, confidence: "doubt", practisedToday: false }]), 0);
  assert.equal(revisionDueItems([
    { confidence: "doubt", mustKnow: false, askedCount: 0, practisedToday: true },
    { confidence: "", mustKnow: true, askedCount: 0, practisedToday: false },
    { confidence: "confident", mustKnow: true, askedCount: 3, practisedToday: true }]).length, 2);
  assert.equal(resolveNotesImagePath("notes/linux/day7.md", "images/passwordless.png"), "notes/linux/images/passwordless.png");
  assert.equal(resolveNotesImagePath("notes/linux/day7.md", "../shared/x.png"), "notes/shared/x.png");
});
