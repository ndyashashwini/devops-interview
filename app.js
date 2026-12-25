import { APP_VERSION, createEmptyData, normaliseData, topicStats, filterItems, smartMix, resetPractice, practiceStreak, groupItemsByDay, notesSectionsForTopic, notesPathFor, mergeSeededItems, setSeededState, TOPIC_ICONS, suggestedIconForTopic, defaultOpenDayLabel, syncAutoTopics, visibleTopics, refreshUrl, readinessPercent, revisionDueItems, resolveNotesImagePath, cryptoRandomId } from "./logic.js";

const STORAGE_KEY = "devops-interview-data-v1";
const THEME_KEY = "devops-interview-theme";
let data = loadData();
let view = { name: "today" };
let notesTab = "detailed";
let notesTopicId = "";
let notesPath = "";
let notesHtml = "";
let notesLoadedPath = "";
let topicViewMode = "points";
let topicMode = "learn";
let practiceView = "cards";
let practiceCount = 10;
let filter = "all";
let query = "";
let searchOpen = false;
let openItems = new Set();
let openDays = new Set();
let session = null;
let notesSections = [];
let notesState = "loading"; // loading | ready | failed (offline fallback shows saved topics)
let deferredInstall = null;

const app = document.querySelector("#app");
const modalRoot = document.querySelector("#modal-root");
const toastEl = document.querySelector("#toast");

if (localStorage.getItem(THEME_KEY) === "dark") document.body.classList.add("dark");
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredInstall = e; render(true); });
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => {});

function loadData() {
  try { return normaliseData(JSON.parse(localStorage.getItem(STORAGE_KEY))); }
  catch { return createEmptyData(); }
}
function save(message = "") {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  if (message) toast(message);
}
function toast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

// --- Proper original-style logo icons (inline SVG, offline, no CDN) ---
const BRAND_SVGS = {
  linux: `<svg viewBox="0 0 48 48"><ellipse cx="24" cy="26" rx="13" ry="17" fill="#111"/><ellipse cx="24" cy="31" rx="8" ry="11" fill="#fff"/><circle cx="20" cy="17" r="2.4" fill="#fff"/><circle cx="28" cy="17" r="2.4" fill="#fff"/><circle cx="20" cy="17" r="1.1" fill="#111"/><circle cx="28" cy="17" r="1.1" fill="#111"/><path d="M20 21h8l-4 4z" fill="#f5a623"/><ellipse cx="17" cy="44" rx="5" ry="2.4" fill="#f5a623"/><ellipse cx="31" cy="44" rx="5" ry="2.4" fill="#f5a623"/></svg>`,
  docker: `<svg viewBox="0 0 48 48"><g fill="#2496ed"><rect x="13" y="10" width="7" height="6"/><rect x="21" y="10" width="7" height="6"/><rect x="29" y="10" width="7" height="6"/><rect x="17" y="17" width="7" height="6"/><rect x="25" y="17" width="7" height="6"/></g><path d="M4 27c6 3 12 4 20 4 8 0 14-2 18-6l2 5c-3 7-11 11-21 11C13 41 6 35 4 27z" fill="#2496ed"/><circle cx="38" cy="28" r="1.6" fill="#fff"/><path d="M40 20c3-2 5-1 6 1-2 1-4 1-6 0z" fill="#2496ed"/></svg>`,
  git: `<svg viewBox="0 0 48 48"><rect x="9" y="9" width="30" height="30" rx="4" transform="rotate(45 24 24)" fill="#f05032"/><path d="M17 17v13a5 5 0 0 0 5 5h9" stroke="#fff" stroke-width="3" fill="none"/><path d="M17 24c6 0 8-3 13-5" stroke="#fff" stroke-width="3" fill="none"/><g fill="#fff"><circle cx="17" cy="16" r="3.4"/><circle cx="32" cy="18" r="3.4"/><circle cx="32" cy="35" r="3.4"/></g></svg>`,
  jenkins: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#d33833"/><ellipse cx="24" cy="19" rx="10" ry="11" fill="#f6d7b0"/><path d="M14 16c1-7 6-10 11-9-4 2-6 5-7 9z" fill="#8a8d93"/><path d="M18 20q2 2 4 0M27 20q2 2 4 0" stroke="#333" stroke-width="1.6" fill="none"/><path d="M20 26q4 3 9 0" stroke="#333" stroke-width="1.6" fill="none"/><path d="M12 44c1-8 6-12 12-12s11 4 12 12z" fill="#335061"/><path d="M24 35l-6-3v6zM24 35l6-3v6z" fill="#d33833"/><circle cx="24" cy="35" r="1.8" fill="#a11"/></svg>`,
  aws: `<svg viewBox="0 0 48 48"><text x="24" y="27" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="currentColor">aws</text><path d="M9 33c9 6 21 6 29-1" stroke="#f90" stroke-width="3.4" fill="none"/><path d="M34 28l6 3-6 3z" fill="#f90"/></svg>`,
  kubernetes: `<svg viewBox="0 0 48 48"><polygon points="24,3 40,12 44,29 34,43 14,43 4,29 8,12" fill="#326ce5"/><g stroke="#fff" stroke-width="2.6"><path d="M24 24V10M24 24l12-7M24 24l13 5M24 24l7 12M24 24l-7 12M24 24L11 29M24 24L12 17"/></g><circle cx="24" cy="24" r="4.4" fill="#fff"/></svg>`,
  shell: `<svg viewBox="0 0 48 48"><rect x="5" y="8" width="38" height="32" rx="5" fill="#263238"/><rect x="5" y="8" width="38" height="8" rx="4" fill="#37474f"/><circle cx="11" cy="12" r="1.8" fill="#ef5350"/><circle cx="17" cy="12" r="1.8" fill="#ffee58"/><circle cx="23" cy="12" r="1.8" fill="#66bb6a"/><path d="M12 23l7 5-7 5" stroke="#69f0ae" stroke-width="3" fill="none"/><path d="M23 34h11" stroke="#69f0ae" stroke-width="3"/></svg>`,
  terraform: `<svg viewBox="0 0 48 48"><g fill="#7b42bc"><polygon points="6,14 19,7 19,22 6,29"/><polygon points="21,7 34,14 34,29 21,22"/><polygon points="21,24 34,31 34,44 21,37"/><polygon points="36,14 44,18 44,31 36,27" opacity=".65"/></g></svg>`,
  github: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="#181717"/><path d="M15 17l-2-7 8 4M33 17l2-7-8 4" fill="#fff"/><ellipse cx="24" cy="26" rx="11" ry="10" fill="#fff"/><circle cx="20" cy="25" r="1.7" fill="#181717"/><circle cx="28" cy="25" r="1.7" fill="#181717"/><path d="M20 32q4 3 8 0" stroke="#181717" stroke-width="1.8" fill="none"/></svg>`,
  azure: `<svg viewBox="0 0 48 48"><path d="M28 5L10 42h9l5-11h13l4 11h7L34 5zM27 25l4-10 3 10z" fill="#0078d4"/></svg>`,
  python: `<svg viewBox="0 0 48 48"><path d="M14 6h14a8 8 0 0 1 8 8v8H22v6H14a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z" fill="#3776ab"/><path d="M34 42H20a8 8 0 0 1-8-8v-8h14v-6h8a8 8 0 0 1 8 8v6a8 8 0 0 1-8 8z" fill="#ffd343"/><circle cx="17" cy="13" r="2.4" fill="#fff"/><circle cx="31" cy="35" r="2.4" fill="#333"/></svg>`,
  yaml: `<svg viewBox="0 0 48 48"><rect x="3" y="12" width="42" height="24" rx="4" fill="#cb171e"/><text x="24" y="30" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" font-weight="800" fill="#fff">YAML</text></svg>`,
  helm: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="9" fill="none" stroke="#0f1689" stroke-width="4"/><g stroke="#0f1689" stroke-width="4"><path d="M24 3v12M24 33v12M3 24h12M33 24h12M9 9l9 9M30 30l9 9M39 9l-9 9M18 30l-9 9"/></g></svg>`,
  argocd: `<svg viewBox="0 0 48 48"><circle cx="24" cy="20" r="13" fill="#ef7b4d"/><circle cx="19" cy="19" r="2.4" fill="#fff"/><circle cx="29" cy="19" r="2.4" fill="#fff"/><path d="M13 31c-3 6 2 9 6 6M24 33v9M35 31c3 6-2 9-6 6" stroke="#ef7b4d" stroke-width="4" fill="none"/></svg>`,
  prometheus: `<svg viewBox="0 0 48 48"><path d="M24 4c3 9 13 13 13 24a13 13 0 0 1-26 0c0-7 5-11 8-16 1 4 3 6 5 7-1-6 0-11 0-15z" fill="#e6522c"/></svg>`,
  grafana: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="17" fill="none" stroke="#f46800" stroke-width="6" stroke-dasharray="70 38"/><circle cx="24" cy="24" r="6" fill="#f46800"/></svg>`,
  devops: `<svg viewBox="0 0 48 48"><rect x="2" y="8" width="44" height="32" rx="9" fill="#263238"/><path d="M17 24c-4-6-10-4-10 0s6 6 10 0c3-4 6-7 9-7 4 0 6 3 6 7s-2 7-6 7c-3 0-6-3-9-7z" fill="none" stroke="#4fc3f7" stroke-width="3.6"/></svg>`,
  summary: `<svg viewBox="0 0 48 48"><path d="M8 40V8M8 40h34" stroke="currentColor" stroke-width="3" fill="none"/><path d="M13 32l8-9 7 5 10-13" stroke="#2e9e5b" stroke-width="3.4" fill="none"/><circle cx="38" cy="15" r="3" fill="#2e9e5b"/></svg>`,
  target: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="19" fill="#fff" stroke="#d33833" stroke-width="5"/><circle cx="24" cy="24" r="10" fill="none" stroke="#d33833" stroke-width="5"/><circle cx="24" cy="24" r="3.6" fill="#d33833"/></svg>`,
  learn: `<svg viewBox="0 0 48 48"><path d="M24 13c-4-4-10-5-16-4v29c6-1 12 0 16 4 4-4 10-5 16-4V9c-6-1-12 0-16 4z" fill="#4a7fb5"/><path d="M24 13v29" stroke="#fff" stroke-width="2.6"/></svg>`,
  brain: `<svg viewBox="0 0 48 48"><path d="M24 8a9 9 0 0 1 9 9 9 9 0 0 1 4 8 9 9 0 0 1-6 9 8 8 0 0 1-7 5zM24 8a9 9 0 0 0-9 9 9 9 0 0 0-4 8 9 9 0 0 0 6 9 8 8 0 0 0 7 5z" fill="#f2a7bb" stroke="#d96c8a" stroke-width="2"/><path d="M24 8v31" stroke="#d96c8a" stroke-width="2"/></svg>`,
  refresh: `<svg viewBox="0 0 48 48"><path d="M39 24a15 15 0 1 1-4-10" stroke="#2e9e5b" stroke-width="4" fill="none"/><path d="M36 5v11H25" stroke="#2e9e5b" stroke-width="4" fill="none"/></svg>`,
  notes: `<svg viewBox="0 0 48 48"><path d="M13 5h16l7 8v30H13z" fill="#fff" stroke="#8a8d93" stroke-width="2.4"/><path d="M29 5v8h7" fill="#e8e8e8"/><path d="M18 20h13M18 26h13M18 32h9" stroke="#4a7fb5" stroke-width="2.6"/></svg>`
};
function brandIcon(icon, cls = "brand-icon") {
  const key = String(icon || "").startsWith("brand:") ? String(icon).slice(6) : String(icon || "");
  if (BRAND_SVGS[key]) return `<span class="${cls}" aria-hidden="true">${BRAND_SVGS[key]}</span>`;
  return esc(icon || "⭐");
}
function topicIcon(topic, cls) { return brandIcon(topic?.icon, cls); }

function esc(value = "") {
  return String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function topicById(id) { return data.topics.find(t => t.id === id); }
function shownTopics() {
  if (notesState === "ready") return visibleTopics(data, notesSections);
  if (notesState === "failed") return data.topics;
  return [];
}
function allItems() {
  const items = mergeSeededItems(data, notesSections);
  if (notesState !== "ready") return items;
  const ids = new Set(shownTopics().map(t => t.id));
  return items.filter(i => ids.has(i.topicId));
}
function findItem(id) { return allItems().find(i => i.id === id); }
function updateItem(item, patch) {
  if (item.seeded) setSeededState(data, item, patch);
  else Object.assign(data.items.find(i => i.id === item.id) || {}, patch);
  Object.assign(item, patch);
}
function statusText(topic) {
  return {
    "yet-to-start": "⏳ Yet to start",
    "in-progress": "🔄 In progress",
    completed: "✅ Completed"
  }[topic.status] || "⏳ Yet to start";
}
function statusOptions(selected) {
  return [["yet-to-start", "⏳ Yet to start"], ["in-progress", "🔄 In progress"], ["completed", "✅ Completed"]]
    .map(([id, label]) => `<option value="${id}" ${selected === id ? "selected" : ""}>${label}</option>`).join("");
}
function sourceLabel(mark) {
  return { notes: "📝 Notes", qa: "🎙️ Only Q/A", both: "📝🎙️ Notes + Q/A", reference: "🔗 Reference" }[mark] || "📝 Notes";
}
function askedBadge(item) {
  if (!item.askedCount) return "";
  return `<span class="badge ${item.askedCount >= 3 ? "hot" : ""}">🎙️ Asked ${item.askedCount}×</span>${item.askedCount >= 3 ? '<span class="badge">🔥 Most asked</span>' : ""}`;
}

function render(preserveScroll = false) {
  const y = preserveScroll ? window.scrollY : 0;
  if (view.name === "today" || view.name === "home") renderToday();
  else if (view.name === "topics") renderTopics();
  else if (view.name === "practice") renderPracticePage();
  else if (view.name === "notes") renderNotesPage();
  else if (view.name === "topic") renderTopic(view.topicId);
  else if (view.name === "qa") renderQa();
  else if (view.name === "summary") renderSummary();
  // Only navigation goes to top. In-place taps (dropdowns, ticks, filters)
  // keep the reader exactly where they are studying.
  window.scrollTo({ top: preserveScroll ? y : 0, behavior: "instant" });
}

function headerButtons() {
  return `<div class="row">
    <button class="btn refresh-btn" data-action="refresh-app" title="Get latest version and notes from GitHub">${brandIcon("refresh","brand-icon sm")} Refresh app</button>
    ${deferredInstall ? '<button class="btn" data-action="install">⬇️ Install app</button>' : ""}
    <button class="icon-btn" data-action="theme" aria-label="Change light or dark mode">${document.body.classList.contains("dark") ? "☀️" : "🌙"}</button>
  </div>`;
}


// --- v16 architect design: Today / Topics / Practice / Notes / Summary ---
function bottomNav(active) {
  const tabs = [["today", "🏠", "Today"], ["topics", "📚", "Topics"], ["practice", "🧠", "Practice"], ["notes", "📝", "Notes"], ["summary", "📈", "Summary"]];
  return `<nav class="bottom-nav" aria-label="Main">${tabs.map(([id, icon, label]) =>
    `<button class="${active === id ? "active" : ""}" data-action="nav" data-nav="${id}"><span>${icon}</span>${label}</button>`).join("")}</nav>`;
}
function pageShell(active, inner) {
  return `<main class="wrap">
    <div class="topbar"><div class="brand"><h1>${brandIcon("devops", "brand-icon lg")} DevOps Interview</h1><p>Learn • Practise • Crack it</p></div>${headerButtons()}</div>
    ${inner}
    <p class="footer-note">Version ${APP_VERSION} · Notes from GitHub · Your ticks, doubts, highlights and my notes saved in this app on this device.</p>
  </main>${bottomNav(active)}`;
}
function personalDoubts() { return data.personal?.doubts || []; }
function doubtCount() {
  return allItems().filter(i => i.confidence === "doubt").length + personalDoubts().filter(d => !d.cleared).length;
}
function latestSection() {
  const main = topicById(data.qa.mainTopicId);
  const secs = main ? notesSectionsForTopic(notesSections, main.name) : notesSections;
  const days = secs.filter(s => /^Day \d+$/.test(s.label)).sort((a, b) => Number(a.label.slice(4)) - Number(b.label.slice(4)));
  return { topic: main, section: days[days.length - 1] || secs[secs.length - 1] || null };
}
function renderToday() {
  const items = allItems();
  const due = revisionDueItems(items);
  const { topic, section } = latestSection();
  const qaTopics = shownTopics().filter(t => data.qa.topicIds.includes(t.id));
  const hour = new Date().getHours();
  const greet = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  app.innerHTML = pageShell("today", `
    <h2 class="page-title">${greet} Yashashwini 💛</h2>
    <section class="today-grid">
      <div class="card today-card"><b>🎓 Today's class</b><p>${topic ? `${topicIcon(topic, "brand-icon sm")} ${esc(topic.name)}` : "DevOps"}${section ? ` · ${esc(section.label)}` : ""}</p>
        ${section ? `<button class="btn" data-action="open-notes" data-path="${esc(section.path)}" data-title="${esc(topic?.name || "")} · ${esc(section.label)} notes">📖 Detailed notes</button>` : ""}</div>
      <div class="card today-card"><b>🧠 Revision due</b><p><span class="big-num">${due.length}</span> points</p><p class="muted small">Doubts + must know + most asked, not practised today</p></div>
      <div class="card today-card"><b>❓ My doubts</b><p><span class="big-num">${doubtCount()}</span> to clear</p><button class="btn" data-action="nav" data-nav="notes" data-notes-tab="doubts">See doubts</button></div>
      <div class="card today-card"><b>🎙️ Q/A today</b><p>4 PM • 7 PM</p><p class="muted small">${qaTopics.map(t => esc(t.name)).join(" · ") || "Edit topics in Practice"}</p></div>
    </section>
    <button class="btn primary block start-btn" data-action="start-today">▶ Start 20 min</button>
    <div class="mode-row">
      <button class="card mode-card" data-action="nav" data-nav="notes" data-notes-tab="cute"><b>🎨 5 min</b><span>Cute glance</span></button>
      <button class="card mode-card" data-action="start-today"><b>🧠 20 min</b><span>Practice</span></button>
      <button class="card mode-card" data-action="nav" data-nav="notes" data-notes-tab="detailed"><b>📚 1 hour</b><span>Deep study</span></button>
    </div>
    <section class="card"><b>✅ Before Q/A checklist</b>
      <p>☐ Cute notes glance &nbsp; ☐ Smart mix practice &nbsp; ☐ Doubts list &nbsp; ☐ 🔥 Most asked</p>
      <p class="muted small">🔥 ${practiceStreak(data.practiceHistory)} day streak · ${items.filter(i => i.practisedToday).length} practised today · Readiness ${readinessPercent(items)}%</p>
    </section>
    ${session ? sessionCard() : ""}`);
  bindCommon();
}
function renderTopics() {
  app.innerHTML = pageShell("topics", `
    <h2 class="page-title">📚 Topics</h2>
    <input class="search" id="search" placeholder="Search topic or point…" value="${esc(query)}" style="margin:14px 0">
    ${query.trim() ? `<div class="section-title"><h2>Matching points</h2></div>${filterItems(allItems(), { query }).slice(0, 30).map(i => itemCard(i, { showTopic: true })).join("") || '<div class="card empty">No points match.</div>'}` : ""}
    <section class="topic-grid">
      ${notesState === "loading" ? '<div class="card empty">Loading topics from notes…</div>' : ""}
      ${shownTopics().map(topic => {
        const s = topicStats(allItems(), topic.id);
        const ready = readinessPercent(allItems().filter(i => i.topicId === topic.id));
        return `<article class="topic-card-wrap">
          <button class="topic-card ${topic.status === "in-progress" ? "learning" : ""}" data-action="open-topic" data-id="${topic.id}">
            <div class="topic-icon">${topicIcon(topic, "brand-icon xl")}</div>
            <div class="topic-name">${esc(topic.name)}</div>
            <div class="muted small">${statusText(topic)}</div>
            <div class="small" style="margin-top:8px">${s.total} points · ${s.learnt} learnt · Readiness ${ready}%</div>
            <div class="progress"><div style="width:${ready}%"></div></div>
          </button>
          <div class="topic-card-actions"><button class="card-icon-btn" data-action="edit-topic" data-id="${topic.id}" aria-label="Edit ${esc(topic.name)}">✏️</button></div>
        </article>`;
      }).join("")}
    </section>`);
  bindCommon();
}
function renderPracticePage() {
  const topics = shownTopics().filter(t => data.qa.topicIds.includes(t.id));
  const pool = allItems().filter(i => data.qa.topicIds.includes(i.topicId));
  const most = [...pool].filter(i => i.askedCount > 0).sort((a, b) => b.askedCount - a.askedCount).slice(0, 5);
  app.innerHTML = pageShell("practice", `
    <h2 class="page-title">🧠 Practice</h2>
    <section class="qa-card" style="margin-top:14px">
      <div class="qa-head"><div class="qa-title">${brandIcon("devops")} Interview Q/A Prep</div><span class="pill accent">Q/A 4 PM • 7 PM</span></div>
      <div class="qa-topics">${topics.map(t => `${topicIcon(t, "brand-icon sm")} ${esc(t.name)}${t.id === data.qa.mainTopicId ? " ⭐ main" : ""}`).join(" · ") || "No topic selected"}</div>
      <p class="muted small">🔥 Most asked · ⭐ Must know · 🎙️ Asked before · ${pool.length} points ready</p>
      ${most.map(i => `<div class="row between small" style="padding:6px 0;border-top:1px solid var(--border)"><span>${esc(i.name)}</span>${askedBadge(i)}</div>`).join("")}
      <div class="row" style="margin-top:12px"><button class="btn" data-action="edit-qa">✏️ Edit topics</button>
      <button class="btn" data-action="open-qa">🎙️ Q/A list</button></div>
    </section>
    <div style="margin-top:14px">${practiceControls(data.qa.topicIds, data.qa.mainTopicId)}${sessionCard()}</div>
    ${practiceView === "list" ? filterChips() + listSection(data.qa.topicIds, true) : ""}`);
  bindCommon();
}
function notesTabs() {
  const tabs = [["detailed", "📖 Detailed"], ["cute", "🎨 Cute notes"], ["mine", "✍️ My notes"], ["highlights", "🖍️ Highlights"], ["doubts", "❓ My doubts"]];
  return `<div class="learn-bar">${tabs.map(([id, label]) => `<button class="chip ${notesTab === id ? "active" : ""}" data-action="notes-tab" data-tab="${id}">${label}</button>`).join("")}</div>`;
}
function sectionPicker() {
  const topics = shownTopics();
  if (!notesTopicId || !topics.some(t => t.id === notesTopicId)) notesTopicId = data.qa.mainTopicId || topics[0]?.id || "";
  const topic = topicById(notesTopicId);
  const secs = topic ? notesSectionsForTopic(notesSections, topic.name) : [];
  if (!notesPath || !secs.some(s => s.path === notesPath)) notesPath = (secs.filter(s => /^Day/.test(s.label)).pop() || secs[0])?.path || "";
  return `<div class="two">
    <div class="field"><label>Topic</label><select id="notes-topic">${topics.map(t => `<option value="${t.id}" ${t.id === notesTopicId ? "selected" : ""}>${esc(t.name)}</option>`).join("")}</select></div>
    <div class="field"><label>Day / section</label><select id="notes-section">${secs.map(s => `<option value="${esc(s.path)}" ${s.path === notesPath ? "selected" : ""}>${esc(s.label)} · ${s.points.length} points</option>`).join("")}</select></div>
  </div>`;
}
function bindSectionPicker() {
  document.querySelector("#notes-topic")?.addEventListener("change", e => { notesTopicId = e.target.value; notesPath = ""; notesHtml = ""; render(true); });
  document.querySelector("#notes-section")?.addEventListener("change", e => { notesPath = e.target.value; notesHtml = ""; render(true); });
}
async function loadNotesInto(path) {
  if (!path || notesLoadedPath === path) return;
  notesLoadedPath = path;
  try {
    const r = await fetch(`./${path}`);
    if (!r.ok) throw new Error("not found");
    notesHtml = renderMarkdown(await r.text(), path);
  } catch { notesHtml = `<p>Notes could not be loaded. Check internet once, then Refresh app.</p>`; }
  if (view.name === "notes" || view.name === "topic") render(true);
}
function applyHighlights(root) {
  const texts = (data.personal?.highlights || []).map(h => h.text).filter(t => t && t.length > 2);
  if (!root || !texts.length) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    for (const text of texts) {
      const idx = node.nodeValue.indexOf(text);
      if (idx === -1) continue;
      const mark = document.createElement("mark");
      mark.textContent = text;
      const after = node.splitText(idx);
      after.splitText(text.length);
      node.parentNode.replaceChild(mark, after);
      break;
    }
  }
}
function detailedNotesBlock() {
  const topic = topicById(notesTopicId);
  const sec = notesSections.find(s => s.path === notesPath);
  loadNotesInto(notesPath);
  return `${sectionPicker()}
    <div class="row" style="margin:12px 0">
      <button class="btn" data-action="highlight-selection">🖍️ Highlight selected</button>
      <button class="btn" data-action="add-my-note" data-topic="${notesTopicId}">✍️ My note</button>
      <button class="btn" data-action="add-my-doubt" data-topic="${notesTopicId}">❓ Doubt</button>
    </div>
    <section class="card notes-body" id="detailed-notes"><h3>${topic ? esc(topic.name) : ""} · ${sec ? esc(sec.label) : ""}</h3>
    ${notesHtml || '<p class="muted">Loading notes…</p>'}</section>`;
}
function cuteNotesBlock() {
  const topic = topicById(notesTopicId);
  const sec = notesSections.find(s => s.path === notesPath);
  loadNotesInto(notesPath);
  const points = (sec?.points || []).slice(0, 6);
  const colours = ["🔵", "🟢", "🟠", "🟣", "🔴", "🟡"];
  return `${sectionPicker()}
    <section class="card cute-card" style="margin-top:12px">
      <h3>🎨 ${topic ? esc(topic.name) : ""} · ${sec ? esc(sec.label) : ""} — cute glance</h3>
      <div class="notes-body cute-images">${notesHtml ? "" : '<p class="muted">Loading picture notes…</p>'}</div>
      <div class="cute-steps">${points.map((pt, i) => `<div class="cute-step"><span>${colours[i % colours.length]}</span><div><b>${esc(pt.name)}</b><br><span class="muted small">${esc(pt.meaning || pt.question || "")}</span></div></div>`).join("") || '<p class="muted">No points in this section yet.</p>'}</div>
      <button class="btn primary block" data-action="practice-topic" data-id="${notesTopicId}">🧠 Practice this topic</button>
    </section>`;
}
function personalList(kind) {
  const rows = data.personal?.[kind] || [];
  if (kind === "doubts") {
    const pointDoubts = allItems().filter(i => i.confidence === "doubt");
    return `<div class="row" style="margin-bottom:12px"><button class="btn primary" data-action="add-my-doubt">+ Add my doubt</button><span class="muted small">Saved in app, no Git push</span></div>
      ${rows.map(d => `<article class="card item"><div class="item-head"><button class="tick ${d.cleared ? "done" : ""}" data-action="toggle-doubt-cleared" data-id="${d.id}">${d.cleared ? "✓" : ""}</button>
        <span class="item-name" style="font-size:16px">${esc(d.text)}</span>${d.cleared ? '<span class="badge">Cleared ✓</span>' : ""}</div>
        <div class="item-sub">${esc(d.topicName || "")}${d.source ? " · " + esc(d.source) : ""}</div>
        <div class="row" style="margin:10px 0 0 40px"><button class="btn" data-action="edit-personal" data-kind="doubts" data-id="${d.id}">✏️ Edit</button>
        <button class="btn danger" data-action="delete-personal" data-kind="doubts" data-id="${d.id}">Delete</button></div></article>`).join("")}
      ${pointDoubts.length ? `<div class="section-title"><h2>❓ Still doubt points</h2></div>${pointDoubts.map(i => itemCard(i, { showTopic: true })).join("")}` : ""}
      ${!rows.length && !pointDoubts.length ? '<div class="card empty">No doubts yet 🎉</div>' : ""}`;
  }
  if (kind === "highlights") {
    return `<div class="row" style="margin-bottom:12px"><button class="btn primary" data-action="add-highlight">+ Add highlight</button><span class="muted small">Or select text in Detailed notes → Highlight selected</span></div>
      ${rows.map(h => `<article class="card item"><p><mark>${esc(h.text)}</mark></p><p class="muted small">${esc(h.topicName || "")}${h.source ? " · " + esc(h.source) : ""}</p>
        <div class="row"><button class="btn" data-action="edit-personal" data-kind="highlights" data-id="${h.id}">✏️ Edit</button>
        <button class="btn danger" data-action="delete-personal" data-kind="highlights" data-id="${h.id}">Delete</button></div></article>`).join("") || '<div class="card empty">No highlights yet.</div>'}`;
  }
  const ownPoints = allItems().filter(i => i.own);
  return `<div class="row" style="margin-bottom:12px">
      <button class="btn primary" data-action="add-my-note">+ My extra note</button>
      <button class="btn" data-action="add-own-point">+ Add my own point</button>
      <span class="muted small">Example: ^ caret symbol · Saved in app, no Git push</span></div>
    ${rows.map(n => `<article class="card item"><b>${esc(n.title || "My note")}</b><p style="line-height:1.65">${esc(n.text)}</p>
      <p class="muted small">${esc(n.topicName || "")}${n.source ? " · " + esc(n.source) : ""}</p>
      <div class="row"><button class="btn" data-action="edit-personal" data-kind="notes" data-id="${n.id}">✏️ Edit</button>
      <button class="btn danger" data-action="delete-personal" data-kind="notes" data-id="${n.id}">Delete</button></div></article>`).join("")}
    ${ownPoints.length ? `<div class="section-title"><h2>✍️ My own points</h2></div>${ownPoints.map(i => itemCard(i, { showTopic: true })).join("")}` : ""}
    ${!rows.length && !ownPoints.length ? '<div class="card empty">No my notes yet. Add your first extra note.</div>' : ""}`;
}
function renderNotesPage() {
  let body = "";
  if (notesTab === "detailed") body = detailedNotesBlock();
  else if (notesTab === "cute") body = cuteNotesBlock();
  else if (notesTab === "mine") body = personalList("notes");
  else if (notesTab === "highlights") body = personalList("highlights");
  else body = personalList("doubts");
  app.innerHTML = pageShell("notes", `<h2 class="page-title">📝 Notes</h2>${notesTabs()}${body}`);
  bindCommon(); bindSectionPicker();
  applyHighlights(document.querySelector("#detailed-notes"));
  const cute = document.querySelector(".cute-images");
  if (cute && notesHtml) {
    const tmp = document.createElement("div"); tmp.innerHTML = notesHtml;
    const imgs = tmp.querySelectorAll("img");
    cute.innerHTML = imgs.length ? "" : '<p class="muted small">Picture diagram will show here when notes file has a picture. Cute steps below 👇</p>';
    imgs.forEach(img => cute.appendChild(img));
  }
}
function personalModal(kind, existing = null, topicId = "") {
  const labels = { doubts: ["❓ My doubt", "Write your doubt in your words"], notes: ["✍️ My extra note", "Write extra note"], highlights: ["🖍️ Highlight", "Important line to highlight"] }[kind];
  openModal(`<h2>${existing ? "✏️ Edit" : labels[0]}</h2><p class="muted">Saved in app on this device. No Git push.</p>
    <form id="personal-form" class="form">
      ${kind === "notes" ? `<div class="field"><label>Title</label><input name="title" value="${esc(existing?.title || "")}" placeholder="My note title"></div>` : ""}
      <div class="field"><label>${labels[1]} *</label><textarea name="text" required placeholder="${kind === "doubts" ? "Why private key never copy?" : ""}">${esc(existing?.text || "")}</textarea></div>
      <div class="field"><label>Topic</label><select name="topicId"><option value="">General</option>${shownTopics().map(t => `<option value="${t.id}" ${t.id === (existing?.topicId || topicId) ? "selected" : ""}>${esc(t.name)}</option>`).join("")}</select></div>
      <div class="row"><button type="button" class="btn" style="flex:1" data-action="close-modal">Cancel</button>
      <button class="btn primary" style="flex:1" type="submit">Save in app</button></div>
    </form>`);
  modalRoot.querySelector("#personal-form").addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const tid = String(fd.get("topicId") || "");
    const values = { text: String(fd.get("text")).trim(), title: String(fd.get("title") || "").trim(),
      topicId: tid, topicName: topicById(tid)?.name || "General", source: existing?.source || "" };
    if (!values.text) return;
    if (!data.personal) data.personal = { doubts: [], notes: [], highlights: [] };
    if (existing) Object.assign(existing, values);
    else data.personal[kind].unshift({ id: cryptoRandomId(), createdAt: new Date().toISOString(), cleared: false, ...values });
    save("Saved in app ✓"); closeModal();
    view = { name: "notes" }; notesTab = kind === "notes" ? "mine" : kind;
    render(true);
  });
}
function ownPointModal(existing = null) {
  const v = existing || { topicId: shownTopics()[0]?.id || "", name: "", meaning: "", question: "", answer: "", example: "", classDay: "My points" };
  openModal(`<h2>${existing ? "✏️ Edit my point" : "✍️ Add my own point"}</h2>
    <p class="muted">Your own point, saved in app. Example: ^ caret symbol.</p>
    <form id="own-form" class="form">
      <div class="field"><label>Topic</label><select name="topicId">${shownTopics().map(t => `<option value="${t.id}" ${t.id === v.topicId ? "selected" : ""}>${esc(t.name)}</option>`).join("")}</select></div>
      <div class="two"><div class="field"><label>Point name *</label><input name="name" required value="${esc(v.name)}" placeholder="^ caret symbol"></div>
      <div class="field"><label>One-line meaning *</label><input name="meaning" required value="${esc(v.meaning)}" placeholder="Start of line in grep"></div></div>
      <div class="field"><label>Interview question</label><textarea name="question">${esc(v.question || "")}</textarea></div>
      <div class="field"><label>Speak answer</label><textarea name="answer">${esc(v.answer || "")}</textarea></div>
      <div class="field"><label>Example</label><input name="example" value="${esc(v.example || "")}" placeholder="grep '^error' app.log"></div>
      <div class="row"><button type="button" class="btn" style="flex:1" data-action="close-modal">Cancel</button>
      <button class="btn primary" style="flex:1" type="submit">Save in app</button></div>
    </form>`);
  modalRoot.querySelector("#own-form").addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const values = { topicId: String(fd.get("topicId")), name: String(fd.get("name")).trim(), meaning: String(fd.get("meaning")).trim(),
      question: String(fd.get("question")).trim(), answer: String(fd.get("answer")).trim(), example: String(fd.get("example")).trim() };
    if (existing) Object.assign(data.items.find(i => i.id === existing.id) || existing, values);
    else data.items.push({ id: cryptoRandomId(), classDay: "My points", usedFor: "", variations: "", followUp: "",
      source: "Added by you in app", sourceMark: "notes", mustKnow: false, askedCount: 0, learnt: false,
      practisedToday: false, confidence: "", lastPractisedAt: "", createdAt: new Date().toISOString(), own: true, ...values });
    save("My point saved in app ✓"); closeModal(); view = { name: "notes" }; notesTab = "mine"; render(true);
  });
}

function renderHome() {
  const qaTopics = shownTopics().filter(t => data.qa.topicIds.includes(t.id));
  const qaItems = allItems().filter(i => data.qa.topicIds.includes(i.topicId));
  app.innerHTML = `<main class="wrap">
    <div class="topbar">
      <div class="brand"><h1>${brandIcon("devops","brand-icon lg")} DevOps Interview</h1><p>Every day learn · practice · speak with confidence</p></div>
      ${headerButtons()}
    </div>

    <section class="qa-card">
      <div class="qa-head">
        <div class="qa-title">${brandIcon("devops")} Interview Q/A Prep</div>
        <span class="pill accent">NEXT Q/A${data.qa.date ? " · " + esc(data.qa.date) : ""}</span>
      </div>
      <div class="qa-topics">${qaTopics.map(t => `${topicIcon(t,"brand-icon sm")} ${esc(t.name)}${t.id === data.qa.mainTopicId ? " ⭐ main" : ""}`).join(" · ") || "No topic selected"}</div>
      <p class="muted small">⚡ Quick glance · 🔥 Most asked · ⭐ Must know · ❓ My doubts · ${qaItems.length} points ready</p>
      <div class="row">
        <button class="btn primary" data-action="open-qa" style="flex:1">${brandIcon("brain","brand-icon sm")} Start Smart mix practice</button>
        <button class="btn" data-action="edit-qa">✏️ Edit topics</button>
      </div>
    </section>

    <div class="section-title"><h2>My topics</h2><span class="muted small">Tap a card → its own page</span></div>
    <section class="topic-grid">
      ${notesState === "loading" ? '<div class="card empty">Loading topics from notes…</div>' : ""}
      ${shownTopics().map(topic => {
        const s = topicStats(allItems(), topic.id);
        const pct = s.total ? Math.round(s.learnt / s.total * 100) : 0;
        return `<article class="topic-card-wrap">
          <button class="topic-card ${topic.status === "in-progress" ? "learning" : ""}" data-action="open-topic" data-id="${topic.id}">
            <div class="topic-icon">${topicIcon(topic,"brand-icon xl")}</div>
            <div class="topic-name">${esc(topic.name)}</div>
            <div class="muted small">${statusText(topic)}</div>
            <div class="small" style="margin-top:8px">${s.total ? `${s.learnt} / ${s.total} learnt · ${s.practised} practised today` : "0 points yet"}</div>
            <div class="progress"><div style="width:${pct}%"></div></div>
          </button>
          <div class="topic-card-actions">
            <button class="card-icon-btn" data-action="edit-topic" data-id="${topic.id}" aria-label="Edit ${esc(topic.name)}" title="Edit icon and status">✏️</button>
          </div>
        </article>`;
      }).join("")}
      <button class="topic-card" data-action="open-summary">
        <div class="topic-icon">${brandIcon("summary","brand-icon xl")}</div><div class="topic-name">Summary</div>
        <div class="muted small">Progress · practice streak</div>
        <div class="small" style="margin-top:8px">🔥 ${practiceStreak(data.practiceHistory)} day streak</div>
      </button>
    </section>
    <p class="footer-note">${brandIcon("learn","brand-icon sm")} Learn = read notes &nbsp;·&nbsp; ${brandIcon("brain","brand-icon sm")} Practice = speak + quick glance<br>Topics, days and points come from notes in GitHub. Tap Refresh app after a push.<br>Version ${APP_VERSION} · Your ticks are saved in this app on this device. Use Summary → Backup regularly.</p>
  </main>`;
  bindCommon();
}

function modeSwitch() {
  return `<div class="switch" role="tablist">
    <button class="${topicMode === "learn" ? "active" : ""}" data-action="mode" data-mode="learn">${brandIcon("learn","brand-icon sm")} Learn</button>
    <button class="${topicMode === "practice" ? "active" : ""}" data-action="mode" data-mode="practice">${brandIcon("brain","brand-icon sm")} Practice</button>
  </div>`;
}
function filterChips() {
  const chips = [
    ["all", "⚡ All"], ["most", "🔥 Most asked"], ["must", "⭐ Must know"],
    ["doubts", "❓ My doubts"], ["remaining", topicMode === "learn" ? "☐ Not learnt" : "☐ Not practised today"],
    ["reference", "🔗 Reference"]
  ];
  return `<div class="learn-bar">
    ${chips.map(([id, label]) => `<button class="chip ${filter === id ? "active" : ""}" data-action="filter" data-filter="${id}">${label}</button>`).join("")}
    <span class="learn-bar-gap"></span>
    <span class="learn-bar-actions">
      <button class="chip icon-chip ${searchOpen || query ? "active" : ""}" data-action="toggle-search" aria-label="Search" title="Search">🔎</button>
    </span>
  </div>
  ${searchOpen || query ? `<input class="search" id="search" placeholder="Search command or question…" value="${esc(query)}" style="margin-bottom:13px">` : ""}`;
}
function iconPicker(selected = "") {
  return `<div class="icon-picker" role="listbox" aria-label="Choose topic icon">
    ${TOPIC_ICONS.map(({icon,label}) => `<button type="button" class="icon-choice ${icon === selected ? "selected" : ""}" data-icon-pick="${icon}" title="${label}" aria-label="${label} icon"><span>${brandIcon(icon,"brand-icon lg")}</span><small>${label}</small></button>`).join("")}
  </div>`;
}
function bindIconPicker(root, nameInput = null) {
  const iconInput = root.querySelector('input[name="icon"]');
  if (!iconInput) return;
  const mark = () => root.querySelectorAll("[data-icon-pick]").forEach(b => b.classList.toggle("selected", b.dataset.iconPick === iconInput.value));
  root.querySelectorAll("[data-icon-pick]").forEach(btn => btn.addEventListener("click", () => {
    iconInput.value = btn.dataset.iconPick;
    iconInput.dataset.touched = "1";
    mark();
  }));
  iconInput.addEventListener("input", mark);
  if (nameInput) nameInput.addEventListener("input", () => {
    if (iconInput.dataset.touched) return;
    const suggested = suggestedIconForTopic(nameInput.value);
    if (suggested) { iconInput.value = suggested; mark(); }
  });
  mark();
}

function itemCard(item, { showTopic = false } = {}) {
  const done = topicMode === "learn" ? item.learnt : item.practisedToday;
  const open = openItems.has(item.id);
  const topic = topicById(item.topicId);
  return `<article class="card item tap-bubble" data-action="toggle-item" data-id="${item.id}" role="button" tabindex="0" aria-expanded="${open}" aria-label="${open ? "Close" : "Open"} ${esc(item.name)} info">
    <div class="item-head">
      <button class="tick ${done ? "done" : ""}" data-action="tick" data-id="${item.id}" aria-label="Tick ${esc(item.name)}">${done ? "✓" : ""}</button>
      <span class="item-name">${esc(item.name)}</span>
      ${item.mustKnow ? '<span class="badge">⭐ Must know</span>' : ""}
      ${askedBadge(item)}
      ${item.confidence === "doubt" ? '<span class="badge">❓ Doubt</span>' : ""}
      ${topicMode === "practice" && item.learnt ? '<span class="badge">Learnt ✓</span>' : ""}
      <span class="bubble-arrow" aria-hidden="true">${open ? "⌄" : "›"}</span>
    </div>
    <div class="item-sub">${showTopic && topic ? `${topicIcon(topic,"brand-icon sm")} ${esc(topic.name)} · ` : ""}${item.classDay ? `📅 ${esc(item.classDay)} · ` : ""}${esc(item.meaning || item.question || "")}</div>
    ${open ? `<div class="details">
      ${item.question ? `<p><b>🎯 Interview Q:</b> ${esc(item.question)}</p>` : ""}
      ${item.answer ? `<p><b>Answer:</b> ${esc(item.answer)}</p>` : ""}
      ${item.usedFor ? `<p><b>Used for:</b> ${esc(item.usedFor)}</p>` : ""}
      ${item.variations ? `<p><b>Variations:</b> ${esc(item.variations)}</p>` : ""}
      ${item.example ? `<p><b>Example:</b> <code>${esc(item.example)}</code></p>` : ""}
      ${item.followUp ? `<p><b>Follow-up:</b> ${esc(item.followUp)}</p>` : ""}
      <p class="muted small">${sourceLabel(item.sourceMark)}${item.source ? " · 📍 " + esc(item.source) : ""}</p>
      <div class="row" style="margin-top:11px">
        <button class="btn" data-action="asked-plus" data-id="${item.id}">+1 Asked today</button>
        <button class="btn" data-action="edit-item" data-id="${item.id}">✏️ Edit</button>
        ${item.own ? `<button class="btn danger" data-action="delete-own-point" data-id="${item.id}">Delete</button>` : ""}
        <button class="btn" data-action="add-my-doubt" data-topic="${item.topicId}">❓ Doubt</button>
        <button class="btn" data-action="add-my-note" data-topic="${item.topicId}">✍️ My note</button>
        <span class="muted small">${item.seeded ? "📝 From notes file in Git" : "✍️ Added by you in app"}</span>
      </div>
    </div>` : ""}
  </article>`;
}

function practiceControls(topicIds, mainTopicId = "") {
  const pool = allItems().filter(i => topicIds.includes(i.topicId));
  const doubts = pool.filter(i => i.confidence === "doubt").length;
  return `<div class="card" style="margin-bottom:13px">
    <div class="row between"><b>${brandIcon("brain","brand-icon sm")} Smart mix practice</b><span class="muted small">Different mix · shuffle order</span></div>
    <div class="switch" style="margin:13px 0">
      <button class="${practiceView === "cards" ? "active" : ""}" data-action="practice-view" data-view="cards">🃏 Cards · speak</button>
      <button class="${practiceView === "list" ? "active" : ""}" data-action="practice-view" data-view="list">☰ List · quick glance</button>
    </div>
    <div class="row between">
      <div class="count-row">
        ${[10, 20, "all", "doubts"].map(c => `<button class="chip ${String(practiceCount) === String(c) ? "active" : ""}" data-action="practice-count" data-count="${c}">${c === "all" ? "All" : c === "doubts" ? `❓ Doubts only (${doubts})` : c}</button>`).join("")}
      </div>
      <button class="btn" data-action="reset-practice" data-topics="${topicIds.join(",")}">🔄 Reset practice</button>
    </div>
    ${practiceView === "cards" ? `<button class="btn primary block" style="margin-top:13px" data-action="start-session" data-topics="${topicIds.join(",")}" data-main="${mainTopicId}" ${pool.length ? "" : "disabled"}>▶️ Start practice cards</button>` : ""}
  </div>`;
}

function sessionCard() {
  if (!session) return "";
  if (session.index >= session.items.length) {
    return `<section class="practice-card" style="margin-bottom:13px;text-align:center">
      <div style="font-size:40px">🎉</div><h2>Practice complete</h2>
      <p class="muted">✓ ${session.confident} confident · ❓ ${session.doubts} still doubt</p>
      <button class="btn primary" data-action="close-session">Done</button>
    </section>`;
  }
  const item = session.items[session.index];
  const topic = topicById(item.topicId);
  return `<section class="practice-card" style="margin-bottom:13px">
    <div class="row between small muted">
      <span>Question ${session.index + 1} / ${session.items.length} · ${topic ? topicIcon(topic,"brand-icon sm") + " " + esc(topic.name) : ""}</span>
      <span>${item.learnt ? "Learnt ✓" : ""}</span>
    </div>
    <div class="row" style="margin-top:10px">${item.mustKnow ? '<span class="badge">⭐ Must know</span>' : ""}${askedBadge(item)}</div>
    <div class="practice-q">${esc(item.question || `What is ${item.name} used for?`)}</div>
    <p class="muted">🗣️ First speak your answer out loud, like in interview. Answer is hidden.</p>
    ${session.revealed ? `<div class="answer-box">
      <p><b>${esc(item.name)}</b> — ${esc(item.meaning)}</p>
      ${item.answer ? `<p><b>Answer:</b> ${esc(item.answer)}</p>` : ""}
      ${item.example ? `<p><b>Example:</b> <code>${esc(item.example)}</code></p>` : ""}
      ${item.variations ? `<p><b>Variations:</b> ${esc(item.variations)}</p>` : ""}
      ${item.followUp ? `<p><b>Follow-up:</b> ${esc(item.followUp)}</p>` : ""}
      ${item.source ? `<p class="muted small">📍 ${esc(item.source)}</p>` : ""}
      <div class="row" style="margin-top:13px">
        <button class="btn primary" style="flex:1" data-action="session-answer" data-result="confident">✓ Confident · Next →</button>
        <button class="btn" style="flex:1" data-action="session-answer" data-result="doubt">❓ Still doubt · Next →</button>
      </div>
    </div>` : `<button class="btn primary block" data-action="reveal">👀 Show answer</button>`}
    <button class="btn block" style="margin-top:10px" data-action="close-session">Stop practice</button>
  </section>`;
}

function listSection(topicIds, showTopic = false) {
  const items = filterItems(allItems(), { topicIds, query, filter, mode: topicMode });
  const topic = topicIds.length === 1 ? topicById(topicIds[0]) : null;
  const notesDays = topicMode === "learn" && topic && !showTopic ? notesSectionsForTopic(notesSections, topic.name) : [];
  const showNotesDays = notesDays.length && !query.trim() && filter === "all";
  if (!allItems().some(i => topicIds.includes(i.topicId)) && !showNotesDays) {
    return `<div class="card empty"><div class="big">🌱</div><b>No points yet.</b><br>Points come from notes files in GitHub. Push a notes file, then tap 🔄 Refresh app.</div>`;
  }
  if (!items.length && !showNotesDays) return `<div class="card empty"><div class="big">🔎</div>No points match this search/filter.</div>`;
  if (topicMode === "learn" && topicIds.length === 1 && !showTopic) {
    const groups = groupItemsByDay(items, showNotesDays ? notesDays : []);
    const latestLabel = defaultOpenDayLabel(groups);
    return groups.map(group => {
      const key = `${topicIds[0]}::${group.label}`;
      const topicTouched = [...openDays].some(k => k.startsWith(`${topicIds[0]}::`));
      const open = query.trim() || filter !== "all" || openDays.has(key) || (!topicTouched && group.label === latestLabel);
      const notesPath = topic ? notesPathFor(notesSections, topic.name, group.label) : "";
      const isExtra = group.label === "Extra notes";
      return `<section class="day-group">
        <div class="day-head tap-bubble" data-action="toggle-day" data-day="${esc(key)}" role="button" tabindex="0" aria-expanded="${open}" aria-label="${open ? "Close" : "Open"} ${esc(group.label)}">
          <span class="day-toggle">
            <span>${group.label === "General / No day" ? "📌" : isExtra ? "📝" : group.label === "Q/A questions" ? "🎙️" : "📅"} <b>${esc(group.label)}</b>${isExtra ? '<span class="muted small"> · teacher notes, not in recording</span>' : group.label === "Q/A questions" ? '<span class="muted small"> · trainer asked</span>' : ""}
            <span class="muted small"> · ${group.items.length} point${group.items.length === 1 ? "" : "s"} · ${group.learnt} learnt</span></span>
          </span>
          <span class="day-head-right">${notesPath ? `<button class="notes-icon-btn" data-action="open-notes" data-path="${esc(notesPath)}" data-title="${esc(topic.name)} · ${esc(group.label)} notes" aria-label="Read ${esc(group.label)} notes" title="Read notes">${brandIcon("notes","brand-icon sm")}</button>` : ""}<span class="bubble-arrow" aria-hidden="true">${open ? "⌄" : "›"}</span></span>
        </div>
        ${open ? `<div class="day-items">${group.items.length ? group.items.map(i => itemCard(i, { showTopic })).join("") : `<div class="card empty small">No points yet for ${esc(group.label)}. Tap 📝 to read notes.</div>`}</div>` : ""}
      </section>`;
    }).join("");
  }
  return items.map(i => itemCard(i, { showTopic })).join("");
}

function renderMarkdown(md, notesPath = "") {
  const inline = text => esc(text)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  const out = [];
  let inList = false, inCode = false, codeLines = [];
  const closeList = () => { if (inList) { out.push("</ul>"); inList = false; } };
  for (const raw of String(md).split(/\r?\n/)) {
    const line = raw.trimEnd();
    if (line.trim().startsWith("```")) {
      if (inCode) { out.push(`<pre><code>${esc(codeLines.join("\n"))}</code></pre>`); codeLines = []; inCode = false; }
      else { closeList(); inCode = true; }
      continue;
    }
    if (inCode) { codeLines.push(raw); continue; }
    const image = line.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (image) { closeList(); out.push(`<p><img src="${esc(resolveNotesImagePath(notesPath, image[2]))}" alt="${esc(image[1])}" loading="lazy"></p>`); continue; }
    const quote = line.trim().match(/^>\s?(.*)$/);
    if (quote) { closeList(); out.push(`<blockquote>${inline(quote[1])}</blockquote>`); continue; }
    const heading = line.match(/^(#{1,4})\s+(.*)$/);
    if (heading) { closeList(); const level = Math.min(heading[1].length + 1, 4); out.push(`<h${level}>${inline(heading[2])}</h${level}>`); continue; }
    const bullet = line.match(/^\s*[-*]\s+(.*)$/);
    if (bullet) { if (!inList) { out.push("<ul>"); inList = true; } out.push(`<li>${inline(bullet[1])}</li>`); continue; }
    closeList();
    if (line.trim()) out.push(`<p>${inline(line.trim())}</p>`);
  }
  closeList();
  if (inCode) out.push(`<pre><code>${esc(codeLines.join("\n"))}</code></pre>`);
  return out.join("");
}

async function openNotesModal(path, title) {
  openModal(`<div class="row between"><h2>${brandIcon("notes")} ${esc(title)}</h2><button class="btn" data-action="close-modal">Close</button></div>
    <p class="muted small">Detailed notes from Git. Select text, then highlight it for your revision.</p>
    <div class="row" style="margin-bottom:10px"><button class="btn" data-action="highlight-selection">🖍️ Highlight selected</button>
    <button class="btn" data-action="add-my-note">✍️ My note</button><button class="btn" data-action="add-my-doubt">❓ Doubt</button></div>
    <div class="notes-body"><p class="muted">Loading notes…</p></div>`);
  try {
    const response = await fetch(`./${path}`);
    if (!response.ok) throw new Error("not found");
    const text = await response.text();
    const body = modalRoot.querySelector(".notes-body");
    if (body) body.innerHTML = renderMarkdown(text, path); applyHighlights(body);
  } catch {
    const body = modalRoot.querySelector(".notes-body");
    if (body) body.innerHTML = `<p>Notes could not be loaded. Check internet once, then try again. Notes are also in GitHub under <code>${esc(path)}</code>.</p>`;
  }
}

function renderTopic(topicId) {
  const topic = topicById(topicId);
  if (!topic || (notesState === "ready" && !shownTopics().some(t => t.id === topicId))) { view = { name: "topics" }; return renderTopics(); }
  const s = topicStats(allItems(), topicId);
  app.innerHTML = pageShell("topics", `
    <button class="back" data-action="nav" data-nav="topics">‹ Topics</button>
    <div class="row between" style="margin-top:14px;align-items:flex-start">
      <div><h1 class="page-title">${topicIcon(topic,"brand-icon lg")} ${esc(topic.name)}</h1>
      <p class="muted">${statusText(topic)} · ${s.learnt} / ${s.total} learnt · Readiness ${readinessPercent(allItems().filter(i => i.topicId === topicId))}% · ❓ ${s.doubts} doubts</p></div>
      <div class="row">
        <button class="card-icon-btn" data-action="edit-topic" data-id="${topic.id}" aria-label="Edit ${esc(topic.name)}" title="Edit icon and status">✏️</button>
      </div>
    </div>
    <div class="switch" role="tablist">
      <button class="${topicViewMode === "detailed" ? "active" : ""}" data-action="topic-view" data-mode="detailed">📖 Detailed</button>
      <button class="${topicViewMode === "cute" ? "active" : ""}" data-action="topic-view" data-mode="cute">🎨 Cute notes</button>
      <button class="${topicViewMode === "points" ? "active" : ""}" data-action="topic-view" data-mode="points">🧠 Practice points</button>
    </div>
    ${topicViewMode === "detailed" ? detailedNotesBlock() : topicViewMode === "cute" ? cuteNotesBlock() : `
    ${modeSwitch()}
    ${topicMode === "practice" ? practiceControls([topicId]) + sessionCard() : ""}
    ${filterChips()}
    ${listSection([topicId])}`}
  `);
  bindCommon(); bindSectionPicker();
  applyHighlights(document.querySelector("#detailed-notes"));
}

function renderQa() {
  const topics = shownTopics().filter(t => data.qa.topicIds.includes(t.id));
  const pool = allItems().filter(i => data.qa.topicIds.includes(i.topicId));
  app.innerHTML = pageShell("practice", `
    <button class="back" data-action="nav" data-nav="practice">‹ Practice</button>
    <div style="margin-top:14px"><h1 class="page-title">${brandIcon("devops","brand-icon lg")} Interview Q/A Prep</h1>
    <p class="muted">${topics.map(t => `${topicIcon(t,"brand-icon sm")} ${esc(t.name)}${t.id === data.qa.mainTopicId ? " ⭐ main" : ""}`).join(" · ")}${data.qa.date ? " · " + esc(data.qa.date) : ""} · ${pool.length} points</p></div>
    <div class="row"><button class="btn" data-action="edit-qa">✏️ Edit topics</button></div>
    ${modeSwitch()}
    ${topicMode === "practice" ? practiceControls(data.qa.topicIds, data.qa.mainTopicId) + sessionCard() : ""}
    ${filterChips()}
    ${listSection(data.qa.topicIds, true)}
  `);
  bindCommon();
}

function renderSummary() {
  const total = allItems().length;
  const learnt = allItems().filter(i => i.learnt).length;
  const practised = allItems().filter(i => i.practisedToday).length;
  const doubts = allItems().filter(i => i.confidence === "doubt").length;
  const ready = readinessPercent(allItems());
  app.innerHTML = pageShell("summary", `
    <h1 class="page-title">${brandIcon("summary","brand-icon lg")} Summary</h1>
    <p class="muted">Interview readiness across all topics.</p>
    <section class="card readiness-card"><div class="readiness-ring" style="--pct:${ready}"><b>${ready}%</b></div>
      <div><b>🎯 Interview readiness</b><p class="muted small">Learnt + confident + practised. Doubts pull it down, clearing doubts raises it.</p>
      <button class="btn refresh-btn" data-action="refresh-app">${brandIcon("refresh","brand-icon sm")} Refresh app</button></div></section>
    <section class="summary-grid">
      <div class="stat"><b>${total}</b><span class="muted">Total points</span></div>
      <div class="stat"><b>${learnt}</b><span class="muted">Learnt</span></div>
      <div class="stat"><b>${practised}</b><span class="muted">Practised today</span></div>
      <div class="stat"><b>🔥 ${practiceStreak(data.practiceHistory)}</b><span class="muted">Day streak · ❓ ${doubts} doubts</span></div>
    </section>
    <div class="section-title"><h2>Topics</h2></div>
    <section class="card">${shownTopics().map(t => {
      const s = topicStats(allItems(), t.id);
      const r = readinessPercent(allItems().filter(i => i.topicId === t.id));
      return `<div style="padding:10px 0;border-bottom:1px solid var(--border)"><div class="row between"><span>${topicIcon(t,"brand-icon sm")} <b>${esc(t.name)}</b></span><span class="muted small">${s.learnt}/${s.total} learnt · ${r}% ready · 🔥 ${s.mostAsked} most asked</span></div><div class="progress"><div style="width:${r}%"></div></div></div>`;
    }).join("")}</section>
    <div class="section-title"><h2>💾 Data & Backup</h2></div>
    <section class="card">
      <p class="muted" style="line-height:1.6">Your points are saved in this app on this device. Clearing browser/site data can remove them, so download a backup regularly. Restore brings the same data back.</p>
      <div class="row">
        <button class="btn primary" data-action="backup">⬇️ Backup data</button>
        <label class="btn" for="restore-file">⬆️ Restore data</label>
        <input id="restore-file" type="file" accept="application/json,.json" class="hidden">
      </div>
      <p class="muted small">Version ${APP_VERSION} · Backup includes ticks, doubts, highlights, my notes and my own points.</p>
    </section>
  `);
  bindCommon();
  document.querySelector("#restore-file")?.addEventListener("change", restoreBackup);
}

function editTopicModal(topic) {
  openModal(`<h2>✏️ Edit topic</h2>
    <form id="edit-topic-form" class="form">
      <div class="field"><label>Topic name (from notes folder in GitHub)</label><input name="name" required value="${esc(topic.name)}" readonly></div>
      <div class="field"><label>Icon — tap to select</label>${iconPicker(topic.icon)}
        <input name="icon" required maxlength="24" value="${esc(topic.icon)}" aria-label="Selected icon (you can also type one)"></div>
      <div class="field"><label>Status</label><select name="status">${statusOptions(topic.status)}</select></div>
      <div class="row"><button type="button" class="btn" style="flex:1" data-action="close-modal">Cancel</button>
      <button class="btn primary" style="flex:1" type="submit">Save topic</button></div>
    </form>`);
  bindIconPicker(modalRoot.querySelector("#edit-topic-form"), modalRoot.querySelector('#edit-topic-form input[name="name"]'));
  modalRoot.querySelector("#edit-topic-form").addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    // name stays as the notes folder name; icon/status are hers to change
    topic.icon = String(fd.get("icon")).trim() || topic.icon;
    topic.status = String(fd.get("status"));
    save("Topic updated ✓"); closeModal(); render(true);
  });
}

function openModal(html) {
  modalRoot.innerHTML = `<div class="modal-backdrop" data-action="close-modal"><div class="modal" role="dialog" aria-modal="true">${html}</div></div>`;
  modalRoot.querySelector(".modal").addEventListener("click", e => e.stopPropagation());
  bindCommon(modalRoot);
}
function closeModal() { modalRoot.innerHTML = ""; }

function editQaModal() {
  let selected = new Set(data.qa.topicIds);
  let main = data.qa.mainTopicId;
  openModal(`<h2>Set next Q/A</h2><p class="muted">Tap topics to select / unselect. No hard code, no push.</p>
    <div class="form">
      <div class="topic-select" id="qa-topics">
        ${shownTopics().map(t => `<button type="button" data-topic="${t.id}" class="${selected.has(t.id) ? "selected" : ""}">${selected.has(t.id) ? "✓ " : ""}${topicIcon(t,"brand-icon sm")} ${esc(t.name)}</button>`).join("")}
      </div>
      <div class="field"><label>⭐ Main topic (more questions from it)</label>
        <select id="qa-main">${shownTopics().map(t => `<option value="${t.id}" ${t.id === main ? "selected" : ""}>${esc(t.name)}</option>`).join("")}</select>
      </div>
      <div class="field"><label>📅 Q/A date (optional)</label><input id="qa-date" type="date" value="${esc(data.qa.date)}"></div>
      <div class="row"><button class="btn" style="flex:1" data-action="close-modal">Cancel</button>
      <button class="btn primary" style="flex:1" id="qa-save">Save</button></div>
    </div>`);
  modalRoot.querySelectorAll("#qa-topics button").forEach(btn => btn.addEventListener("click", () => {
    const id = btn.dataset.topic;
    selected.has(id) ? selected.delete(id) : selected.add(id);
    const t = topicById(id);
    btn.classList.toggle("selected", selected.has(id));
    btn.innerHTML = `${selected.has(id) ? "✓ " : ""}${topicIcon(t,"brand-icon sm")} ${esc(t.name)}`;
  }));
  modalRoot.querySelector("#qa-save").addEventListener("click", () => {
    if (!selected.size) return toast("Select at least one topic");
    main = modalRoot.querySelector("#qa-main").value;
    if (!selected.has(main)) selected.add(main);
    data.qa = { topicIds: [...selected], mainTopicId: main, date: modalRoot.querySelector("#qa-date").value };
    save("Q/A topics saved ✓"); closeModal(); render(true);
  });
}

function itemModal(topicId, item) {
  const isEdit = true;
  const v = item;
  openModal(`<h2>✏️ Edit item</h2>
    <p class="muted">Only name + one-line meaning are compulsory. Fill other boxes slowly.</p>
    <form id="item-form" class="form">
      <div class="field"><label>Topic</label><select name="topicId">${shownTopics().map(t => `<option value="${t.id}" ${t.id === v.topicId ? "selected" : ""}>${esc(t.name)}</option>`).join("")}</select></div>
      <div class="field"><label>📅 Class day</label><input name="classDay" value="${esc(v.classDay || "")}" placeholder="Day 1 / Day 2 / 22 Dec"></div>
      <div class="two">
        <div class="field"><label>Command / point name *</label><input name="name" required value="${esc(v.name)}" placeholder="chmod"></div>
        <div class="field"><label>One-line meaning *</label><input name="meaning" required value="${esc(v.meaning)}" placeholder="Change file permission"></div>
      </div>
      <div class="field"><label>🎯 Interview question</label><textarea name="question" placeholder="How will you give execute permission to a script?">${esc(v.question)}</textarea></div>
      <div class="field"><label>Short answer you can speak</label><textarea name="answer" placeholder="I will use chmod +x script.sh. It adds execute permission.">${esc(v.answer)}</textarea></div>
      <div class="two">
        <div class="field"><label>Used for</label><textarea name="usedFor">${esc(v.usedFor)}</textarea></div>
        <div class="field"><label>Variations</label><textarea name="variations" placeholder="chmod 755 file · chmod -R ...">${esc(v.variations)}</textarea></div>
      </div>
      <div class="field"><label>Example — as in your notes</label><input name="example" value="${esc(v.example)}" placeholder="chmod +x script.sh"></div>
      <div class="field"><label>Possible follow-up question</label><input name="followUp" value="${esc(v.followUp)}" placeholder="What does 755 mean?"></div>
      <div class="two">
        <div class="field"><label>Source mark</label><select name="sourceMark">
          ${[["notes","📝 From notes"],["qa","🎙️ Only in Q/A"],["both","📝🎙️ Notes + Q/A"],["reference","🔗 Reference · Buddy suggested"]].map(([id,label]) => `<option value="${id}" ${v.sourceMark === id ? "selected" : ""}>${label}</option>`).join("")}
        </select></div>
        <div class="field"><label>📍 Source pointer</label><input name="source" value="${esc(v.source)}" placeholder="Linux notes · 18 Dec · page 4 · Recording 01:23:40"></div>
      </div>
      <div class="row between card" style="box-shadow:none">
        <div><b>🎙️ Asked count</b><div class="muted small">How many times asked in Q/A</div></div>
        <div class="stepper"><button type="button" id="asked-minus">−</button><output id="asked-out">${v.askedCount}</output><button type="button" id="asked-plus">+</button></div>
      </div>
      <label class="checkline"><input type="checkbox" name="mustKnow" ${v.mustKnow ? "checked" : ""}> ⭐ Must know</label>
      <div class="row"><button type="button" class="btn" style="flex:1" data-action="close-modal">Cancel</button>
      <button class="btn primary" style="flex:1" type="submit">Save changes</button></div>
    </form>`);
  let asked = v.askedCount;
  const out = modalRoot.querySelector("#asked-out");
  modalRoot.querySelector("#asked-minus").onclick = () => { asked = Math.max(0, asked - 1); out.textContent = asked; };
  modalRoot.querySelector("#asked-plus").onclick = () => { asked++; out.textContent = asked; };
  modalRoot.querySelector("#item-form").addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const values = {
      topicId: String(fd.get("topicId")), classDay: String(fd.get("classDay")).trim(), name: String(fd.get("name")).trim(), meaning: String(fd.get("meaning")).trim(),
      question: String(fd.get("question")).trim(), answer: String(fd.get("answer")).trim(),
      usedFor: String(fd.get("usedFor")).trim(), variations: String(fd.get("variations")).trim(),
      example: String(fd.get("example")).trim(), followUp: String(fd.get("followUp")).trim(),
      source: String(fd.get("source")).trim(), sourceMark: String(fd.get("sourceMark")),
      mustKnow: fd.get("mustKnow") === "on", askedCount: asked
    };
    if (isEdit && item.seeded) {
      updateItem(item, { askedCount: values.askedCount, mustKnow: values.mustKnow });
      save("Asked count / Must know saved ✓ (notes text updates from Git)");
      closeModal(); render(true); return;
    }
    Object.assign(data.items.find(i => i.id === item.id) || item, values);
    if (values.classDay) openDays.add(`${values.topicId}::${values.classDay}`);
    save("Item updated ✓");
    closeModal();
    view = { name: "topic", topicId: values.topicId };
    render(true);
  });
}

function confirmModal(title, message, confirmLabel, onConfirm) {
  openModal(`<h2>${esc(title)}</h2><p class="muted" style="line-height:1.6">${esc(message)}</p>
    <div class="row" style="margin-top:18px"><button class="btn" style="flex:1" data-action="close-modal">Cancel</button>
    <button class="btn primary" style="flex:1" id="confirm-yes">${esc(confirmLabel)}</button></div>`);
  modalRoot.querySelector("#confirm-yes").onclick = () => { closeModal(); onConfirm(); };
}

function backup() {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `devops-interview-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  toast("Backup downloaded ✓");
}
async function restoreBackup(e) {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const restored = normaliseData(JSON.parse(await file.text()));
    confirmModal("Restore data?", "Your current app data will be replaced by this backup file.", "Yes, restore", () => {
      data = restored; if (notesState === "ready") syncAutoTopics(data, notesSections); save("Data restored ✓"); render();
    });
  } catch { toast("This backup file could not be read"); }
}

function bindCommon(root = document) {
  root.querySelectorAll("[data-action]").forEach(el => {
    if (el.dataset.bound) return;
    el.dataset.bound = "1";
    el.addEventListener("click", event => {
      // Tap-anywhere bubbles: inner controls (tick, 📝, +1 Asked, edit,
      // links/buttons in info) do their own job and must not toggle.
      if (el.classList.contains("tap-bubble")) {
        const inner = event.target.closest("button, a, input, select, textarea, label");
        if (inner && inner !== el) return;
        if (window.getSelection?.().toString()) return; // text selection
      }
      handleAction(el);
    });
    if (el.classList.contains("tap-bubble")) {
      el.addEventListener("keydown", event => {
        if (event.target !== el) return;
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); handleAction(el); }
      });
    }
  });
  const search = root.querySelector?.("#search");
  if (search && !search.dataset.bound) {
    search.dataset.bound = "1";
    search.addEventListener("input", () => {
      query = search.value;
      const pos = search.selectionStart;
      render(true);
      const next = document.querySelector("#search");
      next?.focus(); next?.setSelectionRange(pos, pos);
    });
  }
}

function handleAction(el) {
  const action = el.dataset.action;
  const id = el.dataset.id;
  const item = id ? findItem(id) : null;
  if (action === "theme") {
    document.body.classList.toggle("dark");
    localStorage.setItem(THEME_KEY, document.body.classList.contains("dark") ? "dark" : "light");
    render(true);
  } else if (action === "nav") {
    view = { name: el.dataset.nav }; query = ""; searchOpen = false; filter = "all";
    if (el.dataset.notesTab) notesTab = el.dataset.notesTab;
    if (view.name !== "practice" && view.name !== "today") session = null;
    render();
  }
  else if (action === "notes-tab") { notesTab = el.dataset.tab; render(true); }
  else if (action === "topic-view") {
    topicViewMode = el.dataset.mode;
    if (view.name === "topic") { notesTopicId = view.topicId; notesPath = ""; notesHtml = ""; notesLoadedPath = ""; }
    render(true);
  }
  else if (action === "start-today") {
    practiceCount = 20; practiceView = "cards";
    const pool = allItems().filter(i => data.qa.topicIds.includes(i.topicId));
    const items = smartMix(pool, { count: 20, mainTopicId: data.qa.mainTopicId });
    if (!items.length) return toast("No points yet — push notes in GitHub, then Refresh app");
    session = { items, index: 0, revealed: false, confident: 0, doubts: 0 };
    view = { name: "practice" }; render();
  }
  else if (action === "practice-topic") { view = { name: "topic", topicId: id }; topicViewMode = "points"; topicMode = "practice"; render(); }
  else if (action === "add-my-doubt") personalModal("doubts", null, el.dataset.topic || "");
  else if (action === "add-my-note") personalModal("notes", null, el.dataset.topic || "");
  else if (action === "add-highlight") personalModal("highlights");
  else if (action === "add-own-point") ownPointModal();
  else if (action === "edit-personal") {
    const existing = (data.personal?.[el.dataset.kind] || []).find(x => x.id === id);
    if (existing) personalModal(el.dataset.kind, existing);
  }
  else if (action === "delete-personal") {
    confirmModal("Delete this?", "Only your own saved item will be deleted. Class notes and points stay safe.", "Yes, delete", () => {
      data.personal[el.dataset.kind] = data.personal[el.dataset.kind].filter(x => x.id !== id);
      save("Deleted ✓"); render(true);
    });
  }
  else if (action === "delete-own-point" && item?.own) {
    confirmModal("Delete my point?", "Only your own point will be deleted. Class notes stay safe.", "Yes, delete", () => {
      data.items = data.items.filter(i => i.id !== id); save("My point deleted ✓"); render(true);
    });
  }
  else if (action === "toggle-doubt-cleared") {
    const doubt = personalDoubts().find(d => d.id === id);
    if (doubt) { doubt.cleared = !doubt.cleared; save(doubt.cleared ? "Doubt cleared ✓" : "Doubt open again"); render(true); }
  }
  else if (action === "highlight-selection") {
    const text = window.getSelection?.().toString().trim();
    if (!text) return toast("First select important text, then tap Highlight");
    if (!data.personal) data.personal = { doubts: [], notes: [], highlights: [] };
    if (!data.personal.highlights.some(h => h.text === text))
      data.personal.highlights.unshift({ id: cryptoRandomId(), text, topicId: notesTopicId || "", topicName: topicById(notesTopicId)?.name || "", source: notesPath || "", createdAt: new Date().toISOString() });
    save("Highlighted ✓ Saved in app"); closeModal(); render(true);
  }
  else if (action === "refresh-app") refreshApp(el);
  else if (action === "install" && deferredInstall) {
    deferredInstall.prompt();
  } else if (action === "home") { view = { name: "today" }; query = ""; searchOpen = false; filter = "all"; session = null; render(); }
  else if (action === "open-topic") { view = { name: "topic", topicId: id }; topicViewMode = "points"; notesTopicId = id; notesPath = ""; notesHtml = ""; notesLoadedPath = ""; query = ""; searchOpen = false; filter = "all"; session = null; render(); }
  else if (action === "open-qa") { view = { name: "qa" }; topicMode = "practice"; query = ""; searchOpen = false; filter = "all"; render(); }
  else if (action === "open-summary") { view = { name: "summary" }; render(); }
  else if (action === "edit-qa") editQaModal();
  else if (action === "close-modal") closeModal();
  else if (action === "mode") { topicMode = el.dataset.mode; session = null; render(true); }
  else if (action === "filter") { filter = el.dataset.filter; render(true); }
  else if (action === "toggle-search") { searchOpen = !searchOpen; if (!searchOpen) query = ""; render(true); if (searchOpen) document.querySelector("#search")?.focus(); }
  else if (action === "practice-view") { practiceView = el.dataset.view; session = null; render(true); }
  else if (action === "practice-count") { practiceCount = el.dataset.count === "all" || el.dataset.count === "doubts" ? el.dataset.count : Number(el.dataset.count); render(true); }
  else if (action === "edit-item" && item) item.own ? ownPointModal(item) : itemModal(item.topicId, item);
  else if (action === "edit-topic") { const topic = topicById(id); if (topic) editTopicModal(topic); }
  else if (action === "toggle-day") {
    const key = el.dataset.day;
    const topicId = key.split("::")[0];
    if (![...openDays].some(k => k.startsWith(`${topicId}::`))) {
      // First tap: remember the currently open latest day before toggling.
      document.querySelectorAll('.day-head[aria-expanded="true"]').forEach(head => {
        openDays.add(head.dataset.day);
      });
    }
    openDays.has(key) ? openDays.delete(key) : openDays.add(key);
    if (![...openDays].some(k => k.startsWith(`${topicId}::`))) openDays.add(`${topicId}::__none__`);
    render(true);
  }
  else if (action === "tick" && item) {
    if (topicMode === "learn") updateItem(item, { learnt: !item.learnt });
    else updateItem(item, { practisedToday: !item.practisedToday, ...(item.practisedToday ? {} : { lastPractisedAt: new Date().toISOString() }) });
    save(); render(true);
  }
  else if (action === "toggle-item") { openItems.has(id) ? openItems.delete(id) : openItems.add(id); render(true); }
  else if (action === "asked-plus" && item) { updateItem(item, { askedCount: item.askedCount + 1 }); save(`Asked count: ${item.askedCount}×`); render(true); }
  else if (action === "reset-practice") {
    const topicIds = el.dataset.topics.split(",");
    confirmModal("🔄 Reset practice?", "Today's practice ticks will clear, so you can practice again. Your Learnt ticks will not be removed.", "Yes, reset practice", () => {
      resetPractice(data, topicIds, undefined, allItems()); session = null; save("Practice reset ✓"); render(true);
    });
  }
  else if (action === "start-session") {
    const topicIds = el.dataset.topics.split(",");
    const pool = allItems().filter(i => topicIds.includes(i.topicId));
    const items = smartMix(pool, {
      count: practiceCount === "doubts" ? "all" : practiceCount,
      doubtsOnly: practiceCount === "doubts",
      mainTopicId: el.dataset.main || ""
    });
    if (!items.length) return toast(practiceCount === "doubts" ? "No doubts yet 🎉" : "No points yet — push notes in GitHub, then Refresh app");
    session = { items, index: 0, revealed: false, confident: 0, doubts: 0 };
    render(true);
  }
  else if (action === "reveal" && session) { session.revealed = true; render(true); }
  else if (action === "session-answer" && session) {
    const current = session.items[session.index];
    updateItem(current, { confidence: el.dataset.result, practisedToday: true, lastPractisedAt: new Date().toISOString() });
    if (el.dataset.result === "confident") session.confident++; else session.doubts++;
    session.index++; session.revealed = false;
    save(); render(true);
  }
  else if (action === "close-session") { session = null; render(true); }
  else if (action === "open-notes") openNotesModal(el.dataset.path, el.dataset.title);
  else if (action === "backup") backup();
}

// 🔄 Refresh app: get latest version + notes from GitHub. Clears only the
// app cache (Cache Storage) and service worker — never localStorage, so
// ticks, doubts and asked counts stay safe.
async function refreshApp(el) {
  if (el) { el.disabled = true; el.textContent = "Refreshing…"; }
  toast("Refreshing app…");
  try {
    if ("serviceWorker" in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map(async reg => {
        try { await reg.update(); } catch {}
        try { await reg.unregister(); } catch {}
      }));
    }
    if ("caches" in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map(key => caches.delete(key)));
    }
  } catch {}
  location.replace(refreshUrl(location.href));
}

render();
fetch("./notes-data.json", { cache: "no-cache" })
  .then(r => r.ok ? r.json() : null)
  .then(json => {
    if (json && Array.isArray(json.sections)) {
      notesSections = json.sections;
      notesState = "ready";
      if (syncAutoTopics(data, notesSections).changed) save();
    } else notesState = "failed";
    render(true);
  })
  .catch(() => { notesState = "failed"; render(true); });
