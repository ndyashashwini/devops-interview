# 🎨 AWS Day 2 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

Source: your handwritten notes pictures — no recording for Day 2, sir forgot to record.

![AWS Day 2 revision summary](aws-day2-revision-summary.png)

## 🔑 IAM Role
- Services independent, permission denied by default
- EC2 to S3 needs role created and attached
- IAM → Roles → Create role → use case EC2
- S3 storage only, no computation capability

## ⏳ Temporary + Switching
- `aws sts assume-role` with role name and duration
- Temp credential: access key, secret key, session token
- Person2 assumed as admin, expires after duration
- Switch Account 1 to Account 2; trust relationship

## 📊 CloudWatch — Monitoring
- CPU + disk utilization metrics, auto from start to stop
- Alarm on metric → Lambda script action
- Logs integrated; CPU above 90% = system slow
- Manual script+cron for each metric is problem

## 🕵️ CloudTrail — Auditing
- Who did what, what changed
- Event History default 90 days; own trail for longer
- Management events: bucket create/permission/delete
- Data events: data inside bucket; Insights, Network also
