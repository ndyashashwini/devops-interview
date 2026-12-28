## What I did — simple
1. **VPC** Assignment-VPC-vpc 10.0.0.0/16 · 2 AZs · each AZ 1 public + 1 private subnet
2. **2 EC2** Server-1 AZ 2a, Server-2 AZ 2b · Amazon Linux 2023 · t3.micro
3. **Apache both** · different page Instance 1 / Instance 2
4. **Security groups** · ALB HTTP 80 anywhere · EC2 SSH My IP, HTTP only from ALB SG
5. **Target group** assignment-tg health check `/` · **ALB** assignment-alb listener HTTP 80
6. **Test** · ALB DNS refresh switches 1/2 · stop one, site still works · start, both Healthy

## 🎤 1-minute speak
“Sir, I created a VPC with public and private subnets in two AZs, launched two EC2 web servers one in each AZ, installed Apache with different pages, created target group with health checks and an Application Load Balancer in public subnets. Refreshing ALB DNS switches Instance 1 and 2. Stopping one server, traffic went only to the healthy server, application stayed available. That is high availability.”

## Proof
![Both EC2 Running](screenshots/assignment1-03-ec2.png)

![Target group Healthy](screenshots/assignment1-04-target-healthy.png)

![Browser Instance 2](screenshots/assignment1-05-browser-instance2.png)

![One stopped HA test](screenshots/assignment1-06-target-stopped.png)

## Commands
```bash
chmod 400 assignment-key.pem
ssh -i assignment-key.pem ec2-user@<PUBLIC_IP>
sudo dnf update -y
sudo dnf install httpd -y
sudo systemctl start httpd
sudo systemctl enable httpd
sudo systemctl status httpd
echo "<h1>Hello from EC2 Instance 1</h1>" | sudo tee /var/www/html/index.html
curl http://localhost
```

## If sir asks
- **Why 2 AZs?** High availability, one fails other continues
- **Public vs private?** Public = IGW route, private = no direct internet
- **Health check?** ALB checks `/`, 200 = Healthy, fail = no traffic
- **EC2 HTTP only ALB SG?** No bypassing ALB, SSH My IP only
- **Stop vs Terminate?** Stop keeps disk, Terminate deletes
- **start vs enable?** Now vs auto-start on reboot
