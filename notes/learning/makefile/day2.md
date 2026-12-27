# Makefile Day 2 — Learning List

Topic: Makefile / Build · Day 2
Source: Recording 5 class recording only, first part. Examples below are as sir showed in class. Opening recap and pre-class doubts are not included.

## 1. Small change problem — compiling 1000 files again takes 20–30 minutes
- One-line: If every small change recompiled all files, build would take very long again and again.
- Interview Q: What problem does incremental build solve?
- Speak answer: Imagine 1000 files. Compiling all takes 20 or 30 minutes. One developer makes a small change, again 30 minutes. Another developer misses a change, stop and start again, again 30 minutes. That is the problem sir explained.
- Used for: Understanding why build tool must compile only changed files.
- Example (class): Sir imagined 1000 files, 30 minutes build, developers coming again and again with missed changes.
- Follow-up: Does Makefile really compile all files every time? No, only changed files.
- Must know: Yes · Asked: 0 · 📍 Recording 09:27

## 2. Makefile works on timestamp
- One-line: Makefile compares time of target and its dependencies to decide compile or not.
- Interview Q: How does Makefile decide what to compile?
- Speak answer: Makefile works on timestamp. It will compare target time with its dependencies time. Based on which time is latest, it decides to regenerate target or not.
- Used for: Avoiding full compilation for small changes.
- Example (class): Sir pointed to target and dependencies in Makefile and explained time comparison.
- Follow-up: What is timestamp? Time when file was last created or modified, as sir compared.
- Must know: Yes · Asked: 0 · 📍 Recording 11:33

## 3. Target latest no rebuild, dependency latest regenerate
- One-line: Target time latest means no regenerate; dependency time latest means regenerate target.
- Interview Q: When will make regenerate a target?
- Speak answer: If target time is latest than its dependencies, it will not regenerate the target. If target time is less than its dependencies, that means dependency is latest, then it will regenerate this target. Target should always be latest compared to dependencies.
- Used for: Knowing exact make decision rule.
- Example (class): Sir repeated this rule for each target and its dependency in Makefile.
- Follow-up: What if dependency is newer? That target is recompiled/regenerated.
- Must know: Yes · Asked: 0 · 📍 Recording 11:57

## 4. make again — abc is up to date
- One-line: Running make again with no change says abc is up to date, nothing compiles.
- Interview Q: What happens if you run make again without any change?
- Speak answer: Sir ran make again. It said abc is up to date. Because target time is latest, Makefile will not regenerate it. No file is compiled again.
- Used for: Confirming build is already latest.
- Example (class): Sir ran make second time in build tools folder; abc.exe already generated and working.
- Follow-up: Why up to date? Target is newer than dependencies.
- Must know: Yes · Asked: 0 · 📍 Recording 13:15

## 5. Change big3.c — only that file compiles, new abc.exe
- One-line: Small change in one file recompiles only that file and generates new abc.exe.
- Interview Q: I changed one file in 1000 files. What will make do?
- Speak answer: Sir made a small change, gave a new line in big3.c, and ran make. It compiled only one file. But new abc.exe got generated. It did not compile all files.
- Used for: Fast build after small change.
- Example (class): big3.c new line added, make compiled only big3.c, new abc.exe generated.
- Follow-up: Will new binary still generate? Yes, new abc.exe generated.
- Must know: Yes · Asked: 0 · 📍 Recording 13:43

## 6. Modify 5 files — only 5 files recompiled
- One-line: In thousands of files, only modified files recompile to generate new build.
- Interview Q: 1000 files, 5 files modified. How many compile?
- Speak answer: If there are thousands of files and you modify five files, only five files will get compiled. Only five files will get recompiled and generate the new build. Makefile is intelligent to work in this fashion; it will not compile all files.
- Used for: Saving build time in big projects.
- Example (class): Sir gave 5 files changed out of thousands example.
- Follow-up: Do unchanged files compile? No.
- Must know: Yes · Asked: 0 · 📍 Recording 14:48

## 7. No .o files — compile everything from scratch
- One-line: Without .o files, make cannot reuse old compilation, so everything compiles from scratch.
- Interview Q: What if .o files are deleted?
- Speak answer: You should have .o files. If you do not have .o files, it will compile everything from scratch. Sir deleted all .o files and explained running make will compile everything from scratch.
- Used for: Understanding why intermediate files are kept.
- Example (class): Sir deleted *.o files in class demo.
- Follow-up: Is that full build? Yes, compile everything from scratch.
- Must know: Yes · Asked: 0 · 📍 Recording 15:57

## 8. Full build — delete intermediate files, compile from scratch
- One-line: Full build means delete all intermediate .o files and compile everything from scratch.
- Interview Q: What is a full build?
- Speak answer: Full build means delete all the intermediate files and compile everything from scratch. Intermediate files are .o files. Sir said once in a while, for major bug fix or new feature, we go for full build once.
- Used for: Complete fresh build when needed.
- Example (class): Sir deleted .o files; next make compiles all files from scratch.
- Follow-up: When is full build done? Major bug fix or new feature, as sir said.
- Must know: Yes · Asked: 0 · 📍 Recording 16:29

## 9. Patch build — only required files, urgent fix
- One-line: Patch build compiles only changed required files for urgent fix delivery in few hours.
- Interview Q: What is a patch build?
- Speak answer: Patch build means we change only the required files and only required files will get compiled. It is a fix, it needs to be delivered to customer within few hours, it is very urgent. We make only changes required, recompile, generate build and deliver.
- Used for: Urgent fix delivery without full build time.
- Example (class): Sir explained few files changed, few files recompiled, abc.exe generated — patch build.
- Follow-up: Full vs patch? Full is from scratch, patch is only changed files.
- Must know: Yes · Asked: 0 · 📍 Recording 17:16

## 10. .o intermediate files needed to generate abc.exe
- One-line: We do not use .o files directly, but without .o files abc.exe cannot be generated.
- Interview Q: Why keep .o files if we want only abc.exe?
- Speak answer: .o files are intermediate files. Do we use .o for anything? No. We make changes in .c and we want abc.exe. But .o should be there to generate abc.exe. Without .o files you cannot generate abc.exe.
- Used for: Keeping intermediate files for next build.
- Example (class): Sir explained .c to .o to abc.exe need in class.
- Follow-up: What are intermediate files in C? .o files.
- Must know: Yes · Asked: 0 · 📍 Recording 17:57

## 11. All build tools work same timestamp concept
- One-line: Not just Makefile, every build tool compares target time with dependency time.
- Interview Q: Is timestamp concept only for Makefile?
- Speak answer: Not just Makefile, any build tool you take, concept is same. All build tools compare target time with dependency time. You work on Java project or other project, this is how build tool works.
- Used for: Understanding build tools in any project.
- Example (class): Sir said Java or other project build tool works same fashion.
- Follow-up: What is common in all build tools? Timestamp comparison.
- Must know: Yes · Asked: 0 · 📍 Recording 18:27

## 12. Add new file — only new file compiles if .o files present
- One-line: Adding one or hundred new files compiles only those, if old .o files are present.
- Interview Q: What if I add a new file instead of changing?
- Speak answer: Sir answered: if you add big2.c type new file, make will compile only that file and add it to abc.exe. You can add hundred files also; only hundred files will get recompiled. But make sure you should have .o files, otherwise it generates from scratch.
- Used for: Adding features without full build.
- Example (class): Student asked adding file; sir gave hundred files added to thousand example.
- Follow-up: Condition for only new files compiling? Old .o files should be present.
- Must know: Yes · Asked: 0 · 📍 Recording 19:57

## 13. Java intermediate .class, build jar war ear
- One-line: Java .java compiles to .class, then jar, war or ear build is generated.
- Interview Q: What files are generated in Java build?
- Speak answer: In Java, big3.java after compiling generates big3.class. That is intermediate file. Then war file, jar file or ear file may be generated. That is the build. Jar is Java archive, war is web archive, ear is enterprise archive, as sir named them.
- Used for: Knowing Java build output names.
- Example (class): Sir compared C .o and abc.exe with Java .class and abc.war/jar.
- Follow-up: What is intermediate file in Java? .class file.
- Must know: Yes · Asked: 0 · 📍 Recording 20:26

## 14. Java uses pom.xml Maven, Makefile only for C and C++
- One-line: For Java we write pom.xml for Maven; make/Makefile is only for C and C++ programs.
- Interview Q: Do we create Makefile for Java files?
- Speak answer: No. For Java that is Maven. You need to write pom.xml file, that is XML format. Make is only for C program and C++. Sir explained Makefile only to explain build tool concept.
- Used for: Choosing correct build file for language.
- Example (class): Student asked Java Makefile; sir corrected to pom.xml.
- Follow-up: C++ intermediate file? .o file, same as C.
- Must know: Yes · Asked: 0 · 📍 Recording 21:11

## 15. Sanity test / BVT — check basic functionality before testing team
- One-line: DevOps does one round basic check, sanity or BVT, before giving build to testing team.
- Interview Q: What is sanity test or BVT?
- Speak answer: Before giving to testing team, we do one round of test. I pass some numbers and check working fine. This is basic testing, sanity test or BVT, build verification test. Check basic functionality of build. I am not doing thorough testing, only make sure basic things working fine. This is done by DevOps team before release to testing team.
- Used for: Catching broken build early.
- Example (class): Sir ran abc.exe, entered numbers, checked largest number type features working.
- Follow-up: Who does thorough testing? Testing team, with minus numbers, characters, decimals, symbols.
- Must know: Yes · Asked: 0 · 📍 Recording 25:29

## 16. Basic functionality fail — do not deliver, inform development
- One-line: If basic functionality itself not working, do not give to testing team; inform development team.
- Interview Q: Sanity fails. What will you do as DevOps?
- Speak answer: If basic functionality also not working, we inform development team, sanity is not working, build is broken. We do not deliver to testing team. Phone example: 80 percent discount but cannot make or receive call — that is core feature, cannot compromise. Washing machine demo also shows basic functionality first.
- Used for: Stopping broken build from going forward.
- Example (class): iPhone discount but call feature not working; abc not finding biggest of three numbers.
- Follow-up: What is basic functionality? Core feature product is meant for.
- Must know: Yes · Asked: 0 · 📍 Recording 28:17

## 17. Sanity script from development team, testing team also does sanity
- One-line: Development team gives sanity script; testing team also does one sanity round before actual testing.
- Interview Q: How does DevOps know basic testing? Who else does sanity?
- Speak answer: Development team knows requirement, they give scripts. We run script after build; script passes numbers and checks expected output, says features working fine. After we give build to testing team, they also do one round of sanity before actual end-to-end testing, to make sure basic functionality working.
- Used for: Running ready sanity check correctly.
- Example (class): Sir explained script with input numbers and expected output.
- Follow-up: Why testing team sanity again? If basic not working, no point in thorough testing.
- Must know: Yes · Asked: 0 · 📍 Recording 31:57

