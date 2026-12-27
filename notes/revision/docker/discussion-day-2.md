# 🎨 Docker Discussion Day 2 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Discussion Day 2 revision summary](docker-discussion-day2-revision-summary.png)

## 🔁 Same / Different
- Same as Day 1, Day 5, Extra: run, image, Dockerfile, CI/CD
- Different: commit snapshot, manual vs Dockerfile, ubuntu_5/7

## ▶️ Run Basics
- `docker pull ubuntu` (latest default), `docker images`
- `-it` inside terminal, `-d` background; options before image
- `-p` only for app port; plain Ubuntu needs no `-p`

## 📸 Commit
- Change container → `docker commit <container> ubuntu_2`
- New read-only image; move image, not running container
- Unsaved change lost if container stops before snapshot

## 🔁 CI/CD + COPY
- Old: war to QA, Tomcat per OS. Docker: war in Tomcat image
- QA pull + `docker run -p 8080:8080`, zero Tomcat setup
- COPY copies existing host file; base image must give runtime
