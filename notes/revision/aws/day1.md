# 🎨 AWS Day 1 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![AWS Day 1 revision summary](aws-day1-revision-summary.png)

## ☁️ Cloud
- On-prem: own server room, 2–3 months setup
- Cloud: server in maximum 5 minutes, provider maintains
- EC2 instance = server in AWS; Launch instance
- AWS/Azure/Google providers; 250–300+ AWS services

## 🧩 Service, Resource, Region
- EC2 service → instance resource; S3 → bucket; RDS → database
- Region near customers = less latency
- India regions: Mumbai, Hyderabad
- Company: primary + secondary region only

## 👥 IAM
- Root user = complete admin, super user
- IAM user onboarded by root onto one account
- Group permission → users inherit; console or CLI access
- `aws configure` + `aws ec2 describe-instances`

## 📜 Policies
- AWS managed: predefined, JSON, cannot delete
- Customer managed: we create, select actions
- Identity-based / resource-based / inline policy
- Only EC2 permission → S3 bucket denied
