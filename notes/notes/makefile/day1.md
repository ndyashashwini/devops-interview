# 🛠️ Makefile Day 1 — Detailed Notes 🌈

Topic: Makefile / Build tools · Day 1
Source: Recording 4 class recording only, first part. Examples are as sir showed in class. Opening rebase doubt and central-repository recap are not part of these new notes. GitHub part of same recording is Recording 4 part B.

**🌟 Today in one line:** Developers write many source files; DevOps pulls them, compiles with Makefile, and gives one binary product to testing.

- 🔵 **Blue topics** = why build, compilation meaning
- 🟢 **Green topics** = build tools and Makefile writing
- 🟠 **Orange topics** = run make, add feature, change product
- 🟣 **Purple topics** = cook example, build / artifact / release

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Why DevOps must build: source cannot be installed directly 📦

**🏠 Real life first:** Raw ingredients kept in kitchen cannot be served as food. Somebody must cook them into one dish. Source code is also raw.

**👣 What sir explained:**

1. All developers push code to **central repository**.
2. As DevOps engineer, I need all source code. Pull it to one server, **compile it, generate binary**. This is our responsibility.
3. Can we install source code directly on server? **No.**
4. When you install WhatsApp or any software, you download **only one file**, like one `.exe` file. That one file has all features.
5. But developers write code in **different files** for a single project — hundreds, thousands of files in real project.
6. Our job: take all files, convert into binary, **club them as a single file**.

> 💡 **Remember:** Developers give many files. User gets one installable file. DevOps build makes that one file.

📍 Recording 05:27 – 07:57

---

## 🔵 Topic 2 — Compilation: human language to machine language 0 and 1 🔢

**🏠 Real life first:** We speak our language, machine speaks only on/off language. Compiler is translator between us and machine.

**👣 What sir explained:**

1. In college days, C program was compiled in **Turbo C**. Without Turbo C, program could not run.
2. In `big3.c` we write instructions we understand. **System will not understand** these instructions.
3. Machine understands only **zero and one** — zero means off, one means on.
4. Code must convert into **machine language, binary format**. Only then machine understands.
5. **Compiler job:** convert what development team writes into machine-understandable language.
6. Different language, different compiler:
   - C → **GCC** (sir said: GNU C compiler)
   - C++ → **G++**
   - Java → **javac**

> ⚠️ **Common mistake:** Thinking `.c` file itself is product. No — `.c` is human-readable source; product is binary after compilation.

📍 Recording 07:57 – 11:58

---

## 🔵 Topic 3 — Compilation steps and .c → .o → .exe 🪜

**🏠 Real life first:** Cooking also has steps — check ingredients and stove first, then cook, then pack in one box. Compilation also goes step by step.

**👣 Steps sir listed:** preprocessing → compilation → assembly → linking → loading → executable.

**Preprocessing:**

- Checks whether system has **resources** to compile — CPU, memory for temporary things.
- Checks **syntax** also.
- Reserves memory for variables. Example: `int a` defined in program, memory reserved temporarily till execution to store value in `a`.

**Compilation and linking:**

1. Give `big3.c` → get **`big3.o`**, object file.
2. Program may use `scanf`, `printf` and include **`stdio.h`** in beginning. Linking joins these **libraries**.
3. After linking and loading, generate **`big3.exe`**. Exe is binary, installable file.
4. Sir said: developers know library details; we only need to understand how it works.

**Dependency idea:**

- `big3.o` **depends on** `big3.c`. `fact.o` depends on `fact.c`.
- Link both `.o` files → **`abc.exe`** with two features: biggest of three + factorial.
- Add `reverse.c` → `reverse.o` → link again → single file, three features.

> ✅ **Result:** Target is always to generate exe / binary file with all features clubbed.

📍 Recording 11:58 – 16:57

---

## 🟢 Topic 4 — Build tools: make for C, Maven for Java 🧰

**🏠 Real life first:** Recipe book tells cook which ingredients, in what order, to make final dish. Build tool file tells system which files, in what order, to make binary.

**👣 What sir explained:**

1. These many files, these many features — **where do we include** all these things? That is **build tools**.
2. C / C++ projects → **make**, we write **Makefile**.
3. Java projects → **Maven**. Sir also mentioned one more Java build tool name along with Maven.
4. Make is a build tool, Maven is a build tool.
5. Input source code → output **binary / executable**, installable file.
6. **make is a utility.** Moment we run `make` command, it looks for Makefile and runs it.

> 💡 **Remember:** First write Makefile, then run `make`. `make` command alone does nothing without Makefile.

📍 Recording 16:57 – 18:57

---

## 🟢 Topic 5 — Writing Makefile: target, dependency, tab, command ✍️

**🏠 Real life first:** Recipe line: "Biryani depends on rice and vegetables" then next line, steps to cook. Makefile line is same: target depends on files, next line command to make it.

**👣 Board example sir wrote — files `f1.c`, `f2.c`:**

```make
abc.exe: f1.o f2.o
	gcc -o abc.exe f1.o f2.o

f1.o: f1.c
	gcc -c f1.c

f2.o: f2.c
	gcc -c f2.c
```

How to read it:

1. **Target** `abc.exe` — product name, company decides name.
2. **Colon `:` indicates dependency** — abc.exe depends on `f1.o f2.o`.
3. Next line: **at least one tab**, then system command `gcc -o abc.exe f1.o f2.o`. This links `.o` files, generates abc.exe.
4. Do we have `.o` files? No. So write `.o` rules also: `f1.o` depends on `f1.c`, tab `gcc -c f1.c`. `gcc -c` means compile.
5. Same for `f2.o`. Multiple system commands can be written if needed.

**How make executes:**

1. Execution comes to abc.exe rule, looks for `.o` files — not there.
2. It **jumps** to `.o` rules first, does not execute linking line yet.
3. Generates `f1.o`, `f2.o` using `gcc -c`.
4. Comes back up, executes linking command, generates **abc.exe**.

**Adding one more feature:**

- New file `f3.c` → add **`f3.o`** in abc.exe dependency line (not `f3.c` directly) + write `f3.o: f3.c` rule.
- Sir later did same live for palindrome `pal.c`: added `pal.o`, rule `gcc -c pal.c`, included in `main.c`. Result: abc.exe third feature, input 121 shown palindrome.

![Makefile build flow](makefile-day1-makefile-flow.png)

> ⚠️ **Common mistake:** Writing spaces instead of **tab** before command, or writing `.c` file in abc.exe dependency. Tab is compulsory syntax for system commands; abc.exe depends on `.o` files.

📍 Recording 18:57 – 24:28, palindrome add 42:31 – 45:43

---

## 🟢 Topic 6 — Real project files: main.c, functions, Makefile name 🗂️

**🏠 Real life first:** Hotel kitchen gets ingredients already cut and ready from supply department. DevOps gets source already in proper format from developers.

**👣 What sir showed live:**

1. Sir took biggest-of-three and factorial C programs. Copied files were **not in industry standard format**, so sir converted them.
2. **`main.c`** — writes `main`, calls biggest-three and factorial functions.
3. **`big3.c`, `fact.c`** — only functions inside, void function, no main there. `#include stdio.h` needed where printing.
4. When you pull source code from GitHub repository, it is **already in industry standard format**. You just compile it.
5. **DevOps engineer does not make these code changes.** Sir did it only because class has no developers.
6. Developers write source files and store in Git repository. We pull and build. Sir said we need not worry about writing all `.c` files.

**Makefile name and syntax:**

- Name should be **`Makefile`**, M can be caps. **No other name.**
- Syntax only two lines: `target: dependency1 dependency2`, next line **tab + system commands**.
- Class Makefile: `abc.exe` depends on `main.o big3.o fact.o`, tab `gcc -o abc.exe main.o big3.o fact.o`, then each `.o` rule with `gcc -c`.
- Sir said: now **one Makefile only**, he is showing one Makefile.

> 💡 **Remember:** Our boundary is build. Code writing and code changing is development team work.

📍 Recording 24:28 – 35:26

---

## 🟠 Topic 7 — Install make and gcc, run make, run abc.exe ▶️

**🏠 Real life first:** Stove and mixer must be present in kitchen before cooking. `make` and `gcc` must be installed on server before build.

**👣 What sir showed:**

1. Ran `make` → error **make command not found**.
2. **Install make, install gcc** on Linux server. Sir did not write exact install command in this part — he only said install them.
3. Run `make` again → it looks for Makefile, runs it. Some **warnings** came; sir said ignore warnings, there were **no errors**.
4. `ls` showed: before only `big3.c fact.c main.c Makefile`; now corresponding **`.o` files and abc** also.
5. Run abc.exe: enter 3, 4, 5 → **5 is biggest**. Enter 4 → factorial working. Enter 80, 45, 3 and factorial 5 → **120**.
6. **Two features in one abc.exe**, both working.

> ✅ **Result:** Build success means binary generated and running with all features. Warnings alone did not stop build in sir's demo.

📍 Recording 35:26 – 38:52

---

## 🟠 Topic 8 — Binary cannot be edited; source is precious 🔐

**🏠 Real life first:** Cooked biryani in sealed box cannot be changed into raw rice again. Want change, cook again from ingredients. Binary also cannot be edited; change source, compile again.

**👣 What sir explained:**

1. Inside abc.exe is **zeros and ones**, machine language. We cannot understand it, but it works.
2. Want output in next line — can I edit abc.exe? **No.** Edit `.c` files, make changes in source, **recompile**.
3. Every product change needs recompile. WhatsApp also cannot be directly changed by user.
4. All software we install is in binary. If not binary, it will not work.
5. Delete `rm -rf abc` and `*.o` all `.o` files — still **fraction of second** to build abc.exe again **if source code is there**.
6. That is why source code is **secured in GitHub / Git repository**. If someone modifies or deletes source, we know who did it.
7. `.o` file also cannot be understood like `.c` — `.o` is object file, already converted into binary.
8. After break sir showed: run `make` again with no change → **up to date**. Change `fact.c` and `pal.c` for next line, compile again → new abc.exe, output correct, 454 shown palindrome.

**Compilation vs linking lines:**

- `gcc -c big3.c` lines = **compilation stage**, `.c` to `.o`.
- `gcc -o abc.exe ... .o` line = **linking stage only**, links ready `.o` files, no compilation there.

> ⚠️ **Common mistake:** Trying to fix product by editing binary or `.o`. Always fix source `.c`, then build again.

📍 Recording 38:52 – 47:56, up-to-date demo 72:57 – 75:51

---

## 🟣 Topic 9 — DevOps is like a cook; build, artifact, release 👨‍🍳

**🏠 Real life first — sir's own example:** Vegetable biryani needs rice, vegetables, masala, salt, water. Raw ingredients cannot be eaten. Cook cooks and gives **one single item** in one box.

**👣 Sir's comparison:**

1. Developers give **raw source code** like ingredients, stored at one place (Git repository).
2. DevOps engineer is **cook**: takes `.c` files, builds, gives **single binary**.
3. Cook must learn tools — mixer, stove, cooker. Only tools is not good cook.
4. Must also learn **technique, process, method, way to cook**, give good taste. Same ingredients and tools to two people, taste will not be same.
5. **Testing team tastes** first: as per customer requirement or not? More spicy needed or not?
6. Not okay → development changes → DevOps builds again → testing again. It **circulates in development, build, testing** teams.
7. Testing certifies good → **release to customer**.

![Build to release flow](makefile-day1-build-release.png)

**Words to remember:**

| Word | Meaning in class |
|---|---|
| Build | Binary / executable / installable file, before testing |
| Artifact | Same binary / build, another name sir used |
| Release | Tested build, ready to release to customer |

> 💡 **Remember:** Build before test, release after test. Release also is a build — tested build.

**Task sir gave:** Write Makefile and run that Makefile. Note for today also given by sir.

📍 Recording 47:56 – 56:08, task 71:01 – 72:57
