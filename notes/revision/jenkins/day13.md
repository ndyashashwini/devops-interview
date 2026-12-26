# 🎨 Jenkins Day 13B — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Jenkins Recording 14B revision summary](jenkins-day13-revision-summary.png)

## 🐳 Prepare Docker
- Remote API needed first
- docker.service: TCP 4243
- daemon-reload, restart docker
- curl localhost:4243/version

## ☁️ Configure Jenkins
- Install Docker plugin
- Cloud: Docker, host URI
- Test connection = version
- Template: label + image

## ▶️ Run on Container
- Image needs Java + Maven
- SSH credentials selected
- Restrict job to label
- Container up, job, cleanup

## ⚠️ Class Problems + Docker
- Credentials missing = offline
- Java 1.8 vs 11 = offline
- Own registry image is best
- Container: dynamic resources
