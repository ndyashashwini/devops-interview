# 🖥️ AWS Day 4 — Detailed Notes 🌈

Topic: AWS · Day 4 (NAT, peering, transit gateway, endpoint, EC2 deep)
Source: Day 4 class recording only. Examples are as sir showed in class. IP addresses written here are only class private-range examples, not real server addresses.

**🌟 Today in one line:** Private instance goes out through NAT, VPCs connect carefully, EC2 is like buying a laptop.

- 🔵 **Blue topics** = NAT gateway, VPC peering, transit gateway, VPC endpoint
- 🟢 **Green topics** = EC2 parts — AMI, instance type, key pair, network
- 🟠 **Orange topics** = security group and ports
- 🟣 **Purple topics** = EBS, user data, custom AMI, purchasing options

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — NAT gateway: private instance needs internet outside 🚪

**🏠 Real life first:** Sir's example — mom cannot move out of house, Suraj goes out, brings groceries and hands over to mom. Groceries were needed for mother, not Suraj. Same way request is generated from private instance, NAT goes out and hands information back.

**💻 Technical meaning:**

- Private subnet instance needs **NAT gateway** to go out to internet for installing/updating packages, without becoming public.
- Class example commands: `sudo yum install Jenkins` / `sudo yum install nginx` on private EC2 instance.
- **Where to create:** spin up NAT gateway in **public subnet** and add it to **private route table**.
- Class setup: VPC with public subnet, private subnet, IGW with public route table, NAT gateway added to private route table.
- **How NAT works:** NAT gateway stores/maps private IP, sends request using its public IP, gets data and hands it back to private IP. It translates private IP to public IP.
- **Instance still remains private:** even with NAT, private instance has no public IP and cannot be accessed from internet.
- To login, first SSH to public instance, then jump to private instance, then run install command.
- To expose instance to outside world, public IP with IGW attached to its subnet is needed. NAT alone does not expose it.

![NAT gateway](aws-day4-nat-gateway.png)

> ⚠️ **Common mistake:** Thinking NAT makes private instance public. No — outbound through NAT is allowed, inbound from internet is still not allowed.

📍 Recording 02:30 – 07:53

---

## 🔵 Topic 2 — VPC peering and its two limitations 🔗

**🏠 Real life first:** VPC 1 public subnet instance wants to connect to VPC 2 private subnet instance. Also sir's confusion example — two students named Arun in same class.

**💻 Technical meaning:**

- **VPC peering** connects two VPCs **bi-directionally** so instances in different VPCs can connect.

**Limitation 1 — CIDR should not overlap:**

- Two VPCs with same/overlapping CIDR can be created, but they **cannot be peered**.
- Class example: both VPCs 10.0.0.0/24, public subnet 10.0.0.0/25 and private subnet 10.0.0.128/25 in both. Private IPs like 10.0.0.4 and 10.0.0.125 repeat in both VPCs.
- If we SSH to 10.0.0.125, which instance will it connect to? Same confusion like two students named Arun.
- CIDR should not overlap, **not even a single IP address** should overlap. If it overlaps, peering connection itself cannot be made.
- Basic rule sir gave: always create VPC with different CIDR, because in future you may need to peer.
- Non-overlapping example: 10.0.0.0/24 goes till 10.0.0.255, so CIDR starting inside it like .73 or .254 overlaps. New range after it does not overlap, peering is possible.

**Limitation 2 — transitive peering not allowed:**

- VPC A peered to B, B peered to C — still **A cannot connect to C**.
- A–C needs its own peering connection.

**Problem with many VPCs — mesh topology:**

- With many VPCs, peering every VPC with every other VPC creates too many connections, hard to maintain and debug.
- Sir drew many VPCs and counted 9 peering connections from first VPC, then 8 more from next, and so on.

> 💡 **Remember:** Peering needs non-overlapping CIDR, and peering is not transitive.

📍 Recording 09:48 – 28:58

---

## 🔵 Topic 3 — Transit gateway: hub and spoke topology 🎡

**🏠 Real life first:** One hub VPC in centre, many spoke VPCs around it, each spoke attached to hub.

**💻 Technical meaning:**

- Create **hub VPC with transit gateway**, connect every spoke VPC to hub using **transit gateway attachments**.
- This is **hub and spoke topology**, instead of mesh of peering connections.
- **Peering vs transit gateway:** peering is fine for few VPCs (3–4). Transit gateway is better and most widely used when VPCs are more.
- In AWS console both options are present — peering connections, and transit gateway and transit gateway attachments.
- Transit gateway is not only for VPC peering. It can handle VPC traffic, VPNs and **on-premises to cloud connection**. Sir showed on-premises network on one side, AWS cloud VPC on other side, connected using transit gateway.

![Transit gateway hub](aws-day4-transit-gateway.png)

> ✅ **Class result:** Few VPCs = peering. Many VPCs = transit gateway hub.

📍 Recording 32:07 – 37:11

---

## 🔵 Topic 4 — VPC endpoint: private tunnel to AWS service 🔒

**🏠 Real life first:** Person carrying 50 lakhs travelling in public place by metro/bus — risk someone can steal it. Dedicated enclosed tunnel from home to destination — no one can enter tunnel, data/money is highly secured.

**💻 Technical meaning:**

- Without VPC endpoint, EC2 to S3 data goes **via public internet** and then comes back, so important data has hacking risk.
- **VPC endpoint** creates **private tunnel** from VPC/instance to service like S3 or DynamoDB. Data travels privately, not via internet.
- Two types of endpoints: **interface endpoints** and **gateway endpoints**.
- Sir opened Endpoints in VPC console to show where to create it. Endpoints section is also called PrivateLink and Lattice section sir showed.

> 💡 **Remember:** Endpoint = private path to AWS service, data does not go through public internet.

📍 Recording 40:37 – 47:21

---

## 🟢 Topic 5 — EC2 instance is like a laptop/server 💻

**🏠 Real life first:** Purchasing laptop — check storage, RAM, processor (Intel, AMD, Apple, NVIDIA), rent if no money, antivirus for security. Same thinking for EC2. Battery/power is handled by AWS behind the scene, we don't worry.

**💻 Technical meaning — parts of EC2 instance:**

- OS (**AMI**), RAM, storage (**EBS**), processor (**instance type**), purchasing option, **security group**, VPC and subnet.

**AMI:**

- **AMI = Amazon Machine Image.** It is not just operating system. It contains OS along with application server/applications for instance. Sir showed this line on screen.

**Instance types:**

- Instance type is **processor and RAM configuration**.
- Categories: **general purpose, compute optimized, memory optimized, accelerated computing, storage optimized and HPC optimized**.
- Sir showed general purpose family with combinations like 2 cores CPU, 0.5 GB RAM, CPU credits and maximum network output.
- Do we need to remember sub-versions like t2.micro, t3.micro? Sir said remember **major classification**, not sub-versions.
- Choose instance type based on **requirement/workload and environment**. Architect decides in project, configuration is fixed.
- Class example: Gmail/meetings — i3 type thinking; local AI model — i7 type thinking.

**Key pair and network settings:**

- **Key pair** is used to connect to instance. Once generated it **cannot be downloaded again**. Secure it in a place. Sir showed key pair section in launch instance page.
- While launching, select **VPC and subnet** (public/private) and decide whether to assign public IP.
- Public subnet instance with public IP is accessed over internet. Private subnet instance without public IP is not accessed.

> ⚠️ **Common mistake:** Losing key pair thinking it can be downloaded again. It cannot. Keep it secure.

📍 Recording 49:14 – 64:21

---

## 🟠 Topic 6 — Security group: controls ports of instance 🛡️

**🏠 Real life first:** Opening all inbound ports is like opening all doors of home to outside world. Jenkins hosted on port 8080, that port needs to be opened in security group.

**💻 Technical meaning:**

- **Security group** secures instance by controlling **ports**. It is not antivirus, only relation sir gave.
- **Inbound rule:** traffic allowed into instance from outside world.
- **Outbound rule:** traffic that can go out of instance.
- **Opening port:** add rule with needed port like **8080 custom TCP** and restrict source. `0.0.0.0/0` means allowed for everyone in world. Or source can be my IP only.
- **SSH port 22:** to login to instance we need three things — **public IP, key pair and port 22 open**. Restrict 22 to specific IP, not anywhere. Sir restricted SSH source to his own IP in class. That real address is not written here.
- **All traffic, all ports, anywhere** is a security flaw. Never open it in organisation. Open only ports that are needed. Sir showed all traffic anywhere vs all traffic only to my IP.
- Security group is called **stateful**. By default outbound all traffic is open from AWS, we mainly control inbound.
- Launch page shows only SSH/HTTP/HTTPS allow options. Custom ports need security group page.
- **Reuse security group:** same security group can be applied to multiple instances if ports and source are matching.

> ⚠️ **Common mistake:** Opening all traffic to anywhere for easy access. Correct way is open only needed port, restrict source.

📍 Recording 54:50, 65:26 – 75:06

---

## 🟣 Topic 7 — EBS volume, user data, custom AMI 💾

**🏠 Real life first:** SSD laptop boot in seconds vs HDD laptop boot in 3–4 minutes. Also 100 laptops for users with Chrome and needed software installed from one prepared image.

**💻 Technical meaning:**

- **EBS volume** is disk where data is stored. **SSD is faster than HDD**, boot time is less.
- **SSD based volumes:** io2, io1, gp3, gp2.
- **HDD based volumes:** throughput optimized HDD, and magnetic older generation where read/write takes lot of time.
- Difference is read and write cycles, input/output operations. Higher performance, higher price, like DDR3, DDR4, DDR5 RAM difference is performance. io volumes have quite good input/output operations compared to gp volumes.
- In organisation normally we go with SSD itself, no one goes for HDD and magnetic. Remember broader classification SSD and HDD, and classifications within them.
- **Root volume** is where OS gets installed and **must be SSD**. Root volume dropdown shows only SSD types.
- **Additional volumes** can be HDD. Additional volume dropdown shows HDD types also. Many volumes can be attached with chosen size.
- **User data:** script executes as soon as instance launches, so Docker/Jenkins can install at spin-up time without logging in.
- **Custom AMI = golden image / base image / hardened image.** Configure one instance with all software and security hardening, create own AMI, use it to spin up many instances with software pre-installed.
- **How to create:** select instance, go to Image, click Create image. AMI sits in Images/AMIs and is selected from **My AMIs** while launching.
- **AMI cannot upgrade existing instance.** AMI is used only at time of creation. Class example: AMI version 1.0 used on 15 instances, Python upgrade needed — create AMI 1.1 for new instances, Ansible/manual for existing.

> 💡 **Remember:** Root volume SSD only. Custom AMI for new instances, not for upgrading old instances.

📍 Recording 75:41 – 88:58

---

## 🟣 Topic 8 — Instance purchasing options 💰

**🏠 Real life first:** TV set-top box monthly Rs.350 vs yearly plan cheaper per month with free months. Commitment gives discount. Same thinking in AWS.

**💻 Technical meaning:**

- Purchasing options sir listed: **on-demand, savings plan, reserved instance, spot instance, dedicated host, dedicated instance and capacity reservation**.
- Instance type vs purchasing option difference: instance type is t3, general purpose, i5/i3 processor configuration. Purchasing option is on-demand or reserved, like how we pay.
- **On-demand:** pay per second for instance we launch, billing starts at launch, no discount. Launch instance from console itself is on-demand, like monthly plan.
- **Savings plan:** reduces EC2 cost by committing to **consistent usage** for a term. Sir gave consistent 70% CPU utilization example.
- **Reserved instance:** reduces cost by committing to **consistent instance configuration** for term. Configuration should not change. Example: commit i5 processor configuration for 1 year without changing.
- **Spot instance:** like bidding. If price matches fixed value, instance will get **terminated automatically**. Sir gave fix value Rs.50 example.
- **Dedicated host / dedicated instance:** gives dedicated physical server.
- **Capacity reservation:** reserves capacity for instance in specific Availability Zone.
- **When to move:** normally start on-demand, run application, check performance and stable usage for some days/months first, then commit reserved to reduce cost. Test i5 first, then commit if stable.

> 🎓 **Sir's closing instruction:** Practice NAT gateway, VPC peering, transit gateway and VPC endpoints. Sir gave assignment to implement VPC peering and transit gateway connecting two VPCs. VPC and EC2 are very important topics.

📍 Recording 93:07 – 98:47
