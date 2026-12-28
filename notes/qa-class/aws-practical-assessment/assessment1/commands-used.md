# Assignment 1 — Commands used (keep for future)

## SSH from Mac Terminal (both servers, same key)

```bash
cd ~/Downloads/"Pairing keys"
ls
chmod 400 assignment-key.pem
ssh -i assignment-key.pem ec2-user@<SERVER_1_PUBLIC_IP>
```

```bash
ssh -i assignment-key.pem ec2-user@<SERVER_2_PUBLIC_IP>
```

Verify login inside server:

```bash
whoami
hostname
exit
```

## Apache install — run on BOTH servers

```bash
sudo dnf update -y
sudo dnf install httpd -y
sudo systemctl start httpd
sudo systemctl enable httpd
sudo systemctl status httpd
```

Expected: `Active: active (running)` and `enabled`.

## Different home page per server

Server 1 (`assesment-1Apache-Server-1`, private IP 10.0.8.248):

```bash
echo "<h1>Hello from EC2 Instance 1</h1>" | sudo tee /var/www/html/index.html
curl http://localhost
```

Server 2 (`assesment-1Apache-Server-2`, private IP 10.0.23.66):

```bash
echo "<h1>Hello from EC2 Instance 2</h1>" | sudo tee /var/www/html/index.html
curl http://localhost
```

## Console values used

- Region: Asia Pacific (Sydney) `ap-southeast-2`
- VPC: `Assignment-VPC-vpc`, CIDR `10.0.0.0/16`, DNS hostnames/resolution Enabled
- Subnets: public1 2a `10.0.0.0/20`, public2 2b `10.0.16.0/20`,
  private1 2a `10.0.128.0/20`, private2 2b `10.0.144.0/20`
- EC2: Amazon Linux 2023, `t3.micro`, key pair `assignment-key`
- EC2 SG `assesment-1Apache-SG`: SSH 22 My IP only, HTTP 80 from ALB SG only
- ALB SG `assignment-1-alb-sg`: HTTP 80 from `0.0.0.0/0`
- Target group `assignment-tg`: Instances, HTTP 80, health check `/`, code 200
- ALB `assignment-alb`: Application, Internet-facing, IPv4, public subnets
  in 2a + 2b, listener HTTP 80 → forward to `assignment-tg`
- Test: open ALB DNS in browser, refresh, page switches Instance 1 / 2
- HA test: Stop one server (not Terminate) → target shows Unused/stopped,
  browser keeps loading from the other server → Start it again → Healthy

## For every future practical — keep process pics + commands

During the practical itself, capture in this order:

1. Resource created page (name, ID, state, region/AZ visible)
2. Configuration page (the important settings chosen)
3. Terminal commands + output, if commands are used
4. Final working proof (browser page / Healthy / Active / email / report file)
5. Failure test proof, if the assignment has one (stop one, alarm, audit finding)
6. Cleanup proof after deleting hourly resources

Keep the exact commands used in a `commands-used.md` file with the screenshots,
so documentation can be made later without guessing. Redact account ID, home
IP and public IPs before putting screenshots in public notes/app.
