# DevOps Interview

Everyday learn and practice app for DevOps interview Q/A. Version 1 — simple core.

## What it does
- First page with Interview Q/A Prep card and topic cards: Linux, Shell Script, Docker, Git, Jenkins, AWS, Summary, More topics.
- Q/A topics are editable inside the app (select/unselect, main topic, optional date). Nothing is hard-coded.
- Learn mode: add points manually, dropdown details, Learnt tick, asked count badge.
- Practice mode: Cards (speak answer, hidden answer) + List quick glance, Smart mix shuffle, Confident / Still doubt, Reset practice.
- Asked count badge (asked once also important; no Most asked filter), Backup / Restore data, installable PWA.

## Run locally
```bash
npm test
npm run build
npm start
```
Then open http://localhost:4173

## Deploy
Push to GitHub `main`. GitHub Actions runs tests, builds `dist/`, and deploys to GitHub Pages.
In the repo, enable Settings → Pages → Source: GitHub Actions.

## Data
Points are saved in the app on the device (browser local storage). Use Summary → Backup data regularly.
Content updates need no code push: add points manually inside the app.

## Version 20261222-2

- Manage topics: edit name/icon/status and delete any topic.
- Topic status is editable in the app, not hard-coded.
- Learn list groups points by class day (Day 1, Day 2, Day 3) with dropdown sections.

## Version 20261222-3

- Every topic card has ✏️ edit and 🗑️ delete symbols at the top right.
- The same symbols are on the topic page, so status can be changed directly there.

## Version 20261222-4

- Topic status has only three choices: Yet to start, In progress, Completed.

## Version 20261222-5
- Day notes in app: 📝 icon near each day dropdown opens that day's notes from `notes/` in Git. Extra notes last.

## Version 20261222-6 — notes auto-update the app
Push a notes file, pipeline rebuilds, app updates automatically. No code change for new days/topics.

### Where notes go
- `notes/<topic>/day1.md`, `day2.md`, … → Day 1, Day 2 sections (topic folder = topic name in small letters with `-`, e.g. `linux`, `docker`, `aws`, `shell-script`)
- `notes/<topic>/qa.md` → 🎙️ Q/A questions section (trainer-asked questions)
- `notes/<topic>/notes-extra.md` → 📝 Extra notes section, always last

### Notes format (keep same every time)
```md
# AWS Day 1 — Learning List

## 1. EC2
- One-line: Virtual server in AWS.
- Interview Q: What is EC2?
- Speak answer: EC2 gives a virtual server online; we launch, connect and run applications on it.
- Used for: Running applications/servers.
- Variations: Instance types, AMIs.
- Example (class): Launched Ubuntu instance.
- Follow-up: What is an AMI?
- Must know: Yes · Asked: 0 · 📍 Recording 10:00
```
Point name can be a command, theory topic or scenario question — command is not required.
An unnumbered `## Edit old item …` section at the end is read as reference only, not as points.

### Daily flow
1. Buddy prepares the notes file in this format.
2. Put it in `notes/<topic>/` and push to GitHub `main`.
3. Pipeline (tests + build) reads the notes folder, creates day sections + points, deploys.
4. App shows points in Learn + Practice Smart mix; 📝 icon opens full notes.
Your learnt/practised ticks, doubts and asked counts are saved on your device against each point and stay safe across notes updates. Manual Add item still works.

## Version 20261222-9 — topic cards auto-created from notes folders
Every folder inside `notes/` is a topic card, created automatically:
`notes/linux/` → 🐧 Linux, `notes/docker/` → 🐳 Docker, and later
`notes/aws/`, `notes/shell-script/`, `notes/kubernetes/`, `notes/terraform/`,
`notes/git/`, `notes/github/`, `notes/jenkins/`, `notes/devops/`, `notes/ci-cd/`
the same way. Days and points inside the folder come with it.
Existing topics keep your icon, status and ticks. A new card's default status:
Completed for Linux/Docker/Shell Script/Git/Jenkins, In progress for AWS,
Yet to start for others — change it anytime with ✏️.
If you delete an auto-created topic card, it stays deleted (the app remembers
the folder in `hiddenAutoTopics`); add it again manually in More topics to
bring it back. If Q/A Prep has no topic selected, all notes topics are
selected automatically with Linux as main.

## Version 20261222-10 — GitHub only, Refresh app button
- 🔄 **Refresh app** button at the top: tap after pushing notes/code to get the
  latest version and notes. It clears only the app cache and service worker,
  never your saved ticks/doubts/asked counts, then reloads fresh.
- **More topics** card removed. **Delete** option removed everywhere in the app.
  The **+ Add item** button is also removed: topics, days and points are added
  or deleted only in the GitHub `notes/` folder.
- Cards shown = folders inside `notes/` (+ Summary). Folder added in Git →
  card auto-creates after refresh. Folder removed from Git → card disappears
  after refresh, but your saved ticks/state stay in app data and come back if
  the folder returns. A file like `notes/NIKI` (not a folder with `day1.md`
  inside) is ignored — correct shape is `notes/niki/day1.md`.
- ✏️ still edits topic icon/status. +1 Asked today, ticks and doubts stay in app.
  Points you added manually earlier still display.

## Version 20261222-11 — Tap bubble to open/close

Tap anywhere on a point bubble to show/hide its info; tap anywhere on a
Day / Q/A questions / Extra notes bubble to open/close its points. Arrow
symbols removed. Tick circle, 📝 notes icon, +1 Asked today and ✏️ Edit
still do only their own job. Page stays in place while reading.

## Version 20261222-12 — Arrows back, tap bubble kept

Arrow symbol back on Day/section bubbles (near 📝, › closed / ⌄ open) and command bubbles (right side). Tap anywhere on bubble still opens/closes; tick, 📝, +1 Asked and Edit do only their own job.

## Version 20261222-13 — Practice brain icon

Practice icon changed from workout to 🧠 brain (learning + memorising) everywhere in the app.

## Version 20261222-14

- Proper original-style logo icons (inline SVG, offline): Linux penguin, Docker whale, Git orange diamond, Jenkins butler, AWS, Kubernetes wheel, Shell terminal, Terraform, GitHub, Summary chart, Q/A target, Learn book, Practice brain, Refresh, Notes. Known topic icons migrate to proper logos; ticks/data preserved.
- Code-only update package: no notes/ folder, so her newer Q/A notes in Git are never overwritten.

## Version 20261222-15

- Course topic proper icons: Azure, Python, YAML, Helm, Argo CD, Prometheus, Grafana (Terraform already); notes folders auto-create cards with proper icon/name.
- App icon: blue DevOps infinity loop on dark background (PWA 192/512 maskable, favicon, apple-touch, header). No target icon.
- Code-only package, no notes/.


## Version 20261226-20 — Step 3 add doubt / self note in app
- Notes tab → below days: ❓ My doubts / ✍️ My self notes → ＋ Add, write own words, Save (immediate in app data, in Backup).
- Edit/Delete own app entries; round tick clears a doubt (✓ Cleared).
- ⬇️ Download for Git gives `<topic>.md` (e.g. linux.md) ready to copy into `notes/doubts/` or `notes/self-notes/` and push. Doubts/self-notes push runs NO pipeline; tap Refresh app after push.
- App-saved + GitHub copy merge without duplicates.
- Code-only package, no notes/ folder.

## Version 20261226-21 — Step 4 highlight + add my point
- Notes tab: tap a line in Notes/Revision/Learning content → yellow highlight, saved in app data (in Backup); tap again removes. Highlights list in My self notes and included in its Download for Git file.
- Learn tab: ＋ Add my point (name/one-line/answer/example), edit/delete own only; class points unchanged, no delete. My points come in Practice Smart mix.
- ⬇️ Download my points for Git gives `<topic>-my-points.md` ready to copy into `notes/learning/` and push.
- Code-only package, no notes/ folder.

## Version 20261226-22 — Dynamic highlight fix
- Notes/Revision/Learning content: select only your words → floating 🖍️ Highlight button → only those words turn yellow. Tap yellow words to remove; selecting already-yellow words offers Remove highlight.
- Full-line tap still highlights the whole line as fallback; selecting text never toggles the line.
- Highlights saved in app data (in Backup), listed in My self notes, included in its Download for Git file. Old full-line highlights keep working.
- Code-only package, no notes/ folder.


## Version 20261226-23 — All remaining steps in one update
- 🌤️ **Today card** on first page: doubts open, practised today, learnt/total, Q/A Prep + Search all shortcuts. Old app feel kept.
- 🔎 **Search all**: points + detailed notes + revision + learning notes + doubts + self notes + highlights in one search. Tap a result and it opens that topic/day/pill/point.
- ⬇️ **Backup all (one zip)** in Summary: `app-data.json` (restore file) + `notes/doubts/<topic>.md` + `notes/self-notes/<topic>.md` (highlights inside) + `notes/learning/<topic>-my-points.md` + `highlights.json`. Restore uses `app-data.json` from inside the zip.
- 📚 **Detailed / Revision display**: Notes pill reads `notes/notes/<topic>/dayN.md`, Revision pill reads `notes/revision/<topic>/dayN.md`; old `notes/<topic>/notes-dayN.md` / `revision-dayN.md` still work as fallback. Markdown pictures `![alt](pic.png)` render inside notes; relative picture path is beside the notes file, full web link also works.
- ☁️ **Save to Git** (Summary + My doubts/My self notes): saves doubts, self notes, highlights and my points straight to GitHub from the app. No download/copy/push by hand. Doubts/self-notes files run **no pipeline**; my-points in `notes/learning/` runs pipeline once like a learning-notes push.

### GitHub token — one time only (for Save to Git)
1. GitHub → your profile photo → **Settings**.
2. **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
3. Name: `DevOps Interview app`. Expiration: choose what you like (longer = paste again less often).
4. Repository access: **Only select repositories** → `ndyashashwini/devops-interview`.
5. Permissions → Repository permissions → **Contents: Read and write**. Nothing else needed.
6. **Generate token**, copy it, open app → Summary → **🔑 Paste GitHub token**, paste, Save.
Token is saved only on that device (browser storage). It is never in app code, never in the repo, never in backup. Do not share it. Remove anytime: Summary → Token saved ✓ Change → Remove token. If token expires, paste a new one the same way.
- Code-only package, no notes/ folder. Notes, points, ✓ Learnt/Practised marks, doubts, highlights, asked counts and uninstall unchanged.

## Version 20261226-24 — Learning notes inside learning folder + Revision loading fix
- Learning-points notes now live inside `notes/learning/<topic>/dayN.md` (also `qa.md`, `notes-extra.md`, `discussion-day-N.md`), same as detailed `notes/notes/<topic>/`, revision `notes/revision/<topic>/`, doubts and self-notes in their folders. Nothing learning stays outside.
- Old `notes/<topic>/dayN.md` still works as fallback during migration; same file in both places = learning copy wins, no duplicate points. Point IDs unchanged, so ✓ Learnt/Practised marks, asked counts and highlights stay matched after the move.
- Pipeline runs only for code + `notes/learning/**`. Detailed/revision/doubts/self-notes-only pushes run no pipeline (app reads those from GitHub raw after Refresh).
- Fixed: Notes/Revision/Learning pills stuck on "Loading…" forever (fetch never started). Now fetch starts, 10-second timeout, GitHub raw fallback, clear "coming soon / not added yet" message if file truly missing.
- Migration: run `move-learning-notes.sh` from the migration zip inside repo folder once, check `git status`, push. Code zip itself has no notes/ folder.

## Version 20261228-26 — Q/A Interview topic, no Most asked filter
- Removed 🔥 Most asked filter/badge everywhere; 🎙️ Asked count badge only, 🎙️ Asked filter shows every asked point (even Asked 1×), highest first.
- New separate topic from notes/learning/qa-interview/ with scenario.md, commands.md, theory.md sections, sorted by asked count. Future Q/A recordings go only there; old topic Q/A unchanged.

## Version 20261228-27 — no duplicate Q/A, Edit topics fix
- First page: duplicate Interview Q/A Prep card and Today Q/A Prep button removed. Today card keeps 🔎 Search all (+ small ✏️ Edit topics); 🎙️ Q/A Interview topic card stays in My topics.
- Edit topics: unselecting the ⭐ main topic (e.g. Linux) now sticks — ⭐ moves to the next selected topic, Save never re-adds an unselected topic. ⭐ dropdown lists selected topics only.

## v28 (20261229-28)
Q/A Interview simple page robust match: saved topic named "QA Interview" (no slash) now opens direct Scenario/Commands/Theory sections, no Practice/Learn/Notes tabs.

## v29 (20261229-29)
- Today card is simple counts only (doubts open, practised today, learnt/total). Big Search bar and Edit topics button removed from Today.
- 🔎 Search is now a small button in the top header, next to Refresh app, on every page.

## v30 (20261229-30)
- 🔎 Search tap now opens the exact command/point bubble expanded and scrolls to it with a yellow flash, not just its day. Notes/highlight results open the exact day + Notes/Revision/Learning pill and flash the exact line; doubt/self-note results scroll to that entry in My doubts / My self notes.


## v31 (20261229-31)
- 🎙️ QA Interview page now uses the same tab UI as Practice | Learn | Notes: tabs are 🎭 Scenario | ⌨️ Commands | 📖 Theory. Tap a tab, only that section shows. Same header, bubbles, spacing and colours as other topics; still simple — no Practice/Learn/Notes, no filters, no Add point. Search tap on a QA question opens its correct tab and exact bubble.

## v32 (20261229-32)
- 🌤️ Today card: 🎯 Q/A preparation button and ✏️ Edit topics button are back. 🔎 Search stays small in the top header, near Refresh app.
- 🎙️ Topic display renamed QA Interview → **QA Class** everywhere (card, page, tabs). Git folder stays `notes/learning/qa-interview/` — no notes move, no point/tick change; old and new spellings both match.

## v38 (20261229-38)
- 🎙️ QA Class folder moved in Git: `notes/qa-class/` with `scenario.md`, `commands.md`, `theory.md`, `sets.md` — directly inside `notes/`, NOT inside `notes/learning/` and no longer `qa-interview`.
- Code reads `notes/qa-class/` as the QA Class topic; old `notes/learning/qa-interview/` copy is only a transition fallback (new copy wins, no duplicate points). Point IDs keep their old form, so ✓ Learnt/Practised marks and asked counts stay matched.
- Pipeline (CI + Deploy) now also triggers on `notes/qa-class/**`, same as `notes/learning/**`.
- Move in repo: `git mv notes/learning/qa-interview notes/qa-class` (or copy the notes zip), then commit + push together with this code.
