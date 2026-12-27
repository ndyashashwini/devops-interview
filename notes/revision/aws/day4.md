# 🎨 AWS Day 4 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![AWS Day 4 revision summary](aws-day4-revision-summary.png)

## 🔗 NAT, Peering, Transit
- NAT in public subnet, added to private route table
- Private stays private; outbound only through NAT
- Peering CIDR must not overlap; no transitive A-B-C
- Many VPCs mesh problem → transit gateway hub

## 🔒 VPC Endpoint
- EC2 to S3 via public internet = hacking risk
- Endpoint = private tunnel to S3/DynamoDB
- Interface + gateway endpoint types
- Data travels privately, not via internet

## 🖥️ EC2 Parts + Security
- AMI = OS + applications; instance type = CPU+RAM
- Key pair cannot re-download, keep secure
- Security group controls ports; inbound vs outbound
- SSH 22: public IP + key pair + port open, restrict source

## 💾 Storage + Purchasing
- EBS SSD faster; root volume must be SSD
- User data installs at launch; custom AMI golden image
- AMI for new instances only, not upgrade existing
- On-demand first, test stable, then savings/reserved
