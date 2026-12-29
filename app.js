import { APP_VERSION, createEmptyData, normaliseData, topicStats, filterItems, smartMix, resetPractice, practiceStreak, groupItemsByDay, notesSectionsForTopic, notesPathFor, NOTES_PILLS, notesVariantPath, notesVariantPaths, notesPillState, markdownImageSrc, searchAll, searchTargetFor, normaliseSearchText, backupFiles, makeZip, gitSavePlan, githubContentsUrl, todaySummary, PERSONAL_SECTIONS, personalNotesPath, personalNotesRawUrl, personalNotesAddUrl, parsePersonalMarkdown, mergePersonalEntries, personalMarkdown, personalDownloadName, mergeSeededItems, setSeededState, highlightId, toggleHighlight, addHighlight, isHighlighted, highlightsForLine, isFullLineHighlight, highlightRangesInLine, highlightsForTopic, isOwnPoint, myPointsMarkdown, myPointsDownloadName, TOPIC_ICONS, suggestedIconForTopic, defaultOpenDayLabel, syncAutoTopics, visibleTopics, refreshUrl, resolveQaSelection, toggleQaTopic, isQaInterviewTopic, qaTopicOf, groupQaByTopic, expandCodeMarkers, isCodeBlockText, ASSESSMENT_TABS, assessmentTabsFor } from "./logic.js?v=20261229-48";

const STORAGE_KEY = "devops-interview-data-v1";
const THEME_KEY = "devops-interview-theme";
const TOKEN_KEY = "devops-interview-github-token"; // her token, this device only, never in backup/repo
let globalQuery = "";
let searchIndexState = ""; // "" | loading | ready
let data = loadData();
let view = { name: "home" };
let topicMode = "learn";
let practiceView = "cards";
let practiceCount = 10;
let filter = "all";
let query = "";
let searchOpen = false;
let openItems = new Set();
let openDays = new Set();
let openSets = new Set(); // QA Class Sets: Set 1..15 closed by default
let openQaTopics = new Set(); // v39 topic dropdowns closed default, key tab|topic
let openQaBelow = new Set(); // Sets tab dropdowns: git-sets | assessment-guide
let assessments = []; // v42 AWS Practical Assessment manifest from build
let openAssessments = new Set(); // assessment ids open in Sets tab
let assessmentTab = {}; // assessment id -> summary | recording | screenshots | detailed
let questionFolded = new Set(); // assessment ids with question folded
let openAnswers = new Set(); // v44 Answer bubble closed by default
let zoomScale = 1;
let session = null;
let notesSections = [];
let notesState = "loading"; // loading | ready | failed (offline fallback shows saved topics)
let deferredInstall = null;
let notesDay = "";        // open day inside Notes tab
let notesPill = "learning";
let qaTab = "Scenario questions"; // QA Class tab: Scenario | Commands | Theory | Sets
const notesTextCache = new Map(); // path -> text | null (null = not added yet)
const highlightLines = new Map(); // hl id -> {text,path,day,pill,topicId,topicSlug}
let pendingSearchTarget = null; // exact point/line/entry a search tap must land on
let pendingSearchTries = 0;
let pendingSearchTimer = null;
let navHistory = [{ name: "home" }];
let navIndex = 0;

const app = document.querySelector("#app");
const modalRoot = document.querySelector("#modal-root");
const toastEl = document.querySelector("#toast");

if (localStorage.getItem(THEME_KEY) === "dark") document.body.classList.add("dark");
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredInstall = e; render(true); });
if ("serviceWorker" in navigator) {
  // updateViaCache:"none" = always check GitHub for a new sw.js, never the
  // browser HTTP cache (that stale sw.js was why Refresh seemed not to work
  // and Cmd+Shift+R was needed). When a new service worker takes over an
  // already-open app, reload once so the new version shows by itself.
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController) return; // first install, nothing to update
    const key = "devops-interview-sw-reloaded-" + APP_VERSION;
    try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, "1"); } catch {}
    location.reload();
  });
  navigator.serviceWorker.register(`./sw.js?v=${APP_VERSION}`, { updateViaCache: "none" })
    .then(reg => reg.update().catch(() => {}))
    .catch(() => {});
}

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
  return `<span class="badge">🎙️ Asked ${item.askedCount}×</span>`;
}

function render(preserveScroll = false) {
  const y = preserveScroll ? window.scrollY : 0;
  if (view.name === "home") renderHome();
  else if (view.name === "topic") renderTopic(view.topicId);
  else if (view.name === "qa") renderQa();
  else if (view.name === "summary") renderSummary();
  else if (view.name === "search") renderSearch();
  // Only navigation goes to top. In-place taps (dropdowns, ticks, filters)
  // keep the reader exactly where they are studying.
  window.scrollTo({ top: preserveScroll ? y : 0, behavior: "instant" });
  if (pendingSearchTarget) scheduleSearchTarget();
}

// v30: after a search tap, scroll to the exact command/point bubble
// (already expanded), notes line, doubt/self entry or highlight and
// flash it, so she sees that exact thing, not just its day. Notes
// content may still be loading, so retry briefly until it renders.
function scheduleSearchTarget() {
  clearTimeout(pendingSearchTimer);
  pendingSearchTimer = setTimeout(applySearchTarget, 60);
}
function findSearchTargetEl(target) {
  const escId = id => window.CSS?.escape ? CSS.escape(id) : String(id).replace(/"/g, "");
  if (target.kind === "point" && target.itemId)
    return document.querySelector(`[data-item-id="${escId(target.itemId)}"]`);
  if (target.kind === "personal") {
    return (target.entryId && document.querySelector(`[data-personal-id="${escId(target.entryId)}"]`))
      || document.querySelector(`[data-personal-section="${escId(target.section)}"]`);
  }
  const wanted = normaliseSearchText(target.text);
  const wantedShort = normaliseSearchText(target.highlightText || "");
  const lines = [...document.querySelectorAll(".notes-body .hl-line, .notes-body pre")];
  const exact = lines.find(el => normaliseSearchText(el.textContent) === wanted);
  if (exact) return exact;
  const contains = wanted && lines.find(el => normaliseSearchText(el.textContent).includes(wanted));
  if (contains) return contains;
  if (wantedShort) {
    const byHighlight = lines.find(el => normaliseSearchText(el.textContent).includes(wantedShort));
    if (byHighlight) return byHighlight;
  }
  if (target.kind === "highlight" && target.entryId)
    return document.querySelector(`[data-highlight-id="${escId(target.entryId)}"]`);
  return document.querySelector(".notes-body");
}
function applySearchTarget() {
  if (!pendingSearchTarget) return;
  const el = findSearchTargetEl(pendingSearchTarget);
  // Notes body present but exact line not rendered yet (still loading):
  // keep retrying a few seconds instead of flashing the whole day.
  const waitingForLine = pendingSearchTarget.kind === "notes" || pendingSearchTarget.kind === "highlight";
  if (!el || (waitingForLine && el.classList.contains("notes-body") && pendingSearchTries < 20)) {
    if (++pendingSearchTries <= 25) { pendingSearchTimer = setTimeout(applySearchTarget, 300); return; }
    pendingSearchTarget = null; return;
  }
  pendingSearchTarget = null; pendingSearchTries = 0;
  el.classList.add("search-flash");
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => el.classList.remove("search-flash"), 2800);
}

function headerButtons() {
  return `<div class="row">
    <button class="btn search-btn" data-action="open-search" title="Search all notes, points, doubts and highlights" aria-label="Search all">🔎 Search</button>
    <button class="btn refresh-btn" data-action="refresh-app" title="Get latest version and notes from GitHub">${brandIcon("refresh","brand-icon sm")} Refresh app</button>
    ${deferredInstall ? '<button class="btn" data-action="install">⬇️ Install app</button>' : ""}
    <button class="icon-btn" data-action="theme" aria-label="Change light or dark mode">${document.body.classList.contains("dark") ? "☀️" : "🌙"}</button>
  </div>`;
}

function navigate(next) {
  navHistory = navHistory.slice(0, navIndex + 1);
  navHistory.push(next); navIndex++;
  view = next; query = ""; searchOpen = false; filter = "all"; session = null;
  render();
}
function sideArrows() {
  if (view.name === "home") return "";
  return `<button class="side-arrow left" data-action="nav-back" aria-label="Back" ${navIndex <= 0 ? "disabled" : ""}>←</button>
  <button class="side-arrow right" data-action="nav-forward" aria-label="Forward" ${navIndex >= navHistory.length - 1 ? "disabled" : ""}>→</button>`;
}

function renderHome() {
  app.innerHTML = `<main class="wrap">
    <div class="topbar">
      <div class="brand"><h1>${brandIcon("devops","brand-icon lg")} DevOps Interview</h1><p>Every day learn · practice · speak with confidence</p></div>
      ${headerButtons()}
    </div>

    ${todayCard()}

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

function todayCard() {
  const t = todaySummary(data, allItems());
  const day = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
  return `<section class="card today-card">
    <div class="row between"><b>🌤️ Today</b><span class="muted small">${esc(day)}</span></div>
    <p class="muted small" style="margin:8px 0 0">❓ ${t.doubts} doubt${t.doubts === 1 ? "" : "s"} open · ✓ ${t.practised} practised today · ${t.learnt}/${t.total} learnt</p>
    <div class="row" style="margin-top:10px">
      <button class="btn primary" data-action="open-qa" style="flex:1">🎯 Q/A preparation</button>
      <button class="btn" data-action="edit-qa">✏️ Edit topics</button>
    </div>
  </section>`;
}
function modeSwitch(includeNotes = true) {
  return `<div class="switch" role="tablist">
    <button class="${topicMode === "practice" ? "active" : ""}" data-action="mode" data-mode="practice">${brandIcon("brain","brand-icon sm")} Practice</button>
    <button class="${topicMode === "learn" ? "active" : ""}" data-action="mode" data-mode="learn">${brandIcon("learn","brand-icon sm")} Learn</button>
    ${includeNotes ? `<button class="${topicMode === "notes" ? "active" : ""}" data-action="mode" data-mode="notes">${brandIcon("notes","brand-icon sm")} Notes</button>` : ""}
  </div>`;
}

function notesTab(topic) {
  const items = allItems().filter(i => i.topicId === topic.id);
  const notesDays = notesSectionsForTopic(notesSections, topic.name);
  const groups = groupItemsByDay(items, notesDays);
  if (!groups.length) return `<div class="card empty"><div class="big">📝</div>No notes days yet. Push notes in GitHub, then tap 🔄 Refresh app.</div>` + personalSections(topic);
  return groups.map(group => {
    const open = notesDay === group.label;
    const learningPath = notesPathFor(notesSections, topic.name, group.label);
    let body = "";
    if (open) {
      const paths = notesVariantPaths(learningPath, notesPill);
      const pill = NOTES_PILLS.find(x => x.id === notesPill);
      const state = notesPillState(notesTextCache, paths);
      const path = state.path;
      if (!paths.length) body = `<div class="card empty small">Not added yet.</div>`;
      else if (state.status === "loading") { state.toLoad.forEach(p => loadNotesText(p)); body = `<div class="card empty small">Loading ${esc(pill.label)}…</div>`; }
      else if (state.status === "missing") body = `<div class="card empty small">${notesPill === "learning" ? "📝 Learning notes" : notesPill === "notes" ? "📚 Detailed notes" : "🎨 Revision summary cute notes"} coming soon / not added yet for ${esc(group.label)}. If you just pushed it, tap 🔄 Refresh app once.</div>`;
      else body = `<div class="muted small" style="margin:4px 2px 8px">🖍️ Select only your words, then tap <b>Highlight</b> — only those words turn yellow. Tap yellow words to remove. Or tap a full line to highlight the whole line. Highlights show in My self notes below.</div><div class="card notes-body" data-hl-path="${esc(path)}" data-hl-topic="${esc(topic.id)}" data-hl-day="${esc(group.label)}" data-hl-pill="${esc(notesPill)}">${renderMarkdown(notesTextCache.get(path), { topic, day: group.label, pill: notesPill, path })}</div>`;
    }
    return `<section class="day-group">
      <div class="day-head tap-bubble notes-day-head" data-action="toggle-notes-day" data-day="${esc(group.label)}" role="button" tabindex="0" aria-expanded="${open}" aria-label="${open ? "Close" : "Open"} ${esc(group.label)} notes">
        <span class="day-toggle"><span>📁 <b>${esc(group.label)}</b><span class="muted small"> · ${group.items.length} point${group.items.length === 1 ? "" : "s"}</span></span></span>
        <span class="day-head-right"><span class="bubble-arrow" aria-hidden="true">${open ? "⌄" : "›"}</span></span>
      </div>
      ${open ? `<div class="notes-pills">${NOTES_PILLS.map(x => `<button class="notes-pill ${x.id} ${notesPill === x.id ? "active" : ""}" data-action="notes-pill" data-pill="${x.id}">${x.label}</button>`).join("")}</div>${body}` : ""}
    </section>`;
  }).join("") + personalSections(topic);
}
// Step 3: My doubts / My self notes below Notes days. Add inside app
// (saved immediately in app data), edit/delete own, clear doubt tick,
// Download for Git (<topic>.md -> notes/doubts|self-notes, no pipeline).
// GitHub raw content merges in without duplicates.
function personalMerged(sec, topic){
  const path=personalNotesPath(sec.id,topic.name), key=`raw:${path}`;
  const gitText=notesTextCache.get(key);
  const git=typeof gitText==="string"?parsePersonalMarkdown(gitText,sec.id,topic.name):[];
  const mine=(data.personalNotes||[]).filter(x=>x.section===sec.id&&(x.topicId===topic.id||x.topicSlug===personalDownloadName(topic.name).replace(".md","")));
  return {entries:mergePersonalEntries(mine,git),loading:!notesTextCache.has(key)||gitText===undefined,path};
}
function personalSections(topic){
  return PERSONAL_SECTIONS.map(sec=>{
    const {entries,loading,path}=personalMerged(sec,topic);
    if(loading && !notesTextCache.has(`raw:${path}`)) loadPersonalText(sec.id,topic.name);
    const list=entries.length?entries.map(e=>`<div class="card personal-entry" data-personal-id="${esc(e.id)}" data-personal-section="${sec.id}">
      ${sec.id==="doubts"?`<button class="tick ${e.cleared?"done":""}" data-action="personal-clear" data-section="${sec.id}" data-topic="${topic.id}" data-id="${esc(e.id)}" aria-label="Clear doubt">${e.cleared?"✓":""}</button>`:""}
      <div class="personal-text ${e.cleared?"cleared":""}">${esc(e.text).replace(/\n/g,"<br>")}<div class="muted small">${e.source==="git"?"Saved in Git":"Saved in app · download for Git to keep in Git"}${e.cleared?" · ✓ Cleared":""}</div></div>
      ${e.source!=="git"?`<span class="row"><button class="btn" data-action="personal-edit" data-section="${sec.id}" data-topic="${topic.id}" data-id="${esc(e.id)}">✏️ Edit</button><button class="btn" data-action="personal-delete" data-section="${sec.id}" data-topic="${topic.id}" data-id="${esc(e.id)}">Delete</button></span>`:""}
    </div>`).join(""):`<div class="card empty small">Nothing here yet. Tap ＋ Add and write in your own words.</div>`;
    const highlights = sec.id === "self-notes" ? highlightsForTopic(data, topic) : [];
    const highlightList = highlights.length ? `<div class="muted small" style="margin:10px 2px 4px"><b>🖍️ Highlights (${highlights.length})</b> · included in Download for Git</div>` +
      highlights.map(h => `<div class="card personal-entry highlight-entry" data-highlight-id="${esc(h.id)}"><div class="personal-text"><mark class="hl-mark">${esc(h.text)}</mark><div class="muted small">${esc(h.day)}${h.pill ? " · " + esc(h.pill) : ""} · Saved in app</div></div><button class="btn" data-action="highlight-remove" data-id="${esc(h.id)}">Remove</button></div>`).join("") : "";
    return `<section class="day-group personal-section" data-personal-section="${sec.id}"><div class="day-head"><span class="day-toggle"><span>${sec.icon} <b>${esc(sec.label)}</b><span class="muted small"> · ${entries.length} · saved in Git</span></span></span>
      <span class="row"><button class="btn primary" data-action="personal-add" data-section="${sec.id}" data-topic="${topic.id}">＋ Add</button>
      <button class="btn" data-action="personal-download" data-section="${sec.id}" data-topic="${topic.id}">⬇️ Download for Git</button>
      <button class="btn" data-action="save-to-git">☁️ Save to Git</button></span></div>
      ${loading?`<div class="muted small" style="margin:6px 2px">Checking Git copy…</div>`:""}${list}${highlightList}
      <div class="muted small" style="margin:6px 2px">Download gives <code>${esc(personalDownloadName(topic.name))}</code> — copy into <code>${esc(path.replace(/[^/]+$/,""))}</code> in repo and push. No pipeline runs.</div></section>`;
  }).join("");
}
function personalModal(sectionId, topicId, entry=null){
  const sec=PERSONAL_SECTIONS.find(x=>x.id===sectionId), topic=topicById(topicId);
  openModal(`<h2>${sec.icon} ${entry?"Edit":"Add"} ${esc(sec.label.replace("My ","").toLowerCase())}</h2>
    <p class="muted">${esc(topic.name)} · write in your own words. Saves in app immediately.</p>
    <form id="personal-form" class="form"><div class="field"><label>${sectionId==="doubts"?"Your doubt":"Your note"}</label>
    <textarea name="text" required rows="5" placeholder="${sectionId==="doubts"?"e.g. Why ^ symbol used in grep?":"e.g. ^ means start of line"}">${esc(entry?.text||"")}</textarea></div>
    <div class="row"><button type="button" class="btn" style="flex:1" data-action="close-modal">Cancel</button>
    <button class="btn primary" style="flex:1" type="submit">Save</button></div></form>`);
  modalRoot.querySelector("#personal-form").addEventListener("submit",e=>{
    e.preventDefault();
    const text=String(new FormData(e.currentTarget).get("text")).trim(); if(!text) return;
    if(!data.personalNotes) data.personalNotes=[];
    if(entry){const x=data.personalNotes.find(y=>y.id===entry.id); if(x){x.text=text;x.updatedAt=new Date().toISOString();}}
    else data.personalNotes.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),section:sectionId,topicId,topicSlug:personalDownloadName(topic.name).replace(".md",""),text,cleared:false,createdAt:new Date().toISOString(),updatedAt:""});
    save("Saved in app ✓ Download for Git when ready"); closeModal(); render(true);
  });
  modalRoot.querySelector("textarea")?.focus();
}
function downloadPersonal(sectionId, topicId){
  const topic=topicById(topicId), sec=PERSONAL_SECTIONS.find(x=>x.id===sectionId);
  const {entries}=personalMerged(sec,topic);
  const blob=new Blob([personalMarkdown(sectionId,topic.name,entries,sectionId==="self-notes"?highlightsForTopic(data,topic):[])],{type:"text/markdown"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=personalDownloadName(topic.name); a.click(); URL.revokeObjectURL(a.href);
  toast(`Downloaded ${a.download} ✓ Copy to notes/${sec.folder}/ and push — no pipeline`);
}
async function loadPersonalText(sectionId, topicName) {
  const key = `raw:${personalNotesPath(sectionId, topicName)}`;
  notesTextCache.set(key, undefined);
  try {
    const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), 10000);
    const r = await fetch(personalNotesRawUrl(sectionId, topicName), { cache: "no-store", signal: ctrl.signal });
    clearTimeout(timer);
    notesTextCache.set(key, r.ok ? await r.text() : null);
  } catch { notesTextCache.set(key, null); }
  if (topicMode === "notes") render(true);
}
// Fetch a notes file: deployed copy first, then GitHub raw (so a
// detailed/revision push with no pipeline still shows after Refresh).
// 10s timeout: never sit on "Loading…" forever.
async function fetchNotesText(path) {
  for (const url of [`./${path}`, `https://raw.githubusercontent.com/ndyashashwini/devops-interview/main/${path}`]) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 10000);
      const r = await fetch(url, { cache: "no-cache", signal: ctrl.signal });
      clearTimeout(timer);
      if (r.ok) return await r.text();
    } catch {}
  }
  return null;
}
async function loadNotesText(path) {
  if (notesTextCache.has(path)) return;
  notesTextCache.set(path, undefined); // fetch running
  notesTextCache.set(path, await fetchNotesText(path));
  if (topicMode === "notes" || view.name === "search" || qaTab === "Sets") render(true);
}
function filterChips() {
  const chips = [
    ["all", "⚡ All"], ["asked", "🎙️ Asked"], ["must", "⭐ Must know"],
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

function isQaInterview(topic){if(!topic)return false;const items=allItems().filter(i=>i.topicId===topic.id);const secs=notesSectionsForTopic(notesSections,topic.name);return isQaInterviewTopic(topic,[...items,...secs]);}

// v41: script/code renders as a proper multiline code block, each
// line on its own line — never mixed into one statement line.
function exampleHtml(item) {
  if (!item.example) return "";
  const text = expandCodeMarkers(item.example);
  if (isCodeBlockText(text)) return `<div class="example-block"><b>Example:</b><pre class="code-block"><code>${esc(text)}</code></pre></div>`;
  return `<p><b>Example:</b> <code>${esc(text)}</code></p>`;
}
function answerHtml(item) {
  if (!item.answer) return "";
  const text = expandCodeMarkers(item.answer);
  if (isCodeBlockText(text)) return `<div class="example-block"><b>Answer:</b><pre class="code-block"><code>${esc(text)}</code></pre></div>`;
  return `<p><b>Answer:</b> ${esc(text).replace(/\n/g, "<br>")}</p>`;
}
function itemCard(item, { showTopic = false, simple = false } = {}) {
  const done = simple || topicMode === "learn" ? item.learnt : item.practisedToday;
  const open = openItems.has(item.id);
  const topic = topicById(item.topicId);
  return `<article class="card item tap-bubble" data-action="toggle-item" data-id="${item.id}" data-item-id="${esc(item.id)}" role="button" tabindex="0" aria-expanded="${open}" aria-label="${open ? "Close" : "Open"} ${esc(item.name)} info">
    <div class="item-head">
      <button class="tick ${done ? "done" : ""}" data-action="tick" data-id="${item.id}" aria-label="Tick ${esc(item.name)}">${done ? "✓" : ""}</button>
      <span class="item-name">${esc(item.name)}</span>
      ${simple ? "" : isOwnPoint(item) ? '<span class="badge">✍️ My point</span>' : ""}
      ${simple ? "" : item.mustKnow ? '<span class="badge">⭐ Must know</span>' : ""}
      ${askedBadge(item)}
      ${simple ? "" : item.confidence === "doubt" ? '<span class="badge">❓ Doubt</span>' : ""}
      ${!simple && topicMode === "practice" && item.learnt ? '<span class="badge">Learnt ✓</span>' : ""}
      <span class="bubble-arrow" aria-hidden="true">${open ? "⌄" : "›"}</span>
    </div>
    <div class="item-sub">${showTopic && topic ? `${topicIcon(topic,"brand-icon sm")} ${esc(topic.name)} · ` : ""}${item.classDay ? `📅 ${esc(item.classDay)} · ` : ""}${esc(item.meaning || item.question || "")}</div>
    ${open ? `<div class="details">
      ${item.question ? `<p><b>🎯 Interview Q:</b> ${esc(item.question)}</p>` : ""}
      ${answerHtml(item)}
      ${item.usedFor ? `<p><b>Used for:</b> ${esc(item.usedFor)}</p>` : ""}
      ${item.variations ? `<p><b>Variations:</b> ${esc(item.variations)}</p>` : ""}
      ${exampleHtml(item)}
      ${item.followUp ? `<p><b>Follow-up:</b> ${esc(item.followUp)}</p>` : ""}
      <p class="muted small">${sourceLabel(item.sourceMark)}${item.source ? " · 📍 " + esc(item.source) : ""}</p>
      ${simple ? "" : `<div class="row" style="margin-top:11px">
        <button class="btn" data-action="asked-plus" data-id="${item.id}">+1 Asked today</button>
        <button class="btn" data-action="edit-item" data-id="${item.id}">✏️ Edit</button>
        ${isOwnPoint(item) ? `<button class="btn" data-action="delete-item" data-id="${item.id}">Delete my point</button>` : ""}
        <span class="muted small">${item.seeded ? "📝 From notes file in Git · class point, no delete" : isOwnPoint(item) ? "✍️ My point · saved in app, download for Git in Learn" : "✍️ Added by you earlier"}</span>
      </div>`}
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
      ${answerHtml(item)}
      ${exampleHtml(item)}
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
      const isExtra = group.label === "Extra notes";
      return `<section class="day-group">
        <div class="day-head tap-bubble" data-action="toggle-day" data-day="${esc(key)}" role="button" tabindex="0" aria-expanded="${open}" aria-label="${open ? "Close" : "Open"} ${esc(group.label)}">
          <span class="day-toggle">
            <span>${group.label === "General / No day" ? "📌" : isExtra ? "📝" : group.label === "Q/A questions" ? "🎙️" : "📅"} <b>${esc(group.label)}</b>${isExtra ? '<span class="muted small"> · teacher notes, not in recording</span>' : group.label === "Q/A questions" ? '<span class="muted small"> · trainer asked</span>' : ""}
            <span class="muted small"> · ${group.items.length} point${group.items.length === 1 ? "" : "s"} · ${group.learnt} learnt</span></span>
          </span>
          <span class="day-head-right"><span class="bubble-arrow" aria-hidden="true">${open ? "⌄" : "›"}</span></span>
        </div>
        ${open ? `<div class="day-items">${group.items.length ? group.items.map(i => itemCard(i, { showTopic })).join("") : `<div class="card empty small">No points yet for ${esc(group.label)}. Read it in the Notes tab.</div>`}</div>` : ""}
      </section>`;
    }).join("");
  }
  return items.map(i => itemCard(i, { showTopic })).join("");
}

// Paint only the selected words yellow inside one rendered line.
// inner is HTML (code/bold tags); ranges are plain-text offsets, so walk
// text segments outside tags and wrap the matching pieces in <mark>.
// Tap a yellow <mark> removes that highlight (highlight-remove action).
function paintHighlightRanges(inner, ranges) {
  if (!ranges.length) return inner;
  const decode = t => t.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
  let cursor = 0;
  return String(inner).split(/(<[^>]+>)/g).map(part => {
    if (!part || part.startsWith("<")) return part;
    const text = decode(part);
    const segStart = cursor, segEnd = cursor + text.length;
    cursor = segEnd;
    const hits = ranges.filter(r => r.start < segEnd && r.end > segStart);
    if (!hits.length) return part;
    let out = "", at = segStart;
    for (const r of hits) {
      const from = Math.max(r.start, segStart), to = Math.min(r.end, segEnd);
      if (from > at) out += esc(text.slice(at - segStart, from - segStart));
      out += `<mark class="hl-mark" data-action="highlight-remove" data-id="${esc(r.id)}" title="Tap to remove highlight">${esc(text.slice(from - segStart, to - segStart))}</mark>`;
      at = to;
    }
    if (at < segEnd) out += esc(text.slice(at - segStart));
    return out;
  }).join("");
}

function renderMarkdown(md, hlCtx = null) {
  const inline = text => esc(text)
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (m, alt, src) => `<img class="notes-img zoomable" data-action="zoom-image" data-caption="${alt}" src="${esc(markdownImageSrc(src.replace(/&amp;/g, "&"), hlCtx?.path || ""))}" alt="${alt}" loading="lazy" title="Tap to see big">`)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  const out = [];
  let inList = false, inCode = false, codeLines = [];
  const plain = t => String(t).replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1").trim();
  const hl = (tag, text, inner) => {
    if (!hlCtx || !hlCtx.topic || !plain(text)) return `<${tag}>${inner}</${tag}>`;
    const lineText = plain(text);
    const entry = { text: lineText, line: lineText, path: hlCtx.path, day: hlCtx.day, pill: hlCtx.pill, topicId: hlCtx.topic.id, topicSlug: hlCtx.topic.name };
    const id = highlightId(entry.path, entry.text, entry.line);
    highlightLines.set(id, entry);
    const lineHighlights = highlightsForLine(data, entry.path, lineText);
    const on = lineHighlights.some(h => isFullLineHighlight(h, lineText));
    const ranges = highlightRangesInLine(lineText, lineHighlights);
    return `<${tag} class="hl-line ${on ? "highlighted" : ""}" data-action="toggle-highlight" data-id="${id}" title="Select words and tap Highlight, or tap line for whole line">${paintHighlightRanges(inner, ranges)}</${tag}>`;
  };
  const closeList = () => { if (inList) { out.push("</ul>"); inList = false; } };
  for (const raw of String(md).split(/\r?\n/)) {
    const line = raw.trimEnd();
    if (line.trim().startsWith("```")) {
      if (inCode) { out.push(`<div class="code-wrap"><button class="btn code-copy" data-action="copy-code">Copy</button><pre><code>${esc(codeLines.join("\n"))}</code></pre></div>`); codeLines = []; inCode = false; }
      else { closeList(); inCode = true; }
      continue;
    }
    if (inCode) { codeLines.push(raw); continue; }
    const heading = line.match(/^(#{1,4})\s+(.*)$/);
    if (heading) { closeList(); const level = Math.min(heading[1].length + 1, 4); out.push(hl(`h${level}`, heading[2], inline(heading[2]))); continue; }
    const bullet = line.match(/^\s*[-*]\s+(.*)$/);
    if (bullet) { if (!inList) { out.push("<ul>"); inList = true; } out.push(hl("li", bullet[1], inline(bullet[1]))); continue; }
    closeList();
    if (line.trim()) out.push(hl("p", line.trim(), inline(line.trim())));
  }
  closeList();
  if (inCode) out.push(`<div class="code-wrap"><button class="btn code-copy" data-action="copy-code">Copy</button><pre><code>${esc(codeLines.join("\n"))}</code></pre></div>`);
  return out.join("");
}

async function openNotesModal(path, title) {
  openModal(`<div class="row between"><h2>${brandIcon("notes")} ${esc(title)}</h2><button class="btn" data-action="close-modal">Close</button></div>
    <p class="muted small">Reference notes from Git. Commands/points are in the list below each day.</p>
    <div class="notes-body"><p class="muted">Loading notes…</p></div>`);
  try {
    const response = await fetch(`./${path}`);
    if (!response.ok) throw new Error("not found");
    const text = await response.text();
    const body = modalRoot.querySelector(".notes-body");
    if (body) body.innerHTML = renderMarkdown(text);
  } catch {
    const body = modalRoot.querySelector(".notes-body");
    if (body) body.innerHTML = `<p>Notes could not be loaded. Check internet once, then try again. Notes are also in GitHub under <code>${esc(path)}</code>.</p>`;
  }
}


function qaTabSwitch() {
  // Same .switch tab UI as Practice | Learn | Notes, QA sections instead.
  const tabs = [["Scenario questions", "🎭 Scenario"], ["Commands", "⌨️ Commands"], ["Theory", "📖 Theory"], ["Sets", "📚 Sets"]];
  return `<div class="switch" role="tablist" aria-label="QA Class sections">
    ${tabs.map(([id, label]) => `<button class="${qaTab === id ? "active" : ""}" role="tab" aria-selected="${qaTab === id}" data-action="qa-tab" data-tab="${id}">${label}</button>`).join("")}
  </div>`;
}
function setLabelOf(item) {
  const m = String(item?.name || "").match(/^Set (\d+)\b/);
  return m ? `Set ${m[1]}` : "";
}
function setsList(items) {
  // Sets tab keeps sir's Set 1..15 order. Each set is a collapsible
  // bubble, closed by default; tap the set bubble to open/close its
  // 5 questions (arrow › closed, ⌄ open), like Day bubbles.
  const sets = [], bySet = new Map();
  for (const i of items) {
    const set = setLabelOf(i) || "Other";
    if (!bySet.has(set)) { bySet.set(set, []); sets.push(set); }
    bySet.get(set).push(i);
  }
  return sets.map(set => {
    const list = bySet.get(set);
    const learnt = list.filter(i => i.learnt).length;
    const open = openSets.has(set);
    return `<section class="day-group set-group">
      <div class="day-head tap-bubble set-head" data-action="toggle-set" data-set="${esc(set)}" role="button" tabindex="0" aria-expanded="${open}" aria-label="${open ? "Close" : "Open"} ${esc(set)}">
        <span class="day-toggle"><span>📚 <b>${esc(set)}</b><span class="muted small"> · ${list.length} question${list.length === 1 ? "" : "s"} · ${learnt} learnt</span></span></span>
        <span class="day-head-right"><span class="bubble-arrow" aria-hidden="true">${open ? "⌄" : "›"}</span></span>
      </div>
      ${open ? `<div class="day-items">${list.map(i => itemCard(i, { simple: true })).join("")}</div>` : ""}
    </section>`;
  }).join("");
}

function qaTopicDropdowns(tab, items) {
  // v39 design: inside each tab, questions separated by topic dropdowns,
  // closed by default, tap topic bubble open/close (scroll preserve).
  return groupQaByTopic(items).map(g => {
    const key = `${tab}|${g.topic}`; const open = openQaTopics.has(key);
    const icon = suggestedIconForTopic(g.topic);
    return `<section class="day-group qa-topic-group">
      <div class="day-head tap-bubble" data-action="toggle-qa-topic" data-key="${esc(key)}" role="button" tabindex="0" aria-expanded="${open}" aria-label="${open ? "Close" : "Open"} ${esc(g.topic)}">
        <span class="day-toggle"><span>${icon ? brandIcon(icon, "brand-icon sm") + " " : ""}<b>${esc(g.topic)}</b><span class="muted small"> · ${g.items.length} question${g.items.length === 1 ? "" : "s"} · ${g.learnt} learnt</span></span></span>
        <span class="day-head-right"><span class="bubble-arrow" aria-hidden="true">${open ? "⌄" : "›"}</span></span>
      </div>
      ${open ? `<div class="day-items">${g.items.map(i => itemCard(i, { simple: true })).join("")}</div>` : ""}
    </section>`;
  }).join("");
}
function assessmentMarkdown(path) {
  if (!notesTextCache.has(path)) { loadNotesText(path); return `<div class="card empty small">Loading…</div>`; }
  const text = notesTextCache.get(path);
  if (text === undefined) return `<div class="card empty small">Loading…</div>`;
  if (text === null) return `<div class="card empty small">Not added yet.</div>`;
  return `<div class="card notes-body">${renderMarkdown(text, { path })}</div>`;
}
function assessmentBubble(a) {
  const open = openAssessments.has(a.id);
  const tabs = assessmentTabsFor(a);
  const tab = tabs.some(t => t.id === assessmentTab[a.id]) ? assessmentTab[a.id] : "summary";
  const shortTitle = a.title.replace(/^AWS Practical Assignment \d+\s*[—-]\s*/i, "");
  let body = "";
  if (open) {
    const folded = questionFolded.has(a.id);
    const qText = notesTextCache.get(a.questionPath);
    if (!notesTextCache.has(a.questionPath)) loadNotesText(a.questionPath);
    const qBody = folded ? "" : (typeof qText === "string"
      ? `<div class="notes-body">${renderMarkdown(qText.replace(/^#.*$/m, ""), { path: a.questionPath })}</div>`
      : `<div class="muted small">Loading question…</div>`);
    let tabBody = "";
    if (tab === "recording") {
      tabBody = a.recordings.length ? a.recordings.map(rec => `<figure class="shot-fig rec-fig">
          <video class="assess-video" controls preload="metadata" playsinline src="${esc(rec.path)}"></video>
          <figcaption class="muted small">${esc(rec.caption)}</figcaption></figure>`).join("")
        : `<div class="card empty small">No recordings yet.</div>`;
    } else if (tab === "screenshots") {
      tabBody = a.screenshots.length ? a.screenshots.map(sh => `<figure class="shot-fig">
          <img class="notes-img zoomable" data-action="zoom-image" data-caption="${esc(sh.caption)}" src="${esc(sh.path)}" alt="${esc(sh.caption)}" loading="lazy" title="Tap to see big">
          <figcaption class="muted small">${esc(sh.caption)}</figcaption></figure>`).join("")
        : `<div class="card empty small">No screenshots yet.</div>`;
    } else {
      tabBody = assessmentMarkdown(tab === "detailed" ? a.detailedPath : a.summaryPath);
    }
    body = `<div class="day-items">
      <section class="card assess-question">
        <div class="day-head tap-bubble" data-action="toggle-question" data-id="${esc(a.id)}" role="button" tabindex="0" aria-expanded="${!folded}">
          <span><b>Question</b></span><span class="bubble-arrow" aria-hidden="true">${folded ? "›" : "⌄"}</span>
        </div>${qBody}
      </section>
      <section class="card assess-answer">
        <div class="day-head tap-bubble" data-action="toggle-answer" data-id="${esc(a.id)}" role="button" tabindex="0" aria-expanded="${openAnswers.has(a.id)}">
          <span><b>Answer</b></span><span class="bubble-arrow" aria-hidden="true">${openAnswers.has(a.id) ? "⌄" : "›"}</span>
        </div>
        ${openAnswers.has(a.id) ? `<div class="switch assess-tabs" role="tablist" aria-label="Assessment tabs">
          ${tabs.map(t => `<button class="${tab === t.id ? "active" : ""}" role="tab" aria-selected="${tab === t.id}" data-action="assessment-tab" data-id="${esc(a.id)}" data-tab="${t.id}">${t.label}</button>`).join("")}
        </div>
        ${tabBody}` : ""}
      </section>
    </div>`;
  }
  return `<section class="day-group set-group">
    <div class="day-head tap-bubble set-head" data-action="toggle-assessment" data-id="${esc(a.id)}" role="button" tabindex="0" aria-expanded="${open}" aria-label="${open ? "Close" : "Open"} Assessment ${a.number}">
      <span class="day-toggle"><span>🧪 <b>Assessment ${a.number}</b> — ${esc(shortTitle)}<span class="muted small"> · ✓ Done · ${a.screenshots?.length ? `${a.screenshots.length} screenshots` : `${a.recordings?.length || 0} recordings`}</span></span></span>
      <span class="day-head-right"><span class="bubble-arrow" aria-hidden="true">${open ? "⌄" : "›"}</span></span>
    </div>${body}
  </section>`;
}
function qaBelowSection(setsItems) {
  // v42 Sets tab: Git Sets dropdown, then AWS Practical Assessment
  // one bubble per assessment, Assessment Guide bubble at bottom.
  const guideItems = allItems().filter(i => i.classDay === "Assignment" && /^seed:aws-assessment\//.test(i.id));
  const gitOpen = openQaBelow.has("git-sets"), guideOpen = openQaBelow.has("assessment-guide");
  const setsLearnt = setsItems.filter(i => i.learnt).length;
  const guideLearnt = guideItems.filter(i => i.learnt).length;
  const head = (key, open, label, meta) => `<div class="day-head tap-bubble" data-action="toggle-qa-below" data-key="${key}" role="button" tabindex="0" aria-expanded="${open}" aria-label="${open ? "Close" : "Open"} ${esc(label)}">
        <span class="day-toggle"><span><b>${esc(label)}</b><span class="muted small"> · ${meta}</span></span></span>
        <span class="day-head-right"><span class="bubble-arrow" aria-hidden="true">${open ? "⌄" : "›"}</span></span>
      </div>`;
  return `<div style="margin:4px 0"><b>📚 Sets</b></div>
    <section class="day-group qa-below-group">${head("git-sets", gitOpen, "Git — Sets", `Set 1–15 · ${setsItems.length} questions · ${setsLearnt} learnt`)}
      ${gitOpen ? `<div class="day-items">${setsList(setsItems)}</div>` : ""}</section>
    <section class="day-group qa-below-group">${head("aws-practical", openQaBelow.has("aws-practical"), "🧪 AWS Practical Assessment", `${assessments.length} assessments · tap to open`)}
      ${openQaBelow.has("aws-practical") ? `<div class="day-items">
        ${assessments.length ? assessments.map(assessmentBubble).join("") : `<div class="card empty small">No practical assessments yet.</div>`}
        <section class="day-group qa-below-group">${head("assessment-guide", guideOpen, "Assessment Guide", `${guideItems.length} points · ${guideLearnt} learnt`)}
          ${guideOpen ? `<div class="day-items">${guideItems.length ? guideItems.map(i => itemCard(i, { simple: true })).join("") : `<div class="card empty small">No guide points yet.</div>`}</div>` : ""}</section>
      </div>` : ""}</section>`;
}
function renderQaInterviewTopic(topic){
  const s=topicStats(allItems(),topic.id);
  const items=allItems().filter(i=>i.topicId===topic.id);
  const groups=groupItemsByDay(items,notesSectionsForTopic(notesSections,topic.name));
  const icons={"Scenario questions":"🎭","Commands":"⌨️","Theory":"📖","Sets":"📚"};
  if (!icons[qaTab]) qaTab = "Scenario questions";
  const group = groups.find(g=>g.label===qaTab) || {label:qaTab,items:[],learnt:0};
  const setsGroup = groups.find(g=>g.label==="Sets") || {items:[]};
  app.innerHTML=`<main class="wrap">
    <div class="row" style="justify-content:flex-end">${headerButtons()}</div>
    ${sideArrows()}
    <div class="row between" style="margin-top:18px;align-items:flex-start">
      <div><h1 class="page-title">${topicIcon(topic,"brand-icon lg")} ${esc(topic.name)}</h1>
      <p class="muted">${statusText(topic)} · ${s.learnt} / ${s.total} learnt · tap a question to see answer</p></div>
      <div class="row">
        <button class="card-icon-btn" data-action="edit-topic" data-id="${topic.id}" aria-label="Edit ${esc(topic.name)}" title="Edit icon and status">✏️</button>
      </div>
    </div>
    ${qaTabSwitch()}
    ${qaTab==="Sets" ? qaBelowSection(setsGroup.items) : `<div style="margin-bottom:4px"><b>${icons[group.label]} ${esc(group.label)}</b><span class="muted small"> · ${group.items.length} point${group.items.length===1?"":"s"} · ${group.learnt} learnt</span></div>
    ${group.items.length?qaTopicDropdowns(group.label,group.items):`<div class="card empty small">No questions yet in ${esc(group.label)}.</div>`}`}
  </main>`;
  bindCommon();
}
function renderTopic(topicId) {
  const topic = topicById(topicId);
  if (!topic || (notesState === "ready" && !shownTopics().some(t => t.id === topicId))) { view = { name: "home" }; return renderHome(); }
  if (isQaInterview(topic)) return renderQaInterviewTopic(topic);
  const s = topicStats(allItems(), topicId);
  app.innerHTML = `<main class="wrap">
    <div class="row" style="justify-content:flex-end">${headerButtons()}</div>
    ${sideArrows()}
    <div class="row between" style="margin-top:18px;align-items:flex-start">
      <div><h1 class="page-title">${topicIcon(topic,"brand-icon lg")} ${esc(topic.name)}</h1>
      <p class="muted">${statusText(topic)} · ${s.learnt} / ${s.total} learnt · ${s.practised} practised today · ❓ ${s.doubts} doubts</p></div>
      <div class="row">
        <button class="card-icon-btn" data-action="edit-topic" data-id="${topic.id}" aria-label="Edit ${esc(topic.name)}" title="Edit icon and status">✏️</button>
      </div>
    </div>
    ${modeSwitch()}
    ${topicMode === "notes" ? notesTab(topic) : `
    ${topicMode === "practice" ? practiceControls([topicId]) + sessionCard() : ""}
    ${topicMode === "learn" ? `<div class="row" style="margin-bottom:10px"><button class="btn primary" data-action="add-my-point" data-topic="${topic.id}">＋ Add my point</button>${data.items.some(i => i.topicId === topic.id && i.own) ? `<button class="btn" data-action="download-my-points" data-topic="${topic.id}">⬇️ Download my points for Git</button>` : ""}<span class="muted small">Your own point, like ^ symbol. Class points unchanged.</span></div>` : ""}
    <div style="margin-bottom:4px"><b>${topicMode === "learn" ? brandIcon("learn","brand-icon sm") + " Learn list" : "☰ Quick glance list"}</b></div>
    ${filterChips()}
    ${listSection([topicId])}`}
  </main>`;
  bindCommon();
}

function renderQa() {
  const topics = shownTopics().filter(t => data.qa.topicIds.includes(t.id));
  const pool = allItems().filter(i => data.qa.topicIds.includes(i.topicId));
  app.innerHTML = `<main class="wrap">
    <div class="row" style="justify-content:flex-end">${headerButtons()}</div>
    ${sideArrows()}
    <div style="margin-top:18px"><h1 class="page-title">${brandIcon("devops","brand-icon lg")} Interview Q/A Prep</h1>
    <p class="muted">${topics.map(t => `${topicIcon(t,"brand-icon sm")} ${esc(t.name)}${t.id === data.qa.mainTopicId ? " ⭐ main" : ""}`).join(" · ")}${data.qa.date ? " · " + esc(data.qa.date) : ""} · ${pool.length} points</p></div>
    <div class="row"><button class="btn" data-action="edit-qa">✏️ Edit topics</button></div>
    ${modeSwitch(false)}
    ${topicMode === "practice" ? practiceControls(data.qa.topicIds, data.qa.mainTopicId) + sessionCard() : ""}
    ${filterChips()}
    ${listSection(data.qa.topicIds, true)}
  </main>`;
  bindCommon();
}

function renderSummary() {
  const total = allItems().length;
  const learnt = allItems().filter(i => i.learnt).length;
  const practised = allItems().filter(i => i.practisedToday).length;
  const doubts = allItems().filter(i => i.confidence === "doubt").length;
  app.innerHTML = `<main class="wrap">
    <div class="row" style="justify-content:flex-end">${headerButtons()}</div>
    ${sideArrows()}
    <h1 class="page-title" style="margin-top:18px">${brandIcon("summary","brand-icon lg")} Summary</h1>
    <p class="muted">Your progress across all topics.</p>
    <section class="summary-grid">
      <div class="stat"><b>${total}</b><span class="muted">Total points</span></div>
      <div class="stat"><b>${learnt}</b><span class="muted">Learnt</span></div>
      <div class="stat"><b>${practised}</b><span class="muted">Practised today</span></div>
      <div class="stat"><b>🔥 ${practiceStreak(data.practiceHistory)}</b><span class="muted">Day streak · ❓ ${doubts} doubts</span></div>
    </section>
    <div class="section-title"><h2>Topics</h2></div>
    <section class="card">${shownTopics().map(t => {
      const s = topicStats(allItems(), t.id);
      return `<div class="row between" style="padding:10px 0;border-bottom:1px solid var(--border)"><span>${topicIcon(t,"brand-icon sm")} <b>${esc(t.name)}</b></span><span class="muted small">${s.learnt}/${s.total} learnt · 🎙️ ${s.asked} asked</span></div>`;
    }).join("")}</section>
    <div class="section-title"><h2>💾 Data & Backup</h2></div>
    <section class="card">
      <p class="muted" style="line-height:1.6">Your points are saved in this app on this device. Clearing browser/site data can remove them, so download a backup regularly. Restore brings the same data back.</p>
      <div class="row">
        <button class="btn primary" data-action="backup-all">⬇️ Backup all (one zip)</button>
        <label class="btn" for="restore-file">⬆️ Restore data</label>
        <input id="restore-file" type="file" accept="application/json,.json" class="hidden">
      </div>
      <p class="muted small">One zip: app data (restore file) + doubts + self notes + highlights + my points. Restore uses the <code>app-data.json</code> inside the zip.</p>
      <div class="section-title"><h2>☁️ Save to Git</h2></div>
      <p class="muted" style="line-height:1.6">Save doubts, self notes, highlights and my points straight to GitHub from the app — no download, no copy. Doubts/self notes run <b>no pipeline</b>. Your GitHub token is pasted once and saved only on this device.</p>
      <div class="row">
        <button class="btn primary" data-action="save-to-git">☁️ Save to Git</button>
        <button class="btn" data-action="github-token">${localStorage.getItem(TOKEN_KEY) ? "🔑 Token saved ✓ Change" : "🔑 Paste GitHub token"}</button>
      </div>
      <p class="muted small">Version ${APP_VERSION}</p>
    </section>
  </main>`;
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
  const visibleIds = shownTopics().map(t => t.id);
  let sel = resolveQaSelection(data.qa.topicIds, data.qa.mainTopicId, visibleIds);
  const mainOptions = () => shownTopics().filter(t => sel.topicIds.includes(t.id))
    .map(t => `<option value="${t.id}" ${t.id === sel.mainTopicId ? "selected" : ""}>${esc(t.name)}</option>`).join("");
  openModal(`<h2>Set next Q/A</h2><p class="muted">Tap topics to select / unselect. ✓ = selected. Removing the ⭐ main topic moves ⭐ to the next selected topic. No hard code, no push.</p>
    <div class="form">
      <div class="topic-select" id="qa-topics">
        ${shownTopics().map(t => `<button type="button" data-topic="${t.id}" class="${sel.topicIds.includes(t.id) ? "selected" : ""}" aria-pressed="${sel.topicIds.includes(t.id)}">${sel.topicIds.includes(t.id) ? "✓ " : ""}${topicIcon(t,"brand-icon sm")} ${esc(t.name)}</button>`).join("")}
      </div>
      <div class="field"><label>⭐ Main topic (more questions from it)</label>
        <select id="qa-main">${mainOptions()}</select>
      </div>
      <div class="field"><label>📅 Q/A date (optional)</label><input id="qa-date" type="date" value="${esc(data.qa.date)}"></div>
      <div class="row"><button class="btn" style="flex:1" data-action="close-modal">Cancel</button>
      <button class="btn primary" style="flex:1" id="qa-save">Save</button></div>
    </div>`);
  modalRoot.querySelectorAll("#qa-topics button").forEach(btn => btn.addEventListener("click", () => {
    sel = toggleQaTopic(sel.topicIds, modalRoot.querySelector("#qa-main").value || sel.mainTopicId, btn.dataset.topic, visibleIds);
    const t = topicById(btn.dataset.topic);
    const on = sel.topicIds.includes(btn.dataset.topic);
    btn.classList.toggle("selected", on);
    btn.setAttribute("aria-pressed", String(on));
    btn.innerHTML = `${on ? "✓ " : ""}${topicIcon(t,"brand-icon sm")} ${esc(t.name)}`;
    modalRoot.querySelector("#qa-main").innerHTML = mainOptions();
  }));
  modalRoot.querySelector("#qa-save").addEventListener("click", () => {
    sel = resolveQaSelection(sel.topicIds, modalRoot.querySelector("#qa-main").value, visibleIds);
    if (!sel.topicIds.length) return toast("Select at least one topic");
    data.qa = { topicIds: sel.topicIds, mainTopicId: sel.mainTopicId, date: modalRoot.querySelector("#qa-date").value };
    save("Q/A topics saved ✓"); closeModal(); render(true);
  });
}

function itemModal(topicId, item = null) {
  const isEdit = Boolean(item);
  const v = item || { topicId, classDay: "My points", name: "", meaning: "", question: "", answer: "", usedFor: "", variations: "", example: "", followUp: "", source: "Added by me", sourceMark: "notes", mustKnow: false, askedCount: 0 };
  openModal(`<h2>${isEdit ? "✏️ Edit item" : "＋ Add my point"}</h2>
    <p class="muted">${isEdit ? "Only name + one-line meaning are compulsory. Fill other boxes slowly." : "Your own point, like ^ symbol. Name + one-line only compulsory. It will come in Practice Smart mix also."}</p>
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
      <button class="btn primary" style="flex:1" type="submit">${isEdit ? "Save changes" : "Save my point"}</button></div>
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
    if (!isEdit) {
      const mine = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), ...values,
        classDay: values.classDay || "My points", source: values.source || "Added by me",
        own: true, learnt: false, practisedToday: false, confidence: "", lastPractisedAt: "",
        createdAt: new Date().toISOString() };
      data.items.push(mine);
      openDays.add(`${mine.topicId}::${mine.classDay}`);
      save("My point saved in app ✓ Download for Git in Learn when ready");
      closeModal(); view = { name: "topic", topicId: mine.topicId }; topicMode = "learn"; render(true); return;
    }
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

function downloadMyPoints(topicId) {
  const topic = topicById(topicId);
  const mine = data.items.filter(i => i.topicId === topicId && i.own);
  if (!mine.length) return toast("No my points yet — tap ＋ Add my point first");
  const blob = new Blob([myPointsMarkdown(topic.name, mine)], { type: "text/markdown" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = myPointsDownloadName(topic.name); a.click(); URL.revokeObjectURL(a.href);
  toast(`Downloaded ${a.download} ✓ Copy to notes/learning/ and push`);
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

async function mergedPersonalByTopic() {
  const out = {};
  for (const topic of shownTopics()) {
    out[topic.id] = {};
    for (const sec of PERSONAL_SECTIONS) {
      const path = personalNotesPath(sec.id, topic.name), key = `raw:${path}`;
      if (!notesTextCache.has(key) || notesTextCache.get(key) === undefined) {
        try { const r = await fetch(personalNotesRawUrl(sec.id, topic.name), { cache: "no-store" }); notesTextCache.set(key, r.ok ? await r.text() : null); }
        catch { notesTextCache.set(key, null); }
      }
      out[topic.id][sec.id] = personalMerged(sec, topic).entries;
    }
  }
  return out;
}
async function backupAll() {
  toast("Making backup zip…");
  const files = backupFiles(data, shownTopics(), await mergedPersonalByTopic());
  const blob = new Blob([makeZip(files)], { type: "application/zip" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
  a.download = `devops-interview-backup-all-${new Date().toISOString().slice(0, 10)}.zip`;
  a.click(); URL.revokeObjectURL(a.href);
  toast("Backup all downloaded ✓ One zip, everything inside");
}
function githubTokenModal(thenSave = false) {
  openModal(`<h2>🔑 GitHub token</h2>
    <p class="muted" style="line-height:1.6">One time only. On GitHub: your photo → <b>Settings</b> → <b>Developer settings</b> → <b>Personal access tokens</b> → <b>Fine-grained tokens</b> → <b>Generate new token</b>. Repository access: only <b>devops-interview</b>. Permissions: <b>Contents → Read and write</b>. Generate, copy, paste here.</p>
    <p class="muted small">Token saves only on this device. Never in code, repo or backup. Do not share it with anyone.</p>
    <form id="token-form" class="form"><div class="field"><label>Token</label>
    <input name="token" type="password" required placeholder="github_pat_…" autocomplete="off"></div>
    <div class="row"><button type="button" class="btn" style="flex:1" data-action="close-modal">Cancel</button>
    ${localStorage.getItem(TOKEN_KEY) ? '<button type="button" class="btn" style="flex:1" data-action="github-token-remove">Remove token</button>' : ""}
    <button class="btn primary" style="flex:1" type="submit">Save token</button></div></form>`);
  modalRoot.querySelector("#token-form").addEventListener("submit", e => {
    e.preventDefault();
    const token = String(new FormData(e.currentTarget).get("token")).trim(); if (!token) return;
    localStorage.setItem(TOKEN_KEY, token); closeModal(); toast("Token saved on this device ✓");
    if (thenSave) saveToGit(); else render(true);
  });
}
async function saveToGit() {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return githubTokenModal(true);
  toast("Saving to Git…");
  try {
    const plan = gitSavePlan(data, shownTopics(), await mergedPersonalByTopic());
    if (!plan.length) return toast("Nothing to save yet — add a doubt, self note or my point first");
    let saved = 0;
    for (const file of plan) {
      const headers = { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" };
      let sha = "";
      const got = await fetch(githubContentsUrl(file.path), { headers, cache: "no-store" });
      if (got.ok) sha = (await got.json()).sha || "";
      else if (got.status === 401 || got.status === 403) throw new Error("token");
      const bytes = new TextEncoder().encode(file.text); let binary = "";
      for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.slice(i, i + 8192));
      const content = btoa(binary);
      const put = await fetch(githubContentsUrl(file.path), { method: "PUT", headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify({ message: `Save ${file.path} from app`, content, ...(sha ? { sha } : {}) }) });
      if (!put.ok) throw new Error(put.status === 401 || put.status === 403 ? "token" : `GitHub ${put.status}`);
      saved++;
      const key = `raw:${file.path}`; if (notesTextCache.has(key)) notesTextCache.set(key, file.text);
    }
    toast(`Saved to Git ✓ ${saved} file${saved === 1 ? "" : "s"} · doubts/self notes: no pipeline`);
    render(true);
  } catch (err) {
    toast(err.message === "token" ? "Token not working — paste a new token (Contents read/write, devops-interview repo)" : "Save to Git failed — check internet, then try again. Your app data is safe");
    if (err.message === "token") githubTokenModal(true);
  }
}

// Search all: points + notes lines + doubts + self notes + highlights.
async function ensureSearchIndex() {
  if (searchIndexState) return;
  searchIndexState = "loading";
  const paths = new Set();
  for (const sec of notesSections) {
    paths.add(sec.path);
    for (const pill of ["notes", "revision"]) for (const x of notesVariantPaths(sec.path, pill)) paths.add(x);
  }
  for (const a of assessments) { paths.add(a.questionPath); paths.add(a.summaryPath); paths.add(a.detailedPath); }
  await Promise.all([...paths].map(async path => {
    if (!notesTextCache.has(path)) { notesTextCache.set(path, undefined); notesTextCache.set(path, await fetchNotesText(path)); }
    while (notesTextCache.has(path) && notesTextCache.get(path) === undefined) await new Promise(r => setTimeout(r, 200));
  }));
  searchIndexState = "ready";
  if (view.name === "search") render(true);
}
function searchEntries() {
  const entries = [];
  const topicName = id => topicById(id)?.name || "";
  for (const i of allItems()) entries.push({ type: "point", icon: "📌", title: i.name, text: [i.meaning, i.question, i.answer, i.example, i.usedFor, i.variations].filter(Boolean).join(" · "),
    subtitle: `${topicName(i.topicId)} · ${i.classDay || "General"}`, topicId: i.topicId, itemId: i.id, day: i.classDay });
  for (const e of data.personalNotes || []) entries.push({ type: e.section, icon: e.section === "doubts" ? "❓" : "✍️", title: e.text.split("\n")[0],
    text: e.text, subtitle: `${topicName(e.topicId)} · ${e.section === "doubts" ? "My doubts" : "My self notes"}`, topicId: e.topicId, entryId: e.id, section: e.section });
  for (const h of data.highlights || []) entries.push({ type: "highlight", icon: "🖍️", title: h.text, text: h.line || h.text,
    subtitle: `${topicName(h.topicId)} · ${h.day} · Highlight`, topicId: h.topicId, day: h.day, pill: h.pill, entryId: h.id, line: h.line || h.text });
  for (const sec of notesSections) {
    const topic = shownTopics().find(t => t.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") === sec.topicFolder);
    if (!topic) continue;
    const variants = [["learning", sec.path], ["notes", notesVariantPaths(sec.path, "notes")[0]], ["revision", notesVariantPaths(sec.path, "revision")[0]],
      ["notes", notesVariantPaths(sec.path, "notes")[1]], ["revision", notesVariantPaths(sec.path, "revision")[1]]];
    const seenPill = new Set();
    for (const [pill, path] of variants) {
      const text = notesTextCache.get(path);
      if (typeof text !== "string" || seenPill.has(pill)) continue;
      seenPill.add(pill);
      for (const line of text.split(/\r?\n/)) {
        const clean = line.replace(/^#+\s*/, "").replace(/^[-*]\s*/, "").trim();
        if (clean.length < 4) continue;
        entries.push({ type: "notes", icon: pill === "notes" ? "📚" : pill === "revision" ? "🎨" : "📝", title: clean.slice(0, 80), text: clean,
          subtitle: `${topic.name} · ${sec.label} · ${pill}`, topicId: topic.id, day: sec.label, pill, line: clean, path });
      }
    }
  }
  const qaTopic = shownTopics().find(t => /qa class/i.test(t.name));
  for (const a of assessments) {
    for (const [tab, path] of [["summary", a.summaryPath], ["detailed", a.detailedPath], ["summary", a.questionPath]]) {
      const text = notesTextCache.get(path);
      if (typeof text !== "string") continue;
      for (const line of text.split(/\r?\n/)) {
        const clean = line.replace(/^#+\s*/, "").replace(/^[-*]\s*/, "").trim();
        if (clean.length < 4) continue;
        entries.push({ type: "assessment", icon: "🧪", title: clean.slice(0, 80), text: clean,
          subtitle: `AWS Practical Assessment ${a.number} · ${tab}`, topicId: qaTopic?.id || "",
          assessmentId: a.id, assessmentTab: tab, line: clean, path });
      }
    }
  }
  return entries;
}
function renderSearch() {
  ensureSearchIndex();
  const results = searchAll(globalQuery, searchEntries());
  app.innerHTML = `<main class="wrap">
    <div class="row" style="justify-content:flex-end">${headerButtons()}</div>
    ${sideArrows()}
    <h1 class="page-title" style="margin-top:18px">🔎 Search all</h1>
    <p class="muted">Points, detailed notes, revision, doubts, self notes, highlights — one search. Tap a result, it opens that place.</p>
    <input class="search" id="global-search" placeholder="Type 2+ letters, e.g. chmod, ^, rsync…" value="${esc(globalQuery)}" style="margin-bottom:13px">
    ${searchIndexState === "loading" ? '<p class="muted small">Loading notes for search… points/doubts already searchable.</p>' : ""}
    ${globalQuery.trim().length < 2 ? '<div class="card empty">Type to search everything.</div>'
      : results.length ? results.map((r, n) => `<button class="card search-result" data-action="search-open" data-n="${n}">
          <span>${r.icon} <b>${esc(r.title)}</b></span>
          <span class="muted small">${esc(r.subtitle)}</span>
          <span class="small">${esc(r.snippet)}</span></button>`).join("")
      : '<div class="card empty">Nothing found. Try another word.</div>'}
  </main>`;
  window.__searchResults = results;
  bindCommon();
  const input = document.querySelector("#global-search");
  input?.addEventListener("input", () => { globalQuery = input.value; const pos = input.selectionStart; render(true);
    const next = document.querySelector("#global-search"); next?.focus(); next?.setSelectionRange(pos, pos); });
  if (!globalQuery) input?.focus();
}
function bindCommon(root = document) {
  root.querySelectorAll("[data-action]").forEach(el => {
    if (el.dataset.bound) return;
    el.dataset.bound = "1";
    el.addEventListener("click", event => {
      // Tap yellow words removes only that highlight, never the line.
      if (el.classList.contains("hl-line") && event.target.closest("mark.hl-mark")) return;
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
  } else if (action === "refresh-app") refreshApp(el);
  else if (action === "install" && deferredInstall) {
    deferredInstall.prompt();
  } else if (action === "home") navigate({ name: "home" });
  else if (action === "open-topic") { topicMode = "learn"; notesDay = ""; notesPill = "learning"; qaTab = "Scenario questions"; navigate({ name: "topic", topicId: id }); }
  else if (action === "open-qa") { topicMode = "practice"; navigate({ name: "qa" }); }
  else if (action === "open-summary") navigate({ name: "summary" });
  else if (action === "edit-qa") editQaModal();
  else if (action === "close-modal") closeModal();
  else if (action === "mode") { topicMode = el.dataset.mode; session = null; render(true); }
  else if (action === "qa-tab") { qaTab = el.dataset.tab; render(); }
  else if (action === "toggle-qa-topic") { const k = el.dataset.key; openQaTopics.has(k) ? openQaTopics.delete(k) : openQaTopics.add(k); render(true); }
  else if (action === "toggle-qa-below") { const k = el.dataset.key; openQaBelow.has(k) ? openQaBelow.delete(k) : openQaBelow.add(k); render(true); }
  else if (action === "toggle-assessment") { openAssessments.has(id) ? openAssessments.delete(id) : openAssessments.add(id); render(true); }
  else if (action === "assessment-tab") { assessmentTab[id] = el.dataset.tab; render(true); }
  else if (action === "toggle-answer") { openAnswers.has(id) ? openAnswers.delete(id) : openAnswers.add(id); render(true); }
  else if (action === "toggle-question") { questionFolded.has(id) ? questionFolded.delete(id) : questionFolded.add(id); render(true); }
  else if (action === "zoom-image") {
    zoomScale = 1;
    openModal(`<div class="row between"><h2>${esc(el.dataset.caption || "Screenshot")}</h2><span class="row"><button class="btn" data-action="zoom-out" aria-label="Zoom out">－</button><button class="btn" data-action="zoom-reset">100%</button><button class="btn" data-action="zoom-in" aria-label="Zoom in">＋</button><button class="btn" data-action="close-modal">Close</button></span></div>
      <p class="muted small">Mouse scroller on picture = zoom in/out · tap picture = zoom · drag/scroll to move when zoomed</p>
      <div class="zoom-scroll"><img class="zoom-img" id="zoom-img" src="${esc(el.getAttribute("src"))}" alt="${esc(el.dataset.caption || "")}"></div>`);
    const img = document.querySelector("#zoom-img");
    const applyZoom = () => { if (img) img.style.width = `${zoomScale * 100}%`; const b=document.querySelector('[data-action="zoom-reset"]'); if(b) b.textContent = `${Math.round(zoomScale*100)}%`; };
    img?.addEventListener("wheel", e => { e.preventDefault(); zoomScale = Math.min(4, Math.max(1, zoomScale * (e.deltaY < 0 ? 1.15 : 0.87))); applyZoom(); }, { passive: false });
    img?.addEventListener("click", () => { zoomScale = zoomScale > 1 ? 1 : 2; applyZoom(); });
    window.__applyZoom = applyZoom;
  }
  else if (action === "zoom-in") { zoomScale = Math.min(4, zoomScale * 1.25); window.__applyZoom?.(); }
  else if (action === "zoom-out") { zoomScale = Math.max(1, zoomScale / 1.25); window.__applyZoom?.(); }
  else if (action === "zoom-reset") { zoomScale = 1; window.__applyZoom?.(); }
  else if (action === "copy-code") {
    const code = el.parentElement?.querySelector("code")?.textContent || "";
    const done = () => { el.textContent = "Copied ✓"; toast("Commands copied ✓"); setTimeout(() => { el.textContent = "Copy"; }, 2000); };
    const fallback = () => {
      const ta = document.createElement("textarea"); ta.value = code; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? done() : toast("Copy failed, select manually"); }
      catch { toast("Copy failed, select manually"); }
      ta.remove();
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(code).then(done).catch(fallback);
    else fallback();
  }
  else if (action === "toggle-set") { const set = el.dataset.set; openSets.has(set) ? openSets.delete(set) : openSets.add(set); render(true); } // scroll preserve
  else if (action === "filter") { filter = el.dataset.filter; render(true); }
  else if (action === "toggle-search") { searchOpen = !searchOpen; if (!searchOpen) query = ""; render(true); if (searchOpen) document.querySelector("#search")?.focus(); }
  else if (action === "practice-view") { practiceView = el.dataset.view; session = null; render(true); }
  else if (action === "practice-count") { practiceCount = el.dataset.count === "all" || el.dataset.count === "doubts" ? el.dataset.count : Number(el.dataset.count); render(true); }
  else if (action === "edit-item" && item) itemModal(item.topicId, item);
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
    if (topicMode === "learn" || isQaInterview(topicById(item.topicId)) || /aws[- ]assessment/i.test(topicById(item.topicId)?.name || "") || view.name === "topic" && isQaInterview(topicById(view.topicId))) updateItem(item, { learnt: !item.learnt });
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
  else if (action === "toggle-notes-day") {
    // Whole Day row tap opens/closes; opening defaults to Learning pill
    // so current notes content shows immediately.
    if (notesDay === el.dataset.day) notesDay = "";
    else { notesDay = el.dataset.day; notesPill = "learning"; }
    render(true);
  }
  else if (action === "notes-pill") { notesPill = el.dataset.pill; render(true); }
  else if (action === "nav-back") {
    if (navIndex > 0) { navIndex--; view = navHistory[navIndex]; session = null; render(); }
  }
  else if (action === "nav-forward") {
    if (navIndex < navHistory.length - 1) { navIndex++; view = navHistory[navIndex]; session = null; render(); }
  }
  else if (action === "personal-add") personalModal(el.dataset.section, el.dataset.topic);
  else if (action === "personal-edit") { const e=(data.personalNotes||[]).find(x=>x.id===id); if(e) personalModal(el.dataset.section, el.dataset.topic, e); }
  else if (action === "personal-delete") confirmModal("Delete this?", "Only this app-saved entry will delete. Git copy, if pushed, stays in Git.", "Yes, delete", () => { data.personalNotes=(data.personalNotes||[]).filter(x=>x.id!==id); save("Deleted ✓"); render(true); });
  else if (action === "personal-clear") {
    let e=(data.personalNotes||[]).find(x=>x.id===id);
    if(!e){ // Git doubt: app copy with cleared tick overrides Git in merge
      const topic=topicById(el.dataset.topic), sec=PERSONAL_SECTIONS.find(x=>x.id===el.dataset.section);
      const g=personalMerged(sec,topic).entries.find(x=>x.id===id); if(!g) return;
      e={id:Date.now().toString(36)+Math.random().toString(36).slice(2,8),section:sec.id,topicId:topic.id,topicSlug:personalDownloadName(topic.name).replace(".md",""),text:g.text,cleared:false,createdAt:new Date().toISOString(),updatedAt:""};
      data.personalNotes=[...(data.personalNotes||[]),e];
    }
    e.cleared=!e.cleared; e.updatedAt=new Date().toISOString(); save(e.cleared?"Doubt cleared ✓":"Doubt open again"); render(true);
  }
  else if (action === "personal-download") downloadPersonal(el.dataset.section, el.dataset.topic);
  else if (action === "toggle-highlight") {
    if (window.getSelection?.().toString().trim()) return; // selecting text, not tapping
    const entry = highlightLines.get(id); if (!entry) return;
    const on = toggleHighlight(data, entry);
    save(on ? "🖍️ Highlighted ✓ Saved in app" : "Highlight removed"); render(true);
  }
  else if (action === "highlight-remove") {
    data.highlights = (data.highlights || []).filter(x => x.id !== id);
    save("Highlight removed"); render(true);
  }
  else if (action === "add-my-point") itemModal(el.dataset.topic, null);
  else if (action === "download-my-points") downloadMyPoints(el.dataset.topic);
  else if (action === "delete-item" && item && isOwnPoint(item)) {
    confirmModal("Delete my point?", "Only your own point will delete. Class points will not be touched.", "Yes, delete", () => {
      data.items = data.items.filter(i => i.id !== item.id); openItems.delete(item.id);
      save("My point deleted ✓"); render(true);
    });
  }
  else if (action === "open-notes") openNotesModal(el.dataset.path, el.dataset.title);
  else if (action === "backup") backup();
  else if (action === "backup-all") backupAll();
  else if (action === "save-to-git") saveToGit();
  else if (action === "github-token") githubTokenModal(false);
  else if (action === "github-token-remove") { localStorage.removeItem(TOKEN_KEY); closeModal(); toast("Token removed from this device"); render(true); }
  else if (action === "open-search") navigate({ name: "search" });
  else if (action === "search-open") {
    const r = (window.__searchResults || [])[Number(el.dataset.n)]; if (!r) return;
    if (r.type === "assessment") {
      qaTab = "Sets"; openQaBelow.add("aws-practical"); openAssessments.add(r.assessmentId); openAnswers.add(r.assessmentId);
      assessmentTab[r.assessmentId] = r.assessmentTab || "summary";
      navigate({ name: "topic", topicId: r.topicId }); return;
    }
    const target = searchTargetFor(r);
    pendingSearchTarget = target; pendingSearchTries = 0;
    if (target.kind === "point") {
      topicMode = "learn"; filter = "all"; query = ""; searchOpen = false;
      openItems.add(target.itemId); // exact bubble expanded
      openDays.add(`${target.topicId}::${target.day}`); // its day/section open
      if (["Scenario questions","Commands","Theory"].includes(target.day)) { qaTab = target.day; const hit = findItem(target.itemId); if (hit) openQaTopics.add(`${target.day}|${qaTopicOf(hit)}`); } // tab + its topic dropdown open
      if (target.day === "Sets") { qaTab = "Sets"; openQaBelow.add("git-sets"); const hit = findItem(target.itemId); const set = hit && setLabelOf(hit); if (set) openSets.add(set); } // Git Sets + its Set bubble open
      if (target.day === "Assignment") { qaTab = "Sets"; openQaBelow.add("aws-practical"); openQaBelow.add("assessment-guide"); } // guide point bubble open
    } else if (target.kind === "personal") {
      topicMode = "notes"; notesDay = ""; // My doubts / My self notes below days
    } else {
      topicMode = "notes"; notesDay = target.day || ""; notesPill = target.pill || "learning";
    }
    navigate({ name: "topic", topicId: target.topicId });
  }
}

// 🔄 Refresh app: one tap = latest version + notes, no Cmd+Shift+R.
// Root cause of the old bug: only the page URL got a ?refresh= stamp, while
// app.js / logic.js / styles.css / notes-data.json / sw.js could still come
// from the browser HTTP cache (GitHub Pages caches ~10 minutes).
// Now: save data first, update + unregister the service worker, delete only
// Cache Storage, re-fetch every app file with cache:"reload" (bypasses AND
// refreshes the HTTP cache), then reload with a fresh ?refresh= stamp.
// localStorage is never touched: ✓ Learnt/Practised marks, doubts, self
// notes, highlights, asked counts and the GitHub token all stay safe.
async function refreshApp(el) {
  if (el) { el.disabled = true; el.textContent = "Refreshing…"; }
  toast("Refreshing app…");
  try { save(); } catch {}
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
    // Prime the HTTP cache with fresh copies of the exact files the next
    // page load will ask for (plain URLs, cache:"reload" = go to network).
    const fresh = ["./index.html", "./app.js", "./logic.js", "./styles.css", "./notes-data.json", "./sw.js"];
    await Promise.allSettled(fresh.map(url => fetch(url, { cache: "reload" })));
  } catch {}
  location.replace(refreshUrl(location.href));
}

// --- Dynamic highlight (v22): select only your words in Notes /
// Revision / Learning content -> floating Highlight button -> only
// those words yellow. Full-line tap (toggle-highlight) stays fallback;
// a text selection never toggles the line (guard in handleAction).
const hlFloat = document.createElement("button");
hlFloat.type = "button";
hlFloat.className = "hl-float";
hlFloat.textContent = "🖍️ Highlight";
hlFloat.hidden = true;
document.body.appendChild(hlFloat);
let hlPending = null; // {segments:[entry...], remove:boolean}

function hlSelectionSegments() {
  const sel = window.getSelection?.();
  if (!sel || sel.isCollapsed || !sel.rangeCount) return null;
  const range = sel.getRangeAt(0);
  const anchorEl = range.commonAncestorContainer.nodeType === 1
    ? range.commonAncestorContainer : range.commonAncestorContainer.parentElement;
  const body = anchorEl?.closest?.(".notes-body[data-hl-path]");
  if (!body || !body.contains(range.startContainer) || !body.contains(range.endContainer)) return null;
  if (!sel.toString().trim()) return null;
  const topic = topicById(body.dataset.hlTopic);
  const segments = [];
  body.querySelectorAll(".hl-line").forEach(lineEl => {
    if (!range.intersectsNode(lineEl)) return;
    const lineRange = document.createRange();
    lineRange.selectNodeContents(lineEl);
    const seg = document.createRange();
    seg.setStart(range.startContainer, range.startOffset);
    seg.setEnd(range.endContainer, range.endOffset);
    if (seg.compareBoundaryPoints(Range.START_TO_START, lineRange) < 0)
      seg.setStart(lineRange.startContainer, lineRange.startOffset);
    if (seg.compareBoundaryPoints(Range.END_TO_END, lineRange) > 0)
      seg.setEnd(lineRange.endContainer, lineRange.endOffset);
    const raw = seg.toString();
    const text = raw.replace(/\s+/g, " ").trim();
    if (!text) return;
    const pre = document.createRange();
    pre.selectNodeContents(lineEl);
    pre.setEnd(seg.startContainer, seg.startOffset);
    const start = pre.toString().length + (raw.length - raw.trimStart().length);
    segments.push({ text, line: lineEl.textContent, start,
      path: body.dataset.hlPath, day: body.dataset.hlDay, pill: body.dataset.hlPill,
      topicId: body.dataset.hlTopic, topicSlug: topic?.name || "" });
  });
  return segments.length ? { segments, range } : null;
}
function hideHlFloat() { hlFloat.hidden = true; hlPending = null; }
function updateHlFloat() {
  const found = hlSelectionSegments();
  if (!found) { hideHlFloat(); return; }
  const remove = found.segments.every(seg => isHighlighted(data, seg.path, seg.text, seg.line));
  hlPending = { segments: found.segments, remove };
  hlFloat.textContent = remove ? "🖍️ Remove highlight" : "🖍️ Highlight";
  const rect = found.range.getBoundingClientRect();
  hlFloat.hidden = false;
  const width = hlFloat.offsetWidth || 150;
  hlFloat.style.left = `${Math.max(8, Math.min(window.innerWidth - width - 8, rect.left + rect.width / 2 - width / 2))}px`;
  hlFloat.style.top = `${rect.top > 70 ? rect.top - 52 : rect.bottom + 10}px`;
}
let hlFloatTimer = null;
document.addEventListener("selectionchange", () => {
  clearTimeout(hlFloatTimer);
  hlFloatTimer = setTimeout(updateHlFloat, 120);
});
window.addEventListener("scroll", () => { if (!hlFloat.hidden) updateHlFloat(); }, { passive: true });
window.addEventListener("resize", () => { if (!hlFloat.hidden) updateHlFloat(); });
// Keep the selection alive while tapping the button (mouse + touch).
hlFloat.addEventListener("pointerdown", event => event.preventDefault());
hlFloat.addEventListener("click", () => {
  if (!hlPending) return;
  const { segments, remove } = hlPending;
  if (remove) {
    const ids = new Set(segments.map(seg => highlightId(seg.path, seg.text, seg.line)));
    data.highlights = (data.highlights || []).filter(x => !ids.has(x.id));
    save("Highlight removed");
  } else {
    let added = 0;
    for (const seg of segments) if (addHighlight(data, seg)) added++;
    save(added ? "🖍️ Highlighted ✓ Saved in app" : "Already highlighted ✓");
  }
  window.getSelection?.().removeAllRanges();
  hideHlFloat();
  render(true);
});

render();
fetch("./notes-data.json", { cache: "no-cache" })
  .then(r => r.ok ? r.json() : null)
  .then(json => {
    if (json && Array.isArray(json.sections)) {
      notesSections = json.sections;
      assessments = Array.isArray(json.assessments) ? json.assessments : [];
      notesState = "ready";
      if (syncAutoTopics(data, notesSections).changed) save();
    } else notesState = "failed";
    render(true);
  })
  .catch(() => { notesState = "failed"; render(true); });
