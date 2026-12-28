# AWS Practical Assignments 1–9 — Complete Guide

Prepared for Yashashwini, 28 Dec 2026. Follow one assignment at a time. Take the screenshot listed at the end of each assignment before moving to the next one.

## Before you start — read this first

1. **One region only.** If sir did not give a region, use **Asia Pacific (Sydney) ap-southeast-2** for everything — this free-plan project is assigned to Sydney and other regions are unavailable without upgrading the plan, which we will not do. Check the region name at the top-right of the AWS Console before every assignment. Resources in different regions cannot see each other.
2. **Instance type:** use **t3.micro** (or t2.micro if that is what your account shows as Free Tier eligible). Always check for the "Free tier eligible" label.
3. **No NAT Gateway.** When the VPC wizard asks, choose **NAT gateways: None**. A NAT Gateway charges money every hour. None of these 9 assignments needs one.
4. **Two things charge per hour even when idle: Application Load Balancer (Assignment 1) and Transit Gateway (Assignment 3).** Finish, take screenshots, then delete them the same day using the Cleanup section at the end.
5. **Reuse plan (saves time and money):** Assignment 1's VPC becomes VPC-A for Assignments 2 and 3. Its EC2 instances are reused for Assignments 7, 8 and 9. The three Lambda functions (4, 5, 6) share one S3 bucket and one IAM role.
6. **Key pair:** create one key pair named `assignment-key` when launching the first EC2, download the `.pem` file, and keep it safe. You cannot download it again. Never share it or screenshot it.
7. **SSH rule:** always choose **My IP** for port 22. Never open SSH to 0.0.0.0/0 just to make a screenshot — Assignment 6 is an audit that *finds* that mistake.

### Network plan (no overlapping CIDRs)

| VPC | CIDR | Used in |
|---|---|---|
| assignment1-vpc (VPC-A) | 172.16.0.0/16 | Assignments 1, 2, 3 |
| assignment-vpc-b | 172.17.0.0/16 | Assignments 2, 3 |
| assignment-vpc-c | 172.18.0.0/16 | Assignment 3 |

### Suggested order and honest time estimate

- **Batch A — Networking:** Assignment 1 (45–60 min), Assignment 2 (30 min), Assignment 3 (45 min)
- **Batch B — Lambda:** Assignments 4, 5, 6 together (about 45 min, code is ready to paste below)
- **Batch C — IAM and monitoring:** Assignment 7 (30 min), Assignment 8 (30 min including waiting), Assignment 9 (45 min)

Total is roughly **4.5 to 5.5 hours** including waiting for resources and taking screenshots. Do not try to finish all 9 in one night before a 7 AM class.

---

## Assignment 1 — VPC + EC2 + Load Balancer

### Step 1: Create the VPC

1. Console search → **VPC** → **Create VPC**.
2. Choose **VPC and more**.
3. Name tag: `assignment1-vpc`
4. IPv4 CIDR: `172.16.0.0/16`
5. Number of Availability Zones: **2**
6. Number of public subnets: **2**
7. Number of private subnets: **2**
8. NAT gateways: **None**
9. VPC endpoints: **None**
10. Keep **Enable DNS hostnames** and **Enable DNS resolution** checked.
11. **Create VPC.** Wait until all resources show as created.

This wizard automatically creates the Internet Gateway, route tables, and routes public subnets to the internet. Private subnets have no internet route — that is correct.

📸 Screenshot: VPC details showing CIDR 172.16.0.0/16, and the Subnets list showing 2 public + 2 private subnets in 2 different AZs.

### Step 2: Launch 2 EC2 instances in different AZs

Launch the first instance, then repeat for the second with the changes noted.

1. Console search → **EC2** → **Launch instance**.
2. Name: `web-server-1` (second instance: `web-server-2`)
3. AMI: **Red Hat Enterprise Linux 9**
4. Instance type: **t3.micro**
5. Key pair: **Create new key pair** → name `assignment-key` → `.pem` → Create. The file downloads. (Second instance: choose the same existing key pair.)
6. Network settings → Edit:
   - VPC: `assignment1-vpc`
   - Subnet: the **public** subnet in AZ **ap-southeast-2a** (second instance: public subnet in **ap-southeast-2b**)
   - Auto-assign public IP: **Enable**
7. Firewall (security groups): **Create security group**, name `web-sg`:
   - SSH, port 22, source **My IP**
   - HTTP, port 80, source **Anywhere (0.0.0.0/0)** — needed so the load balancer can reach Apache. (Best practice is to allow HTTP only from the load balancer's security group; for this class practical, Anywhere is simpler and Assignment 6 will correctly find this rule.)
   - Second instance: choose the existing `web-sg` instead of creating a new one.
8. Advanced details → **User data**: paste this. It installs Apache automatically at first boot and puts the server name on the page, so you can see traffic moving between the two servers.

```bash
#!/bin/bash
dnf update -y
dnf install -y httpd
systemctl enable --now httpd
echo "<h1>Hello from $(hostname)</h1>" > /var/www/html/index.html
```

9. **Launch instance.** Wait 2–3 minutes for Apache to install.
10. Repeat for `web-server-2` in the other AZ.

Quick check before the load balancer: open `http://<public-IP-of-web-server-1>` in your browser. You should see "Hello from ip-172-16-x-x". Do the same for web-server-2. If the page does not load after 3 minutes, wait one more minute and refresh.

📸 Screenshot: EC2 Instances list showing both instances Running, in different AZs.

### Step 3: Create the target group

1. EC2 console → left menu **Target Groups** → **Create target group**.
2. Target type: **Instances**. Name: `assignment1-tg`
3. Protocol **HTTP**, port **80**, VPC `assignment1-vpc`.
4. Health check path: `/` (leave the rest default).
5. Next → tick both `web-server-1` and `web-server-2` → **Include as pending below** → **Create target group**.
6. Open the target group → **Targets** tab. Wait until both show **Healthy** (1–2 minutes). If one stays Unhealthy, Apache is not ready yet — wait and refresh.

📸 Screenshot: target group with both targets Healthy.

### Step 4: Create the Application Load Balancer

1. EC2 console → left menu **Load Balancers** → **Create load balancer** → **Application Load Balancer**.
2. Name: `assignment1-alb`. Scheme: **Internet-facing**. IP type: **IPv4**.
3. VPC: `assignment1-vpc`. Mappings: tick **both public subnets** (one in each AZ).
4. Security group: create new `alb-sg` with HTTP port 80 from Anywhere. Remove the default security group from the selection.
5. Listener: HTTP port 80 → forward to target group `assignment1-tg`.
6. **Create load balancer.** Wait until its state is **Active** (2–3 minutes).

### Step 5: Access using the ALB DNS name

1. Open the load balancer → copy its **DNS name** (looks like `assignment1-alb-123456789.ap-southeast-2.elb.amazonaws.com`).
2. Open `http://<ALB-DNS-name>` in the browser.
3. Refresh several times. The hostname on the page should change between the two servers — that is load balancing working.

📸 Screenshot: browser showing the Hello page through the ALB DNS name (address bar visible).

### Step 6: Stop one EC2 and verify

1. EC2 → select `web-server-2` → **Instance state → Stop instance**.
2. Wait about 1 minute. In the target group, web-server-2 becomes **Unhealthy**.
3. Refresh the ALB page several times. It still loads, always from web-server-1. The load balancer automatically stopped sending traffic to the stopped server.
4. Start web-server-2 again (you will reuse it later). Wait until it is Healthy again.

📸 Screenshots: target group with one Healthy + one Unhealthy, and the ALB page still loading.

**Write in your report:** "ALB distributes traffic between two EC2 instances in different AZs. When one instance was stopped, health checks marked it unhealthy and all traffic went to the healthy instance, so the application stayed available."

---

## Assignment 2 — VPC Peering

Reuse `assignment1-vpc` (172.16.0.0/16) as VPC-A and `web-server-1` as EC2-A. You only create VPC-B and one new EC2.

### Step 1: Create VPC-B

1. VPC → **Create VPC** → **VPC and more**.
2. Name: `assignment-vpc-b`, CIDR `172.17.0.0/16`, AZs **1**, public subnets **1**, private subnets **0**, NAT gateways **None**.
3. Create VPC.

### Step 2: Launch EC2-B

1. EC2 → Launch instance. Name: `ec2-b`. Red Hat Enterprise Linux 9, t3.micro, key pair `assignment-key`.
2. Network: VPC `assignment-vpc-b`, its public subnet, Auto-assign public IP **Enable**.
3. New security group `assignment-vpc-b-sg`: SSH 22 from **My IP**, plus **All ICMP - IPv4** from `172.16.0.0/16` (this allows ping from VPC-A).
4. Launch. Note its **private IP** (172.17.x.x).
5. Also note web-server-1's **private IP** (172.16.x.x).
6. In `web-sg` (VPC-A), add an inbound rule: **All ICMP - IPv4** from `172.17.0.0/16` (allows ping from VPC-B).

### Step 3: Create and accept the peering connection

1. VPC console → **Peering connections** → **Create peering connection**.
2. Name: `vpc-a-to-b`. Requester VPC: `assignment1-vpc`. Accepter VPC: `assignment-vpc-b` (same account, same region).
3. Create. Select it → **Actions → Accept request** → Accept.
4. Status becomes **Active**. (Optional: Actions → Edit DNS settings → enable DNS resolution on both sides.)

📸 Screenshot: peering connection Active, showing both VPCs and CIDRs.

### Step 4: Update route tables in BOTH VPCs

Peering does nothing until routes exist on both sides.

1. VPC → **Route tables**. Find the public route table of `assignment1-vpc` (the one with 0.0.0.0/0 → igw). **Routes → Edit routes → Add route:** Destination `172.17.0.0/16`, Target **Peering Connection** → select `vpc-a-to-b`. Save.
2. Find the route table of `assignment-vpc-b`. Add route: Destination `172.16.0.0/16`, Target **Peering Connection** → `vpc-a-to-b`. Save.

📸 Screenshots: both route tables showing the peering route.

### Step 5: Test with private IPs

1. SSH into web-server-1: `ssh -i assignment-key.pem ec2-user@<web-server-1 public IP>`
2. Ping EC2-B's private IP: `ping -c 4 <ec2-b private IP>`
3. SSH into ec2-b and ping web-server-1's private IP the same way.

Replies on both sides = peering works. If ping fails, check in order: peering Active → routes in **both** route tables → ICMP rule in **both** security groups. One of those three is always the reason.

📸 Screenshot: successful ping replies using private IPs.

**Write in your report:** "VPC Peering connects two VPCs privately. Both route tables need a route to the other VPC's CIDR via the peering connection, and security groups must allow the traffic. Tested with ping on private IPs."

---

## Assignment 3 — Transit Gateway

Reuse VPC-A (172.16.0.0/16) and VPC-B (172.17.0.0/16). Create VPC-C and one EC2 in it.

⚠️ **Transit Gateway charges per hour for the gateway and for each attachment.** Do this assignment in one sitting, take screenshots, then delete attachments and the gateway (Cleanup section).

### Step 1: Create VPC-C and EC2-C

1. VPC → Create VPC → VPC and more. Name `assignment-vpc-c`, CIDR `172.18.0.0/16`, AZs 1, public subnets 1, private 0, NAT None.
2. Launch EC2 `ec2-c`: Red Hat Enterprise Linux 9, t3.micro, `assignment-key`, VPC `assignment-vpc-c` public subnet, public IP enabled.
3. New security group `assignment-vpc-c-sg`: SSH from My IP, All ICMP from `172.16.0.0/16`, All ICMP from `172.17.0.0/16`.
4. Add ICMP rules for the new CIDR to the other groups: in `web-sg` add All ICMP from `172.18.0.0/16`; in `assignment-vpc-b-sg` add All ICMP from `172.18.0.0/16`.

### Step 2: Remove the peering routes first

A route table cannot have two routes for the same destination. VPC-A already routes 172.17.0.0/16 to the peering connection, so before adding Transit Gateway routes:

1. In VPC-A's public route table, delete the `172.17.0.0/16 → pcx` route.
2. In VPC-B's route table, delete the `172.16.0.0/16 → pcx` route.
3. (Optional, cleanest) VPC → Peering connections → delete `vpc-a-to-b`. Assignment 2 screenshots are already taken.

### Step 3: Create the Transit Gateway

1. VPC console → **Transit gateways** → **Create transit gateway**.
2. Name: `assignment-tgw`. Leave **Default route table association** and **Default route table propagation** enabled — this is what makes all attached VPCs learn each other's routes automatically.
3. Create. Wait until state is **Available** (a few minutes).

### Step 4: Create 3 attachments

For each VPC: VPC console → **Transit gateway attachments** → **Create transit gateway attachment**.

1. Name `attach-vpc-a`, Transit Gateway `assignment-tgw`, Attachment type **VPC**, VPC `assignment1-vpc`, select **one subnet** (the public subnet in ap-southeast-2a).
2. Repeat: `attach-vpc-b` for `assignment-vpc-b`, `attach-vpc-c` for `assignment-vpc-c`.
3. Wait until all three attachments are **Available**.

📸 Screenshot: 3 attachments Available.

### Step 5: Check association and propagation

1. VPC → **Transit gateway route tables** → select the default route table of `assignment-tgw`.
2. **Associations** tab: all 3 attachments should be listed (association = which route table the attachment uses).
3. **Propagations** tab: all 3 attachments should be listed (propagation = each VPC's CIDR is automatically added as a route).
4. **Routes** tab: you should see 172.16.0.0/16, 172.17.0.0/16 and 172.18.0.0/16, each pointing to its attachment.

📸 Screenshots: Associations, Propagations, and Routes tabs.

### Step 6: Update VPC route tables

Add these routes, target = **Transit Gateway** → `assignment-tgw`:

| Route table | Add routes |
|---|---|
| VPC-A public | 172.17.0.0/16 → tgw, 172.18.0.0/16 → tgw |
| VPC-B | 172.16.0.0/16 → tgw, 172.18.0.0/16 → tgw |
| VPC-C | 172.16.0.0/16 → tgw, 172.17.0.0/16 → tgw |

### Step 7: Test all three

SSH into each instance and ping the other two private IPs. All six directions should reply. The important proof: **VPC-B can reach VPC-C** — peering could never do that without a separate connection; the Transit Gateway is the central hub.

📸 Screenshot: ping replies between VPC-B and VPC-C private IPs (and A↔B, A↔C if you can).

**Then delete the Transit Gateway** (Cleanup section) so hourly charges stop.

**Write in your report:** "Transit Gateway acts as a central hub connecting multiple VPCs. Attachments connect each VPC; association selects the route table and propagation automatically adds each VPC CIDR as a route. All three EC2 instances communicated using private IPs."

---

## Assignments 4, 5, 6 — Lambda reports (common setup first)

### Common setup (do once)

1. **S3 bucket:** Console → S3 → Create bucket. Name must be globally unique, lowercase, e.g. `yashashwini-aws-reports-2026` (add numbers if taken). Same region as everything else. Keep **Block all public access** ON. Create.
2. **IAM role for Lambda:** Console → IAM → Roles → Create role → Trusted entity **AWS service** → Use case **Lambda** → Next.
   - Attach policy **AmazonEC2ReadOnlyAccess** (lets Lambda list EC2, EBS volumes and security groups).
   - Attach policy **AmazonS3FullAccess** for this class practical (in a real job you would allow PutObject on only this one bucket).
   - Role name: `lambda-reports-role`. Create role.
3. For each function: Console → **Lambda** → Create function → **Author from scratch** → Python **3.12** → Execution role: **Use an existing role** → `lambda-reports-role`.
4. In each function: **Configuration → Environment variables** → add `BUCKET_NAME` = your bucket name.
5. **Configuration → General configuration** → Timeout: **1 minute**.
6. Paste the code, click **Deploy**, then **Test** with a new test event (any name, content `{}`).
7. After a successful test, open S3 → your bucket → the new CSV file → Download and open it to verify.

Do these after Assignments 1–3 if possible, so the EC2 inventory report actually lists your instances.

### Assignment 4 — EC2 Inventory Report

Function name: `ec2-inventory-report`

```python
import boto3
import csv
import os
from datetime import datetime
from zoneinfo import ZoneInfo

ec2 = boto3.client("ec2")
s3 = boto3.client("s3")
BUCKET = os.environ["BUCKET_NAME"]


def lambda_handler(event, context):
    rows = []
    paginator = ec2.get_paginator("describe_instances")
    pages = paginator.paginate(
        Filters=[{
            "Name": "instance-state-name",
            "Values": ["running", "stopped", "terminated"],
        }]
    )
    for page in pages:
        for reservation in page["Reservations"]:
            for inst in reservation["Instances"]:
                name = ""
                for tag in inst.get("Tags", []):
                    if tag["Key"] == "Name":
                        name = tag["Value"]
                rows.append([
                    inst["InstanceId"],
                    name,
                    inst["InstanceType"],
                    inst["State"]["Name"],
                    inst["Placement"]["AvailabilityZone"],
                    inst.get("PrivateIpAddress", ""),
                    inst.get("PublicIpAddress", ""),
                ])

    timestamp = datetime.now(ZoneInfo("Asia/Kolkata")).strftime("%Y-%m-%d-%H-%M-%S")
    filename = f"ec2-inventory-{timestamp}.csv"
    filepath = f"/tmp/{filename}"

    with open(filepath, "w", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["Instance ID", "Name", "Type", "State", "AZ",
                         "Private IP", "Public IP"])
        writer.writerows(rows)

    s3.upload_file(filepath, BUCKET, filename)
    return {"bucket": BUCKET, "file": filename, "instances": len(rows)}
```

Note for your report: AWS only shows a terminated instance for about **1 hour** after termination, then it disappears from the list. If your CSV has no terminated rows, that is correct AWS behaviour — write that line in the report.

📸 Screenshots: Lambda test success result, S3 bucket showing the timestamped CSV, and the opened CSV.

### Assignment 5 — Unattached EBS Volume Report

Function name: `unattached-ebs-report`. An unattached volume has status **available**.

To have something in the report: EC2 → **Volumes** → Create volume (8 GB, gp3, same AZ as web-server-1), do **not** attach it. It will appear in the report. Delete it after the assignment.

```python
import boto3
import csv
import os
from datetime import datetime
from zoneinfo import ZoneInfo

ec2 = boto3.client("ec2")
s3 = boto3.client("s3")
BUCKET = os.environ["BUCKET_NAME"]


def lambda_handler(event, context):
    rows = []
    paginator = ec2.get_paginator("describe_volumes")
    pages = paginator.paginate(
        Filters=[{"Name": "status", "Values": ["available"]}]
    )
    for page in pages:
        for vol in page["Volumes"]:
            rows.append([
                vol["VolumeId"],
                vol["Size"],
                vol["VolumeType"],
                vol["AvailabilityZone"],
                vol["CreateTime"].isoformat(),
                vol["State"],
            ])

    timestamp = datetime.now(ZoneInfo("Asia/Kolkata")).strftime("%Y-%m-%d-%H-%M-%S")
    filename = f"unattached-ebs-{timestamp}.csv"
    filepath = f"/tmp/{filename}"

    with open(filepath, "w", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["Volume ID", "Size (GB)", "Type", "AZ",
                         "Creation Date", "State"])
        writer.writerows(rows)

    s3.upload_file(filepath, BUCKET, filename)
    return {"bucket": BUCKET, "file": filename, "volumes": len(rows)}
```

📸 Screenshots: test success, CSV in S3, opened CSV. Also mention in the report that unattached volumes still cost money, which is why this report matters.

### Assignment 6 — Security Group Audit

Function name: `security-group-audit`

```python
import boto3
import csv
import os
from datetime import datetime
from zoneinfo import ZoneInfo

ec2 = boto3.client("ec2")
s3 = boto3.client("s3")
BUCKET = os.environ["BUCKET_NAME"]


def lambda_handler(event, context):
    rows = []
    paginator = ec2.get_paginator("describe_security_groups")
    for page in paginator.paginate():
        for sg in page["SecurityGroups"]:
            for rule in sg.get("IpPermissions", []):
                protocol = rule.get("IpProtocol", "")
                from_port = rule.get("FromPort")
                to_port = rule.get("ToPort")

                if protocol == "-1":
                    port_text = "All"
                    risk = "SSH (22) and RDP (3389) open"
                else:
                    port_text = (str(from_port) if from_port == to_port
                                 else f"{from_port}-{to_port}")
                    risks = []
                    if from_port is not None and from_port <= 22 <= to_port:
                        risks.append("SSH (22) open")
                    if from_port is not None and from_port <= 3389 <= to_port:
                        risks.append("RDP (3389) open")
                    risk = ", ".join(risks)

                cidrs = [r["CidrIp"] for r in rule.get("IpRanges", [])]
                cidrs += [r["CidrIpv6"] for r in rule.get("Ipv6Ranges", [])]
                for cidr in cidrs:
                    if cidr in ("0.0.0.0/0", "::/0"):
                        rows.append([
                            sg["GroupId"],
                            sg["GroupName"],
                            sg.get("VpcId", ""),
                            protocol,
                            port_text,
                            cidr,
                            risk,
                        ])

    timestamp = datetime.now(ZoneInfo("Asia/Kolkata")).strftime("%Y-%m-%d-%H-%M-%S")
    filename = f"security-group-audit-{timestamp}.csv"
    filepath = f"/tmp/{filename}"

    with open(filepath, "w", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["Security Group ID", "Name", "VPC ID", "Protocol",
                         "Port", "CIDR", "Risk"])
        writer.writerows(rows)

    s3.upload_file(filepath, BUCKET, filename)
    return {"bucket": BUCKET, "file": filename, "open_rules": len(rows)}
```

Your `web-sg` and `alb-sg` HTTP rules (0.0.0.0/0, port 80) will appear — that is expected for a public website. SSH should **not** appear because you used My IP. In the report write: "No SSH or RDP ports are open to the internet. Only HTTP (80) is open, which is required for the public web application." That is the correct, secure result. Do not open SSH to the world just to create a finding.

📸 Screenshots: test success, CSV in S3, opened CSV.

---

## Assignment 7 — IAM + CloudTrail

### Step 1: IAM group and user

1. Console → **IAM** → **User groups** → Create group. Name: `DevOpsGroup`.
2. Attach policy **AmazonEC2ReadOnlyAccess**. Create group.
3. IAM → **Users** → Create user. Name: `yashashwini-devops`.
4. Console access: enable only if sir asks for it. If you enable it, set a password and save it safely — never screenshot the password.
5. Add user to group `DevOpsGroup`. Create user.

📸 Screenshot: user inside the group, group showing the attached policy.

### Step 2: IAM role for EC2

1. IAM → **Roles** → Create role → AWS service → **EC2** → Next.
2. Attach **AmazonS3ReadOnlyAccess** and **CloudWatchAgentServerPolicy** (the second one is needed for Assignment 9 — adding it now saves a step later).
3. Role name: `EC2-Assignment-Role`. Create role.
4. EC2 → select `web-server-1` → **Actions → Security → Modify IAM role** → choose `EC2-Assignment-Role` → Update.

📸 Screenshot: instance details showing the IAM role attached.

### Step 3: Enable CloudTrail

1. Console → **CloudTrail** → **Trails** → Create trail.
2. Trail name: `assignment-trail`. Storage: create a **new S3 bucket** (unique name, e.g. `yashashwini-cloudtrail-2026`).
3. **Multi-region trail: Yes.** Log file validation: optional.
4. Events: **Management events**, Read and Write. Create trail.

Note: the trail stores logs in S3, which costs a very small amount. Delete the trail and bucket after screenshots (Cleanup). CloudTrail **Event history** (90 days) is free and is where you will look up the events.

### Step 4: Launch, stop, start — then find the API activity

1. Launch a small temporary instance `assignment7-ec2` (Red Hat Enterprise Linux 9, t3.micro, any public subnet), wait until Running.
2. Stop it, wait until Stopped, then Start it.
3. Wait **5–15 minutes** — CloudTrail events are not instant.
4. CloudTrail → **Event history** → filter by **Event name**:
   - `RunInstances` (launch)
   - `StopInstances` (stop)
   - `StartInstances` (start)
5. Open one event and show the details: event time, user identity, source IP, region.

📸 Screenshots: trail created, Event history showing the three events, one event's details opened.

**Write in your report:** "IAM group controls permissions for users in it. An IAM role gives temporary permissions to the EC2 instance without storing keys on it. CloudTrail records every API call — who did what, when, and from where — which is used for auditing."

Terminate `assignment7-ec2` after screenshots.

---

## Assignment 8 — CloudWatch CPU Utilisation Alarm

Reuse `web-server-1`. Basic monitoring (5-minute metrics) is already on by default — that is "CloudWatch monitoring configured". Detailed 1-minute monitoring costs extra per metric, so skip it for this practical; the alarm will just take a few minutes to react.

### Step 1: SNS topic and email subscription

1. Console → **SNS** → **Topics** → Create topic → **Standard** → Name: `cpu-alerts`. Create.
2. Open the topic → **Create subscription** → Protocol **Email** → your email address → Create.
3. Open your inbox and click **Confirm subscription** in the AWS email. The subscription must show **Confirmed** before any alarm email will arrive.

📸 Screenshot: subscription Confirmed.

### Step 2: Create the CPU alarm

1. Console → **CloudWatch** → **Alarms → All alarms** → Create alarm.
2. Select metric → **EC2 → Per-Instance Metrics** → find `web-server-1` instance ID → tick **CPUUtilization** → Select metric.
3. Statistic: **Average**. Period: **5 minutes**.
4. Conditions: Threshold type **Static**, "Greater than" **80**.
5. Datapoints to alarm: **1 out of 1**.
6. Notification: alarm state trigger **In alarm** → select existing SNS topic `cpu-alerts`.
7. Alarm name: `High-CPU-Alarm`. Create alarm.

### Step 3: Generate CPU load

SSH into web-server-1 and run:

```bash
nproc
for i in $(seq 1 $(nproc)); do yes > /dev/null & done
```

This starts one busy process per CPU core. Check with `top` (press `q` to exit). Leave it running **6–10 minutes** (basic monitoring reports every 5 minutes, so the alarm needs one full high datapoint). Then stop the load:

```bash
killall yes
```

### Step 4: Verify

1. CloudWatch → Alarms: `High-CPU-Alarm` should move to **In alarm** (red).
2. Check your email for the SNS notification.
3. After `killall yes`, wait a few minutes and the alarm returns to **OK**.

📸 Screenshots: alarm In alarm state, the email notification, and the CPU graph.

**Write in your report:** "CloudWatch alarm watches CPUUtilization. When average CPU stayed above 80% for one 5-minute period, the alarm entered In alarm state and SNS sent an email notification."

---

## Assignment 9 — CloudWatch Disk Utilisation Alarm

Disk usage is **not** a default EC2 metric — the instance itself must report it, which is why the CloudWatch Agent is needed. Reuse `web-server-1` (its root EBS volume is the disk). Its IAM role from Assignment 7 already has `CloudWatchAgentServerPolicy`.

### Step 1: Install and configure the CloudWatch Agent

SSH into web-server-1 and run:

```bash
wget https://amazoncloudwatch-agent.s3.amazonaws.com/redhat/amd64/latest/amazon-cloudwatch-agent.rpm
sudo rpm -U ./amazon-cloudwatch-agent.rpm
```

Create the agent config file:

```bash
sudo tee /opt/aws/amazon-cloudwatch-agent/etc/amazon-cloudwatch-agent.json > /dev/null <<'EOF'
{
  "metrics": {
    "append_dimensions": {
      "InstanceId": "${aws:InstanceId}"
    },
    "metrics_collected": {
      "disk": {
        "measurement": ["used_percent"],
        "resources": ["/"],
        "metrics_collection_interval": 60
      }
    }
  }
}
EOF
```

Start the agent with this config:

```bash
sudo /opt/aws/amazon-cloudwatch-agent/bin/amazon-cloudwatch-agent-ctl -a fetch-config -m ec2 -s -c file:/opt/aws/amazon-cloudwatch-agent/etc/amazon-cloudwatch-agent.json
```

Check it is running:

```bash
sudo /opt/aws/amazon-cloudwatch-agent/bin/amazon-cloudwatch-agent-ctl -a status
df -h /
```

Note the disk size and used percentage from `df -h` — you need it in Step 3.

### Step 2: Verify the metric and create the alarm

1. Wait 2–3 minutes. CloudWatch → **Metrics → All metrics** → namespace **CWAgent** → **InstanceId, device, fstype, path** → tick `disk_used_percent` for path `/`.
2. You should see a graph with the current percentage. 📸 Screenshot this — it proves the agent is reporting.
3. Create alarm from this metric (graphed metrics → bell icon, or Alarms → Create alarm and select the same metric):
   - Statistic **Average**, Period **1 minute**
   - Greater than **80**, datapoints **1 out of 1**
   - Notification: SNS topic `cpu-alerts` (same topic is fine; or create `disk-alerts` the same way as Assignment 8)
   - Alarm name: `High-Disk-Alarm`

### Step 3: Generate disk utilisation — carefully

First look at `df -h /`. Create a file big enough to cross 80% but **keep at least 500 MB free** — never fill the disk 100%, the server can misbehave.

Example: 8 GB disk, 2 GB used (25%). A 5 GB file makes it about 7/8 = 87%.

```bash
fallocate -l 5G /tmp/bigfile
df -h /
```

Adjust `5G` to your disk size and current usage. Wait 2–3 minutes: the metric crosses 80, the alarm goes **In alarm**, and the SNS email arrives.

Then delete the file immediately:

```bash
rm /tmp/bigfile
df -h /
```

📸 Screenshots: `df -h` before, after creating the file, and after deleting; alarm In alarm; email notification.

**Write in your report:** "EC2 does not report disk usage by default. The CloudWatch Agent collects disk used_percent from inside the instance and publishes it to CloudWatch under the CWAgent namespace. The alarm triggers above 80% and SNS sends an email."

---

## Cleanup — do this after all screenshots (stops charges)

Delete in this order:

1. **Load balancer** `assignment1-alb`, then **target group** `assignment1-tg`.
2. **Transit Gateway attachments** (all 3), wait until deleted, then the **Transit Gateway** itself.
3. **VPC peering** connection if still present.
4. **Terminate all EC2 instances** (web-server-1, web-server-2, ec2-b, ec2-c, assignment7-ec2 if still there).
5. **EBS volumes:** delete the unattached test volume from Assignment 5 and any volume left after termination.
6. **VPCs:** delete `assignment-vpc-c`, `assignment-vpc-b`, `assignment1-vpc` (delete subnets/IGW if AWS asks; the console offers "Delete VPC" which removes dependencies).
7. **CloudWatch alarms** `High-CPU-Alarm`, `High-Disk-Alarm`; **SNS topic** `cpu-alerts`.
8. **Lambda functions** (3) and role `lambda-reports-role`.
9. **CloudTrail trail** `assignment-trail`; empty and delete its S3 bucket and the reports bucket (download CSVs first if sir wants them).
10. **IAM:** delete user `yashashwini-devops`, group `DevOpsGroup`, role `EC2-Assignment-Role`.
11. Next day, check **Billing → Bills** once to confirm nothing is still running and charging.

## Screenshot checklist (one folder per assignment)

- [ ] 1: VPC + subnets · 2 EC2 different AZs · target group Healthy · ALB page · one stopped + page still loading
- [ ] 2: peering Active · both route tables · ping private IPs both ways
- [ ] 3: 3 attachments Available · associations · propagations · routes · ping B↔C
- [ ] 4: Lambda test success · CSV in S3 · opened CSV
- [ ] 5: Lambda test success · CSV in S3 · opened CSV
- [ ] 6: Lambda test success · CSV in S3 · opened CSV
- [ ] 7: user in group with policy · role on EC2 · trail · Run/Stop/Start events · one event opened
- [ ] 8: SNS subscription Confirmed · alarm In alarm · email · CPU graph
- [ ] 9: CWAgent disk metric graph · df before/after/delete · alarm In alarm · email
