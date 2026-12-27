# 🐧 Linux Day 3 — Detailed Notes 🌈

Topic: Linux · Class day: Day 3
Source: Day 3 class recording, from your Day 3 learning list. Examples are as sir showed in class.

**🌟 Today in one line:** See only needed lines, search inside files, edit without opening, and print only needed columns.

- 🔵 **Blue topics** = head, tail and pipe
- 🟢 **Green topics** = grep search
- 🟠 **Orange topics** = sed edit
- 🟣 **Purple topics** = cut and awk columns

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate and unchanged — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — head and tail: first lines, last lines 📖

**🏠 Real life first:** Big notebook, you want only first page or only last page. No need to open full notebook.

**💻 Technical meaning:**

- `head log` — first **10 lines** by default. `head -5 log` first 5 lines, `head -1` only first line. Class example: `head -5`, `head -15 log`.
- `tail log` — last **10 lines** by default. `tail -2 log` last 2 lines. `tail -15` counts 15 lines from last.

> 💡 **Remember:** head = starting portion. tail = ending portion.

📍 Recording 03:36, 05:40

---

## 🔵 Topic 2 — Pipe `|`: output becomes next input 🚰

**🏠 Real life first:** Water pipe. Water coming out of one pipe goes into next pipe. Same way, output of one command goes as input to next command.

**💻 Technical meaning:**

- `ls -lrt | wc -l` — counts lines in ls output. Class result: 10 lines. `| wc -w` words, `| wc -c` characters.
- No file name needed for second command; input comes from previous command output.
- As many pipes as we want can be used for filtering, step by step.
- `<` vs `>`: `wc -l < log` gives log file as **input** to command. Command `> log` writes **output** into log file.

**Only one particular line:**

- `head -7 log | tail -1` — first 7 lines, then last of those = only **7th line**. Same way `head -5 log | tail -1` = 5th line.
- 8th and 9th lines: `head -9 log | tail -2`. Separate lines 5th and 9th: two commands separated by semicolon `;`.
- Count words in 5th line: `head -5 log | tail -1 | wc -w`.
- Second last line: `tail -2 log | head -1`.

![head, tail and pipe](linux-day3-pipe-head-tail.png)

> ✅ **Class result:** One line picked from middle of file, using only head, tail and pipe.

📍 Recording 07:32, 12:36, 14:42, 19:55, 21:24

---

## 🟢 Topic 3 — grep: search pattern inside file 🔍

**🏠 Real life first:** Searching one word in a big book. Only pages having that word are shown to you.

**💻 Technical meaning:**

- `grep linux log` — prints only lines having linux pattern. It is pattern search, not only full word. Class example: `grep ubuntu log` printed only ubuntu lines.
- `grep -i linux log` — case insensitive. Prints Linux, linux, LINUX all. Without `-i`, grep is case sensitive.
- `grep -w learn log` — only separate word learn, not learning. Without `-w`, learning lines also print because pattern is inside. `grep -w -i` = only word + case insensitive.
- `grep -e ubuntu -e linux log` — multiple patterns, lines having ubuntu **or** linux. Add one more `-e` for third pattern. Class example: ubuntu, linux, learn searched together.

![grep search signs](linux-day3-grep-signs.png)

📍 Recording 23:18, 25:05, 26:35, 29:37

---

## 🟢 Topic 4 — grep signs: starting, ending, except, count 🎯

**🏠 Real life first:** Line starting letter is like name starting letter. Ending word is like last word of a sentence.

**💻 Technical meaning:**

- `grep "^t" log` — lines **starting with** t. `^` means starts with. Add `-i` for capital T also. Class example: lines starting with t, v, d, and - printed.
- `grep "yes$" log` — lines **ending with** yes. `$` at end means ends with. `^` comes at beginning, `$` comes at end.
- `grep -v linux log` — prints all lines **except** linux pattern lines. Sir called it ulta.
- `grep -c linux log` — counts **lines** having pattern, not total patterns. If linux comes many times in same line, counted as one line only. Class example: linux in 3 lines, ubuntu in 10 lines.
- `grep -R -l linux *` — `-l` lists only file names having pattern, `-R` searches subdirectories also. Without `-l` it shows lines also. Without `-R` it will not go inside subdirectories. Class result: log and test2 files listed.
- Empty lines: `grep "^$" log` prints empty lines — empty line starts with nothing, ends with nothing. `grep -c "^$" log` counts them (class result: 2 empty lines). `grep -v "^$" log` prints without empty lines; redirect `> log1` stores cleaned file.

> ⚠️ **Common mistake:** Thinking `grep -c` counts total words. It counts lines only.

📍 Recording 32:03, 34:25, 36:22, 38:20, 39:51, 44:30

---

## 🟠 Topic 5 — sed: replace, print and delete lines ✂️

**🏠 Real life first:** Find-and-replace in a document, but without opening the file in editor.

**💻 Technical meaning:**

- `sed 's/ubuntu/windows/g' log` — sed is stream editor. Replaced output displays **only on screen**, actual file unchanged. `cat log` still shows ubuntu.
- Only some lines: `'1s/.../.../g'` only first line, `'1,5s'` lines 1 to 5, `'2,7s'` lines 2 to 7, `'5,$s'` 5th line to end. Redirect `> log_windows` stores in another file.
- `sed -i 's/ubuntu/windows/g' log` — `-i` edits **actual file itself**.
- `sed -n '5p' log` — print only 5th line, `p` = print. `'5,10p'` 5th to 10th, `'$p'` last line, `'1p'` first line. Second and seventh only: `sed -n '2p;7p' log`.
- `sed '3d' log` — displays without 3rd line, actual file unchanged. `'3,10d'` deletes 3 to 10, `'5,$d'` 5th to end, `'5d;10d'` only 5th and 10th. Add `-i` to delete in actual file.

> ⚠️ **Common mistake:** Mixing `-i` meaning. In grep, `-i` = case insensitive. In sed, `-i` = edit in file.

📍 Recording 66:43, 69:27, 76:53, 80:29

---

## 🟣 Topic 6 — cut and awk: print columns 📊

**🏠 Real life first:** Table with name, employee ID, age columns. You want only name column printed.

**💻 Technical meaning:**

- `cut -d " " -f1 data` — first column (name). `-d` delimiter, `-f` field. `-f2` employee ID, `-f3` age, `-f1,3` name and age. Columns are fields.
- cut disadvantage: multiple spaces — cut considers each space as new field, so `ls -lrt` last column printing goes wrong.
- `awk -F " " '{print $1}' data` — first column. `$1` field1, `$2` field2. `awk -F " " '{print $1,$3}' data` prints name and age. `-F` is field separator.
- awk takes consecutive spaces as single space, so awk works correctly where cut fails. Class example: `ls -lrt | awk '{print $1}'` first column, as expected.
- `awk '{print $NF}' data` — **last column**, when you don't know number of columns. `$(NF-1)` second last, `$(NF-2)` third last. Class example: `ls -lrt | awk '{print $NF}'` printed file names correctly.
- Separator decides columns: `awk -F ":" '{print $1}'` divides based on colon, so only 2 fields. Any separator can be given. Normally one field separator only. Class example: sed replaced space by colon, stored in data1, then awk with colon printed name.

> 💡 **Remember:** cut is simple. awk is powerful, specially for last column `$NF`.

📍 Recording 85:57, 92:10, 95:27, 99:33

---

## 🌟 Day 3 finish line

head/tail pick lines → pipe joins commands → grep searches pattern → sed replaces/prints/deletes → cut/awk print columns, `$NF` is last column.
