# 🎨 Linux Day 3 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Linux Day 3 revision summary](linux-day3-revision-summary.png)

## 📖 Head + Tail + Pipe
- `head` first lines · `tail` last lines · default 10
- `head -7 log | tail -1` = only 7th line
- Pipe `|` : output becomes next command input

## 🔍 Grep Search
- `-i` case · `-w` only word · `-e` many patterns
- `^` starts with · `$` ends with · `^$` empty line
- `-v` except · `-c` count lines · `-R -l` file names

## ✂️ Sed Edit
- `sed` replace on screen only · `sed -i` in real file
- `sed -n '5p'` print line · `sed '3d'` delete line

## 📊 Cut + Awk Columns
- `cut -d " " -f1` first column
- `awk '{print $1,$3}'` name and age
- `$NF` last column · `$(NF-1)` second last
