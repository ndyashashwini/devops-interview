# 🎨 Shell Script Day 6 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Shell Script Day 6 revision summary](shell-day6-revision-summary.png)

## 🔢 Sorting Trick
- sort one value per line: `tr ' ' '\n'` space to newline, then sort
- Second biggest/last: `tail -n 2 | head -n 1`
- Script use `$*`: `echo $* | tr ' ' '\n' | sort`
- Back one line: `xargs`, or `tr '\n' ' '`

## 🧮 Calculator Menu
- `echo -e` menu with `\n`, `read opt`, `case $opt in ... esac`
- Add `sum=0` for loop; Multiply `mul=1`, `` expr $mul \* $i ``
- Subtract/Divide read num1 num2, bigger with smaller; division integer quotient
- 5) exit 0 success; `*)` invalid option exit 1, write separate 5) block
- Menu interactive read keyboard, not argument $1

## 📞 Calling Scripts
- Call other script complete path in case block, logic separate small scripts
- PATH added call name only `addnum.sh`; `export PATH=$PATH:/home/ec2-user/shellscript`
- Case pattern word `'list'`, expression `` `expr 2 + 11` `` = 13, OR groups
- grep inside content, find file information size/date/permission/location

## 🗂️ File Menu Scripts
- menu.sh 1 Search 2 Check 3 Find 4 Link 5 Edit 6 Exit, case calls sub-scripts
- searchword `grep -R -l "$word" *`, `-w` whole word, check `$? -eq 0` found
- checkname `-f -d -L`; findfile `find /home/ec2-user -iname "$file"`, `[ -s log ]` non-empty
- createlink `[ ! -f $file ]` exit, `[ -L $link ]` exists, `ln -s`, check `$?`
- editfile `[ -f $file ]` then `vim $file`; operators `-e -f -d -L -r -w -x -s`
- Assignment menu again and again till exit, while loop solution homework
