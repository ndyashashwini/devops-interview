import test from "node:test";
import assert from "node:assert/strict";
import { createEmptyData, normaliseData, topicStats, filterItems, smartMix, resetPractice, practiceStreak } from "../logic.js";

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

import { deleteTopic, groupItemsByDay } from "../logic.js";

test("topic status and class day survive normalise; deleted topics do not come back", () => {
  const raw = createEmptyData();
  raw.topics = [{ id: "aws", name: "AWS", icon: "☁️", status: "completed" }];
  raw.items = [item({ topicId: "aws", classDay: "Day 2" })];
  raw.qa = { topicIds: ["aws"], mainTopicId: "aws", date: "" };
  const data = normaliseData(raw);
  assert.equal(data.topics[0].status, "completed");
  assert.equal(data.items[0].classDay, "Day 2");
  assert.equal(deleteTopic(data, "aws"), true);
  assert.equal(data.topics.length, 0);
  assert.equal(data.items.length, 0);
  assert.deepEqual(normaliseData(data).topics, []);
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

import { groupItemsByDay as groupDays, notesForTopic, notesPathFor, normaliseDayLabel } from "../logic.js";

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

test("notes index maps Linux and Docker days, extra last, other topics none", () => {
  assert.deepEqual(notesForTopic("linux").map(n => n.label),
    ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7", "Extra notes"]);
  assert.deepEqual(notesForTopic("Docker").map(n => n.path),
    ["notes/docker/day1.md", "notes/docker/day2.md", "notes/docker/day3.md", "notes/docker/day4.md", "notes/docker/day5.md", "notes/docker/notes-extra.md"]);
  assert.equal(notesPathFor("LINUX", "Notes extra"), "notes/linux/notes-extra.md");
  assert.equal(notesPathFor("AWS", "Day 1"), "");
  assert.deepEqual(notesForTopic("Shell Script"), []);
});

test("notes day sections exist with zero items and extra notes items join smart mix", () => {
  const groups = groupDays([], notesForTopic("Docker"));
  assert.deepEqual(groups.map(g => g.label), ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Extra notes"]);
  assert.ok(groups.every(g => g.items.length === 0));
  const pool = [item({ id: "x", classDay: "Extra notes" }), item({ id: "y", classDay: "Day 1" })];
  assert.equal(smartMix(pool, { count: "all", random: () => 0.5 }).length, 2);
});
