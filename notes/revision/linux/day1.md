# 🎨 Linux Day 1 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Linux Day 1 revision summary](linux-day1-revision-summary.png)

## ☁️ Server + Cloud
- Server = computer for a service, runs 24x7
- Cloud = server online, pay for use only
- Milk example: buy milk, no cow at home

## 🔑 Login
- EC2 launch: name, OS, key pair, launch
- PEM lost = no login. PuTTY needs PPK
- PuTTY: public IP + PPK + ubuntu user

## 📁 Daily commands
- `touch` = empty file · `ls` = list
- `mkdir` = folder · `pwd` = where am I
- `cd dir1` = go in · `cd ..` = come out
- `ls -l` = long details · `ls -lrt` = recent last

## ✍️ Home + vi
- Home: `/home/ubuntu` = your workspace
- `vi file1` → Esc `i` → type → Esc `:wq!`
- Esc `:q!` = exit no save · `cat` = only see
- `:%s/old/new/g` = replace everywhere
