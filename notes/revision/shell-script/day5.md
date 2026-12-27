# 🎨 Shell Script Day 5 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Shell Script Day 5 revision summary](shell-day5-revision-summary.png)

## 🔁 For Loop
- `for i in value1 value2 value3; do statements; done`
- How many values, those many rounds; no values left come out
- Values hard-coded, `var="5 6 7 8 9"` with `for i in $var`, or `for i in $*` arguments
- No need `list=$*`, use $* directly; file lines while read, values for loop
- Increment: `for i in 1 2 3 4` + `expr $i + 1` prints 2 3 4 5

## 🧮 Add / Factorial / Biggest n
- addn.sh: `sum=0`, `for i in $*`, `` sum=`expr $sum + $i` ``, echo sum; 1 2 3 4 → 10
- Add start 0, multiply start 1
- factn.sh: for outside, `num=$i`, while factorial inside; 3 4 5 → 6, 24, 120
- bign.sh: `big=$1`, `if [ $i -gt $big ]; then big=$i; fi`; 4 5 6 10 2 25 3 → 25
- Assignments smallest, second biggest, second smallest

## 🚦 Case Statement
- Many conditions case, like switch in C, not many if
- `case $1 in 1) echo this is one ;; *) echo invalid number ;; esac`
- Match block runs, `;;` break come out, no more checking; `*)` default anything
- `1|5|7` OR pattern same block; case checks one value, OR not AND
- Strings, variables, many commands in one block all execute

## 📅 Weekday Menu Assignment
- Mon create log1 log2, Tue rename log_1 log_2, Wed copy backups
- Thu `ls -lrt` redirect log-list, Fri delete backups, Sat/Sun holiday
- Display menu, user selects option, that day task happens
