# 🎨 Jenkins Day 9 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Jenkins Recording 11 revision summary](jenkins-day9-revision-summary.png)

## ☕ Maven + pom.xml
- Deps defined in pom.xml
- Maven downloads them
- compile test package
- clean removes target

## 🔗 Individual Jobs
- Git job clones project
- Build: Maven compile
- Test: Maven test
- Post-build triggers next

## 👀 Pipeline View
- 50 jobs: sequence unclear
- Build Pipeline plugin
- Initial job = Git job
- View per microservice

## 📝 Pipeline as Code
- UI redo is time-taking
- Jenkinsfile in Git / SCM
- Declarative is easier
- pipeline agent stages steps
