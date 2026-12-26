# 🎨 Jenkins Security Day 8 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Jenkins Security Recording 10 revision summary](jenkins-day8-revision-summary.png)

## 🔐 Secure Jenkins
- Dev/test: login, check logs
- No job creation for them
- DevOps: full permission
- Give only required access

## ✅ Matrix Security
- Manage Jenkins, then Security
- Own database, allow sign up
- Add user, tick boxes
- Register user, then login

## ⚠️ Permission Care
- Authenticated = all logged in
- Anonymous full: never give
- Missing overall: access denied
- Read-only: no Manage/New Item

## 🏢 LDAP + Answer
- LDAP: company usernames
- Matrix or LDAP method
- Full: DevOps only
- Read-only: developer/testing
