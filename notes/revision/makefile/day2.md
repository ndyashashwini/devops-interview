# 🎨 Makefile Day 2 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Makefile Recording 5 revision summary](makefile-day2-revision-summary.png)

## 🕘 Timestamp Build
- Make compares target + dependency time
- Target latest: up to date, no rebuild
- Dependency latest: regenerate target
- Change big3.c, only it compiles
- Modify 5 files, only 5 recompiled

## 📦 Full vs Patch
- Full: delete .o, compile from scratch
- Patch: only changed files compile
- Patch = urgent fix, deliver in hours
- .o intermediate needed for abc.exe
- No .o files = full compile again

## ☕ Java Build Files
- .java compiles to .class intermediate
- Build generated: jar / war / ear
- jar Java, war web, ear enterprise archive
- Java uses pom.xml, Maven
- Makefile only for C / C++

## 🧪 Sanity / BVT
- Basic functionality check by DevOps
- Before giving to testing team
- Basic fail: do not deliver, inform dev
- Script given by development team
- Testing team also does sanity first
