# 🎨 Shell Script Day 3 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Shell Script Day 3 revision summary](shell-day3-revision-summary.png)

## 🔁 While Loop
- `while [ condition ]; do statements; done` — true run + check again, false come out
- num.sh: `num=$1`, `[ $num -gt 0 ]`, echo $num, decrement, overwrite
- `-ge 0` also prints 0; `-gt 0` stops before 0; pass 0 prints nothing
- Trace 4: print 4, 3, 2, 1, exit at 0

## 🧮 expr + Backquote
- `expr` maths with spaces: `expr $num - 1`, `expr 10 + 5` = 15
- Output to variable in backquotes: `` num=`expr $num - 1` ``
- Backquote `` ` `` below Esc, not single quote; right side runs first
- `var=` backquote `ls -lrt` backquote; pwd stored same way
- `>` writes output to file, `>>` appends to file

## 🎯 Factorial + Escape
- fact.sh: `fact=1`, `while [ $num -gt 1 ]`, `` fact=`expr $fact \* $num` ``, decrement
- 4! = 24, 5! = 120; fact overwrites 4, 12, 24
- `\*` backslash escapes star = multiplication; plain `*` syntax error
- `echo "\$?"` prints $? as it is; `set -x` debug step by step, bug = defect, debug = root cause

## 📖 While Read
- `while read line; do ...; done < $1` — rounds = number of lines
- addline.sh: `num=1`, `echo "$num.$line"`, increment num
- countwords.sh: `` words=`echo "$line" | wc -w` ``, `echo "$num $words"`
- Assignment: odd lines / even lines into separate files
