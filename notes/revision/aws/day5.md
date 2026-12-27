# 🎨 AWS Day 5 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![AWS Day 5 revision summary](aws-day5-revision-summary.png)

## ⚖️ Load Balancer
- Request first hits load balancer, then backend
- Path routing, equal/percentage, health check 200
- ALB HTTP/HTTPS, NLB TCP/UDP, Classic old
- Gateway type also; ingress for containers later

## 📈 Auto Scaling
- Horizontal: add instance, attach to load balancer
- Vertical: bigger same instance, manual
- Launch template = recipe book for new instance
- Minimum / desired / maximum; HPA is pod level

## 🌐 Route 53
- DNS: domain name instead of IP; hosted zone
- A record domain→IP; CNAME domain→domain (LB)
- Elastic IP static; Route 53 gives info to browser
- TTL cache; simple/failover/geolocation policies

## 🗄️ Data + Services
- Structured RDS; unstructured DynamoDB/DocumentDB
- RDS engines list; DevOps hands over connection
- ECR images, EKS Kubernetes, ECS containers
- Lambda serverless pay execution; S3 buckets store
