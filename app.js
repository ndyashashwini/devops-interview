import { APP_VERSION, createEmptyData, normaliseData, cryptoRandomId, topicStats, filterItems, smartMix, resetPractice, practiceStreak, deleteTopic, groupItemsByDay, notesSectionsForTopic, notesPathFor, mergeSeededItems, setSeededState, TOPIC_ICONS, suggestedIconForTopic, defaultOpenDayLabel, syncAutoTopics, clearHiddenAutoTopic } from "./logic.js";

const STORAGE_KEY = "devops-interview-data-v1";
const THEME_KEY = "devops-interview-theme";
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
let session = null;
let notesSections = [];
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
function esc(value = "") {
  return String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function topicById(id) { return data.topics.find(t => t.id === id); }
function allItems() { return mergeSeededItems(data, notesSections); }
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
  if (view.name === "home") renderHome();
  else if (view.name === "topic") renderTopic(view.topicId);
  else if (view.name === "qa") renderQa();
  else if (view.name === "summary") renderSummary();
  else if (view.name === "more") renderMore();
  // Only navigation goes to top. In-place taps (dropdowns, ticks, filters)
  // keep the reader exactly where they are studying.
  window.scrollTo({ top: preserveScroll ? y : 0, behavior: "instant" });
}

function headerButtons() {
  return `<div class="row">
    ${deferredInstall ? '<button class="btn" data-action="install">⬇️ Install app</button>' : ""}
    <button class="icon-btn" data-action="theme" aria-label="Change light or dark mode">${document.body.classList.contains("dark") ? "☀️" : "🌙"}</button>
  </div>`;
}

function renderHome() {
  const qaTopics = data.qa.topicIds.map(topicById).filter(Boolean);
  const qaItems = allItems().filter(i => data.qa.topicIds.includes(i.topicId));
  app.innerHTML = `<main class="wrap">
    <div class="topbar">
      <div class="brand"><h1>🎯 DevOps Interview</h1><p>Every day learn · practice · speak with confidence</p></div>
      ${headerButtons()}
    </div>

    <section class="qa-card">
      <div class="qa-head">
        <div class="qa-title">🎯 Interview Q/A Prep</div>
        <span class="pill accent">NEXT Q/A${data.qa.date ? " · " + esc(data.qa.date) : ""}</span>
      </div>
      <div class="qa-topics">${qaTopics.map(t => `${t.icon} ${esc(t.name)}${t.id === data.qa.mainTopicId ? " ⭐ main" : ""}`).join(" · ") || "No topic selected"}</div>
      <p class="muted small">⚡ Quick glance · 🔥 Most asked · ⭐ Must know · ❓ My doubts · ${qaItems.length} points ready</p>
      <div class="row">
        <button class="btn primary" data-action="open-qa" style="flex:1">🏋️ Start Smart mix practice</button>
        <button class="btn" data-action="edit-qa">✏️ Edit topics</button>
      </div>
    </section>

    <div class="section-title"><h2>My topics</h2><span class="muted small">Tap a card → its own page</span></div>
    <section class="topic-grid">
      ${data.topics.map(topic => {
        const s = topicStats(allItems(), topic.id);
        const pct = s.total ? Math.round(s.learnt / s.total * 100) : 0;
        return `<article class="topic-card-wrap">
          <button class="topic-card ${topic.status === "in-progress" ? "learning" : ""}" data-action="open-topic" data-id="${topic.id}">
            <div class="topic-icon">${topic.icon}</div>
            <div class="topic-name">${esc(topic.name)}</div>
            <div class="muted small">${statusText(topic)}</div>
            <div class="small" style="margin-top:8px">${s.total ? `${s.learnt} / ${s.total} learnt · ${s.practised} practised today` : "0 points · Add manually"}</div>
            <div class="progress"><div style="width:${pct}%"></div></div>
          </button>
          <div class="topic-card-actions">
            <button class="card-icon-btn" data-action="edit-topic" data-id="${topic.id}" aria-label="Edit ${esc(topic.name)}" title="Edit topic">✏️</button>
            <button class="card-icon-btn danger" data-action="delete-topic" data-id="${topic.id}" aria-label="Delete ${esc(topic.name)}" title="Delete topic">🗑️</button>
          </div>
        </article>`;
      }).join("")}
      <button class="topic-card" data-action="open-summary">
        <div class="topic-icon">📈</div><div class="topic-name">Summary</div>
        <div class="muted small">Progress · practice streak</div>
        <div class="small" style="margin-top:8px">🔥 ${practiceStreak(data.practiceHistory)} day streak</div>
      </button>
      <button class="topic-card more" data-action="open-more">
        <div class="topic-icon">➕</div><div class="topic-name">More topics</div>
        <div class="muted small">Add · Edit · Delete topics</div>
        <div class="small" style="margin-top:8px">Manage topic status here</div>
      </button>
    </section>
    <p class="footer-note">📚 Learn = add + write &nbsp;·&nbsp; 🏋️ Practice = speak + quick glance<br>Version ${APP_VERSION} · Your points are saved in this app on this device. Use Summary → Backup regularly.</p>
  </main>`;
  bindCommon();
}

function modeSwitch() {
  return `<div class="switch" role="tablist">
    <button class="${topicMode === "learn" ? "active" : ""}" data-action="mode" data-mode="learn">📚 Learn</button>
    <button class="${topicMode === "practice" ? "active" : ""}" data-action="mode" data-mode="practice">🏋️ Practice</button>
  </div>`;
}
function filterChips(addTopicId = "") {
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
      ${addTopicId ? `<button class="chip icon-chip primary-chip" data-action="add-item" data-topic="${addTopicId}" aria-label="Add item" title="Add item">+</button>` : ""}
    </span>
  </div>
  ${searchOpen || query ? `<input class="search" id="search" placeholder="Search command or question…" value="${esc(query)}" style="margin-bottom:13px">` : ""}`;
}
function iconPicker(selected = "") {
  return `<div class="icon-picker" role="listbox" aria-label="Choose topic icon">
    ${TOPIC_ICONS.map(({icon,label}) => `<button type="button" class="icon-choice ${icon === selected ? "selected" : ""}" data-icon-pick="${icon}" title="${label}" aria-label="${label} icon"><span>${icon}</span><small>${label}</small></button>`).join("")}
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
  return `<article class="card item">
    <div class="item-head">
      <button class="tick ${done ? "done" : ""}" data-action="tick" data-id="${item.id}" aria-label="Tick ${esc(item.name)}">${done ? "✓" : ""}</button>
      <span class="item-name">${esc(item.name)}</span>
      ${item.mustKnow ? '<span class="badge">⭐ Must know</span>' : ""}
      ${askedBadge(item)}
      ${item.confidence === "doubt" ? '<span class="badge">❓ Doubt</span>' : ""}
      ${topicMode === "practice" && item.learnt ? '<span class="badge">Learnt ✓</span>' : ""}
      <button class="btn" style="margin-left:auto;padding:7px 11px" data-action="toggle-item" data-id="${item.id}">${open ? "⌄" : "›"}</button>
    </div>
    <div class="item-sub">${showTopic && topic ? `${topic.icon} ${esc(topic.name)} · ` : ""}${item.classDay ? `📅 ${esc(item.classDay)} · ` : ""}${esc(item.meaning || item.question || "")}</div>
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
        ${item.seeded ? '<span class="muted small">📝 From notes file in Git</span>' : `<button class="btn danger" data-action="delete-item" data-id="${item.id}">Delete</button>`}
      </div>
    </div>` : ""}
  </article>`;
}

function practiceControls(topicIds, mainTopicId = "") {
  const pool = allItems().filter(i => topicIds.includes(i.topicId));
  const doubts = pool.filter(i => i.confidence === "doubt").length;
  return `<div class="card" style="margin-bottom:13px">
    <div class="row between"><b>🧠 Smart mix practice</b><span class="muted small">Different mix · shuffle order</span></div>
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
      <span>Question ${session.index + 1} / ${session.items.length} · ${topic ? topic.icon + " " + esc(topic.name) : ""}</span>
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
    return `<div class="card empty"><div class="big">🌱</div><b>No points yet.</b><br>Add your first point manually. Reading + writing will help you learn.<br><br><button class="btn primary" data-action="add-item" data-topic="${topicIds[0]}">➕ Add item</button></div>`;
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
        <div class="day-head">
          <button class="day-toggle" data-action="toggle-day" data-day="${esc(key)}" aria-expanded="${open}">
            <span>${group.label === "General / No day" ? "📌" : isExtra ? "📝" : group.label === "Q/A questions" ? "🎙️" : "📅"} <b>${esc(group.label)}</b>${isExtra ? '<span class="muted small"> · teacher notes, not in recording</span>' : group.label === "Q/A questions" ? '<span class="muted small"> · trainer asked</span>' : ""}
            <span class="muted small"> · ${group.items.length} point${group.items.length === 1 ? "" : "s"} · ${group.learnt} learnt</span></span>
          </button>
          ${notesPath ? `<button class="notes-icon-btn" data-action="open-notes" data-path="${esc(notesPath)}" data-title="${esc(topic.name)} · ${esc(group.label)} notes" aria-label="Read ${esc(group.label)} notes" title="Read notes">📝</button>` : ""}
          <button class="day-arrow" data-action="toggle-day" data-day="${esc(key)}" aria-label="${open ? "Close" : "Open"} ${esc(group.label)}">${open ? "⌄" : "›"}</button>
        </div>
        ${open ? `<div class="day-items">${group.items.length ? group.items.map(i => itemCard(i, { showTopic })).join("") : `<div class="card empty small">No points yet for ${esc(group.label)}. Tap 📝 to read notes.</div>`}</div>` : ""}
      </section>`;
    }).join("");
  }
  return items.map(i => itemCard(i, { showTopic })).join("");
}

function renderMarkdown(md) {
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
  openModal(`<div class="row between"><h2>📝 ${esc(title)}</h2><button class="btn" data-action="close-modal">Close</button></div>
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

function renderTopic(topicId) {
  const topic = topicById(topicId);
  if (!topic) { view = { name: "home" }; return renderHome(); }
  const s = topicStats(allItems(), topicId);
  app.innerHTML = `<main class="wrap">
    <div class="row between"><button class="back" data-action="home">‹ Back</button>${headerButtons()}</div>
    <div class="row between" style="margin-top:18px;align-items:flex-start">
      <div><h1 class="page-title">${topic.icon} ${esc(topic.name)}</h1>
      <p class="muted">${statusText(topic)} · ${s.learnt} / ${s.total} learnt · ${s.practised} practised today · ❓ ${s.doubts} doubts</p></div>
      <div class="row">
        <button class="card-icon-btn" data-action="edit-topic" data-id="${topic.id}" aria-label="Edit ${esc(topic.name)}" title="Edit topic and status">✏️</button>
        <button class="card-icon-btn danger" data-action="delete-topic" data-id="${topic.id}" aria-label="Delete ${esc(topic.name)}" title="Delete topic">🗑️</button>
      </div>
    </div>
    ${modeSwitch()}
    ${topicMode === "practice" ? practiceControls([topicId]) + sessionCard() : ""}
    <div style="margin-bottom:4px"><b>${topicMode === "learn" ? "📚 Learn list" : "☰ Quick glance list"}</b></div>
    ${filterChips(topicId)}
    ${listSection([topicId])}
  </main>`;
  bindCommon();
}

function renderQa() {
  const topics = data.qa.topicIds.map(topicById).filter(Boolean);
  const pool = allItems().filter(i => data.qa.topicIds.includes(i.topicId));
  app.innerHTML = `<main class="wrap">
    <div class="row between"><button class="back" data-action="home">‹ Back</button>${headerButtons()}</div>
    <div style="margin-top:18px"><h1 class="page-title">🎯 Interview Q/A Prep</h1>
    <p class="muted">${topics.map(t => `${t.icon} ${esc(t.name)}${t.id === data.qa.mainTopicId ? " ⭐ main" : ""}`).join(" · ")}${data.qa.date ? " · " + esc(data.qa.date) : ""} · ${pool.length} points</p></div>
    <div class="row"><button class="btn" data-action="edit-qa">✏️ Edit topics</button></div>
    ${modeSwitch()}
    ${topicMode === "practice" ? practiceControls(data.qa.topicIds, data.qa.mainTopicId) + sessionCard() : ""}
    ${filterChips(data.qa.mainTopicId || data.qa.topicIds[0] || "")}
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
    <div class="row between"><button class="back" data-action="home">‹ Back</button>${headerButtons()}</div>
    <h1 class="page-title" style="margin-top:18px">📈 Summary</h1>
    <p class="muted">Your progress across all topics.</p>
    <section class="summary-grid">
      <div class="stat"><b>${total}</b><span class="muted">Total points</span></div>
      <div class="stat"><b>${learnt}</b><span class="muted">Learnt</span></div>
      <div class="stat"><b>${practised}</b><span class="muted">Practised today</span></div>
      <div class="stat"><b>🔥 ${practiceStreak(data.practiceHistory)}</b><span class="muted">Day streak · ❓ ${doubts} doubts</span></div>
    </section>
    <div class="section-title"><h2>Topics</h2></div>
    <section class="card">${data.topics.map(t => {
      const s = topicStats(allItems(), t.id);
      return `<div class="row between" style="padding:10px 0;border-bottom:1px solid var(--border)"><span>${t.icon} <b>${esc(t.name)}</b></span><span class="muted small">${s.learnt}/${s.total} learnt · 🔥 ${s.mostAsked} most asked</span></div>`;
    }).join("")}</section>
    <div class="section-title"><h2>💾 Data & Backup</h2></div>
    <section class="card">
      <p class="muted" style="line-height:1.6">Your points are saved in this app on this device. Clearing browser/site data can remove them, so download a backup regularly. Restore brings the same data back.</p>
      <div class="row">
        <button class="btn primary" data-action="backup">⬇️ Backup data</button>
        <label class="btn" for="restore-file">⬆️ Restore data</label>
        <input id="restore-file" type="file" accept="application/json,.json" class="hidden">
      </div>
      <p class="muted small">Version ${APP_VERSION}</p>
    </section>
  </main>`;
  bindCommon();
  document.querySelector("#restore-file")?.addEventListener("change", restoreBackup);
}

function renderMore() {
  app.innerHTML = `<main class="wrap">
    <div class="row between"><button class="back" data-action="home">‹ Back</button>${headerButtons()}</div>
    <h1 class="page-title" style="margin-top:18px">➕ More topics</h1>
    <p class="muted">Add a new topic yourself. Its card will come on the first page. You can also edit or delete any topic here.</p>
    <section class="card">
      <form id="topic-form" class="form">
        <div class="field"><label>Topic name</label><input name="name" required placeholder="Example: Kubernetes"></div>
        <div class="field"><label>Icon — tap to select</label>${iconPicker("☸️")}
          <input name="icon" value="☸️" maxlength="4" aria-label="Selected icon (you can also type one)">
        </div>
        <div class="field"><label>Status</label><select name="status">${statusOptions("yet-to-start")}</select></div>
        <button class="btn primary" type="submit">Add topic</button>
      </form>
    </section>
    <div class="section-title"><h2>Manage topics</h2><span class="muted small">Nothing hard-coded</span></div>
    ${data.topics.map(t => {
      const s = topicStats(allItems(), t.id);
      return `<div class="card" style="margin-bottom:10px">
        <div class="row between"><span>${t.icon} <b>${esc(t.name)}</b><span class="muted small"> · ${s.total} points</span></span>
        <span class="row"><button class="btn" data-action="edit-topic" data-id="${t.id}">✏️ Edit</button>
        <button class="btn danger" data-action="delete-topic" data-id="${t.id}">Delete</button></span></div>
        <div class="field" style="margin-top:12px"><label>Status — change anytime</label>
          <select class="topic-status" data-id="${t.id}">${statusOptions(t.status)}</select></div>
      </div>`;
    }).join("") || '<div class="card empty">No topics yet. Add your first topic above.</div>'}
  </main>`;
  bindCommon();
  document.querySelectorAll(".topic-status").forEach(select => select.addEventListener("change", () => {
    const topic = topicById(select.dataset.id);
    if (!topic) return;
    topic.status = select.value;
    save("Topic status saved ✓");
  }));
  bindIconPicker(document.querySelector("#topic-form"), document.querySelector('#topic-form input[name="name"]'));
  document.querySelector("#topic-form").addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name")).trim();
    if (!name) return;
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + Date.now().toString(36);
    clearHiddenAutoTopic(data, name); // manual re-add brings an auto topic back
    data.topics.push({ id, name, icon: String(fd.get("icon")), status: String(fd.get("status")) });
    save("Topic added ✓");
    view = { name: "home" }; render();
  });
}

function editTopicModal(topic) {
  openModal(`<h2>✏️ Edit topic</h2>
    <form id="edit-topic-form" class="form">
      <div class="field"><label>Topic name</label><input name="name" required value="${esc(topic.name)}"></div>
      <div class="field"><label>Icon — tap to select</label>${iconPicker(topic.icon)}
        <input name="icon" required maxlength="4" value="${esc(topic.icon)}" aria-label="Selected icon (you can also type one)"></div>
      <div class="field"><label>Status</label><select name="status">${statusOptions(topic.status)}</select></div>
      <div class="row"><button type="button" class="btn" style="flex:1" data-action="close-modal">Cancel</button>
      <button class="btn primary" style="flex:1" type="submit">Save topic</button></div>
    </form>`);
  bindIconPicker(modalRoot.querySelector("#edit-topic-form"), modalRoot.querySelector('#edit-topic-form input[name="name"]'));
  modalRoot.querySelector("#edit-topic-form").addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    topic.name = String(fd.get("name")).trim() || topic.name;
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
        ${data.topics.map(t => `<button type="button" data-topic="${t.id}" class="${selected.has(t.id) ? "selected" : ""}">${selected.has(t.id) ? "✓ " : ""}${t.icon} ${esc(t.name)}</button>`).join("")}
      </div>
      <div class="field"><label>⭐ Main topic (more questions from it)</label>
        <select id="qa-main">${data.topics.map(t => `<option value="${t.id}" ${t.id === main ? "selected" : ""}>${t.icon} ${esc(t.name)}</option>`).join("")}</select>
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
    btn.textContent = `${selected.has(id) ? "✓ " : ""}${t.icon} ${t.name}`;
  }));
  modalRoot.querySelector("#qa-save").addEventListener("click", () => {
    if (!selected.size) return toast("Select at least one topic");
    main = modalRoot.querySelector("#qa-main").value;
    if (!selected.has(main)) selected.add(main);
    data.qa = { topicIds: [...selected], mainTopicId: main, date: modalRoot.querySelector("#qa-date").value };
    save("Q/A topics saved ✓"); closeModal(); render(true);
  });
}

function itemModal(topicId, item = null) {
  const isEdit = Boolean(item);
  const v = item || { topicId, classDay: "", name: "", meaning: "", question: "", answer: "", usedFor: "", variations: "", example: "", followUp: "", source: "", sourceMark: "notes", mustKnow: false, askedCount: 0 };
  openModal(`<h2>${isEdit ? "✏️ Edit item" : "➕ Add item"}</h2>
    <p class="muted">Only name + one-line meaning are compulsory. Fill other boxes slowly.</p>
    <form id="item-form" class="form">
      <div class="field"><label>Topic</label><select name="topicId">${data.topics.map(t => `<option value="${t.id}" ${t.id === v.topicId ? "selected" : ""}>${t.icon} ${esc(t.name)}</option>`).join("")}</select></div>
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
      <button class="btn primary" style="flex:1" type="submit">${isEdit ? "Save changes" : "Save item"}</button></div>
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
    if (isEdit) Object.assign(data.items.find(i => i.id === item.id) || item, values);
    else data.items.unshift({ id: cryptoRandomId(), ...values, learnt: false, practisedToday: false, confidence: "", lastPractisedAt: "", createdAt: new Date().toISOString() });
    if (values.classDay) openDays.add(`${values.topicId}::${values.classDay}`);
    save(isEdit ? "Item updated ✓" : "Item added ✓");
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
      data = restored; syncAutoTopics(data, notesSections); save("Data restored ✓"); render();
    });
  } catch { toast("This backup file could not be read"); }
}

function bindCommon(root = document) {
  root.querySelectorAll("[data-action]").forEach(el => {
    if (el.dataset.bound) return;
    el.dataset.bound = "1";
    el.addEventListener("click", () => handleAction(el));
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
  } else if (action === "install" && deferredInstall) {
    deferredInstall.prompt();
  } else if (action === "home") { view = { name: "home" }; query = ""; searchOpen = false; filter = "all"; session = null; render(); }
  else if (action === "open-topic") { view = { name: "topic", topicId: id }; query = ""; searchOpen = false; filter = "all"; session = null; render(); }
  else if (action === "open-qa") { view = { name: "qa" }; topicMode = "practice"; query = ""; searchOpen = false; filter = "all"; render(); }
  else if (action === "open-summary") { view = { name: "summary" }; render(); }
  else if (action === "open-more") { view = { name: "more" }; render(); }
  else if (action === "edit-qa") editQaModal();
  else if (action === "close-modal") closeModal();
  else if (action === "mode") { topicMode = el.dataset.mode; session = null; render(true); }
  else if (action === "filter") { filter = el.dataset.filter; render(true); }
  else if (action === "toggle-search") { searchOpen = !searchOpen; if (!searchOpen) query = ""; render(true); if (searchOpen) document.querySelector("#search")?.focus(); }
  else if (action === "practice-view") { practiceView = el.dataset.view; session = null; render(true); }
  else if (action === "practice-count") { practiceCount = el.dataset.count === "all" || el.dataset.count === "doubts" ? el.dataset.count : Number(el.dataset.count); render(true); }
  else if (action === "add-item") itemModal(el.dataset.topic);
  else if (action === "edit-item" && item) itemModal(item.topicId, item);
  else if (action === "delete-item" && item) confirmModal("Delete item?", `"${item.name}" will be removed from this app.`, "Delete", () => {
    data.items = data.items.filter(i => i.id !== item.id); save("Item deleted"); render(true);
  });
  else if (action === "edit-topic") { const topic = topicById(id); if (topic) editTopicModal(topic); }
  else if (action === "delete-topic") {
    const topic = topicById(id);
    const count = allItems().filter(i => i.topicId === id).length;
    confirmModal("Delete topic?", `"${topic?.name || "This topic"}" and its ${count} point${count === 1 ? "" : "s"} will be removed. This cannot be undone.`, "Delete topic", () => {
      deleteTopic(data, id, notesSections.map(sec => sec.topicFolder));
      if (view.name === "topic" && view.topicId === id) view = { name: "home" };
      save("Topic deleted"); render(true);
    });
  }
  else if (action === "toggle-day") {
    const key = el.dataset.day;
    const topicId = key.split("::")[0];
    if (![...openDays].some(k => k.startsWith(`${topicId}::`))) {
      // First tap: remember the currently open latest day before toggling.
      document.querySelectorAll(".day-arrow").forEach(head => {
        if (head.textContent.includes("⌄")) openDays.add(head.dataset.day);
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
    if (!items.length) return toast(practiceCount === "doubts" ? "No doubts yet 🎉" : "Add points first");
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

render();
fetch("./notes-data.json", { cache: "no-cache" })
  .then(r => r.ok ? r.json() : null)
  .then(json => { if (json?.sections) { notesSections = json.sections; if (syncAutoTopics(data, notesSections).changed) save(); render(true); } })
  .catch(() => {});
