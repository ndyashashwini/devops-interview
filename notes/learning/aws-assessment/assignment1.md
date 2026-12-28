# AWS Practical Assignment 1 — VPC + EC2 + Load Balancer

## Assignment 1 question — VPC, EC2 and Load Balancer tasks
- One-line: Create VPC 2 public + 2 private subnets, 2 EC2 in different AZs, Apache both, ALB, target group health checks, access by ALB DNS, stop one EC2 and verify traffic.
- Interview Q: What was your AWS Practical Assignment 1?
- Answer: Assignment 1 was VPC plus EC2 plus Load Balancer. One, create one VPC with 2 public and 2 private subnets. Two, launch 2 EC2 instances in different AZs. Three, install Apache on both instances. Four, create an Application Load Balancer. Five, configure target groups and health checks. Six, access the application using ALB DNS. Seven, stop one EC2 and verify traffic distribution.
- Example: Assignment-VPC-vpc 10.0.0.0/16, Sydney ap-southeast-2a and 2b, assignment-alb, assignment-tg.
- Follow-up: Detailed documentation with screenshots is in Notes pill, simple speak version is in Revision pill.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 1

## 1. Create one VPC with 2 public and 2 private subnets
- One-line: Assignment-VPC-vpc 10.0.0.0/16, public 10.0.0.0/20 and 10.0.16.0/20, private 10.0.128.0/20 and 10.0.144.0/20.
- Interview Q: How did you design the VPC?
- Answer: I created Assignment-VPC-vpc with CIDR 10.0.0.0/16 in Sydney region across two AZs, ap-southeast-2a and 2b. Each AZ has one public subnet and one private subnet. Public subnets have route to Internet Gateway, private subnets have no direct internet route.
- Example: Public1 2a 10.0.0.0/20, Public2 2b 10.0.16.0/20, Private1 2a 10.0.128.0/20, Private2 2b 10.0.144.0/20.
- Follow-up: DNS hostnames and DNS resolution Enabled.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 1

## 2. Launch 2 EC2 instances in different AZs
- One-line: assesment-1Apache-Server-1 in 2a, Server-2 in 2b, Amazon Linux 2023, t3.micro, same key pair.
- Interview Q: Why two EC2 in different AZs?
- Answer: For high availability. If one AZ or one server fails, the other AZ server keeps the application running. Both servers are in public subnets of the same VPC with public IP for SSH.
- Example: Server-1 private IP 10.0.8.248 in 2a, Server-2 private IP 10.0.23.66 in 2b, key assignment-key.
- Follow-up: SSH username ec2-user for Amazon Linux, chmod 400 for key file.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 1

## 3. Install Apache on both instances
- One-line: dnf install httpd, systemctl start and enable, different Hello page per server, curl localhost test.
- Interview Q: Which commands did you use to install Apache?
- Answer: I connected by SSH and ran sudo dnf update -y, sudo dnf install httpd -y, sudo systemctl start httpd, sudo systemctl enable httpd, and sudo systemctl status httpd. Start means Apache runs now, enable means it auto-starts after reboot. Then I created different index.html page on each server and tested with curl http://localhost.
- Example: echo Hello from EC2 Instance 1 page on Server-1, Instance 2 page on Server-2, both in /var/www/html/index.html.
- Follow-up: Different page proves load balancing visibly in browser.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 1

## 4. Create an Application Load Balancer
- One-line: assignment-alb internet-facing IPv4, both public subnets, listener HTTP 80.
- Interview Q: How did you configure the ALB?
- Answer: I created assignment-alb, Application Load Balancer, internet-facing, IPv4, in my VPC public subnets of both AZs, with ALB security group allowing HTTP 80 from anywhere. Listener is HTTP port 80 and it forwards to the target group.
- Example: ALB DNS assignment-alb-319133312.ap-southeast-2.elb.amazonaws.com, state Active.
- Follow-up: ALB must be in public subnets because users come from internet.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 1

## 5. Configure target groups and health checks
- One-line: assignment-tg instances HTTP 80, health check path / success 200, both targets Healthy.
- Interview Q: What is target group and health check?
- Answer: Target group is the list of servers behind the load balancer. I registered both EC2 instances on port 80 in assignment-tg. Health check repeatedly requests the / page, HTTP 200 reply means Healthy. If a server stops, health check fails and ALB stops sending traffic to it.
- Example: First targets showed Initial, after 1 to 2 minutes both Healthy.
- Follow-up: EC2 security group HTTP 80 only from ALB security group, SSH only My IP.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 1

## 6. Access the application using ALB DNS
- One-line: Open ALB DNS in browser, refresh switches Hello Instance 1 and Instance 2.
- Interview Q: How did you verify load balancing?
- Answer: I opened the ALB DNS name in browser. Page showed Hello from EC2 Instance 1 or Instance 2, and on refresh it switched between both. That proves ALB is distributing requests between both healthy servers.
- Example: http://assignment-alb-319133312.ap-southeast-2.elb.amazonaws.com
- Follow-up: Switching may not happen on every refresh, ALB chooses a healthy target each request.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 1

## 7. Stop one EC2 and verify traffic distribution
- One-line: Stop one server, target Unused/stopped, website still loads from healthy server, start again Healthy.
- Interview Q: What happened when you stopped one EC2?
- Answer: I stopped one server using Stop, not Terminate, because Stop keeps the instance and disk. Its target showed Unused, target is in the stopped state, other server stayed Healthy, and ALB DNS page kept loading only from the healthy server. After starting it again, target became Healthy and refresh again switched between Instance 1 and 2. This proves high availability.
- Example: Stop test passed, restart test passed, no manual change needed.
- Follow-up: ALB and EC2 charge hourly, cleanup after sir checking.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 1
