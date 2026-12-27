# Linux Day 3 — Learning List

Topic: Linux · Class day: Day 3
Source: Day 3 class recording, cross-checked with teacher class notes (Linux-commands). Examples below are as sir showed in class. When you upload your handwritten notes, Buddy will add notes page numbers.

## 1. head — first portion of file
- One-line: head shows first 10 lines by default.
- Interview Q: How do you display first 5 lines of a file?
- Speak answer: head log shows first 10 lines. head -5 log shows first 5 lines. head -1 only first line.
- Example (class): head -5, head -15 log.
- Must know: Yes · Asked: 2 · 📍 Recording 03:36 · 🎙️ Dec 21 Q/A 09:13 · 📷 Old Q/A pics IMG_8885

## 2. tail — last portion of file
- One-line: tail shows last 10 lines by default.
- Interview Q: How do you display last 2 lines of a file?
- Speak answer: tail log shows last 10 lines. tail -2 log shows last 2 lines. tail -15 counts 15 lines from last.
- Must know: Yes · Asked: 1 · 📍 Recording 05:40 · 📷 Old Q/A pics IMG_8885

## 3. Pipe |
- One-line: Pipe passes output of one command as input to next command.
- Interview Q: What is pipe in Linux?
- Speak answer: ls -lrt | wc -l counts lines in ls output. No file name needed for second command; input comes from previous command output. As many pipes as we want can be used for filtering.
- Example (class): ls -lrt | wc -l gave 10 lines; | wc -w words, | wc -c characters.
- Must know: Yes · Asked: 0 · 📍 Recording 07:32

## 4. Input symbol < vs redirect >
- One-line: < gives file as input to command. > writes output to file.
- Interview Q: Difference between < and >?
- Speak answer: wc -l < log gives log file as input. Command > log writes output into log file.
- Must know: No · Asked: 0 · 📍 Recording 12:36

## 5. Display only 7th line — head | tail
- One-line: head -7 file | tail -1 displays only 7th line.
- Interview Q: Display only 7th line of a file?
- Speak answer: head -7 log gives first 7 lines, pipe to tail -1 gives last of those, that is 7th line. Same way head -5 | tail -1 = 5th line.
- Variations: 8th and 9th lines: head -9 log | tail -2. Separate lines 5th and 9th: two commands separated by semicolon ;.
- Must know: Yes · Asked: 0 · 📍 Recording 14:42

## 6. Count words in 5th line / second last line
- One-line: Pipe filtering step by step.
- Interview Q: Count words in 5th line? Display second last line?
- Speak answer: head -5 log | tail -1 | wc -w counts words in 5th line. Second last line: tail -2 log | head -1.
- Must know: Yes · Asked: 1 · 📍 Recording 19:55 / 21:24 · 🎙️ Dec 21 Q/A 29:15

## 7. grep — pattern search
- One-line: grep prints only lines having that pattern.
- Interview Q: How do you search a word in a file?
- Speak answer: grep linux log prints lines which have linux pattern. It is pattern search, not only full word.
- Example (class): grep ubuntu log printed only ubuntu lines.
- Must know: Yes · Asked: 1 · 📍 Recording 23:18 · 📷 Old Q/A pics IMG_8885

## 8. grep -i — case insensitive
- One-line: -i searches uppercase or lowercase both.
- Interview Q: Search Linux whether capital or small?
- Speak answer: grep is case sensitive by default. grep -i linux log prints Linux, linux, LINUX all.
- Must know: Yes · Asked: 2 · 📍 Recording 25:05 · 📷 Old Q/A pics IMG_8885, IMG_8892

## 9. grep -w — only that word
- One-line: -w matches only separate word, not part of bigger word.
- Interview Q: Search only word learn, not learning?
- Speak answer: grep learn prints learning lines also because pattern is inside. grep -w learn prints only lines where learn is a separate word with space before and after.
- Variations: grep -w -i = only word + case insensitive.
- Must know: Yes · Asked: 2 · 📍 Recording 26:35 · 📷 Old Q/A pics IMG_8885, IMG_8892

## 10. grep -e — multiple patterns
- One-line: -e for each pattern to search multiple patterns.
- Interview Q: Search ubuntu and linux both in a file?
- Speak answer: grep -e ubuntu -e linux log prints lines having ubuntu or linux. Add one more -e for third pattern.
- Example (class): ubuntu, linux, learn three patterns searched together.
- Must know: Yes · Asked: 1 · 📍 Recording 29:37 · 📷 Old Q/A pics IMG_8885

## 11. grep ^pattern — lines starting with
- One-line: ^ means starts with.
- Interview Q: Print lines starting with letter t?
- Speak answer: grep "^t" log prints lines starting with t. Add -i for capital T also.
- Example (class): Lines starting with t, v, d, and - printed.
- Must know: Yes · Asked: 1 · 📍 Recording 32:03 · 📷 Old Q/A pics IMG_8885

## 12. grep pattern$ — lines ending with
- One-line: $ at end means ends with.
- Interview Q: Print lines ending with yes?
- Speak answer: grep "yes$" log prints lines ending with yes. ^ comes at beginning, $ comes at end.
- Must know: Yes · Asked: 1 · 📍 Recording 34:25 · 📷 Old Q/A pics IMG_8885

## 13. grep -v — except pattern (ulta)
- One-line: -v prints all lines except lines having that pattern.
- Interview Q: Print all lines except linux lines?
- Speak answer: grep -v linux log prints everything except linux pattern lines.
- Must know: Yes · Asked: 0 · 📍 Recording 36:22

## 14. grep -c — count lines with pattern
- One-line: -c counts number of lines having pattern, not total patterns.
- Interview Q: In how many lines is linux present?
- Speak answer: grep -c linux log counts lines. If linux comes many times in same line, counted as one line only.
- Example (class): linux in 3 lines, ubuntu in 10 lines.
- Must know: Yes · Asked: 0 · 📍 Recording 38:20

## 15. grep -R -l pattern * — list file names
- One-line: -l lists only file names having pattern. -R searches subdirectories also.
- Interview Q: List files which have word linux?
- Speak answer: grep -R -l linux * searches all files and subdirectories, lists only file names. Without -l it shows lines also. Without -R it will not go inside subdirectories.
- Example (class): log and test2 files listed.
- Must know: Yes · Asked: 1 · 📍 Recording 39:51 · 🎙️ Dec 21 Q/A 28:39

## 16. Empty lines — grep "^$" and remove empty lines
- One-line: Empty line starts with nothing, ends with nothing: "^$".
- Interview Q: Count/remove empty lines in a file?
- Speak answer: grep "^$" log prints empty lines. grep -c "^$" log counts them. grep -v "^$" log prints without empty lines; redirect > log1 stores cleaned file.
- Example (class): 2 empty lines counted; log1 created without empty lines.
- Must know: Yes · Asked: 1 · 📍 Recording 44:30 · 🎙️ Dec 21 Q/A 28:20

## 17. sed replace — without opening file
- One-line: sed 's/ubuntu/windows/g' file replaces on screen only, actual file unchanged.
- Interview Q: Replace ubuntu with windows without opening file?
- Speak answer: sed is stream editor. sed 's/ubuntu/windows/g' log displays replaced output only on console. cat log still shows ubuntu.
- Variations: '1s/.../.../g' only first line. '1,5s' lines 1 to 5 range. '2,7s' lines 2 to 7. '5,$s' 5th line to end. Redirect > log_windows stores in another file.
- Must know: Yes · Asked: 3 · 📍 Recording 66:43 · 🎙️ Dec 21 Q/A 23:33 · 📷 Old Q/A pics IMG_8885, IMG_8887

## 18. sed -i — replace in actual file
- One-line: -i edits actual file itself.
- Interview Q: How do you replace in original file using sed?
- Speak answer: sed -i 's/ubuntu/windows/g' log replaces inside log file itself. Without -i only screen display changes. Note: in grep -i means case insensitive, in sed -i means edit in file.
- Must know: Yes · Asked: 0 · 📍 Recording 69:27

## 19. sed -n '5p' — print particular line
- One-line: -n with p prints only that line; p = print.
- Interview Q: Print 5th line without head/tail?
- Speak answer: sed -n '5p' log prints 5th line. sed -n '5,10p' prints 5th to 10th. sed -n '$p' last line, '1p' first line. Second and seventh only: sed -n '2p;7p' log with semicolon.
- Must know: Yes · Asked: 3 · 📍 Recording 76:53 · 🎙️ Dec 21 Q/A 23:58 · 📷 Old Q/A pics IMG_8884, IMG_8885

## 20. sed delete lines — '3d'
- One-line: d deletes line in output; -i deletes in actual file.
- Interview Q: Delete 3rd line of a file?
- Speak answer: sed '3d' log displays without 3rd line, actual file unchanged. sed '3,10d' deletes 3 to 10, '5,$d' 5th to end, '5d;10d' only 5th and 10th. Add -i to delete in actual file.
- Must know: Yes · Asked: 1 · 📍 Recording 80:29 · 📷 Old Q/A pics IMG_8884

## 21. cut — cut file column wise
- One-line: cut -d " " -f1 data prints first column; -d delimiter, -f field.
- Interview Q: Print only names from data file?
- Speak answer: Columns are fields. cut -d " " -f1 data prints name column. -f2 employee ID, -f3 age, -f1,3 name and age.
- Example (class): data file with name, employee ID, age columns.
- Follow-up: Disadvantage? Multiple spaces: cut considers each space as new field, so ls -lrt last column printing goes wrong.
- Must know: Yes · Asked: 3 · 📍 Recording 85:57 · 🎙️ Dec 21 Q/A 27:59 · 📷 Old Q/A pics IMG_8884, IMG_8885

## 22. awk — powerful column printing
- One-line: awk -F " " '{print $1}' data prints first column; $1 field1, $2 field2.
- Interview Q: Print first and third column using awk?
- Speak answer: awk -F " " '{print $1,$3}' data prints name and age. -F is field separator. Consecutive spaces are taken as single space, so awk works correctly where cut fails.
- Example (class): ls -lrt | awk '{print $1}' first column, as expected.
- Must know: Yes · Asked: 1 · 📍 Recording 92:10 · 📷 Old Q/A pics IMG_8885

## 23. awk $NF — last column
- One-line: $NF = last column, $(NF-1) = second last column.
- Interview Q: Print last column when you don't know number of columns?
- Speak answer: awk '{print $NF}' data prints last column. $(NF-1) second last, $(NF-2) third last.
- Example (class): ls -lrt | awk '{print $NF}' printed file names correctly.
- Must know: Yes · Asked: 2 · 📍 Recording 95:27 · 🎙️ Dec 21 Q/A 04:24 · 📷 Old Q/A pics IMG_8885

## 24. awk field separator change
- One-line: Separator decides columns: space gives many columns, colon gives 2 fields.
- Interview Q: What if field separator is colon?
- Speak answer: awk -F ":" '{print $1}' divides file based on colon, so only 2 fields. Any separator can be given; awk divides based on that, content does not matter. Normally one field separator only.
- Example (class): sed replaced space by colon, stored in data1, then awk -F ":" printed name.
- Must know: No · Asked: 0 · 📍 Recording 99:33

---
Next: Upload handwritten notes pictures + Q/A questions. Buddy will add notes page numbers and mark Asked count / Only Q/A points.
