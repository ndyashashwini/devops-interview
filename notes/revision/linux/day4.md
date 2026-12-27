# 🎨 Linux Day 4 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Linux Day 4 revision summary](linux-day4-revision-summary.png)

## 🔍 Find Basics
- `find . -name test` prints full path
- `.` = here · automatic recursive search
- `-iname` any case · `-type f` file · `-type d` folder

## 🎯 Name Pattern
- `test*` starts with test · `*test*` anywhere
- `-maxdepth 1` only present folder

## ⏰ Time + Permission
- `-mtime +90` = 90 days ago · `-90` = within
- `-mmin` minutes · `-perm 777 / 000` · `-empty`

## 🗑️ Delete Found Files
- `find ... | xargs rm -rf`
- xargs = output becomes arguments
- `rm -rf`: r recursive, f force
