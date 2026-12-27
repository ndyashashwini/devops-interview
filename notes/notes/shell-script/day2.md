# 🐚 Shell Script Day 2 — Detailed Notes 🌈

Topic: Shell Script · Day 2 (if condition, PATH, restrict arguments, big3, read, file check)
Source: Day 2 class recording + sir's notes (shell-script-1.txt). Examples are as sir showed in class.

**🌟 Today in one line:** if decides, PATH finds your script like a command, $# guards wrong inputs.

- 🔵 **Blue topics** = if, else, elif and comparing
- 🟢 **Green topics** = PATH, local vs environment variable
- 🟠 **Orange topics** = restrict arguments, exit, biggest of three
- 🟣 **Purple topics** = read from keyboard, check file / directory / link

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — if condition: simple if, if-else, elif 🚦

**🏠 Real life first:** Like a road split — condition true go one way, false go other way. Only one way is taken.

**💻 Technical meaning:**

- **if is the condition statement** in shell script, like condition statements in other programming languages.
- Condition is written inside **square brackets**. Based on true or false, script decides which statement to execute.

**Simple if:**

```bash
if [ condition ]
then
statement
fi
```

- Condition true → statement runs. Condition false → script goes out of if, will not go inside at all.
- `then` can be on same line with semicolon: `if [ condition ]; then`
- **fi = end of if statement** — fi is if written reverse.

**if...else:**

```bash
if [ condition ]
then
statement1
else
statement2
fi
```

- True → statement1, come out. False → else statement2, come out. **Only one of the two runs.**

**elif — multiple conditions in same if:**

- First condition true → that statement runs, come out, below conditions not checked.
- False only → go to **elif**, check next condition.
- Many elif can be written — condition1, condition2, condition3 — last one **else** runs if all fail.

![if takes the decision](shell-day2-if-decision.png)

> 💡 **Remember:** True one statement, false next check, fi closes if.

📍 Recording 01:25 – 03:15

---

## 🔵 Topic 2 — num5.sh, compare numbers and strings 🔢

**🏠 Real life first:** Give a number, script answers one question: is it 5, or not 5?

**👣 Script as sir showed — num5.sh:**

```bash
#!/bin/bash
if [ $1 -eq 5 ]
then
echo "$1 is five"
else
echo "$1 is not five"
fi
```

- `./num5.sh 5` printed **5 is five**. Passing 7 printed **7 is not five**.
- Shebang invokes bash; if not written, default shell is used.

**Numeric comparison operators — for numbers:**

- `-eq` equal, `-ne` not equal, `-gt` greater than
- `-ge` greater than or equal, `-lt` less than, `-le` less than or equal
- Used inside square brackets: `[ $1 -eq 5 ]`, `[ $1 -gt $2 ]`

**Character / string comparison:**

- Numeric operators are for numbers. For characters/strings sir showed symbols like **`==` equal** and **`!=` not equal**.

> ✅ **Class result:** 5 → is five, 7 → is not five, same script both answers.

📍 Recording 07:48 – 10:57

---

## 🔵 Topic 3 — Biggest of two numbers, equal case 🏆

**🏠 Real life first:** Two numbers standing, script points to the bigger one.

**👣 Script as sir showed — big2.sh:**

```bash
if [ $1 -gt $2 ]
then
echo "$1 is big"
else
echo "$2 is big"
fi
```

- Passing 4 and 6 — 4 greater than 6 is false, printed **6 is big**.
- Passing 7 and 3 — condition true, printed **7 is big**.

**What if both numbers are equal?**

- Student asked this in class. With only `-gt`, equal numbers make condition false, so else prints one of the numbers.
- To tell user numbers are equal, write a **separate condition** to check equal or not, print "both numbers are equal".
- Only using `-ge` also will not tell us numbers are equal.

> ⚠️ **Common mistake:** Thinking big2.sh handles equal numbers by itself. It does not — equal needs its own check.

📍 Recording 13:00 – 14:28

---

## 🟢 Topic 4 — Why ls works anywhere: /usr/bin and $PATH 🛣️

**🏠 Real life first:** `ls` works in any room of the house, your script works only in its own room. Why? System knows where ls lives, it does not know your script address.

**💻 Sir's question in class:**

- `ls` or `pwd` typed anywhere, in any path, they work.
- `big2.sh` from another path says **no such file or directory** — complete path is needed.
- Sir then showed how to make our script also work like a command from anywhere.

**which ls:**

- `which ls` shows `/usr/bin/ls`. Commands we type are present in **/usr/bin**, each command also has logic inside it, like our script has logic.
- `which pwd`, `which find` — same way check any command. Class: `cd /usr/bin` and `ls` showed all commands there.

![Why ls works anywhere](shell-day2-path.png)

**$PATH variable:**

- `$PATH` is default environment variable holding different paths **separated by colon**. System searches those paths for commands.
- `/usr/bin` is in PATH, that is why ls works from anywhere.
- Remove `/usr/bin` from PATH → **ls also will not work**, no commands will work, then give complete path like `/usr/bin/ls`.

> 💡 **Remember:** PATH = list of folders system searches. Command not in PATH folders = not found.

📍 Recording 16:21 – 24:07

---

## 🟢 Topic 5 — Local variable vs environment variable 🌍

**🏠 Real life first:** Local variable is note inside one notebook. Environment variable is notice on wall — everyone in system can see it.

**Local variable:**

- `var=123` defined inside example1.sh can be printed **only inside script**. Outside script `echo $var` did not print 123.
- **Scope of that variable is only inside that script.** These are local / normal variables.

**Environment variable:**

- **Global variables** — access anywhere in system, inside script also, outside script also. Same value throughout system.
- Can be **exported to subshell**.
- Normally in CAPS: `$PATH`, `$SHELL`, `$HOSTNAME`, `$USER`.
- `$PATH` value is same inside shell script and outside script.

**env command:**

- System already has default environment variables defined by system itself.
- Type `env` → lists all system environment variables.
- `echo $SHELL` tells default shell. `echo $PATH` printed path value in class.

> 💡 **Remember:** Local = inside script only. Environment = global, `env` lists them.

📍 Recording 19:32 – 22:28

---

## 🟢 Topic 6 — Add script path to PATH: script like a command ✨

**🏠 Real life first:** Add your script folder address to system address book. Then just call script name from anywhere.

**👣 Steps as sir showed:**

1. Retain existing PATH as it is, **append** script path with colon:
   `PATH="$PATH:/home/ec2-user/shellscripts"` type value — to existing path I am appending my scripts path also.
2. Go to any path, just type `big2.sh 4 5` — no `./`, no path, works like a command.
3. Class: after adding shellscripts path, big2.sh worked from a path where no script was present, example script also worked like a command.
4. Removing `.sh` also possible — just `big2` as command name, if script file is named like that.

**Remove script path from PATH:**

- Sir removed script path → `big2.sh` like a command said **command not found**.
- Add path again → works like command again.
- Even without PATH, **complete path always works**, same like `/usr/bin/ls`.

> ✅ **Class result:** Script path in PATH = script runs from anywhere by name only.

📍 Recording 25:04 – 29:27

---

## 🟠 Topic 7 — Restrict arguments: $# -ne 2, exit 1, $? 🛡️

**🏠 Real life first:** Guard at door counts people. Exactly 2 allowed inside, more or less — stop at door itself.

**💻 Technical meaning:**

- `$#` is total number of arguments passed to script.
- At beginning only, write:

```bash
if [ $# -ne 2 ]
then
echo "pass 2 args only"
exit 1
fi
```

- `-ne` means not equal to. More than two or less than two → condition true, prints error, exits.
- Exactly two → 2 is not equal to 2 is false, will not go inside, goes to next statement and finds biggest.
- Same logic with `$# -eq 2` and else error also works; sir preferred `-ne` check at beginning.
- Why needed: passing 4 5 8 type extra inputs creates confusion, script should stop wrong usage.

**exit command:**

- `exit` exits from script immediately, back to command prompt. Below statements will not execute.
- `exit 1` or `exit 0`, whatever number, it will exit.

**exit 1 vs exit 0 — sets $? :**

- Whatever we set in exit, that value becomes **$? value**.
- `exit 1` → `echo $?` gives 1, non-zero means failure — script failed to find biggest.
- Two arguments, script succeeds → $? is 0, successfully executed.
- Class: `big2.sh 4 5 6` printed pass two arguments, $? gave 1. Two arguments, $? gave 0. One argument also $? 1.
- Failure section is why sir put exit 1 there. Exit 0 for success.

> 💡 **Remember:** Guard first with $#, exit 1 for wrong input, $? tells outside pass or fail.

📍 Recording 36:18 – 43:30

---

## 🟠 Topic 8 — Default shell, logical operators, biggest of three 🥇

**Check and change default shell:**

- `echo $SHELL` tells default shell. Shebang not written → script uses default shell.
- `chsh` is command to change default shell.

**Logical operators:**

- `&&` **AND** — both conditions true, then only whole condition true. Any one false, whole statement false.
- `||` **OR**, `!` **NOT**.

**👣 Biggest of three — big3.sh:**

```bash
if [ $1 -gt $2 ] && [ $1 -gt $3 ]
then
echo "$1 is big"
elif [ $2 -gt $3 ]
then
echo "$2 is big"
else
echo "$3 is big"
fi
```

- Three arguments compared two times for first number: $1 greater than $2 **and** $1 greater than $3, both true means $1 is big.
- Sir's notes write elif as `[ $2 -gt $1 ] && [ $2 -gt $3 ]`; in class sir simplified to `$2 -gt $3` only.
- Class: `big3.sh 4 7 8` printed 8 is big; passing 70 printed 70 is big; passing 400 printed 400 is big.

**Why elif compares only $2 with $3 — ruling out:**

- First condition fails → $1 is not big, we are **ruling out $1**.
- Big number is only in remaining two, compare once: $2 with $3. No need to compare $2 with $1 again.
- Trace 4 7 8: 4 greater than 7 false, elif 7 greater than 8 false, print 8 is big.
- Trace 4 70 8: first false, 70 greater than 8 true, print 70 is big and come out.

**Restrict to three arguments:**

- Same method at beginning: `if [ $# -ne 3 ]` echo "pass 3 args", exit 1, fi.
- Three numbers → condition false, find biggest. More or less → print pass three arguments, exit.
- Class: three arguments found biggest; two arguments said pass three arguments.

**Space around square brackets:**

- Give space after if, after opening bracket, before closing bracket: `if [ condition ]; then`
- No space → square bracket and $1 considered one word, **syntax error**.
- Class: student screen had syntax error in 9th/10th line; sir corrected spaces, error went.

> ⚠️ **Common mistake:** `if [$1 -gt $2]` without spaces. Always `if [ $1 -gt $2 ]; then`.

📍 Recording 57:48 – 68:23

---

## 🟣 Topic 9 — read from keyboard, checkname.sh ⌨️

**🏠 Real life first:** Script asks question, waits, you type answer. That is read.

**Script task — checkname.sh:**

- Takes a name like file1 or test1, tells whether it is **file, directory, link, or name does not exist**.
- Name can be passed as $1, or read from keyboard — sir used keyboard way in class.
- Class: big2.sh said file, temp1 said directory, junk name said does not exist.

**read command:**

```bash
echo "enter name to check"
read name
echo $name
```

- Moment script finds `read`, it **waits for our input**. Whatever we type and press enter is stored in variable `name`.
- Name is just a variable — abc, var, anything can be used: `read var`, `read abc`.
- Class: entered abc, `echo $name` printed abc.
- Arguments vs read: arguments given at execution time after script name; read takes input from keyboard while script runs.

**File check conditions:**

```bash
if [ -f $name ]
then
echo "$name is a file"
elif [ -d $name ]
then
echo "$name is a dir"
elif [ -L $name ]
then
echo "$name is a link"
else
echo "$name does not exist"
fi
```

- `-f` file, `-d` directory, `-L` link — capital L; sir said lowercase `-h` also can be used.
- Class: big2.sh is a file; temp1/temp2 created with mkdir, temp1 is a directory; junk name does not exist.

**More file test operators:**

- `-e` exists or not, file or directory or anything
- `-r` read permission, `-w` write permission, `-x` execute permission
- Checking file empty or not — sir asked to find and come tomorrow.

> 🎓 **Sir's closing instruction:** Practice these scripts, find how to check file is empty or not, come tomorrow.

📍 Recording 71:13 – 80:44
