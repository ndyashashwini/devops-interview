# 🧪 AWS Assignment 1–9 — Revision summary

> ⚠️ One region **Sydney ap-southeast-2** · t3.micro · NAT **None** · SSH **My IP** · ALB + TGW charge hourly, delete same day.

## 🌐 Networking
- **1 VPC + ALB:** 172.16.0.0/16, 2 AZ, public+private · 2 EC2 Apache user-data · target group Healthy · stop one → Unhealthy, site still loads ✅
- **2 Peering:** A 172.16 ↔ B 172.17 · accept Active · **routes both sides** + ICMP both SG · ping **private IP**
- **3 Transit Gateway:** hub A+B+C 172.18 · attachments · association = route table, propagation = auto CIDR routes · B↔C proof · delete pcx routes first

## 🐍 Lambda reports → CSV in S3
- Common: 1 bucket (block public) + `lambda-reports-role` + `BUCKET_NAME` env + Python 3.12 + timeout 1 min
- **4** EC2 inventory: `describe_instances` running/stopped/terminated (terminated shows ~1 hr)
- **5** Unattached EBS: status **available** = costing money, delete/snapshot
- **6** SG audit: 0.0.0.0/0 rules · HTTP 80 ok · **SSH 22 / RDP 3389 open = danger** · My IP = no finding ✅

## 🔐 IAM + CloudTrail
- **7** Group `DevOpsGroup` → user inherits · **Role on EC2 = temporary credentials, no keys on server** · CloudTrail = who/what/when/IP, events 5–15 min · Run/Stop/StartInstances

## 📈 CloudWatch alarms → SNS email
- **8 CPU:** CPUUtilization avg 5 min **> 80** → In alarm → SNS `cpu-alerts` (confirm subscription first!) · test `yes > /dev/null` per core, stop `killall yes`
- **9 Disk:** **not default metric** → CloudWatch Agent inside EC2 → `CWAgent disk_used_percent` · test `fallocate` cross 80, keep 500 MB free, delete file

## 🧹 Cleanup order
ALB → target group → TGW attachments → TGW → peering → terminate EC2 → EBS volumes → VPCs → alarms/SNS → Lambda → CloudTrail+buckets → IAM → **Billing check next day**

## 🎤 One-line speak
ALB health checks keep app available · Peering private not transitive, TGW hub transitive · Lambda role no keys, reports to S3 · CloudTrail audit · CPU outside metric, disk inside agent.
