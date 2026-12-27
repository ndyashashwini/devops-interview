# 🎨 Docker Day 5 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Docker Day 5 revision summary](docker-day5-revision-summary.png)

## 🔁 Flow
- Push to GitHub → Jenkins triggers → compile → `build.war`
- `FROM tomcat` + `COPY build.war /webapps` → new image
- Every push new version 1.1, 1.2, 1.3; access on port 8080
- No Tomcat install on server; image carries Tomcat

## 📦 ECR
- Create ECR repository first; pipeline pushes automatically
- Image URI = repository URI + image name + tag
- Verify in ECR: tag, size, push details

## 🔐 IAM
- Root = owner, rare; IAM user = human; IAM role = software
- Role with ECR full access → attach to Jenkins EC2
- Actions → Security → Modify IAM role → Update

## 🎼 Pipeline
- Stages: AWS CLI, credentials, clone, build, ECR login, image, push
- Dockerfile stored with code; values in environment section
- Placeholders in notes only, never real credentials
