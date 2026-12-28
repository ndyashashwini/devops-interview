# AWS Assessment — Assignment 1–9 learning points

## 1. Assignment 1 — VPC with public and private subnets in 2 AZs
- One-line: Create assignment1-vpc 172.16.0.0/16, 2 AZs, 2 public + 2 private subnets, NAT None.
- Interview Q: How did you design the VPC for high availability?
- Answer: I created one VPC with CIDR 172.16.0.0/16 across two Availability Zones. Each AZ has one public subnet for web servers and one private subnet. NAT gateway was None because this practical does not need private internet access and NAT charges hourly.
- Example: assignment1-vpc, ap-southeast-2a and 2b, DNS hostnames enabled.
- Follow-up: Public subnet has route 0.0.0.0/0 to Internet Gateway; private subnet does not.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 1

## 2. Assignment 1 — Two EC2 web servers with user data Apache
- One-line: web-server-1 and web-server-2, Red Hat, t3.micro, different AZ public subnets, Apache by user data.
- Interview Q: How did you install Apache on both servers automatically?
- Answer: I used EC2 user data script at first boot. It runs dnf install httpd, enables the service, and writes hostname into index.html, so load balancing is visible in browser.
- Example: dnf install -y httpd; systemctl enable --now httpd
- Follow-up: Auto-assign public IP Enable, web-sg SSH My IP only, HTTP 80 for ALB.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 1

## 3. Assignment 1 — ALB target group health checks
- One-line: assignment1-tg both servers Healthy, ALB DNS distributes, stopped server becomes Unhealthy.
- Interview Q: What happens when one EC2 behind ALB stops?
- Answer: Target group health check marks stopped instance Unhealthy and ALB sends all traffic only to Healthy instance. Application stays available, this proves high availability.
- Example: assignment1-alb listener HTTP 80 forwards to assignment1-tg.
- Follow-up: ALB charges hourly, delete after screenshots same day.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 1

## 4. Assignment 2 — VPC Peering connection
- One-line: VPC-A 172.16.0.0/16 peer VPC-B 172.17.0.0/16, accept request, status Active.
- Interview Q: What is VPC Peering?
- Answer: VPC Peering is private connection between two VPCs using private IPs, no internet. CIDRs must not overlap. Peering is not transitive, A to B and B to C does not give A to C.
- Example: vpc-a-to-b peering Active.
- Follow-up: Same account/region still need accept request.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 2

## 5. Assignment 2 — Peering routes both sides
- One-line: Route tables both VPCs add other CIDR via pcx, otherwise peering does nothing.
- Interview Q: Peering is Active but ping fails, what do you check?
- Answer: I check three things: peering Active, routes in both route tables, and ICMP allowed in both security groups. One of these three is always the reason.
- Example: 172.17.0.0/16 to pcx in VPC-A, 172.16.0.0/16 to pcx in VPC-B.
- Follow-up: Test ping private IP both ways.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 2

## 6. Assignment 2 — Security group ICMP for ping test
- One-line: All ICMP IPv4 from other VPC CIDR in both security groups.
- Interview Q: Why ping private IP, not public IP?
- Answer: Private IP ping proves traffic goes inside peering connection privately. Public IP would go through internet and not prove peering.
- Example: ping -c 4 172.17.x.x from web-server-1.
- Follow-up: SSH still My IP only.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 2

## 7. Assignment 3 — Transit Gateway central hub
- One-line: assignment-tgw connects VPC-A, B, C 172.18.0.0/16 with attachments.
- Interview Q: Peering vs Transit Gateway?
- Answer: Peering is one-to-one and not transitive, many VPCs need many peerings. Transit Gateway is central hub, each VPC attaches once and all can communicate, easy to scale.
- Example: attach-vpc-a, attach-vpc-b, attach-vpc-c Available.
- Follow-up: TGW charges hourly per gateway and attachment, delete after screenshots.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 3

## 8. Assignment 3 — Association and propagation
- One-line: Association selects TGW route table, propagation auto adds VPC CIDR routes.
- Interview Q: What is association and propagation in TGW?
- Answer: Association means attachment uses which TGW route table. Propagation means VPC CIDR automatically added as route in that table, so all VPCs learn each other.
- Example: Routes tab shows 172.16, 172.17, 172.18 /16 to attachments.
- Follow-up: Default association and propagation enabled in practical.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 3

## 9. Assignment 3 — Remove peering routes before TGW routes
- One-line: Same destination cannot have two routes, delete pcx routes first, add tgw routes all VPCs.
- Interview Q: Why B to C ping is important proof?
- Answer: B and C were never peered, still they communicate through Transit Gateway hub. That proves transitive routing which peering cannot do.
- Example: VPC-A routes 172.17 and 172.18 to tgw.
- Follow-up: Ping all six directions private IPs.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 3

## 10. Assignment 4 — Lambda EC2 inventory report to S3
- One-line: ec2-inventory-report Python boto3 describe_instances, CSV timestamp, upload S3.
- Interview Q: How does Lambda create EC2 inventory report?
- Answer: Lambda uses boto3 paginator describe_instances with running, stopped, terminated filter. It writes instance ID, name, type, state, AZ, private and public IP into CSV in /tmp and uploads to S3 bucket from environment variable.
- Example: BUCKET_NAME env, lambda-reports-role, timeout 1 minute.
- Follow-up: Terminated instance shows only about 1 hour.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 4

## 11. Assignment 5 — Unattached EBS volume report
- One-line: describe_volumes status available means unattached, CSV to S3.
- Interview Q: Why report unattached EBS volumes?
- Answer: Unattached volumes still cost money but nobody uses them. Report finds status available volumes with size, type, AZ, creation date so team can delete or snapshot and save cost.
- Example: unattached-ebs-report, test volume 8 GB gp3 not attached.
- Follow-up: Delete test volume after assignment.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 5

## 12. Assignment 6 — Security group audit Lambda
- One-line: describe_security_groups, find 0.0.0.0/0 rules, flag SSH 22 and RDP 3389 risk.
- Interview Q: What did your security group audit find?
- Answer: Audit lists every rule open to internet. HTTP 80 open is expected for public website, but SSH and RDP open to 0.0.0.0/0 is dangerous. My SSH was My IP only, so no SSH finding, that is secure result.
- Example: security-group-audit CSV with Group ID, port, CIDR, risk.
- Follow-up: Protocol -1 means all traffic, includes 22 and 3389.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 6

## 13. Assignments 4-6 — Lambda IAM role and S3 common setup
- One-line: One bucket, lambda-reports-role EC2ReadOnly + S3 access, Python 3.12.
- Interview Q: What permissions does Lambda need?
- Answer: Execution role gives Lambda permissions, no keys in code. AmazonEC2ReadOnlyAccess to list EC2, volumes, security groups, and S3 access to upload CSV. In real job give PutObject only on one bucket, least privilege.
- Example: Block all public access ON for reports bucket.
- Follow-up: Environment variable BUCKET_NAME, no hardcode.
- Must know: Yes · Asked: 0 · 📍 AWS Assignments 4-6

## 14. Assignment 7 — IAM group and user
- One-line: DevOpsGroup with EC2ReadOnly, user yashashwini-devops added to group.
- Interview Q: Why IAM group instead of policy on each user?
- Answer: Group gives same permissions to all users in it, easy to manage. Change policy once in group, all users get update. User inherits permissions from group.
- Example: DevOpsGroup AmazonEC2ReadOnlyAccess.
- Follow-up: Never screenshot password or keys.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 7

## 15. Assignment 7 — IAM role for EC2 no keys on server
- One-line: EC2-Assignment-Role S3ReadOnly + CloudWatchAgentServerPolicy attached to web-server-1.
- Interview Q: IAM user vs IAM role for EC2?
- Answer: Role gives temporary credentials to EC2 automatically, no access keys stored on server. Safer and auto-rotated. User is for person with long-term password or keys.
- Example: Modify IAM role on instance.
- Follow-up: CloudWatchAgentServerPolicy needed Assignment 9.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 7

## 16. Assignment 7 — CloudTrail audit API activity
- One-line: assignment-trail multi-region, Event history RunInstances StopInstances StartInstances.
- Interview Q: What is CloudTrail used for?
- Answer: CloudTrail records every AWS API call, who did what, when, from which IP and region. Used for auditing and security investigation. Events come in 5 to 15 minutes, not instant.
- Example: Launch, stop, start assignment7-ec2 then filter event name.
- Follow-up: Event history 90 days free, trail logs stored S3.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 7

## 17. Assignment 8 — CloudWatch CPU alarm SNS email
- One-line: CPUUtilization Average 5 min greater than 80, High-CPU-Alarm to SNS cpu-alerts.
- Interview Q: How does CloudWatch alarm notify you?
- Answer: Alarm watches metric, when threshold crosses it goes In alarm state and sends message to SNS topic. SNS sends email to confirmed subscribers.
- Example: Confirm subscription email first, otherwise no alert.
- Follow-up: Basic monitoring 5 minute, detailed 1 minute costs extra.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 8

## 18. Assignment 8 — Generate CPU load yes command
- One-line: One yes process per core 6-10 min, killall yes stop.
- Interview Q: How did you test CPU alarm?
- Answer: I ran yes to /dev/null in background for each CPU core using nproc, CPU went high, alarm triggered and email came. Then killall yes stopped load and alarm returned OK.
- Example: for i in seq 1 nproc; do yes > /dev/null & done
- Follow-up: Check top command.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 8

## 19. Assignment 9 — Disk metric not default, CloudWatch Agent
- One-line: EC2 does not report disk usage, agent collects disk used_percent to CWAgent namespace.
- Interview Q: Why CPU alarm no agent but disk alarm needs agent?
- Answer: CPU is hypervisor metric AWS sees from outside. Disk usage is inside operating system, AWS cannot see files, so CloudWatch Agent inside instance must report disk_used_percent.
- Example: CWAgent namespace, InstanceId device fstype path dimensions.
- Follow-up: Memory also needs agent, same reason.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 9

## 20. Assignment 9 — Install configure CloudWatch Agent Red Hat
- One-line: rpm install, JSON config disk used_percent root /, fetch-config start, status check.
- Interview Q: How did you configure CloudWatch Agent?
- Answer: Installed rpm package, created JSON config collecting disk used_percent for root path every 60 seconds with InstanceId dimension, started with amazon-cloudwatch-agent-ctl fetch-config, verified status and metric graph.
- Example: df -h / check disk size before alarm test.
- Follow-up: IAM role needs CloudWatchAgentServerPolicy.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 9

## 21. Assignment 9 — Disk alarm test fallocate carefully
- One-line: High-Disk-Alarm greater than 80, fallocate bigfile cross 80 keep 500 MB free, delete after.
- Interview Q: How did you test disk alarm safely?
- Answer: Checked df -h, created fallocate file big enough to cross 80 percent but kept 500 MB free, never fill 100 percent. Alarm triggered, email came, deleted bigfile immediately.
- Example: fallocate -l 5G /tmp/bigfile; rm /tmp/bigfile
- Follow-up: Period 1 minute because agent reports every 60 seconds.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 9

## 22. All assignments — Region Sydney and cost safety
- One-line: ap-southeast-2 only, t3.micro free tier, no NAT, ALB and TGW hourly delete same day.
- Interview Q: How did you control AWS cost in practicals?
- Answer: One region only, free tier instance type, NAT gateway None, SSH My IP, and hourly resources ALB and Transit Gateway deleted same day after screenshots. Cleanup order and billing check next day.
- Example: Reuse VPC-A and web-server-1 across assignments saves time and money.
- Follow-up: Key pair assignment-key pem keep safe, cannot download again.
- Must know: Yes · Asked: 0 · 📍 AWS Assignments 1-9

## 23. All assignments — Cleanup order stops charges
- One-line: Delete ALB, target group, TGW attachments, peering, terminate EC2, volumes, VPCs, alarms, Lambda, trail, IAM.
- Interview Q: What is your cleanup checklist after practical?
- Answer: Delete hourly first, load balancer and Transit Gateway, then terminate instances, delete unattached volumes, VPCs, alarms, SNS, Lambda, CloudTrail bucket, IAM user group role. Next day check Billing to confirm nothing charging.
- Example: Screenshot checklist one folder per assignment before cleanup.
- Follow-up: Download CSV reports before deleting buckets.
- Must know: Yes · Asked: 0 · 📍 AWS Assignments 1-9
