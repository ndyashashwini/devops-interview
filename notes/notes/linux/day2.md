# 🐧 Linux Day 2 — Detailed Notes 🌈

Topic: Linux · Class day: Day 2
Source: Day 2 class recording, from your Day 2 learning list. Examples are as sir showed in class.

**🌟 Today in one line:** Copy and move files safely, understand permissions, and check disk, size and memory.

- 🔵 **Blue topics** = copy, move and rename
- 🟠 **Orange topics** = permissions and owner
- 🟢 **Green topics** = disk size, file size and RAM
- 🟣 **Purple topics** = print, save output and count

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate and unchanged — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — cp: copy a file 📄

**🏠 Real life first:** Photocopy of a paper. Original paper stays with you, copy goes to other person. Same in Linux.

**💻 Technical meaning:**

- `cp file1 test1` — copy file1 content into test1.
- If test1 does not exist, it is created. If test1 already exists, its old content is **overwritten** (replaced).
- Class example: `cp file1 test1` created test1. Then `cp file2 test1` overwrote test1 content with file2 content.
- Copy many files to a folder: `cp test1 test2 file1 dir1/dir2` — all names before last are sources, **last name is destination** folder.
- Copy from other folder to here: `cp dir1/dir2/temp1 .` — dot `.` means **present directory**. Class example: temp1 and temp2 copied from dir1/dir2 to present path.
- Wildcard `*`: `cp dir1/dir2/* dir5` copies **all files**. `cp temp*` copies only files starting with temp.

> ⚠️ **Common mistake:** Forgetting cp overwrites destination directly, without asking. For warning first, use `cp -i` — it asks "overwrite?". Yes overwrites, no keeps old content.

📍 Recording 09:57, 13:27, 18:03, 20:27, 30:27

---

## 🔵 Topic 2 — mv: rename and move 🚚

**🏠 Real life first:** Moving house box from one room to another. Box will not be in old room. Only in new room.

**💻 Technical meaning:**

- Rename in same folder: `mv temp1 temp_1` — temp1 name gone, only temp_1 there. Content same. Same works for directory also. Class example: `mv test1 test_1`.
- Move to other folder: `mv temp_1 temp4` — file goes inside temp4 folder. Source place will not have it.
- Many files/directories also can be moved together. Class example: temp_1 and temp_2 moved to temp4; directory5 moved inside temp directory.
- Only contents, not folder itself: `mv dir1/* temp_4` moves all contents of dir1 to temp_4. Without `/*`, dir1 itself goes and sits inside temp_4.

**Copy folder and see structure:**

- `cp -r dir1 dir6` — copying directory needs `-r` (recursive). Plain cp will not copy directory. Subdirectories and files inside also copy.
- `mv` needs no `-r` for directory.
- `tree` shows complete directory structure — which directory has which files/subdirectories, and counts directories and files. Class example: tree inside dir1 showed dir2 and its files.

![Copy or move, cp vs mv](linux-day2-cp-mv.png)

> 💡 **Remember:** cp keeps source also. mv keeps only destination.

📍 Recording 23:29, 25:57, 28:44, 33:31, 36:40

---

## 🟠 Topic 3 — Permissions: rwx and owner/group/others 🔐

**🏠 Real life first:** House permission. Owner can do everything in own house. Family members can do some things. Outside people can do very little.

**💻 Technical meaning:**

- `r` = read = **4**, `w` = write = **2**, `x` = execute/run = **1**.
- In `ls -l`, first character: `-` = file, `d` = directory, `l` = link.
- Next 9 characters are 3-3-3: **owner, group, others**.
- Owner is who created file. Group is team members. Others are users not in that group.
- Class example: ubuntu created file1, dev group example, x/y/z in test group are others.

**Permission numbers — add r+w+x:**

- `rwx` = 4+2+1 = **7**, `r-x` = **5**, `r--` = **4**, `rw-` = **6**.
- **755** = owner rwx (7), group r-x (5), others r-x (5).
- **777** = full permission for all. **644** = owner rw-, group r--, others r--. Class example: `r--r--r--` calculated as 444.

![Permissions rwx](linux-day2-permissions.png)

📍 Recording 43:46, 50:26

---

## 🟠 Topic 4 — chmod and chown: change permission and owner 🛠️

**🏠 Real life first:** Owner decides who can read or change the paper. Changing owner means paper now belongs to another person.

**👣 As sir showed:**

- `chmod 777 file1` — full permission. `chmod 755 file2` — rwxr-xr-x. Many files also can be given together.
- `chmod 000 file1` — no r, no w, no x. `cat file1` says **permission denied**, vi also cannot edit. Give permission back with `chmod 777 file1`.
- `chmod -R 777 temp4` — `-R` changes directory + all subdirectories + all files inside, even thousands. Without `-R`, only that directory changes, inside remains same. Class example: `chmod 700 dir6` changed only dir6.
- `chown abc file1` — change owner, same group. `chown xyz:test file1` — different group, so give user:group. Class example: ubuntu to abc (same dev group); ubuntu to xyz (test group) with xyz:test.

> ✅ **Class result:** 000 removed all permission, cat failed; 777 gave permission back.

📍 Recording 52:27, 59:27, 61:57, 85:44

---

## 🟢 Topic 5 — Disk size, file size and RAM 💾

**🏠 Real life first:** Disk is cupboard space for storing things. RAM is table space for work happening now. Both are different.

**💻 Technical meaning:**

- `df -h` — check disk size/free space of all disks. `-h` human readable (G/M/K). `df -h .` shows present disk only: total, used, available, use percent. Class example: total 6.8G, used 1.7G, available 5.1G, 25% used.
- `du -sh filename` — size of a particular file or directory. `du -sh *` shows size of all files/directories in present directory. Class example: file1 4K.
- `free` — check RAM size (system memory), different from disk size. Sir gave homework to check free options.

> 💡 **Remember:** df = whole disk. du = particular file/directory. free = RAM.

📍 Recording 89:48, 91:30, 93:24

---

## 🟣 Topic 6 — echo, redirect, man and wc 🖨️

**🏠 Real life first:** echo is speaking on screen. Redirect is writing that speaking into a notebook file, so it stays saved.

**💻 Technical meaning:**

- `echo hi` prints hi on screen. `echo -e "hi\nHow are you"` prints hi in first line, How are you in second line. Without `-e`, `\n` prints as it is. Class example: hi / How are you / Bangalore / 123456 printed line by line.
- `ls -lrt > log` — output stores in log file, not on screen. Old content **overwrites**. Class example: `pwd > log` overwrote.
- `ls -lrt >> log` — **appends** below existing content, old content stays. Class example: `echo "this is to test" >> log` added at end.
- `man cp` — manual of cp command, all options. Hundreds of options are there; we learn only options required for DevOps work. Press `q` to come out.
- `wc file1` — number of lines, words, characters. `wc -l` only lines, `wc -w` only words, `wc -c` only characters.

> ⚠️ **Common mistake:** Using `>` when old content should stay. Use `>>` to append safely.

📍 Recording 94:50, 96:49, 101:05, 103:57, 105:52

---

## 🌟 Day 2 finish line

cp keeps source, mv moves source → permissions r=4, w=2, x=1 for owner/group/others → chmod/chown change them → df disk, du size, free RAM → echo print, `>` overwrite, `>>` append.
