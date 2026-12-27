# 🐚 Shell Script Day 5 — Detailed Notes 🌈

Topic: Shell Script · Day 5 (for loop, add/factorial/biggest of n, case statement)
Source: Day 5 class recording + sir's notes (shell-script-1.txt). Examples are as sir showed in class.

**🌟 Today in one line:** For loop reads values one by one; case checks one value against many options.

- 🔵 **Blue topics** = for loop basics, values from variable / arguments
- 🟢 **Green topics** = add n, factorial n, biggest n
- 🟠 **Orange topics** = case statement, OR pattern, default
- 🟣 **Purple topics** = weekday menu assignment

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — For loop: set of values one by one 🔁

**🏠 Real life first:** Values standing in a queue — 2, 3, 7, 8. Take one, do work, take next, do work.

**💻 Technical meaning:**

- Set of values, read them **one by one** and do something → **for loop**.
- For loop takes one value to a variable, executes statements, goes back, takes next value, executes again.

**Syntax:**

```bash
for i in value1 value2 value3
do
statements
done
```

- `for` keyword, `i` variable — any variable, normally i — `in` also keyword. After in pass values.

**How many times executes:**

- **How many values we pass, those many times** for loop executes.
- 4 values → 4 times. 8 arguments → 8 times. No values left → come out.

**For loop vs while read line:**

- Read **file line by line** → while read line.
- **Set of values one by one** → for loop.
- Both take one at a time, while read for file lines, for for values.

![For loop takes one by one](shell-day5-for-loop.png)

> 💡 **Remember:** File lines while read, values for loop.

📍 Recording 01:12 – 02:56

---

## 🔵 Topic 2 — Increment each value, values in variable / $* ➕

**Increment each value by 1:**

```bash
for i in 1 2 3 4
do
expr $i + 1
done
```

- Takes 1, increments, prints 2. i overwritten 2, prints 3. Then 4, then 5.
- Class: 1 2 3 4 printed 2 3 4 5. Values 10 20 30 40 printed 11 21 31 41.
- With expr, plus considered mathematical operator.

**Values in a variable:**

- `var="5 6 7 8 9"`, write `for i in $var`.
- $var expands to those values, loop reads one by one.
- Class: 5 6 7 8 9 incremented printed 6 7 8 9 10.

**Values from command line — for i in $* :**

- Don't hard-code values, pass from command line — sometimes 2 arguments, sometimes 10.
- `$*` is all arguments passed to script. `for i in $*` — $* replaced with arguments, loop reads one by one, executes that many times.
- Class: each argument incremented by 1; passing 10 more arguments incremented all.

**No need store $* in another variable:**

- No need `list=$*`. Directly `for i in $*`, $* itself expands to all arguments.
- Student suggested list=$*, sir said no need.

> ✅ **Class result:** Same increment loop worked for hard-coded, variable, and command-line values.

📍 Recording 03:25 – 15:22

---

## 🟢 Topic 3 — Add n numbers addn.sh, sum=0 🧮

**🏠 Real life first:** Sometimes 2 numbers, sometimes 10, sometimes 100 — script adds all, however many given.

**Two numbers vs n numbers:**

- Two numbers: `expr 5 + 6` gives 11, `expr 5 + 9` gives 14. Script pass two arguments, `expr $1 + $2`.
- Sometimes 2, sometimes 10 arguments → $1 $2 not enough, **for loop with $*** adds all.

**👣 Script as sir showed — addn.sh:**

```bash
#!/bin/bash
sum=0
for i in $*
do
sum=`expr $sum + $i`
done
echo $sum
```

- Loop reads one value at a time, adds to sum, finally sum of all printed.
- Class: `./addn.sh` 2 3 4 added all; 10 more total 19, one more 10 total 29; only 2 numbers adds 2, 100 numbers adds all 100.

**sum=0 adding, mul=1 multiplying:**

- Adding start variable **0**, adding zero gives same number.
- Multiplying start **1**, multiplying one gives same number.
- sum=0 in addn.sh, fact/mul starts 1 in factorial/multiply scripts.

**Trace — arguments 1 2 3 4:**

1. $* expands 1 2 3 4. i is 1, sum 0, expr 1 + 0 is 1, assigned back sum.
2. i overwritten 2, sum 1 becomes 3.
3. i 3, sum 3 plus 3 is 6.
4. i 4, sum 6 plus 4 is 10. No values left, come out, print **10**.
- Sum went 0, 1, 3, 6, 10.

> 💡 **Remember:** Add start 0, multiply start 1.

📍 Recording 10:57 – 18:57

---

## 🟢 Topic 4 — Factorial of n numbers factn.sh 🎯

**🏠 Real life first:** Old fact.sh does one number. Now pass 3 4 5, factorial of all three should print.

**Requirement:**

- Earlier fact.sh one number only — pass 5 and 6, factorial of first argument only.
- Pass 3 4 5 → factorial of all: 3 is 6, 4 is 24, 5 is 120.
- **For loop outside, while loop inside** — for passes values one by one to existing factorial logic.
- Class: `./factn.sh 2 3 4` printed factorial of all numbers.

**num=$i change:**

- Copy fact.sh to factn.sh: `cp fact.sh factn.sh`.
- Existing `num=$1` change to **`num=$i`**, i is current value from `for i in $*`.
- Echo change to print $i. Add done at end.
- One number factorial of one, n numbers factorial of all.

> ✅ **Class result:** factn.sh 2 3 4 printed each factorial one by one.

📍 Recording 20:37 – 24:01

---

## 🟢 Topic 5 — Biggest of n numbers bign.sh 🏆

**🏠 Real life first:** Imagine first number is biggest champion. Each next number challenges — bigger wins and becomes champion.

**Logic as sir explained:**

- Pass 4 5 6 10 2 25 3 → print 25 biggest.
- Imagine first number big, assign to variable big.
- Compare with second — bigger, assign to big overwrite. Next bigger assign, smaller don't assign.
- Continue all numbers, finally print big.
- Class big went 4, 5, 6, 10, stayed, then 25; printed 25. Making one number 60, then 700, printed that biggest.

**big=$1 start:**

- Before loop `big=$1`, first number imagined biggest.
- Don't initialise big with 0, first number itself starting point compare others.

**Compare in loop:**

```bash
big=$1
for i in $*
do
if [ $i -gt $big ]
then
big=$i
fi
done
echo "biggest is $big"
```

- Other number greater than big → assign that number to big.
- First time compare first number with itself, second onwards second, third, others.
- 100 numbers → biggest of those 100.
- Same logic written `[ $big -lt $i ]` also.

**Assignments:**

- Write scripts smallest number, second smallest, second biggest, same for loop logic. Practise ourselves.
- Assignment after bign.sh.

> 💡 **Remember:** big starts $1, bigger number overwrites big.

📍 Recording 27:33 – 37:58

---

## 🟠 Topic 6 — Case statement: many conditions, syntax 🚦

**🏠 Real life first:** One value, many doors. Value matches one door, only that door opens.

**When case:**

- Check multiple/many conditions, say 10 — normally don't use if, execution of if slow for many conditions.
- **Case statement**, like switch in C. Like if only, multiple conditions go case. Hundreds of conditions can write.

**Syntax:**

```bash
case $1 in
1) echo this is one ;;
2) echo this is two ;;
*) echo invalid number ;;
esac
```

- `case`, value — any variable or directly value — `in` keyword.
- value1 bracket, statements/commands, **double semicolon ;; break**.
- Star default, statements, break, **`esac` end of case** — case written ulta/reverse.

**How case executes:**

- Value checked first pattern. Match → statement executes, break come out, **will not check other conditions**.
- False → next pattern check. Match executes come out.
- Nothing matches → star matches anything, default executes.
- Class passing 1 printed this is one; 4 matched fourth this is four; 6 invalid number.

***) default / invalid:**

- Star means anything. Not matching above values, at least matches star.
- Default statement like echo invalid number, wrong input handled.

![Case checks many options](shell-day5-case.png)

**Case script with $1:**

- Shebang invokes bash, not written default shell.
- `case $1 in` $1 first argument. 1) one, 2) two, 3) three, 4) four, *) invalid, esac.
- Hard-code value directly or variable $var instead $1 also.
- Class case-example1.sh passing 1 this is one, 4 this is four.

> 💡 **Remember:** Match one block, ;; come out, *) default, esac end.

📍 Recording 39:28 – 43:40

---

## 🟠 Topic 7 — OR pattern, one value, strings, many commands 🔀

**OR pattern 1|5|7:**

- Pipe `|` for OR in case pattern: `1|5) echo this is one ;;`
- Pass 1 or 5, condition true, same statement executes.
- Many values this or this or this one block, numbers or characters.
- Class 1|5 passing 5 printed this is one.

**Case checks only one value — OR not AND:**

- Pass only one value in case, use OR — this or this or this. One value checked against patterns.
- AND both conditions check, here only one value, give OR patterns.
- Student doubt AND, sir explained.

**Variables and strings in pattern:**

- Variables also put in case. Check $1 equal $2, var equal var2, any variable.
- String condition, single letter also: `a) echo this is three ;;` passing a prints this is three.
- After pattern give bracket.
- Menu options words like mon, tue, list useful.

**Multiple statements one block:**

- Many statements and Linux commands one block, echo and `ls -lrt` also.
- Condition true, all statements/commands execute, not just one. Then break ;;.
- Class 5) block echo this is one, ls -lrt, echo this is five — passing 5 executed all.

> ✅ **Class result:** One case block ran echo + ls -lrt + echo together.

📍 Recording 47:17 – 53:58

---

## 🟣 Topic 8 — Assignment weekday menu script 📅

**🏠 Real life first:** Menu displays, user selects option, that day's file task happens.

**Assignment as sir gave:**

- Display menu first, ask user select option.
- **Monday:** create files log1 and log2.
- **Tuesday:** rename log1 as log_1, log2 as log_2.
- **Wednesday:** copy log_1 to log1_backup, log2 to log2_backup.
- **Thursday:** redirect output `ls -lrt` to log-list.
- **Friday:** delete all backup files.
- **Saturday Sunday:** holiday.
- First select 1 Monday create files, then select 2 rename, and so on. Write script come tomorrow.
- Menu displayed, user selects 1, 2, 3 or 5, that day task should happen.

> 🎓 **Sir's closing instruction:** Day 6 menu based scripts continued. Write weekday menu script and come tomorrow.

📍 Recording 50:04
