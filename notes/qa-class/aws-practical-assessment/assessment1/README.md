# Practice Screenshots — AWS Assignment 1

## Question
AWS Practical Assignment 1 – VPC + EC2 + Load Balancer
1. Create one VPC with 2 public and 2 private subnets.
2. Launch 2 EC2 instances in different AZs.
3. Install Apache on both instances.
4. Create an Application Load Balancer.
5. Configure target groups and health checks.
6. Access the application using ALB DNS.
7. Stop one EC2 and verify traffic distribution.

## Screenshots in this folder
- `assignment1-00-architecture.png` — architecture diagram
- `assignment1-01-vpc.png` — VPC details and resource map
- `assignment1-02-subnets.png` — 2 public + 2 private subnets
- `assignment1-03-ec2.png` — both EC2 Running in different AZs
- `assignment1-04-target-healthy.png` — target group both Healthy
- `assignment1-05-browser-instance2.png` — browser through ALB DNS
- `assignment1-06-target-stopped.png` — HA test, one server stopped
- `assignment1-07-alb.png` — ALB Active details
- `assignment1-08-ec2-sg.png` — EC2 security group rules
- `assignment1-09-alb-sg.png` — ALB security group rules
- `assignment1-10-terminal-server1.png` — Apache terminal proof Server 1
- `assignment1-11-terminal-server2.png` — Apache terminal proof Server 2
- `commands-used.md` — exact commands used

Account ID, home IP and public IPs are blacked out in these screenshots
because this repository is public.
