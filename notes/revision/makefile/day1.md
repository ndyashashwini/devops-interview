# 🎨 Makefile Day 1 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Makefile Recording 4 revision summary](makefile-day1-revision-summary.png)

## 📦 Why Build?
- Source cannot be installed directly
- One installable file, many features
- Compile = human to machine 0, 1
- GCC for C, G++ C++, javac Java
- Steps: preprocess to executable
- .c → .o → link → .exe binary

## 🛠️ Makefile Rules
- make utility looks for Makefile
- Name Makefile, no other name
- Target: abc.exe depends on .o
- Colon means dependency
- Tab + gcc -o links .o files
- gcc -c compiles .c to .o

## ▶️ Run and Change
- make runs dependency first
- Install make and gcc if missing
- Warnings ok, errors must fix
- Run abc.exe, check features
- make again says up to date
- Binary cannot be edited

## 🍚 Build and Release
- Change .c source, compile again
- Delete .o, rebuild from source
- Source secured in Git repository
- DevOps cook: tools + process
- Build = binary / artifact
- Tested, ready for customer = release
