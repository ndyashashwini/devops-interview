export const APP_VERSION = "20261222-5";
export const DATA_VERSION = 2;

export const DEFAULT_TOPICS = [
  { id: "linux", name: "Linux", icon: "🐧", status: "completed" },
  { id: "shell-script", name: "Shell Script", icon: "📜", status: "completed" },
  { id: "docker", name: "Docker", icon: "🐳", status: "completed" },
  { id: "git", name: "Git", icon: "🌿", status: "completed" },
  { id: "jenkins", name: "Jenkins", icon: "🔧", status: "completed" },
  { id: "aws", name: "AWS", icon: "☁️", status: "in-progress" }
];

export function createEmptyData() {
  return {
    dataVersion: DATA_VERSION,
    topics: structuredClone(DEFAULT_TOPICS),
    items: [],
    qa: { topicIds: ["linux", "docker", "aws"], mainTopicId: "linux", date: "" },
    practiceHistory: []
  };
}

export function normaliseData(raw) {
  const base = createEmptyData();
  if (!raw || typeof raw !== "object") return base;
  const topics = Array.isArray(raw.topics) ? raw.topics.filter(t => t && t.id).map(t => ({
    id: String(t.id),
    name: String(t.name || "Untitled topic"),
    icon: String(t.icon || "⭐"),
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
    createdAt: i.createdAt || ""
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
    practiceHistory: Array.isArray(raw.practiceHistory) ? raw.practiceHistory : []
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
    mostAsked: list.filter(i => i.askedCount >= 3).length
  };
}

export function filterItems(items, { topicIds = null, query = "", filter = "all", mode = "learn" } = {}) {
  const q = query.trim().toLowerCase();
  let list = items.filter(i => !topicIds || topicIds.includes(i.topicId));
  if (q) {
    list = list.filter(i => [i.name, i.meaning, i.question, i.answer, i.usedFor, i.variations, i.example]
      .join(" ").toLowerCase().includes(q));
  }
  if (filter === "most") list = list.filter(i => i.askedCount > 0).sort((a, b) => b.askedCount - a.askedCount);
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

export function resetPractice(data, topicIds = null, today = new Date().toISOString().slice(0, 10)) {
  const scoped = data.items.filter(i => !topicIds || topicIds.includes(i.topicId));
  const practised = scoped.filter(i => i.practisedToday).length;
  if (practised > 0) {
    data.practiceHistory = data.practiceHistory.filter(h => h.date !== today || h.scope !== (topicIds ? topicIds.join(",") : "all"));
    data.practiceHistory.push({ date: today, scope: topicIds ? topicIds.join(",") : "all", practised, total: scoped.length });
  }
  scoped.forEach(i => { i.practisedToday = false; });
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

export function deleteTopic(data, topicId) {
  const before = data.topics.length;
  data.topics = data.topics.filter(t => t.id !== topicId);
  data.items = data.items.filter(i => i.topicId !== topicId);
  data.qa.topicIds = data.qa.topicIds.filter(id => id !== topicId);
  if (!data.qa.topicIds.includes(data.qa.mainTopicId)) data.qa.mainTopicId = data.qa.topicIds[0] || "";
  return data.topics.length !== before;
}

export const NOTES_INDEX = {
  linux: [
    ...[1, 2, 3, 4, 5, 6, 7].map(n => ({ label: `Day ${n}`, path: `notes/linux/day${n}.md` })),
    { label: "Extra notes", path: "notes/linux/notes-extra.md" }
  ],
  docker: [
    ...[1, 2, 3, 4, 5].map(n => ({ label: `Day ${n}`, path: `notes/docker/day${n}.md` })),
    { label: "Extra notes", path: "notes/docker/notes-extra.md" }
  ]
};

export function notesForTopic(topicName) {
  return NOTES_INDEX[String(topicName || "").trim().toLowerCase()] || [];
}

export function normaliseDayLabel(label) {
  const text = String(label || "").trim();
  if (!text) return "General / No day";
  if (/^(notes\s*extra|extra\s*notes)$/i.test(text)) return "Extra notes";
  const day = text.match(/^day\s*(\d+)$/i);
  if (day) return `Day ${Number(day[1])}`;
  return text;
}

export function notesPathFor(topicName, label) {
  const wanted = normaliseDayLabel(label);
  return notesForTopic(topicName).find(n => n.label === wanted)?.path || "";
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
  const rank = label => label === "General / No day" ? 3 : label === "Extra notes" ? 2 : dayNumber(label) !== null ? 0 : 1;
  return [...groups.entries()]
    .map(([label, groupItems]) => ({
      label,
      items: groupItems,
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
