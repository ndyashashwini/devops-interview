# 🎨 Linux Day 5 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Linux Day 5 revision summary](linux-day5-revision-summary.png)

## ❓ Doubts + Find Size
- `cat data >> log` appends, old content stays
- Pipe needs cut/awk/grep type command after it
- `find -size +1M` bigger · `-1M` smaller

## 🔗 Links + Inode
- `ln -s` soft link: delete file, link breaks
- `ln` hard link: points to inode, still works
- `ls -i` shows inode number

## ⚙️ Process
- `ps -ef` all processes · grep one process
- PID = unique process number
- Graceful service stop · `kill -9` forceful

## 👤 User + Sudo
- `umask` default permission · `su` switch user
- `sudo` root permission for one command
- `useradd` + `passwd` · sudoers file gives sudo
