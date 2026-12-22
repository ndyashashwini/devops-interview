# AWS Q/A Questions — Trainer Asked

Topic: AWS · Class day: Q/A questions
Source: Old Q/A handwritten notes pics in Google Drive folder 'old Q/A' (IMG_8881-IMG_8892). Asked count = times topic/question appears in pics.

## 1. AWS cloud provider — IaaS PaaS SaaS pay as you go
- One-line: AWS is cloud provider giving IaaS, PaaS, SaaS services on pay-as-you-go model.
- Interview Q: What is AWS? What are IaaS, PaaS, SaaS?
- Speak answer: AWS is Amazon cloud provider. IaaS gives infrastructure like EC2, PaaS gives platform to deploy app, SaaS is ready software. We pay as we use, no need to buy servers.
- Used for: Cloud basics for interview.
- Variations: EC2 IaaS example, Elastic Beanstalk PaaS, Gmail SaaS.
- Example (Q/A): Example from old notes: AWS is a cloud provider which provides IaaS, PaaS, SaaS, pay as for use.
- Follow-up: Benefit of cloud? Scalable, no upfront hardware cost.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8882

## 2. Find instance in same network — VPC subnet private IP
- One-line: Instances in same VPC/subnet talk using private IP, check VPC, subnet, security group.
- Interview Q: How to find instance is in same network?
- Speak answer: In AWS console check both instances VPC ID and subnet. Same VPC means same network, they communicate with private IP. Security group must allow port. Different VPC needs VPC peering or public IP.
- Used for: EC2 networking troubleshooting.
- Variations: ping private IP from other instance to test.
- Example (Q/A): Example from old notes pic: How to find instance in same network?
- Follow-up: Same VPC different subnet? Still same network, route table decides.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8886

## 3. Load balancer
- One-line: Load balancer distributes traffic across multiple servers for availability.
- Interview Q: What is load balancer?
- Speak answer: Load balancer sits in front of servers and distributes incoming traffic across healthy instances. If one server down, traffic goes to others, so application stays available. AWS ALB works at HTTP layer.
- Used for: High availability and scaling.
- Variations: ALB application layer, NLB network layer.
- Example (Q/A): Example from old notes pic: load balancer listed with webhook/pipeline job.
- Follow-up: Health check why? To send traffic only to healthy servers.
- Must know: Yes · Asked: 1 · 📷 Old Q/A pics IMG_8889
