# 🐚 Shell Script Day 3 — Detailed Notes 🌈

Topic: Shell Script · Day 3 (while loop, expr, backquote, factorial, escape, set -x, while read)
Source: Day 3 class recording + sir's notes (shell-script-1.txt). Examples are as sir showed in class.

**🌟 Today in one line:** While loop repeats till condition false; backquote stores command output in variable.

- 🔵 **Blue topics** = while loop and countdown script
- 🟢 **Green topics** = expr, backquote, output to file / variable
- 🟠 **Orange topics** = factorial, escape character, debug
- 🟣 **Purple topics** = while read line, addline, countwords

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Loop and while loop syntax 🔁

**🏠 Real life first:** Same statement again and again by hand is waste. Loop does it till we say stop condition.

**💻 Technical meaning:**

- **Loop = execute set of statements again and again till condition becomes false**, then come out.
- Till condition is true it keeps executing; once false, go out of loop.
- Same loops in other computer languages also, like while loop and for loop.
- if executes based on true/false once; loop keeps executing till condition becomes false.

**While loop syntax:**

```bash
while [ condition ]
do
statement
done
```

- Execution **checks condition first** — true, execute statements, come back and check condition again.
- Once false, go out, will not go inside at all.
- Multiple statements can be written inside loop.
- `do` = statements start after condition. **`done` = end of while loop.**

> 💡 **Remember:** Check → run → check again → false means out.

📍 Recording 01:21 – 02:15

---

## 🔵 Topic 2 — Countdown script num.sh: print till 1 ⏳

**🏠 Real life first:** Pass 5, script counts down 5, 4, 3, 2, 1 like a timer.

**👣 Requirement as sir gave:**

- Pass 4 → print 4, 3, 2, 1. Pass 5 → print 5, 4, 3, 2, 1.
- Whatever number we pass, decrement by 1 and print till it becomes 0; once 0, come out.
- Class: num.sh passing 5, 10, 100, 20 printed decrementing numbers. Sir's notes name same script print5.sh.

**Take argument into variable:**

- Before while loop, `num=$1` — passed argument assigned to variable num. Any name, var1 or num.
- Then work with `$num` inside loop and keep changing its value.
- Sir revised: $0 is name of script itself.

**Condition -gt 0 vs -ge 0:**

- `while [ $num -gt 0 ]` — number greater than 0, stops before printing 0.
- `-ge 0`, greater than or equal to 0, **0 also will be printed**. Class: passing 20 with -ge printed till 0, we don't want 0, changed to -gt 0.

**Condition false first time:**

- Pass 0 → 0 greater than 0 false, come out, **print nothing**. Pass 1 → prints 1.
- Condition checked first; false means body never runs.
- Sir said we can also check with if statement before/inside.

![While loop goes round](shell-day3-while-loop.png)

**Countdown trace — passing 4:**

1. num is 4, 4 greater than 0 true, `echo $num` prints 4, then 4 minus 1 is 3, num **overwrites** as 3.
2. 3 greater than 0, print 3, overwrite as 2.
3. Print 2, overwrite as 1, print 1, overwrite as 0.
4. 0 greater than 0 false, come out. Output: **4, 3, 2, 1**.

> ✅ **Class result:** Sir traced 4 step by step on board: 4, 3, 2, 1, exit at 0.

📍 Recording 03:22 – 19:08

---

## 🟢 Topic 3 — expr maths, > and >> output to file 🧮

**🏠 Real life first:** Shell needs a calculator for maths. That calculator command is expr.

**expr command:**

- Use `expr` for mathematical operations — plus, minus, divide.
- **Give space before and after operator:** `expr $num - 1`, `expr 10 + 5` prints 15.
- Class: `expr 6 - 4` printed 2; `expr 10 - 4` printed 6; `expr 10 + 5` printed 15.

**Collect command output in a file:**

- `> filename` — output stored in that file. Class: `ls -lrt` output collected in a file using `> filename`.
- `>> filename` — **append**, add at end without removing old content.
- Don't want append, want write to file → single `>`.

> ⚠️ **Common mistake:** `expr $num-1` without spaces. Always `expr $num - 1`.

📍 Recording 06:27 – 07:30

---

## 🟢 Topic 4 — Backquote: command output into variable 📦

**🏠 Real life first:** Command gives answer, catch that answer in a box (variable) and use it later.

**💻 Technical meaning:**

```bash
num=`expr $num - 1`
```

- To store output of a command in a variable, put command in **backquotes**.
- expr runs, output collected and stored back in same variable num.
- Any command output to collect in variable → backquote.

**Backquote is not single quote:**

- Backquote `` ` `` is **below escape key** on keyboard, different from single quote `'`.
- Cannot use single quote here.
- **Right hand side executes first**, output stored to left hand side variable — any computer language same rule.

**Class examples:**

- `var=` + backquote + `ls -lrt` + backquote, `echo $var` prints stored output.
- pwd output stored in var1 using backquote, `echo $var1` prints present working directory.
- Whole output of command is stored in that variable.
- countwords.sh: `words=` + backquote + `echo "$line" | wc -w` + backquote — sir's notes comment: assigning output of command to variable.

> 💡 **Remember:** Output to file = `>`. Output to variable = backquote.

📍 Recording 08:21 – 17:05

---

## 🟠 Topic 5 — Factorial script fact.sh 🎯

**🏠 Real life first:** Factorial means multiply number with all numbers below it, down to 1.

**💻 Technical meaning:**

- Factorial of 4 = 4 into 3 into 2 into 1 = **24**.
- Factorial of 5 = 5 into 4 into 3 into 2 into 1 = **120**. Factorial of 3 = 6.
- Should not multiply with 0. Use while loop, keep multiplying and decrementing.

**👣 Script logic as sir showed — fact.sh:**

```bash
#!/bin/bash
num=$1
fact=1
while [ $num -gt 1 ]
do
fact=`expr $fact \* $num`
num=`expr $num - 1`
done
echo "fact of $1 is $fact"
```

- `fact=1`, one more variable for multiplication starting with 1.
- Multiply fact with num, collect output back to fact. Decrement num.
- Condition can be `-gt 0` or `-gt 1`, sir said anything is fine; sir's notes use -gt 1.
- Class: fact.sh with 4 gave factorial of 4 is 24; with 5 gave 120, after fixing `\*` error.

**Trace for 4 — fact keeps overwriting:**

1. num 4, fact 1. 4 greater than 1, 1 into 4 is 4, fact overwrites 4, num becomes 3.
2. 3 greater than 1, fact 4 into 3 is 12, fact overwrites 12, num becomes 2.
3. 2 greater than 1, 12 into 2 is 24, fact overwrites 24, num becomes 1.
4. 1 greater than 1 false, come out, echo factorial of 4 is 24.

> ✅ **Class result:** Sir traced fact and num values step by step for 4 on board.

📍 Recording 20:31 – 26:08

---

## 🟠 Topic 6 — \* multiplication, special characters, escape \ 🛡️

**🏠 Real life first:** Star has its own meaning to shell, like a nickname. Backslash tells shell: take it as normal star, multiplication.

**\* in expr:**

- Running fact.sh with only star gave **syntax error, unexpected argument**.
- In expr, write backslash before star: `` fact=`expr $fact \* $num` ``
- Star is wild/special character, first meaning in Linux is **all**. Backslash escapes special meaning, star considered multiplication, into.

**Special characters:**

- `*`, `$*`, `$$`, `$?`, `$1`, `$SHELL`, `$PATH` have **special meaning to shell**.
- Print them as it is, shell replaces with special meaning value, not as it is.
- Class: `echo "$?"` printed 0, `echo "$$"` printed PID number.

**Escape character \ :**

- **Backslash is escape character** — escapes special meaning to shell, character prints as it is.
- `echo "\$?"` prints $?. `echo "\$$"` prints $$ as it is. Same for $SHELL, $PATH.
- `echo "this is shell script class"` prints as it is because no special character.

> 💡 **Remember:** \ before special character = print as it is; `\*` in expr = multiplication.

📍 Recording 31:17 – 34:13

---

## 🟠 Topic 7 — Debug with set -x, bug meaning 🔍

**🏠 Real life first:** Script failing somewhere inside. set -x shows each step like slow-motion replay.

**set -x:**

- Put `set -x` in script → **step by step execution**, used to debug shell script.
- Factorial of 4 shows: checking greater than 1, fact into 4, fact becomes 4, decrement to 3, 4 into 3, fact becomes 12, and so on.
- Bigger value like 10 will have 10 steps. In which step it failed, we get to know.
- Class: sir put set -x in fact.sh, ran with 4, step by step execution printed.

**Bug and debug meaning:**

- **Bug** = defect / error in product.
- **Debug** = not solving it, **identifying root cause** of error. That is why set -x, see step by step where error is.

> 💡 **Remember:** Debug = find root cause. set -x shows every step.

📍 Recording 37:57 – 38:57

---

## 🟣 Topic 8 — While read line: file line by line 📖

**🏠 Real life first:** Reading a notebook one line at a time, doing work on each line, then next line.

**💻 Technical meaning:**

```bash
while read line
do
echo $line
done < filename
```

- `while` and `read` are keywords, `line` is variable name, any name can be given.
- File given with less-than symbol is **input to whole while loop**.
- First line stored in line, execute statements, go back, second line stored, execute, same way third line.
- Class: file1 with first line, second line, third line — reads one line at a time.

**How many times loop executes:**

- No condition in while read. Works based on **number of lines in file**.
- 5 lines → 5 times, 2 lines → 2 times, 100 lines → 100 times, 1 line → 1 time.
- Each iteration whole line stored in line variable, **overwriting previous line**.
- No line left, end of file → will not execute, comes out.
- `done < $1` means whichever file passed as argument is input to whole while loop.

![Read a file line by line](shell-day3-while-read.png)

> 💡 **Remember:** While read rounds = number of lines in file.

📍 Recording 50:36 – 51:57

---

## 🟣 Topic 9 — addline.sh and countwords.sh ✏️

**addline.sh — add line number to each line:**

```bash
#!/bin/bash
num=1
while read line
do
echo "$num.$line"
num=`expr $num + 1`
done < $1
```

- `num=1` for line number. Print number, dot, whole line. Increment num for next line.
- First line prints 1.line, num becomes 2, second line 2.line, till end of file.
- Class: passing big2.sh added line numbers 1 to 15; passing log file also. Sir's notes use `line_num` variable: `echo "$line_num.$line"`.

**Passing file name as argument:**

- `./addline.sh file1` — file1 is $1 inside script, $1 replaced with file1.
- Any argument can be passed — file name, values, anything — considered as $1.
- Same script works for any file: `./addline.sh big2.sh`, `./addline.sh log`. `chmod 777 addline.sh` given before running.

**Count words task:**

- Pass any file, print line number and number of words in that line, every line.
- First line 3 words, second line 10 words, fourth line 0 words if empty line.
- Read each line with while read, count words in that line.

**wc -w:**

- `echo "$line" | wc -w` counts words in that line.
- Collect output in words variable using backquote: `` words=`echo "$line" | wc -w` ``
- Student suggested wc -w; sir used it.

**countwords.sh full logic:**

```bash
#!/bin/bash
num=1
while read line
do
words=`echo "$line" | wc -w`
echo "$num $words"
num=`expr $num + 1`
done < $1
```

- Header line and words also can be printed above for format.
- Class: running on big2.sh printed line numbers with words count, header line / words on top. Third line had 6 words, fourth line 1 word.

**Trace:**

- $1 replaced with file1, num 1, first line stored in line, wc -w counts, words stored, echo prints 1 and words, num increments 2.
- Second line overwrites line variable, count again, print 2 and words, increment 3. Same till no lines, come out.

> ✅ **Class result:** Line number + word count printed for every line of big2.sh.

📍 Recording 53:22 – 69:26

---

## 🟣 Topic 10 — Assignment: odd and even lines separate 📝

**🏠 Real life first:** One file, odd lines in one basket, even lines in another basket.

**Assignment as sir gave:**

- Pass any file, **odd lines stored in file called odd, even lines in another file called even**.
- Given at end of Day 3 class, to do today. Solution was not done in Day 3 class.
- Sir showed odd lines and even lines in a file, asked students to write script today.
- Sir's notes file names: `log_odd` and `log_even`.

> 🎓 **Sir's closing instruction:** Do the odd/even lines assignment.

📍 Recording 73:44
