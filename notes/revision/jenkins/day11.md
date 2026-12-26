# 🎨 Jenkins Day 11 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Jenkins Recording 13 revision summary](jenkins-day11-revision-summary.png)

## 🐤 Canary vs Blue-Green
- Canary: 1 server, 10% load
- Check logs, then rest servers
- Blue-green: 2 identical envs
- Switch traffic, easy rollback

## 🔄 Complete Flow
- PR merge triggers Jenkins
- Build: compile, Artifactory
- Deploy QA + BVT / sanity
- Test: Selenium, give feedback

## 🔐 Access + Fork
- Private repo: fork, raise PR
- Company email account only
- Devs: no backend QA / prod
- Prod: only senior members

## 📦 Deploy Same Build
- JFrog: reuse, do not rebuild
- Testers certify good build
- Env + build version params
- Checkboxes: many servers
