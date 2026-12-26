# 🎨 Jenkins Job Triggers, Master–Slave and Webhook Day 4 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Jenkins Recording 7 revision summary](jenkins-day4-revision-summary.png)

## ⏰ Build Triggers
- Periodically: time only, cron fields
- Poll SCM: commit in period only
- Build after other project job
- Manual Build Now anytime also

## 🧩 Configure + Post-build
- SCM checkout to workspace
- Step fails: next step stops
- Post: email, sanity, deploy
- Delete workspace before or after

## 🖥️ Master - Slave
- Master: Jenkins installed
- Slave: no Jenkins, Java needed
- Executors = parallel jobs
- Restrict job to slave name

## 🔔 GitHub Webhook
- Repo Settings > Webhooks > Add
- Payload URL: master Jenkins URL
- Enable GitHub hook in job
- Commit triggers build at once
