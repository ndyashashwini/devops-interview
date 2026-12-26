# 🎨 GitHub Fork, PR and Complete CI/CD Day 5 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![GitHub CI/CD Recording 9 revision summary](git-day5-revision-summary.png)

## 🍴 Fork Repository
- No direct push to central repo
- Fork = exact replica copy
- Push/pull only to own fork
- Clone fork, work, push back

## 🔀 Pull Request
- Raise PR to merge to central
- Approver reviews, then merges
- Squash / rebase / normal merge
- Close = reject, reopen possible

## 📦 Artifactory + SonarQube
- Artifactory stores binaries only
- SonarQube checks source quality
- Quality gate = set of rules
- 65-70% quality is good

## 🚀 Complete CI/CD
- Fork, PR, merge triggers Jenkins
- Build: compile, binary, Sonar
- Deploy QA, run BVT check
- Test stage: testing team cases
