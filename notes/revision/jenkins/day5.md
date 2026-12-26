# 🎨 Jenkins Labels, Backup and Plugins Day 5 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Jenkins Recording 8 revision summary](jenkins-day5-revision-summary.png)

## 🏷️ Label = Available Slave
- Same label1 on slave 1, 2, 3
- Job restrict field: give label
- Down slave skipped, no waiting
- One slave name = waits for it

## 🔗 Three-Job Assignment
- Build: commit triggers, compile
- Deploy: war to Tomcat, BVT
- Testing job after deploy success
- One fails, next not triggered

## 💾 Backup and Restore
- Backup /var/lib/jenkins folder
- Ignore workspace source code
- Store in separate GitHub repo
- New server: install, copy, restart

## 🧩 Plugins
- Plugin plugs other tool to Jenkins
- Manage Jenkins > Plugins tabs
- Advanced: choose file, deploy
- CVS then shows in SCM section
