# 🐚 Shell Script Day 1 — Detailed Notes 🌈

Topic: Shell Script · Day 1 (why script, variables, arguments, special variables, background)
Source: Day 1 class recording + sir's notes (shell-script-1.txt). Examples are as sir showed in class.

**🌟 Today in one line:** Put daily commands in one .sh file, give values as arguments, check result with $?.

- 🔵 **Blue topics** = why script, kernel and shell
- 🟢 **Green topics** = first script, run it, variables
- 🟠 **Orange topics** = arguments and special variables
- 🟣 **Purple topics** = background, nohup, foreground

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Why shell script? Automate repetitive tasks 🤖

**🏠 Real life first:** Same work every day, doing it by hand daily is slow. Write the steps once, then just run them.

**💻 Technical meaning:**

- In a project we log in to servers every day and do the **same task again and again**.
- Instead of running commands manually every day, put **logically connected commands in a file** called a script and run it.
- That **automates the repetitive task**.
- **Script = logically connected commands to do a particular task.**

**Class example:** Hundreds of files `file1, file2, file3` — files having word ABC should be copied to temp4 folder every day using grep and copy. Automate it with a script.

> 💡 **Remember:** Why script? Daily same server task, automate it, don't do manually.

📍 Recording 02:27

---

## 🔵 Topic 2 — Kernel and shell, types of shells 🖥️

**🏠 Real life first:** Sir gave lift example — press button 5, lift takes you to 5th floor. Phone example — we talk through phone to parents, same way we talk to kernel through shell.

**💻 Technical meaning:**

- **Kernel** is core part of Linux. Kernel talks to hardware.
- We cannot directly give instructions to kernel, so we give instructions through **shell**, the covering layer.
- Shell **interprets** our commands, kernel talks to hardware.
- `ls / grep / find` commands — we type them **in the shell**.

![You talk through the shell](shell-day1-shell-kernel.png)

**Types of shells:**

- Different shells are there, like **C shell, K shell and bash** — like different phones, use depending on requirement.
- **Bash is most widely used**, most of us use bash only, so shell scripting is also called **bash scripting**.

> 💡 **Remember:** Kernel = core, talks to hardware. Shell = layer we talk through. Bash = most used.

📍 Recording 03:20 – 07:00

---

## 🟢 Topic 3 — .sh file, shebang, first script 📄

**🏠 Real life first:** File name itself tells what it is, like .xls is Excel file and .java is Java file.

**💻 Technical meaning:**

- Script name is written like `example1.sh`. **.sh extension = shell script.**
- Very first line of shell script is `#!/bin/bash`, called **shebang**.
- Shebang **invokes bash shell**, so all commands below execute using bash only, even if default shell of system is some other shell like C shell.
- First line should not be empty; after that empty lines are okay.
- If shebang is not written, it uses **default shell** (sir's notes).

**First script as sir showed — `vi example1.sh`:**

```bash
#!/bin/bash
echo "Hi this is ABC and I am from Blore"
echo "below is the list of current dirs"
ls -lrt
pwd
```

- `echo` = **print statement**.
- Any shell command can be written inside script. Running script runs all of them.
- Class output printed name, list and present working directory.

> ✅ **Class result:** One run printed echo lines, `ls -lrt` list and `pwd` together.

📍 Recording 07:58 – 11:33

---

## 🟢 Topic 4 — Run the script, permission denied, path ▶️

**🏠 Real life first:** Script file is ready, but door is locked — no execute permission. Give permission, then it runs.

**👣 Three ways to execute, as sir showed:**

1. `./example1.sh`
2. `sh example1.sh`
3. `bash example1.sh`

**Permission denied:**

- `./example1.sh` gave **permission denied** = no permission to execute the file.
- Change permission: `chmod 777 example1.sh`, then run `./example1.sh`.
- After that it printed "This is ABC, I am from Bangalore", `ls -lrt` and `pwd` output.

**./ path vs complete path:**

- Dot in `./` is replaced with **present working directory** path, so `./example1.sh` works only when we are in same path as script.
- If we are outside, in home path, and script is inside shellscripts directory, give **complete path** of script and run it.
- From wrong path, `./example1.sh` gave file not found.

> ⚠️ **Common mistake:** Running `./script` from another folder and thinking script is broken. Check your path first, or give complete path.

📍 Recording 11:59 – 15:54

---

## 🟢 Topic 5 — Variables: assign, use, quotes, comment 🏷️

**🏠 Real life first:** Variable is like a named box. Put value inside, use box name wherever value is needed.

**💻 Technical meaning:**

- In C we declare `int a, char b` and reserve memory for that data type.
- In shell script there is **no declaration and no data type**. Directly take any variable and assign value, like `var=123`, `var1=xyz`, and start using it.
- Numbers, alphabets, anything can be assigned.

**Assign and use:**

```bash
var1=ABC
var2=Bangalore
echo "This is $var1 and I am from $var2"
```

- `$var1` is **replaced with its value** ABC when script runs. Output: This is ABC, I am from Bangalore.
- Class also printed Ajay, Mumbai 123456 using var3.

**Double quotes for multi-word value:**

- Single value: double quotes optional.
- Two/multiple words: use double quotes, like `var2="xyz 1234"`, so it is taken as **one value**.

**Assign one variable to another:**

- `var4=$var3` — use **dollar** while assigning. Then `echo $var4` prints same value.

**Comment — # hash:**

- `#` comments a line. Commented line **will not get executed** even if we run script.
- Class: commented one echo line, only one line printed.

> 💡 **Remember:** Assign without $, use with $. `var1=ABC`, print `$var1`.

📍 Recording 17:44 – 26:49

---

## 🟠 Topic 6 — Arguments: $1 $2 $3, ${10}, quotes 🎁

**🏠 Real life first:** Instead of writing name inside script again and again, give name while running. Same script, different names.

**💻 Technical meaning:**

- Instead of **hard-coding** values inside script, pass them at run time: `./example1.sh xyz Pune`
- Inside script **$1 is first argument, $2 is second argument**.
- `echo "This is $1 and I am from $2"` prints "This is xyz, I am from Pune".
- `$3, $4, $5` for third, fourth, fifth argument.
- Class: `./example1.sh Ajay Bangalore`; `./example1.sh ABC Mysore xyz` printed ABC, Mysore and xyz as $1, $2, $3.
- No argument passed? It prints empty — "This is empty, I am from empty".

![Arguments go into the script](shell-day1-arguments.png)

**10th argument onwards:**

- `$1` to `$9` write directly. After that use **flower brackets**: `${10}` prints 10th argument, `${11}` prints 11th. Do not write `$10` directly.

**What values can be passed:**

- Alphanumeric like `ABC123`, `Bangalore123456`, and special characters also, using double quotes where needed.
- Careful with `&` — ampersand means run process in background.

**Multi-word single argument — double quotes:**

- Arguments are separated by spaces, so `Ajay Sharma Delhi` without quotes becomes $1=Ajay, $2=Sharma, $3=Delhi.
- `"Ajay Sharma" Delhi` — Ajay Sharma is $1, Delhi is $2.
- No limit: ten or twenty words also can be given in quotes as one argument.
- Class: `"Ajay Kumar Sharma"` as $1, Bangalore as third argument.

> ⚠️ **Common mistake:** Passing a two-word name without quotes, then $2 becomes second word, not city.

📍 Recording 27:58 – 37:13

---

## 🟠 Topic 7 — Special variables: $# $* $? $@ $$ $0 ✨

**🏠 Real life first:** These are ready-made answers shell keeps for us — how many inputs, did last command pass, which process is running.

**💻 One by one:**

- **`$#` — total number of arguments.** Pass 3 arguments prints 3, pass 7 prints 7. Numeric count value.
- **`$*` — all arguments.** Whatever we pass, $* prints them as it is. $# only counts, $* prints actual arguments.
- **`$?` — status of last executed command.** **0 means success, non-zero means failure.** Class: after `ls`, `echo $?` printed 0. After grep failure, $? printed non-zero.
  - It stores **only last command** status. `ls`, then `ls -lrt` — $? shows ls -lrt status only.
  - To keep an older command's status, store $? in a variable then and there, otherwise next command overwrites it.
- **`$@` — all arguments in array format.** Both $* and $@ print same thing. Difference: **$* stores in string format, single block; $@ stores in array format, each argument separately.** Class: passing 7, 8, 9, 3 — $@ fits into array as separate values.
- **`$$` — PID of current running process.** `echo $$` prints a number; checked with ps and grep, it was bash process PID.
- **`$0` — name of the script itself.** `./example1.sh abc xyz Mumbai` — $1 abc, $2 xyz, $3 Mumbai, $0 prints example1.sh.

> 💡 **Remember:** $# count, $* all, $? status, $$ PID, $0 script name.

📍 Recording 40:46 – 74:29

---

## 🟣 Topic 8 — Background &, $!, nohup, fg 🌙

**🏠 Real life first:** Long work running in kitchen, you go and do other work. But close the house, work stops — unless you said "don't hang up".

**💻 Technical meaning:**

- **`&` at end runs script in background:** `./script1 &` — we come back to command prompt to do other tasks.
- Class example: script taking 20 minutes to complete, put & at end.
- **`$!` — PID of last command went into background.**

**nohup vs plain & :**

- Plain `&`: runs in background but **stops once we close session or terminal**.
- **`nohup ./script &`**: nohup means no hang up — completes execution **even after closing session**. Output stored in log file. This combination is normally used.

**Bring background script to foreground:**

1. Get PID: `ps -ef | grep "script name"`
2. Bring front: `fg PID` (as sir showed in class)

> ✅ **Class result:** Background script found with ps + grep, brought to foreground with fg.

> 🎓 **Sir's closing instruction:** Go through these things and come tomorrow.

📍 Recording 66:56 – 71:03
