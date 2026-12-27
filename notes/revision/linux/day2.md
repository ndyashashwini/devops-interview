# 🎨 Linux Day 2 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Linux Day 2 revision summary](linux-day2-revision-summary.png)

## 📄 Copy + Move
- `cp` copy, source stays · `mv` move/rename, source goes
- `cp -r` folder · `cp -i` asks before overwrite
- `temp*` wildcard · `.` = present directory
- `tree` = full folder structure

## 🔐 Permissions
- r=4, w=2, x=1 · owner, group, others
- 755 = rwx r-x r-x · 777 full · 000 none
- `chmod` change · `chmod -R` inside also · `chown` owner

## 💾 Size + Memory
- `df -h` = whole disk · `du -sh` = file/folder size
- `free` = RAM, different from disk

## 🖨️ Print + Save
- `echo` print · `echo -e` new line with `\n`
- `>` overwrite file · `>>` append at end
- `man` manual, `q` out · `wc` lines/words/characters
