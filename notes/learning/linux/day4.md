# Linux Day 4 — Learning List

Topic: Linux · Class day: Day 4
Source: Day 4 class recording, cross-checked with teacher class notes (Linux-commands.txt). Examples below are as sir showed in class. When you upload your handwritten notes, Buddy will add notes page numbers.

## 1. awk — cut column-wise (recap)
- One-line: awk cuts a file column-wise; $NF is the last column.
- Interview Q: How do you print only the last column / file names from ls -lrt output?
- Speak answer: Pipe the output to awk with field separator space and print $NF. $NF means last column, so file names will print. No file name needed because pipe passes output as input.
- Used for: Printing selected columns from a file/output.
- Variations: $1 = 1st column, $2 = 2nd column, $(NF-1) = 2nd last column.
- Example (class): ls -lrt | awk -F " " '{print $NF}'
- Follow-up: What is -F? Field separator — space separates columns here.
- Must know: Yes · Asked: 0 · 📍 Recording 01:58

## 2. find
- One-line: Search a file/directory and print its full location/path.
- Interview Q: You know the file name but don't know where it is. How do you find it?
- Speak answer: Use find command. Give path to search and -name with file name. It prints complete location of the file, like search bar in Windows.
- Used for: Finding location of files and directories.
- Example (class): find . -name test — printed test file locations in two paths.
- Follow-up: Does find work for directories also? Yes, files and directories both.
- Must know: Yes · Asked: 2 · 📍 Recording 04:49 · 📷 Old Q/A pics IMG_8884, IMG_8885

## 3. find path — dot / full path, automatic recursive
- One-line: . means present directory; find automatically searches subdirectories also.
- Interview Q: What does dot mean in find? Will it search subdirectories?
- Speak answer: Dot means present directory, same as giving full path like /home/ubuntu. Find is automatic recursive — it goes inside subdirectory of subdirectory and searches everywhere. To search only one path, give that path, example find temp4 or full path of temp4.
- Example (class): find /home -name test searched inside ubuntu, dir1, dir6 everywhere.
- Follow-up: File is in temp4/temp8, will find temp4 search inside temp8 also? Yes, recursive.
- Must know: Yes · Asked: 0 · 📍 Recording 05:23 / 08:57

## 4. find -name vs -iname (case sensitive)
- One-line: -name is case sensitive; -iname is case insensitive.
- Interview Q: File name is test, you searched Test and not found. Why? How to make case insensitive?
- Speak answer: Linux is case sensitive, so Test will not match test with -name. Use -iname, i means case insensitive, then it will find.
- Example (class): find . -iname test
- Must know: Yes · Asked: 1 · 📍 Recording 07:04 · 📷 Old Q/A pics IMG_8884

## 5. find -type f / -type d
- One-line: -type f = only files. -type d = only directories.
- Interview Q: How do you find only files / only directories with a name?
- Speak answer: Add -type f to print only files with that name, -type d to print only directories. If we don't give type, both file and directory will print.
- Example (class): find . -type f -name test; find . -type d -name test printed nothing because no directory named test.
- Must know: Yes · Asked: 1 · 📍 Recording 10:14 · 📷 Old Q/A pics IMG_8884

## 6. find with * wildcard
- One-line: * means anything. test* = name starts with test. *test* = test anywhere in name.
- Interview Q: You don't know full file name, only it starts with test. How do you search?
- Speak answer: Use star. test* searches files starting with test, anything after that. *test* searches test anywhere — something before and after test also.
- Example (class): test1, test2, log_test_1 type files.
- Must know: Yes · Asked: 0 · 📍 Recording 16:12

## 7. find -mtime +days / -days
- One-line: -mtime +90 = modified 90 days ago / not touched in last 90 days. -mtime -90 = modified within 90 days.
- Interview Q: List files modified 3 months ago. List files modified within 2 days.
- Speak answer: find . -type f -mtime +90 lists files modified 3 months back, not touched from last 3 months. Minus means within — -mtime -2 lists files modified within 2 days. Modified means content changed, date changes when we edit file.
- Used for: Finding old files to delete, example files modified 6 months ago: -mtime +180.
- Example (class): find . -type f -mtime +3 listed temp4/test1 modified Aug 1, today Aug 5.
- Follow-up: Only directories modified 3 months ago? -type d -mtime +90. Both? Don't give type.
- Must know: Yes · Asked: 1 · 📍 Recording 18:34 / 28:40 · 📷 Old Q/A pics IMG_8885

## 8. find -perm
- One-line: Find files by permission, example -perm 777, -perm 000.
- Interview Q: How do you find files which have 777 permission / no permission?
- Speak answer: find . -type f -perm 777 lists files with 777 permission. -perm 000 lists files with no permissions.
- Example (class): temp files listed for 777; t1, t2 listed for 000 after changing permission to 00.
- Must know: Yes · Asked: 2 · 📍 Recording 43:27 · 🎙️ Dec 21 Q/A 26:44 · 📷 Old Q/A pics IMG_8885

## 9. find -mmin
- One-line: Like mtime but minutes. -mmin -30 = modified within 30 minutes. -mmin +30 = modified 30 minutes ago.
- Interview Q: Find files modified within 10 minutes.
- Speak answer: mtime is days, mmin is modified minutes. Minus means within, plus means ago. find . -type f -mmin -10.
- Example (class): -mmin -30 listed file1, t1, t2 modified within 30 minutes.
- Must know: Yes · Asked: 1 · 📍 Recording 46:08 · 📷 Old Q/A pics IMG_8885

## 10. find -empty
- One-line: Find all empty files.
- Interview Q: How do you find empty files?
- Speak answer: find . -type f -empty lists all empty files, searching subdirectories also.
- Follow-up: Assignment sir gave — command for non-empty files, and files size more than 1MB / 10KB (answer discussed next day for size).
- Must know: Yes · Asked: 1 · 📍 Recording 47:18 · 📷 Old Q/A pics IMG_8885

## 11. find -maxdepth
- One-line: Restrict automatic recursive search. -maxdepth 1 = only present directory. 2 = present + next level.
- Interview Q: Search only in present directory, not subdirectories. How?
- Speak answer: Find is automatic recursive. To restrict it use -maxdepth. 1 means only present directory, 2 means present and one level subdirectory, 3 means third level also.
- Example (class): find . -maxdepth 1 -type f -perm 777 listed only test2, file1 in present directory, did not go inside dir1, dir6, temp4.
- Must know: Yes · Asked: 1 · 📍 Recording 48:36 · 📷 Old Q/A pics IMG_8885

## 12. Delete find results — pipe xargs rm -rf
- One-line: xargs passes output of one command as arguments to next command.
- Interview Q: Delete all files which have 000 permission / modified 3 months ago.
- Speak answer: First list with find, then pipe to xargs rm -rf. find . -type f -perm 000 | xargs rm -rf. xargs converts one-file-per-line output into space-separated arguments, then rm deletes them.
- Example (class): t1, t2, t3 with 0000 permission got deleted; after that find listed nothing.
- Follow-up: Why pipe rm directly did not work? Pipe passes output as it is, one per line; rm needs names separated by spaces like arguments — xargs does that conversion. cat data | xargs shows a b c d in single line.
- Must know: Yes · Asked: 1 · 📍 Recording 56:01 / 60:27 · 📷 Old Q/A pics IMG_8885

## 13. rm -rf meaning
- One-line: r = recursive, f = force. Forcefully delete files/directories.
- Interview Q: What is rm -rf?
- Speak answer: rm is remove. -r recursive, -f force — it forcefully deletes, even if file is opened by somebody. For normal file rm alone is enough.
- Must know: Yes · Asked: 0 · 📍 Recording 62:07

---
Next: Upload handwritten notes pictures + Q/A questions. Buddy will add notes page numbers and mark Asked count / Only Q/A points.
