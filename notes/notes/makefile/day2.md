# 🛠️ Makefile Day 2 — Detailed Notes 🌈

Topic: Makefile / Build · Day 2
Source: Recording 5 class recording only, first part. Examples are as sir showed in class. Opening recap, Makefile missing-separator doubt, GitHub account check and main/master recap are not included. Deployment part of same recording is Recording 5 part B.

**🌟 Today in one line:** Makefile compares timestamps, so only changed files compile again — full build from scratch, patch build for urgent fix, sanity before testing.

- 🔵 **Blue topics** = why compiling everything again is a problem
- 🟢 **Green topics** = timestamp rule and class demo
- 🟠 **Orange topics** = full build, patch build, Java build files
- 🟣 **Purple topics** = sanity / BVT before testing team

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Small change, big waiting problem ⏳

**🏠 Real life first:** Cooking full meals for 1000 people again because one person changed one item. Waste of time. Same in build.

**💻 Technical meaning:**

- Developers push code to GitHub. As DevOps engineer, we pull all code to one server, compile it, generate binary, give binary to testing team.
- Sir ran `make` in build tools folder. It compiled source code and generated **`abc.exe`**. Running it showed features working, like integer / largest number.
- Imagine **1000 files**. Compiling all takes **20 or 30 minutes**.
- One developer makes small change — again 30 minutes? Another developer says "I missed this change, take my changes again" — stop, start again, again 30 minutes.
- Customer requirement story sir gave: client gives requirement, company develops, testing team tests as per customer requirement. Build must reach testing team without wasting time again and again.

> 💡 **Remember:** Problem is not compiling. Problem is compiling **everything again** for small change.

📍 Recording 06:48 – 11:16

---

## 🟢 Topic 2 — Makefile works on timestamp 🕘

**🏠 Real life first:** Check date on packed food and date on fresh ingredient. Ingredient newer than packed food means pack again. Packed food newer means no need.

**💻 Technical meaning:**

- **Makefile works on timestamp.** It compares **target time** with its **dependencies time**.
- **Target latest** than dependencies → it will **not regenerate** target.
- **Dependency latest** (target time less than dependency) → it will **regenerate** target.
- Target should always be latest compared to its dependencies.
- Sir pointed to target and dependency lines in Makefile for each comparison.

![Makefile timestamp build](makefile-day2-timestamp-build.png)

> ⚠️ **Common mistake:** Thinking `make` compiles all files every time. No — timestamp decides.

📍 Recording 11:33 – 13:07

---

## 🟢 Topic 3 — Class demo: up to date, change big3.c ✅

**👣 Steps as sir showed:**

1. Run `make` again with no change — it says **`abc` is up to date**.
2. Make small change in one file, **`big3.c`** — sir gave a new line.
3. Run `make` — **only that one file compiled**. New **`abc.exe`** got generated.
4. Sir removed new line and checked file times: `big3.c` latest, so only `big3.c` compiled, new `abc.exe` generated, `abc.exe` time became latest.
5. Run `make` again — up to date again.

> ✅ **Result:** Thousands of files, modify **5 files** → only **5 files recompiled**, new build generated. Makefile is intelligent in this fashion.

- Adding new file also: add 1 file or 100 files to 1000 files, only those new files compile and get added to `abc.exe` — **if `.o` files are present**.

📍 Recording 13:15 – 15:17, 19:57 – 20:23

---

## 🟠 Topic 4 — Full build vs patch build 📦

**🏠 Real life first:** Full house cleaning from scratch vs cleaning only dirty room urgently before guests come.

**Full build:**

- Delete all **intermediate files** (`.o` files), compile **everything from scratch**.
- Sir deleted `*.o` files: without `.o` files, make compiles everything from scratch.
- Most time we do few changes only. Once in a while, **major bug fix or new feature**, we go for full build once.

**Patch build:**

- Change only required files, **only required files compile**, generate build.
- It is a **fix**, needs delivery to customer **within few hours**, very urgent.
- Make only required changes, recompile, generate build, deliver.

**Why keep `.o` files:**

- `.o` files are intermediate files. We do not use `.o` directly; we want `abc.exe`.
- But `.o` should be there to generate `abc.exe`. Without `.o`, cannot generate `abc.exe`, and next build is from scratch.

![Full build patch build sanity](makefile-day2-full-patch-sanity.png)

> 💡 **Remember:** Full = delete `.o`, from scratch. Patch = only changed files, urgent fix.

📍 Recording 15:57 – 18:27, 34:02 – 35:10

---

## 🟠 Topic 5 — All build tools same, Java jar war ear ☕

**💻 Technical meaning:**

- Not just Makefile — **any build tool, concept is same**. All build tools compare target time with dependency time. Java project or other project, this is how build tool works.
- **C:** `.c` → `.o` intermediate → `abc.exe`.
- **Java:** `big3.java` → **`big3.class`** intermediate → **`abc.jar` / `abc.war` / `abc.ear`** build may be generated.
- Sir named: **jar = Java archive, war = web archive, ear = enterprise archive**.
- Java does **not** use Makefile. Java uses **Maven**, write **`pom.xml`** file, XML format.
- **Make / Makefile only for C and C++.** C++ intermediate also `.o` file.

> ⚠️ **Common mistake:** Creating Makefile for Java files. Sir corrected: Java = `pom.xml`, Maven.

📍 Recording 18:27 – 19:37, 20:26 – 22:47

---

## 🟣 Topic 6 — Build, release, sanity test / BVT 🧪

**🏠 Real life first:** Before selling washing machine, shop shows demo basic working. Thorough testing already done in company. Basic demo fail means do not buy.

**Build vs release:**

- Pull source from GitHub, compile, generate binary — **build** generated, maybe `abc.exe`.
- Before giving to testing team: **build**. After testing team tested it: **release**.

**Sanity / BVT:**

- Before giving to testing team, DevOps does **one round basic test**: pass numbers, check working fine.
- This is **sanity test** or **BVT — build verification test**: check **basic functionality** of build. Not thorough testing.
- Thorough testing is testing team work: minus numbers, characters, decimals, symbols, error checking.

**Basic fail — do not deliver:**

- If basic functionality not working, **do not deliver to testing team**. Inform development team: sanity not working, build broken.
- iPhone example: 80% discount, but **cannot make or receive call** — core feature fail, cannot compromise.
- `abc` not finding biggest of three numbers — basic fail, do not deliver.

**Script and second sanity:**

- Development team knows requirement, gives **sanity script**. DevOps runs script after build; script passes numbers, checks expected output.
- Testing team also does **one round sanity** before actual end-to-end testing. Basic not working means no point in thorough testing.

> ✅ **Result:** Sanity pass → give build / environment to testing team. Sanity fail → back to development team.

📍 Recording 24:03 – 35:10
