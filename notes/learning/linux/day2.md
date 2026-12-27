# Linux Day 2 — Learning List

Topic: Linux · Class day: Day 2
Source: Day 2 class recording, cross-checked with teacher class notes (Linux-commands). Examples below are as sir showed in class. When you upload your handwritten notes, Buddy will add notes page numbers.

## 1. cp — copy file
- One-line: Copy a file; source stays, destination gets same content.
- Interview Q: How do you copy a file in Linux?
- Speak answer: cp source destination. If destination does not exist, it is created. If it already exists, its content is overwritten.
- Used for: Copying files.
- Example (class): cp file1 test1 — test1 created with file1 content. Then cp file2 test1 overwrote test1 content.
- Follow-up: Copy vs move difference? cp keeps source also; mv keeps only destination.
- Must know: Yes · Asked: 1 · 📍 Recording 09:57 · 📷 Old Q/A pics IMG_8885

## 2. cp to another directory / multiple files
- One-line: Give destination path; last name is destination, before that all are sources.
- Interview Q: How do you copy multiple files to a directory?
- Speak answer: cp test1 test2 file1 dir1/dir2 — all files before last are sources, last is destination directory.
- Example (class): test1, test2, file1 copied to dir1/dir2.
- Must know: Yes · Asked: 0 · 📍 Recording 13:27 / 15:36

## 3. cp from path to present directory (.)
- One-line: . means present directory.
- Interview Q: File is in another directory, how do you copy it here?
- Speak answer: cp dir1/dir2/temp1 . — full path of file, then dot means copy to present directory.
- Example (class): temp1 and temp2 copied from dir1/dir2 to present path.
- Must know: Yes · Asked: 0 · 📍 Recording 18:03

## 4. Wildcard * with cp
- One-line: temp* = all temp files. * = all files.
- Interview Q: How do you copy all files from one directory to another?
- Speak answer: cp dir1/dir2/* dir5 copies all files. cp temp* copies only files starting with temp.
- Example (class): All files of dir2 copied to dir5.
- Must know: Yes · Asked: 0 · 📍 Recording 20:27 / 21:29

## 5. mv — rename file/directory
- One-line: mv in same directory renames; old name will not be there.
- Interview Q: How do you rename a file in Linux?
- Speak answer: mv temp1 temp_1 renames temp1 to temp_1. Content remains same. Same works for directory also.
- Example (class): mv test1 test_1; test1 gone, only test_1 there.
- Must know: Yes · Asked: 2 · 📍 Recording 23:29 · 🎙️ Dec 21 Q/A 30:20 · 📷 Old Q/A pics IMG_8885

## 6. mv — move file/directory
- One-line: Move from one place to another; source will not be there.
- Interview Q: How do you move files to another directory?
- Speak answer: mv temp_1 temp4 moves file inside temp4 directory. Multiple files/directories also can be moved.
- Example (class): temp_1 and temp_2 moved to temp4; directory5 moved inside temp directory.
- Must know: Yes · Asked: 0 · 📍 Recording 25:57

## 7. cp -r — copy directory
- One-line: Copying directory needs -r (recursive); plain cp will not copy directory.
- Interview Q: How do you copy a directory?
- Speak answer: cp -r dir1 dir6. -r means recursive, so subdirectories and files inside also copy.
- Follow-up: Does mv need -r for directory? No, mv needs no option.
- Must know: Yes · Asked: 0 · 📍 Recording 28:44

## 8. cp -i — interactive copy
- One-line: -i asks before overwriting.
- Interview Q: How do you get a warning before cp overwrites?
- Speak answer: cp -i asks "overwrite?" if destination already exists. Yes overwrites, no keeps old content. Without -i, no question, direct overwrite.
- Must know: Yes · Asked: 0 · 📍 Recording 30:27

## 9. tree
- One-line: Shows complete directory structure.
- Interview Q: How do you see directory structure?
- Speak answer: tree shows which directory has which files/subdirectories, and counts directories and files.
- Example (class): tree inside dir1 showed dir2 and its files.
- Must know: No · Asked: 0 · 📍 Recording 33:31

## 10. mv dir/* vs mv dir
- One-line: mv dir1/* moves only contents. mv dir1 moves whole directory inside.
- Interview Q: Move only contents of a directory, not the directory itself?
- Speak answer: mv dir1/* temp_4 moves all contents of dir1 to temp_4. Without /*, dir1 itself goes and sits inside temp_4.
- Must know: Yes · Asked: 0 · 📍 Recording 36:40

## 11. Permissions — rwx and owner/group/others
- One-line: r=read(4), w=write(2), x=execute/run(1). Three sets: owner, group, others.
- Interview Q: Explain Linux file permissions.
- Speak answer: In ls -l, first character: - = file, d = directory, l = link. Next 9 characters are 3-3-3: owner, group, others. Owner is who created file. Group is team members. Others are users not in that group.
- Example (class): ubuntu created file1, dev group example, x/y/z in test group are others.
- Must know: Yes · Asked: 0 · 📍 Recording 43:46

## 12. Permission numbers — 777, 755, 644
- One-line: Add r=4 + w=2 + x=1. rwx=7, r-x=5, r--=4, rw-=6.
- Interview Q: What is 755 permission?
- Speak answer: 755 means owner rwx (7), group r-x (5), others r-x (5). 777 means full permission for all. 644 means owner rw-, group r--, others r--.
- Example (class): rwxr-xr-x calculated as 755; r--r--r-- as 444.
- Must know: Yes · Asked: 0 · 📍 Recording 50:26

## 13. chmod — change permission
- One-line: chmod changes permission of files and directories.
- Interview Q: How do you change file permission?
- Speak answer: chmod 777 file1 gives full permission. chmod 755 file2 gives rwxr-xr-x. Multiple files also can be given together.
- Example (class): chmod 777 file1; chmod 755 on two files together.
- Must know: Yes · Asked: 3 · 📍 Recording 52:27 · 🎙️ Dec 21 Q/A 08:26 · 📷 Old Q/A pics IMG_8885, IMG_8892

## 14. chmod 000 — permission denied
- One-line: No r, no w, no x means cannot read, edit or run.
- Interview Q: What happens with 000 permission?
- Speak answer: chmod 000 file1 removes all permissions. cat file1 says permission denied, vi also cannot edit. Give permission back with chmod 777 file1.
- Must know: Yes · Asked: 0 · 📍 Recording 59:27

## 15. chmod -R — recursive permission
- One-line: -R changes directory + all subdirectories + all files inside.
- Interview Q: Change permission of directory and everything inside?
- Speak answer: chmod -R 777 temp4 changes temp4 and thousands of files/subdirectories inside also to 777. Without -R, only that directory changes, inside remains same.
- Example (class): chmod 700 dir6 changed only dir6; inside permissions remained same.
- Must know: Yes · Asked: 0 · 📍 Recording 61:57

## 16. chown — change ownership
- One-line: Change owner of file; different group means give user:group.
- Interview Q: How do you change file ownership?
- Speak answer: Same group: chown abc file1. Different group: chown xyz:test file1, group name also must be given.
- Example (class): ubuntu to abc (same dev group); ubuntu to xyz (test group) with xyz:test.
- Must know: Yes · Asked: 3 · 📍 Recording 85:44 · 🎙️ Dec 21 Q/A 08:06 · 📷 Old Q/A pics IMG_8885, IMG_8892

## 17. df -h — disk size
- One-line: Check disk size/free space; -h human readable (G/M/K).
- Interview Q: How do you check disk space?
- Speak answer: df -h shows all disks. df -h . shows present disk only: total, used, available, use percent.
- Example (class): Total 6.8G, used 1.7G, available 5.1G, 25% used.
- Must know: Yes · Asked: 2 · 📍 Recording 89:48 · 🎙️ Dec 21 Q/A 30:26 · 📷 Old Q/A pics IMG_8885

## 18. du -sh — file/directory size
- One-line: Size of a particular file or directory.
- Interview Q: How do you check size of a file/directory?
- Speak answer: du -sh filename shows size. du -sh * shows size of all files/directories in present directory.
- Example (class): file1 4K; du -sh * listed all with sizes.
- Follow-up: df vs du? df = whole disk, du = particular file/directory.
- Must know: Yes · Asked: 2 · 📍 Recording 91:30 · 🎙️ Dec 21 Q/A 07:31 · 📷 Old Q/A pics IMG_8885

## 19. free — RAM / system memory
- One-line: free checks RAM size (system memory), different from disk size.
- Interview Q: How do you check RAM size?
- Speak answer: Disk is storage; system memory is RAM. Use free command to check RAM. Sir gave homework to check free options.
- Must know: Yes · Asked: 1 · 📍 Recording 93:24 · 📷 Old Q/A pics IMG_8885

## 20. echo and echo -e
- One-line: echo prints on screen. echo -e makes \n work as new line.
- Interview Q: How do you print in Linux? Print in two lines?
- Speak answer: echo hi prints hi. echo -e "hi\nHow are you" prints hi in first line, How are you in second line. Without -e, \n prints as it is.
- Example (class): hi / How are you / Bangalore / 123456 printed line by line.
- Must know: Yes · Asked: 1 · 📍 Recording 94:50 · 📷 Old Q/A pics IMG_8885

## 21. Redirect > and Append >>
- One-line: > stores command output in file, overwrites. >> appends at end.
- Interview Q: How do you store command output in a file without losing old content?
- Speak answer: ls -lrt > log stores output in log file, not on screen; old content overwrites. ls -lrt >> log appends below existing content.
- Example (class): echo "this is to test" >> log added at end; pwd > log overwrote.
- Must know: Yes · Asked: 1 · 📍 Recording 96:49 / 101:05 · 🎙️ Dec 21 Q/A 20:40

## 22. man — manual of command
- One-line: man command shows all options; press q to come out.
- Interview Q: How do you see options of a command?
- Speak answer: man cp shows manual of cp with hundreds of options. We learn only options required for DevOps work. Press q to exit.
- Must know: No · Asked: 0 · 📍 Recording 103:57

## 23. wc — word count
- One-line: wc gives lines, words, characters. -l lines, -w words, -c characters.
- Interview Q: How do you count lines in a file?
- Speak answer: wc file1 shows number of lines, words, characters. wc -l only lines, wc -w only words, wc -c only characters.
- Must know: Yes · Asked: 0 · 📍 Recording 105:52

---
Next: Upload handwritten notes pictures + Q/A questions. Buddy will add notes page numbers and mark Asked count / Only Q/A points.
