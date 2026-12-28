# AWS Practical Assignment 1 — VPC + EC2 + Load Balancer

## Question
1. Create one VPC with 2 public and 2 private subnets.
2. Launch 2 EC2 instances in different AZs.
3. Install Apache on both instances.
4. Create an Application Load Balancer.
5. Configure target groups and health checks.
6. Access the application using ALB DNS.
7. Stop one EC2 and verify traffic distribution.

**Region:** Asia Pacific (Sydney) `ap-southeast-2` · **AZs:** `ap-southeast-2a`, `ap-southeast-2b`

## Architecture

![Assignment 1 architecture](assignment1-00-architecture.png)

1. User request comes through Internet Gateway.
2. ALB listener HTTP:80 receives it.
3. and 4. Target group sends request to a Healthy EC2 Apache server in AZ 2a or 2b.

Traffic flow: User → ALB DNS → Listener HTTP:80 → Target Group → Healthy EC2 → Apache page.

**Why two AZs?** An Availability Zone is a separate data-centre location inside one region. If one AZ or server fails, the other AZ server continues serving. This is high availability.

## Resources created

| Resource | My value |
|---|---|
| VPC | Assignment-VPC-vpc, CIDR 10.0.0.0/16, DNS hostnames/resolution Enabled |
| Public subnets | public1 2a 10.0.0.0/20 · public2 2b 10.0.16.0/20 |
| Private subnets | private1 2a 10.0.128.0/20 · private2 2b 10.0.144.0/20 |
| Internet Gateway | Assignment-VPC-igw |
| EC2 Server 1 | assesment-1Apache-Server-1, AZ 2a, private IP 10.0.8.248 |
| EC2 Server 2 | assesment-1Apache-Server-2, AZ 2b, private IP 10.0.23.66 |
| OS / type | Amazon Linux 2023, t3.micro, key pair assignment-key |
| EC2 security group | assesment-1Apache-SG |
| ALB security group | assignment-1-alb-sg |
| Target group | assignment-tg, HTTP 80, health check `/`, success 200 |
| Load balancer | assignment-alb, Application, Internet-facing, IPv4 |
| Listener | HTTP 80 → forward to assignment-tg |
| ALB DNS | assignment-alb-319133312.ap-southeast-2.elb.amazonaws.com |

## Step 1 — Create the VPC

I created Assignment-VPC-vpc with CIDR 10.0.0.0/16 in Sydney across two AZs. Each AZ has one public and one private subnet. Public subnets have a route to the Internet Gateway through the public route table. Private subnets have private route tables and no direct internet route. ALB and web servers are in public subnets because this is a public website practical; private subnets are for internal resources like a database in a real project.

![VPC details and resource map](assignment1-01-vpc.png)

![Subnets list](assignment1-02-subnets.png)

## Step 2 — Launch two EC2 instances

Server-1 in ap-southeast-2a and Server-2 in ap-southeast-2b, Amazon Linux 2023, t3.micro, same key pair, public subnets, public IP for SSH. Status checks 3/3 passed for both.

![Both EC2 Running](assignment1-03-ec2.png)

## Step 3 — SSH from Mac Terminal

```bash
cd ~/Downloads/"Pairing keys"
ls
chmod 400 assignment-key.pem
ssh -i assignment-key.pem ec2-user@<INSTANCE_1_PUBLIC_IP>
ssh -i assignment-key.pem ec2-user@<INSTANCE_2_PUBLIC_IP>
```

`chmod 400` = only owner can read the key. SSH rejects a key others can read. Amazon Linux username is `ec2-user`. Verify with `whoami` and `hostname`.

## Step 4 — Install Apache on both servers

```bash
sudo dnf update -y
sudo dnf install httpd -y
sudo systemctl start httpd
sudo systemctl enable httpd
sudo systemctl status httpd
```

Start = Apache runs now. Enable = auto-start after reboot. Status shows `active (running)`.

Server 1 page:

```bash
echo "<h1>Hello from EC2 Instance 1</h1>" | sudo tee /var/www/html/index.html
curl http://localhost
```

Server 2 page:

```bash
echo "<h1>Hello from EC2 Instance 2</h1>" | sudo tee /var/www/html/index.html
curl http://localhost
```

![Terminal Apache Server 1](assignment1-10-terminal-server1.png)

![Terminal Apache Server 2](assignment1-11-terminal-server2.png)

## Step 5 — Security groups

| Security group | Port | Source | Why |
|---|---|---|---|
| assignment-1-alb-sg (ALB) | HTTP 80 | 0.0.0.0/0 | Public users reach website through ALB |
| assesment-1Apache-SG (EC2) | SSH 22 | My IP only | Only I can log in |
| assesment-1Apache-SG (EC2) | HTTP 80 | ALB security group | Only ALB sends web traffic to Apache |

EC2 HTTP source is the ALB security group — security group referencing. Safer than 0.0.0.0/0 on servers, users cannot bypass the ALB.

![ALB security group](assignment1-09-alb-sg.png)

![EC2 security group](assignment1-08-ec2-sg.png)

## Step 6 — Target group and health checks

assignment-tg: Instances, HTTP 80, health check HTTP path `/`, traffic port, success 200. Registered both EC2 on port 80 with Include as pending below. First Initial, after 1–2 minutes both Healthy.

![Target group both Healthy](assignment1-04-target-healthy.png)

## Step 7 — Application Load Balancer

assignment-alb: Application, Internet-facing, IPv4, VPC public subnets in 2a + 2b, ALB security group, listener HTTP 80 → assignment-tg. State Active. ALB in public subnets because users come from internet.

![ALB details Active](assignment1-07-alb.png)

## Step 8 — Access using ALB DNS

```text
http://assignment-alb-319133312.ap-southeast-2.elb.amazonaws.com
```

Refresh switches Hello Instance 1 / Instance 2. That proves load distribution. Switching may not happen every refresh.

![Browser Instance 2](assignment1-05-browser-instance2.png)

## Step 9 — Stop one EC2, verify traffic

Stop one server (Stop, not Terminate — Stop keeps instance and disk). Stopped target showed Unused, target is in the stopped state. Other server Healthy, ALB page kept loading only from healthy server. Start again → Healthy → refresh switches 1/2 again. High availability proved.

![HA test one stopped](assignment1-06-target-stopped.png)

## Result

- Normal: ALB distributes between both servers.
- One stopped: traffic only to Healthy server, no downtime.
- Started again: Healthy, receives traffic automatically.

## Cleanup

ALB + EC2 charge hourly. After sir checking: delete ALB → target group → terminate EC2 → security groups → VPC. Class VPC untouched.
