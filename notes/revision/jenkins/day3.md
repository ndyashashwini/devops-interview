# 🎨 CI/CD and Jenkins Day 3 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![CI/CD and Jenkins Recording 6 revision summary](jenkins-day3-revision-summary.png)

## 🔁 Why Automate
- Pull compile deploy repeats
- Script build.sh or Jenkins tool
- Pre-build: updated source ready
- Build: compile, generate binary
- Post-build: deploy, BVT, email

## ⚙️ CI and CD
- CI: integrate changes continuously
- No manual intervention in CI
- Delivery: change to test env
- Deployment: tested to production
- Quick feedback to developer

## 🛠️ Install Jenkins
- Java first, Jenkins LTS version
- Start service, IP colon 8080
- Security group inbound fix
- Unlock initial admin password
- Suggested plugins, dashboard

## ▶️ First Jenkins Job
- Freestyle job, C project
- Source code: Git URL, main
- Execute shell, cd + make
- Workspace auto created by Jenkins
- Build Now, green success, log
