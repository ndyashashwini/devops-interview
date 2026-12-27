# 🐚 Shell Script Day 6 — Detailed Notes 🌈

Topic: Shell Script · Day 6 (sorting trick, calculator menu, calling scripts, file menu)
Source: Day 6 class recording + sir's notes (shell-script-1.txt). Examples are as sir showed in class.

**🌟 Today in one line:** Menu shows, user selects, case calls that task — calculator and file menu scripts.

- 🔵 **Blue topics** = sort one-per-line trick, second biggest
- 🟢 **Green topics** = calculator menu script
- 🟠 **Orange topics** = call script from script, PATH, case pattern
- 🟣 **Purple topics** = file menu: search, check, find, link, edit

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Sort needs one value per line, second last 🔢

**🏠 Real life first:** Values in one line are crowd together, sort cannot line them up. Put one value per line, then sort works.

**tr space to newline:**

- Sort works if values in new lines, **one value per line**. Same line separated space, will not sort properly.
- `tr ' ' '\n'` replace space with newline, pipe to sort. Each value separate line, sort sorts.
- Separator something else, give that separator in tr instead space.
- `tr` translates/replaces one character with another.
- Class values one line not sorted; after tr space newline, sort sorted.

**Second last line — tail and head:**

- After sorting, `tail -n 2` last two lines, pipe `head -n 1` first of those two = **second last line**.
- Same logic second biggest number after sorting numbers.
- Class sorted values tail/head printed second last.

**Same logic inside script using $*:**

- Inside script put `$*` instead fixed values. $* whatever arguments pass run time come there.
- `echo $* | tr ' ' '\n' | sort`, then tail/head second last, works any numbers passed.
- Sir said use same command put $* inside script.

**Remove newlines — xargs / tr:**

- Values new lines, want same line pass argument again → pipe `xargs`, removes new lines, prints same line separated space.
- Same with tr only, `tr '\n' ' '` replace newline space, without xargs.
- Class sir showed both ways, values printed again one line.

> 💡 **Remember:** Sort one per line first: tr space newline, sort, tail/head.

📍 Recording 00:05 – 01:57

---

## 🟢 Topic 2 — Menu based calculator: display, read, case 🧮

**🏠 Real life first:** Restaurant menu first, you select dish, kitchen makes only that dish.

**Menu based script requirement:**

- Run script displays menu. Calculator menu **1) Add, 2) Subtract, 3) Multiply, 4) Division, 5) Exit**.
- Asks select any option. Press 1 asks enter numbers add, 2 subtract, 3 multiply, 4 divide, 5 exit.
- calculator.sh / cal.sh class.

**Display menu echo -e \n:**

- Shebang `#!/bin/bash` invokes bash; not write default shell.
- `echo -e "1) Addition\n2) Subtraction\n3) Multiplication\n4) Division\n5) Exit\n"`
- `-e` enables `\n`, `\n` next option new line. Without -e, \n prints as it is.
- Then echo select any option from above menu.
- Class Below is the Calculator Menu, options one below another.

**Read option keyboard:**

- `read opt` — opt variable, read waits keyboard input, entered option stored opt.
- Same `read num`, `read word`, `read file` store entered value.
- Select option enter 1 stored opt.

**Case for menu:**

- `case $opt in` — user enter 1, 2, 3, 4 or 5 stored opt, case checks, that block executes.
- Each block ends `;;` break, whole case `esac`.
- Patterns combined `1|3|5`, `*)` default any other value.

![Calculator menu script](shell-day6-calculator-menu.png)

> 💡 **Remember:** Menu echo -e, read opt, case $opt.

📍 Recording 04:12 – 10:26

---

## 🟢 Topic 3 — Calculator Add, Subtract, Multiply, Divide ➗

**Add — for loop sum=0:**

- Option 1 echo enter numbers to add, read numbers. All numbers in numbers variable.
- `sum=0`, `for i in $numbers` takes values one by one, not line by line.
- `` sum=`expr $sum + $i` `` first 0 plus first, sum plus second, finally echo sum of $numbers is $sum.
- Class enter 4 and 6 sum 10; 5 and 10 sum 15.
- sum=0 starting addition, old/empty value disturb otherwise.

**Subtract — bigger minus smaller:**

- Option 2 read num1 and num2 separately compare.
- Don't know big/small, check `if [ $num1 -gt $num2 ]`, true `` sub=`expr $num1 - $num2` ``, else `` sub=`expr $num2 - $num1` ``.
- Always smaller subtracted bigger, echo difference. Answer not negative, sir designed.
- Class 6 and 3 difference 3; 100 and 50 difference 50.
- Read both one variable possible, for loop comparison needed; separate easy.

**Multiply — mul=1 expr \*:**

- Option 3 same addition, read numbers, `mul=1`, `for i in $numbers`, `` mul=`expr $mul \* $i` ``.
- Star escaped backslash, * special meaning shell.
- Echo multiplication of $numbers is $mul.
- Class 4 and 5 multiplication 20; 6 and 5 multiplication 30.
- mul=1 not 0, 0 multiplied anything 0 only. Addition start 0, multiplication start 1.
- Sir script first syntax error sum variable name not changed mul.

**Division — bigger divided smaller:**

- Option 4 same comparison subtraction, read num1 num2, `[ $num1 -gt $num2 ]` divide num1 by num2 `expr $num1 / $num2`, else num2 by num1.
- Bigger divided smaller, print division/quotient.
- Class 100 and 25 division 4; 40 and 4 division 10.
- expr integer quotient only, decimal part not shown. Division by zero avoid.

**Exit and invalid:**

- Option 5 echo selected option exit script, `exit 0`. Zero exited successfully.
- Other option like 8, `*)` default echo invalid option, `exit 1`. One failed/invalid selection.
- Class press 5 exited, 8 invalid, 3 multiplication worked.
- Notes calculator menu 5) Exit but 5 falls *) invalid; class sir separate 5) exit 0 block — write separate 5) block.

> ✅ **Class result:** Calculator add, subtract, multiply, divide, exit, invalid all tested.

📍 Recording 11:27 – 29:11

---

## 🟠 Topic 4 — Call script from script, PATH, why read, case expression 📞

**Call one script from another:**

- Put logic separate script, call main script giving **complete path** that script.
- Addition logic addnum.sh, test individual, main option 1 block complete path `/home/ec2-user/shellscript/addnum.sh`.
- Option 1 selected main calls addnum.sh runs. That script call other script, keep calling.
- Class calculator option 1 called addnum.sh, entered numbers sum printed. addnum.sh alone 3 and 6 sum 9.
- Splitting big script small scripts, reusing logic.

**PATH call by name only:**

- Normally complete path call script.
- Script path added PATH environment variable, only script name `addnum.sh`.
- PATH makes files available those paths throughout server, without going inside path or full path.
- Class add `/home/ec2-user/shellscript` PATH, only addnum.sh enough.
- How add: `export PATH=$PATH:/home/ec2-user/shellscript` — sir explained concept, exact line standard way in learning list.

**Why read keyboard not argument $1 menu:**

- Pass option command line possible, user doesn't know menu before running — 1 add, 2 subtract.
- Script displays menu first, reads option keyboard read. Menu interactive.
- Variable opt any name, same variable case.
- Class run cal.sh see menu enter 1 add.

**Case pattern expression / command output:**

- Case pattern value, word, expression output `` `expr 2 + 11` `` becomes 13.
- $1 value 13, that block executes.
- `'list'` pattern run `ls -lrt`, odd/even group `1|3|5|7)` odd, `2|4|6|8)` even, `*)` invalid.
- Notes script `'list') ls -lrt`, `` `expr 2 + 11`) pwd ``.

> 💡 **Remember:** Main script small, logic separate scripts, call complete path or PATH name.

📍 Recording 31:09 – 39:48

---

## 🟣 Topic 5 — Second menu file tasks, grep vs find 🔍

**menu.sh requirement:**

- Displays **1) Search word, 2) Check name, 3) Find file, 4) Create link, 5) Edit file, 6) Exit**.
- Asks select option, reads option, case calls separate script searchword.sh, checkname.sh, findfile.sh, createlink.sh, editfile.sh.
- Sixth exit, other invalid.
- Sir assignment, 10 minutes break, then wrote class.

![One menu, many file tasks](shell-day6-file-menu.png)

**grep vs find:**

- Search **inside file content** → **grep**. Lines starting Samsung, files having word Ericsson inside.
- Search **file information** modified, permission, size, date, time, location → **find**.
- Word Samsung inside files grep. Files size/date/permission find.

> 💡 **Remember:** Content grep, file information find.

📍 Recording 40:21 – 42:27

---

## 🟣 Topic 6 — Searchword grep -R -l, check $? 📝

**searchword.sh:**

- Echo enter word to search, `read word`.
- `grep -R -l "$word" *` redirect output log file.
- `-R` recursive present path sub-directories also. `-l` only file names word found, not matching lines.
- Exact whole word also `-w`, searching word not wording: `grep -R -l -w "$word" *`
- Notes `grep -l -R "$word" * > file_list`.
- Class enter far, far found below files list printed. Enter while, files having while printed. Random word not found any file.
- `*` current directory onwards; hidden files not covered *.

**Check success $? found / not found:**

- Redirect grep output log_word file.
- `if [ $? -eq 0 ]` — $? last command status, 0 grep success word found, echo word found below files, cat log file.
- Non-zero command failed, word not found any file.
- Display after remove log file rm.
- Check $? immediately after command, next command overwrite $?.

> ✅ **Class result:** far found file list displayed; random word not found.

📍 Recording 66:09 – 67:20

---

## 🟣 Topic 7 — Checkname, findfile -iname, empty -s 🗂️

**checkname.sh:**

- Echo enter name to check, read name.
- `[ -f $name ]` file, elif `[ -d $name ]` directory, elif `[ -L $name ]` link, else does not exist.
- Class big2.sh is a file; directory name is a directory.
- Check -L before -f if link identification important, soft link pointing file also passes -f, -f first report file not link.

**findfile.sh:**

- Echo enter file name find location, read file.
- `find /home/ec2-user -iname "$file"` redirect log_location.
- Find searches home path, file found any location prints location. Multiple locations prints all.
- `-iname` name search ignoring case capital/small.
- Class big2.sh found `/home/ec2-user/shellscript/big2.sh`. file1 two places both locations printed.

**Check file empty [ -s file ]:**

- `-s` true file exists size non-zero / not empty. Empty condition fails.
- `if [ -s log_location ]` content size more zero true, echo file found below location, cat log.
- Empty size zero else file not found anywhere.
- Another way instead checking $?, decision content log file. After rm log.
- `-e` only exists, empty file also exists; `-s` exists and non-empty.
- Class random file log_location created empty not found; file1 log content location displayed.

> 💡 **Remember:** -s non-empty check answers Day 2 empty-file homework.

📍 Recording 44:55 – 79:58

---

## 🟣 Topic 8 — Createlink ln -s checks, editfile vim 🔗

**Create soft link:**

- Need two parameters file name link name. `ln -s file_name link_name`.
- Link default soft/symbolic link. Hard link explicitly tell, otherwise soft.
- Class `ln -s file1 link1`, cat link1 displays file1 content. big2.sh link2 displayed big2.sh.
- Soft link non-existing file command creates but link not work broken/dangling. Script checks file exists first.

**createlink.sh checks:**

- Read file name. `if [ ! -f $file ]` — ! NOT, file does not exist/not file true, echo file does not exist, exit 1.
- File exists false next step. Read link name, `if [ -L $link ]` link already exists echo, exit 1.
- Only file exists link not exists create `ln -s $file $link`.
- Class wrong path does not exist. Correct file link1 present link already exists different name.
- Directory temp2 does not exist message, -f file only not directory; more logic directory message possible.
- -f given path/name only, not find, will not search other paths. Existing regular file same link name, -L alone not catch.

**Success check $?:**

- After `ln -s $file $link`, `if [ $? -eq 0 ]` zero last command succeeded, echo link successfully created file. Else link not created.
- Class complete path file temp2, link1 successfully created, link seen ls.

**editfile.sh:**

- Echo enter file name edit, read file.
- `if [ -f $file ]` exists true open editing mode `vim $file`. Vim editor like vi.
- Else echo file does not exist, new file not opened/created mistake.
- Class big2.sh opened editing, file1 opened empty, random does not exist.
- Class vim not installed first, sir installed, then opened.

**File test operators recap:**

- `-e` exists file/directory/link, will not tell type.
- `-f` exists file, `-d` exists directory, `-L` exists link.
- `-r` read permission, `-w` write, `-x` execute, permission there true.
- `-s` file non-empty.
- Sir explained writing editfile and createlink scripts.

> ✅ **Class result:** Link created with checks, edit only existing file.

📍 Recording 45:57 – 101:27

---

## 🟣 Topic 9 — Main menu.sh structure, repeat menu assignment 🔁

**Main menu.sh calling sub-scripts:**

- Displays menu echo -e, echo select option, read opt, `case $opt in`
- 1) `/home/ec2-user/shellscript/searchword.sh` ;;
- 2) checkname.sh ;; 3) findfile.sh ;; 4) createlink.sh ;; 5) editfile.sh ;;
- 6) echo selected option exit, exit 0 ;; *) echo invalid option, exit 1 ;; esac
- Each option `;;` break. Main script small, logic separate scripts.
- Class select 2 big2.sh is a file. Select 5 fact.sh opened editing. Select 6 exit. Select 8 invalid.
- Sir first missed exit 0 option 6 and exit 1 invalid, then corrected.

**Assignment display menu again and again:**

- Presently choose option executes comes out script.
- Requirement display menu again and again, select another option, till explicitly exit option 6. Only then come out.
- Invalid option please select correct option menu again, not exit.
- Assignment next class — solution put menu, read, case inside while loop runs continuously, exit option breaks/exits loop.
- Homework loop solution not written Day 6 class; same assignment notes calculator also.
- Example select findfile, again menu, select createlink, again menu, finally 6 exit.

> 🎓 **Sir's closing instruction:** Do repeat-menu assignment at home, practise calculator + menu.sh scripts.

📍 Recording 74:57 – 108:26
