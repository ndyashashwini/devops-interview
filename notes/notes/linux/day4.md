# 🐧 Linux Day 4 — Detailed Notes 🌈

Topic: Linux · Class day: Day 4
Source: Day 4 class recording, from your Day 4 learning list. Examples are as sir showed in class.

**🌟 Today in one line:** Find any file anywhere, filter by name, time and permission, then delete safely.

- 🔵 **Blue topics** = awk recap and find basics
- 🟢 **Green topics** = find filters: type, name, time, permission
- 🟠 **Orange topics** = restrict search and delete found files

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate and unchanged — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — awk recap: last column is file name 📊

**🏠 Real life first:** In a table, last column is what you want. You don't count columns, you directly ask for last one.

**💻 Technical meaning:**

- awk cuts a file column-wise. `$NF` means **last column**.
- `ls -lrt | awk -F " " '{print $NF}'` — file names will print. No file name needed because pipe passes output as input.
- `$1` = 1st column, `$2` = 2nd column, `$(NF-1)` = 2nd last column.
- `-F` is field separator — space separates columns here.

📍 Recording 01:58

---

## 🔵 Topic 2 — find: search file and print full location 🔍

**🏠 Real life first:** Like search bar in Windows. You know file name, but you don't know where it is kept.

**💻 Technical meaning:**

- `find . -name test` — printed test file locations in two paths. Give path to search and `-name` with file name. It prints complete location.
- Works for files and directories both.
- Dot `.` means present directory, same as giving full path like `/home/ubuntu`.
- Find is **automatic recursive** — it goes inside subdirectory of subdirectory and searches everywhere.
- To search only one path, give that path, example `find temp4` or full path of temp4. File in temp4/temp8 also will be found, because recursive.
- Class example: `find /home -name test` searched inside ubuntu, dir1, dir6 everywhere.

![find search](linux-day4-find-search.png)

📍 Recording 04:49, 05:23, 08:57

---

## 🟢 Topic 3 — find filters: case, type and star name 🎯

**🏠 Real life first:** Searching in a big cupboard with conditions — only files, only folders, name starting with test.

**💻 Technical meaning:**

- `-name` is case sensitive; `-iname` is case insensitive. Linux is case sensitive, so Test will not match test with `-name`. Use `find . -iname test`, i means case insensitive, then it will find.
- `-type f` = only files. `-type d` = only directories. If we don't give type, both file and directory will print. Class example: `find . -type f -name test`; `find . -type d -name test` printed nothing because no directory named test.
- Star `*` means anything. `test*` = name starts with test, anything after that. `*test*` = test anywhere in name, something before and after also. Class example: test1, test2, log_test_1 type files.

> ⚠️ **Common mistake:** Searching Test when file name is test, and thinking file is missing. Case matters in Linux.

📍 Recording 07:04, 10:14, 16:12

---

## 🟢 Topic 4 — find by time, permission and empty ⏰

**🏠 Real life first:** Old files not touched for months are like old clothes in cupboard. Find them first, then decide to remove.

**💻 Technical meaning:**

- `find . -type f -mtime +90` — files modified 90 days ago / not touched in last 90 days, example modified 3 months back. Used for finding old files to delete, example 6 months ago: `-mtime +180`.
- `-mtime -90` — modified **within** 90 days. Minus means within. `-mtime -2` lists files modified within 2 days. Modified means content changed; date changes when we edit file.
- Class example: `find . -type f -mtime +3` listed temp4/test1 modified Aug 1, today Aug 5.
- Only directories modified 3 months ago? `-type d -mtime +90`. Both? Don't give type.
- `find . -type f -perm 777` — files with 777 permission. `-perm 000` lists files with no permissions. Class example: temp files listed for 777; t1, t2 listed for 000 after changing permission to 00.
- Minutes also: `-mmin -30` modified within 30 minutes, `-mmin +30` modified 30 minutes ago. mtime is days, mmin is modified minutes. Class example: `-mmin -30` listed file1, t1, t2.
- `find . -type f -empty` — all empty files, searching subdirectories also. Sir gave assignment: command for non-empty files, and files size more than 1MB / 10KB.

> 💡 **Remember:** Plus = ago / older. Minus = within / recent.

📍 Recording 18:34, 28:40, 43:27, 46:08, 47:18

---

## 🟠 Topic 5 — maxdepth: restrict deep search 🪜

**🏠 Real life first:** Search only in this room, not in all rooms of the house.

**💻 Technical meaning:**

- Find is automatic recursive. To restrict it, use `-maxdepth`.
- `-maxdepth 1` = only present directory. `2` = present + next level subdirectory. `3` = third level also.
- Class example: `find . -maxdepth 1 -type f -perm 777` listed only test2, file1 in present directory. It did not go inside dir1, dir6, temp4.

📍 Recording 48:36

---

## 🟠 Topic 6 — Delete find results: pipe, xargs, rm -rf 🗑️

**🏠 Real life first:** First make list of old things, check list, then throw them. Directly throwing without checking is risky.

**👣 Steps as sir showed:**

1. First list with find, example `find . -type f -perm 000`.
2. Check the list is correct.
3. Then pipe to xargs rm: `find . -type f -perm 000 | xargs rm -rf`.
4. Class result: t1, t2, t3 with 0000 permission got deleted; after that find listed nothing.

**Why xargs is needed:**

- xargs passes output of one command as arguments to next command.
- Pipe passes output as it is, one file per line. rm needs names separated by spaces like arguments. xargs converts one-per-line output into space-separated arguments, then rm deletes them.
- Class example: `cat data | xargs` shows a b c d in single line.
- `rm -rf`: rm is remove, `-r` recursive, `-f` force — forcefully deletes files/directories, even if file is opened by somebody. For normal file, rm alone is enough.

![Find then delete safely](linux-day4-find-delete.png)

> ⚠️ **Common mistake:** Adding delete part without first seeing find list. Always list first, check, then delete.

📍 Recording 56:01, 60:27, 62:07

---

## 🌟 Day 4 finish line

find prints full path → filters narrow the list: name, type, time, permission, empty → maxdepth stops deep search → check list → `| xargs rm -rf` deletes.
