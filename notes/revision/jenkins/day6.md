# 🎨 Jenkins Plugins Day 6 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Jenkins Recording 9 revision summary](jenkins-day6-revision-summary.png)

## 🎛️ Parameterized Plugin
- Pass input values to Jenkins job
- Build Now asks input at runtime
- Script variables, example 5 and 8
- Install plugin + configure it

## 🔗 Upstream / Downstream
- Job 1 triggers job 2, job 3
- Also passes output/parameters
- Only trigger: build-after option
- Trigger + values: this plugin

## 🛡️ Gearman High Availability
- Master down = whole Jenkins down
- Give second server details
- Second server acts as master
- Teams get build and feedback

## 🧩 Plugin Basics
- Integrate any tool: use plugin
- Thousands of plugins available
- Plugin file extension: .hpi
- Own plugin also can write
