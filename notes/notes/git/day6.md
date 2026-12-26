# 🌿 Git Branching Strategy Day 6 — Detailed Notes 🌈

Topic: Git · Day 6
Source: Recording 15 class recording only. Examples are as sir showed in class. Sir explained the same branching strategy three times for practice; it is written once here topic-wise. No password, token, key, email or credential value is written here.

**🌟 Today in one line:** Main stays clean, development on dev branch, every release gets its own branch which then becomes its maintenance branch — and previous fixes are merged into dev before the next release branch is created.

- 🔵 **Blue topics** = why branches and sprint duration
- 🟢 **Green topics** = main, dev and release branches
- 🟠 **Orange topics** = maintenance branch and merging previous fixes
- 🟣 **Purple topics** = interview explanation, bug-fix branch, fork and tags

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Why branches, sprint duration and growing product 📱

**🏠 Real life first:** Mobile phone first had only incoming/outgoing call and messaging. Later camera, radio and Bluetooth were added. Basic version, camera version and Bluetooth version — all were in market together at different prices. *(This is sir's own class example.)*

**💻 Technical meaning:**

- Sir started class directly: **"Branching strategy, I'll explain you today — why we use branches in Git."**
- Branches are for **parallel development**: two people or two teams work on same piece of code for different features, take common code on both branches, add feature, later merge.
- Branches can be created for **multiple reasons**:
  - for **major bug fix**
  - for **release**
  - in sir's organisation, branches are created **majorly for releases**.
- **Sprint duration** = how frequently we give release to client/customer.
  - Can be **1 week, 2 weeks, 3 weeks or 4 weeks** — not more than this normally.
  - Some projects release once in a month, some once in 15 days, some every week.
  - Release once in two months normally will not be there.
  - It **depends on the product**.
- Why versions keep growing:
  - Client goes to software company with requirements.
  - Client does not want all requirements at one shot — first **basic requirements** to run business.
  - As business grows, client asks to **add few more features**.
  - Company must **maintain source code for all these versions** inside the organisation.
  - That is why we go for **branching strategy**.
- Basic code is same, extra features added in higher version — that version is more advanced and costlier.

> 💡 **Remember:** Sprint duration answer = "how frequently we release", with 1–4 weeks example.

> ⚠️ **Common mistake:** Saying release once in two months. Sir said normally it will not be there.

> ✅ **Result:** You can explain why branching strategy is needed before drawing any branch.

📍 Recording 00:07 – 05:48

---

## 🟢 Topic 2 — Main branch, dev branch and release branch 🌿

**🏠 Real life first:** Main branch is like final printed book kept safe in library. Dev branch is notebook where daily writing happens. Release branch is one printed edition given to customers. *(Learning aid.)*

**💻 Technical meaning:**

- **Main branch:**
  - Normally we do **not do any kind of development** on main branch.
  - Developers are **not allowed to push code** on main branch directly.
  - They cannot modify anything on main branch directly.
  - Main branch always will have **clean working code**, good code only.
  - At time of release, branches are **merged to main branch**; latest keeps merging to main.
  - Developers can commit on dev branch, but they **cannot merge it to main branch**.
- **Dev branch (development branch):**
  - Separate branch **created from main branch**.
  - Developers can modify and do anything on this branch.
  - Development for the coming release goes on here.
  - Sir's example: release every **15 days**, development for release one on dev branch.
- **Release branch:**
  - Once development is completed, we do **not release from dev branch**.
  - Create **separate release branch**, example name `branch_rel1`.
  - Make release **from this branch only**, example **release 1.0**.
  - Pull source code from this branch → **compile** → **generate binary** → deploy to **test server or production server**.
  - Customer starts using the product.
- **Parallely**, development for **next release** goes on dev branch.
  - Release one in market, release two under development.
  - Later release one, two, three all in market together — separate products, same basic code, extra features in higher version.
- If a release is **stopped** (like older mobile version stopped), **delete that branch**. Sir said delete command was already taught earlier; he did not show it again in this recording.

![Branching strategy flow](git-day6-branching-strategy.png)

> 💡 **Remember:** Main = clean only · Dev = development · Release branch = release from here only.

> ⚠️ **Common mistake:** Releasing directly from dev branch. Sir clearly said create separate release branch and release from that branch only.

> ✅ **Result:** Development for next release never disturbs the release customer is using.

📍 Recording 05:49 – 15:42

---

## 🟠 Topic 3 — Maintenance branch and merging previous fixes 🔧

**🏠 Real life first:** Each phone model has its own service counter. Problem in basic model is fixed at basic model counter only, not at Bluetooth model counter. *(Learning aid.)*

**💻 Technical meaning:**

- After release, **release branch acts as maintenance branch** for that release only.
- If release one has some issue:
  - Fix it **on release one branch only**.
  - Release again as **minor release**: 1.1, 1.2, 1.4 — minor version means issues fixed.
- Same for release two and release three: their bugs fixed on their own branch only.
- **Most important step — merge before next release:**
  - After fixes, release one branch code is bug-free, but dev branch still has those issues.
  - If we directly create release two branch from dev, **new release will have old bugs**.
  - New release should not have bugs.
  - So **before creating release two branch, merge release one branch into dev branch**.
  - Then create release two branch, example `branch_rel2`, and make **release 2.0**.
  - Reason in sir's words: whatever issues we have seen in first release **should not be visible in second release**.
- **Pattern repeats:**
  - Release three ready on dev → merge release two **and** release one into dev → create release three branch → release 3.0.
  - Release four ready → merge previous release branches into dev → create release four branch.
  - It will go on like this; parallely development for next release always going on.
- **Student doubt in class:** Why merge release one again for release three, if it was already merged into release two?
  - Sir's answer: in those 15 days, one or two more bugs may be fixed on release one branch and released as next minor version.
  - So merge previous branches again, because **new fixes keep coming** on maintenance branches.
- Why latest version is good: previous issues are fixed, so they will not be visible in latest product. Higher version is more advanced with more features.

> 💡 **Remember:** Fix on own branch → merge previous fixes into dev → then create next release branch.

> ⚠️ **Common mistake:** Creating next release branch directly from dev without merging previous release fixes. Old bugs will come again in new release.

> ✅ **Result:** Every new release carries all previous fixes, so latest version has no old issues.

📍 Recording 09:27 – 14:10, and doubt 26:18 – 28:54

---

## 🟣 Topic 4 — How to explain in interview, bug-fix branch, fork and tags 🎤

**🏠 Real life first:** Interview answer is like telling a story in order — first dev, then release, then maintenance, then merge, then next release. *(Learning aid.)*

**💻 Technical meaning:**

- Sir practised this explanation **three times** in class and asked students to present it back. Speak it in this order:
  1. Branches can be created for multiple reasons, but in our organisation we create branches for **releases majorly**.
  2. **Dev branch** created from main branch; development goes on dev branch.
  3. Code ready for first release → create separate **release branch** → make release from that branch.
  4. After release, it acts as **maintenance branch** for first release.
  5. Parallely development for second release on dev branch.
  6. Before creating second release branch, **merge first release branch into dev branch** — first release issues should not be visible in second release.
  7. Create second release branch, make second release; it acts as maintenance branch for second release.
  8. Same way third, fourth release — **it will go on like this**.
  9. End with: "This is the branching strategy we use in our organisation."
- If interviewer is not understanding, sir said: **take pen and paper and start explaining** with diagram.
- **Bug-fix branch:**
  - In some organisations, branch created for **major bug fix**.
  - Create bug-fix branch from main, fix bug on that branch.
  - Depends on organisation; both strategies can be used together if required.
- **Is branching strategy mandatory? No.**
  - It depends on project. If easy to manage source code using branching strategy, go for it.
  - Nowadays normally we go with **fork**; with fork, this kind of branching strategy is normally not required.
  - Reason: nowadays **microservices**, fork in GitHub avoids creating multiple branches, manage easily with fork.
- **Tags for releases:**
  - Whatever releases we see, that is a **tag**.
  - When we make changes, we tag it; every time **minor version increments**.
  - Examples sir gave: Android releases, Linux version, Java version like 17.something — version 17, 18 are tags.
  - Tag the source code; same name normally given to **product** and to **binaries** also.

> 💡 **Remember:** Interview order — dev → release branch → maintenance → merge previous → next release branch.

> ⚠️ **Common mistake:** Saying branching strategy is mandatory everywhere. Sir said it depends on project; fork + microservices may not need it.

> ✅ **Result:** One complete speakable answer, plus bug-fix branch, fork alternative and tag meaning.

📍 Recording 15:43 – 26:17
