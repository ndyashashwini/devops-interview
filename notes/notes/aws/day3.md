# 🌐 AWS Day 3 — Detailed Notes 🌈

Topic: AWS · Day 3 (VPC, IP addresses, subnets)
Source: Day 3 class recording only. Examples are as sir showed in class. IP addresses written here are only class private-range examples, not real server addresses.

**🌟 Today in one line:** VPC is our own private network; public subnet faces internet, private subnet stays inside.

- 🔵 **Blue topics** = VPC and IP address meaning
- 🟢 **Green topics** = public IP vs private IP
- 🟠 **Orange topics** = private IP ranges, CIDR calculation
- 🟣 **Purple topics** = subnets, internet gateway, route table

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — VPC: Virtual Private Cloud, networking and IP address 🏠

**🏠 Real life first:** Mobile, laptop, TV and other home devices connected to internet — each device has a specific IP address, like we need a person's name to call him.

**💻 Technical meaning:**

- **VPC = Virtual Private Cloud.** It is our own private network in AWS.
- Networking is connectivity, and every device needs an **IP address** to connect and communicate.
- Sir said VPC is a very important topic, regularly asked in interviews.
- An instance cannot be spun up without a network. That network is VPC.

> 💡 **Remember:** VPC = our own private network inside AWS. IP address = identity to connect to a device.

📍 Recording 00:29

---

## 🟢 Topic 2 — Public IP vs private IP 🌍

**🏠 Real life first:** Copy public IP of EC2, give it in PuTTY with PPK file and connect from laptop. Same instance also has private IP, but that private IP cannot be used from outside.

**💻 Technical meaning:**

- **Public IP address** is exposed to the internet, so we can connect to EC2 instance from our laptop using it.
- **Private IP address** is within our network and not exposed to internet, so we cannot connect from outside using private IP.
- Same instance has both public IP and private IP.

**Stopped instance result sir showed:**

- Sir showed a stopped instance in EC2 console — **private IP visible, public IPv4 not visible**.
- When instance is stopped, private IP is still seen but public IP goes back, because public IP is assigned and handled by AWS.
- On stopping, public IP goes back to **AWS pool** and can be given to someone else. On starting, an available public IP from pool is assigned, so it **does not remain constant**. Start and stop the instance — public IP changes.
- **Public IP is unique.** Same public IP cannot be given to two systems, because public IP identifies the device to outside world. Sir gave email ID example — same email ID cannot be given to two persons.
- **Private IP is under our control** because we create our own network called VPC and assign private IP range to it. Instance inside it gets private IP from that range.

**Jump inside network:**

- First connect to an instance using public IP, then inside same network **jump** from that server to another server using private IP.
- Class flow: laptop → public IP instance → private IP of next instance in same network.

> ⚠️ **Common mistake:** Trying to connect directly from laptop using private IP. It will not work, because private IP is not exposed to outside world.

📍 Recording 03:27 – 10:57

---

## 🟠 Topic 3 — Private IP ranges: RFC 1918, only three ranges 📏

**🏠 Real life first:** Home broadband router login IP always starts with 192.168, as sir said. Pet name example — same pet name can be used in another home, because it is used only inside the home.

**💻 Technical meaning:**

- We cannot select any private IP range we want. Only specific private ranges allocated by **RFC 1918** can be used.
- Sir copied the three ranges and said remember them. If someone asks private IP ranges, we should be able to tell them.

**Three private ranges from class:**

1. **10.0.0.0 to 10.255.255.255** — around 16.7 million addresses, commonly used in large enterprise networks and cloud environments.
2. **172.16.0.0 to 172.31.255.255** — around 1 million addresses, often used in mid-size networks and Docker containers or networks.
3. **192.168.0.0 to 192.168.255.255** — mainly used in routers, home networks and small offices.

- Normally organisations use first two ranges, 10 and 172.16, and do not normally use 192.168 because it is used for home routers.
- **Same private IP range can be reused** by many companies, like 10.0.0.0 network in many places, because private IP is not exposed outside, so there is no conflict.
- Addresses outside private ranges are **public addresses** handled for providers. AWS purchases public IP ranges and assigns public IPs to our instances. Sir showed AWS published public IP ranges starting like 3.x and 15.x, and Jio public IP range example.
- Public IP of laptop is **assigned by ISP**, like Jio assigns public IP to our laptop. Sir searched "my public IP" on his laptop and showed the Jio-assigned public IP. That real address is not written in these notes.

> 💡 **Remember:** Private range choose only from RFC 1918 three ranges. Public IP is not in our hands, provider/ISP assigns it.

📍 Recording 12:17 – 21:43

---

## 🟠 Topic 4 — VPC CIDR slash value: calculate number of IPs 🧮

**🏠 Real life first:** Class example — 10.0.0.0/24 gives 256 IPs, from 10.0.0.0 to 10.0.0.255.

**💻 Technical meaning:**

- I start my network with 10.0.0.0, but I cannot assign 16.7 million addresses to my network.
- If I need 256 IP addresses, I add **slash 24**.
- Formula sir gave: **number of IPs = 2 to the power of (32 − slash value)**.
- For /24: 2 to power (32 − 24) = 2 to power 8 = **256 IP addresses**.
- Starting address 10.0.0.0, last address 10.0.0.255.
- Depending on how many IPs we need, we select slash value. Normally in organisations they go with /16, sir said.
- Slash 0 means 2 to power 32 addresses, as sir showed in formula.

> ✅ **Class result:** Slash value decides VPC size. Smaller slash value means more IPs, bigger slash value means fewer IPs.

📍 Recording 24:00

---

## 🟣 Topic 5 — Subnet: public subnet and private subnet 🏡

**🏠 Real life first:** House plot example sir gave — private living space inside house, and public space outside like car parking and lawn which people can see. No one can bypass public space and directly get into house without approval or opening main door.

**💻 Technical meaning:**

- After creating VPC, we create two smaller networks inside it called **subnets** — one planned as public subnet, one as private subnet.
- **Public subnet:** resources spun up there get **public IP address** and are exposed to internet, so they can be accessed over internet.
- **Private subnet:** instance has **only private IP** and no public IP, so we cannot connect to it directly via internet.
- **Connect to private instance:** SSH first to public subnet instance using public IP, then SSH from there to private instance using its private IP, since both are in same VPC network.
- **Database in private subnet:** private subnet is mainly used for databases, because database has secured customer information and should not be exposed to outside world. Sir gave Flipkart saved card and address example, and MySQL installed on private instance.

![Public and private subnet](aws-day3-public-private-subnet.png)

> 💡 **Remember:** Public subnet = outside can reach. Private subnet = inside only, database stays safe there.

📍 Recording 25:42 – 32:29

---

## 🟣 Topic 6 — Internet Gateway and route table: when subnet becomes public 🚪

**🏠 Real life first:** Going from Majestic to Whitefield — first we need the address, then only we can plan and travel. Similarly route table needs addresses to route traffic.

**💻 Technical meaning:**

- **IGW = Internet Gateway.** It gives internet connectivity to public subnet so instances there can be reached from outside.
- **Route table** stores address/route details and helps route traffic to correct instance/subnet.
- We create one **public route table** and one **private route table**. Class order sir showed: create IGW first, then public and private route tables.
- **When does subnet become public?** A subnet becomes public only when internet gateway is attached **via its route table** and subnet is associated to that route table. Without IGW it remains private.
- Public route table with IGW + associated subnet = public subnet.
- Private route table without IGW = private subnet.

> ⚠️ **Common mistake:** Naming a subnet "public" is enough. No — IGW through route table makes it public, name alone does not.

📍 Recording 34:57 – 38:26

---

## 🟣 Topic 7 — Divide VPC IPs into subnets, default VPC, class task 🍫

**🏠 Real life first:** Chocolates example sir gave — first 128 chocolates to first house, next 128 to second house.

**👣 Calculation as sir showed:**

1. VPC **10.0.0.0/24** = 256 IP addresses.
2. Divide exactly into half for two subnets.
3. First subnet **10.0.0.0/25**: 2 to power (32 − 25) = 2 to power 7 = **128 addresses**, from 10.0.0.0 to 10.0.0.127.
4. Second subnet **10.0.0.128/25**: remaining 128 addresses, from 10.0.0.128 to 10.0.0.255.
5. First 128 addresses to first subnet, second 128 to second subnet, without overlap.

![Divide VPC into subnets](aws-day3-cidr-subnets.png)

**Default VPC vs our own VPC:**

- Till now we were spinning up instances without creating VPC, because AWS created a **default VPC** for us.
- Default VPC is created and managed by AWS. If we do not specify VPC, instances are spun up in default VPC.
- **No organisation will use default VPC.** They create their own VPC network, then spin up instances in their own network.

**Class task:**

- First create VPC, public subnet and private subnet.
- Then come to EC2 and launch instance selecting our own VPC and subnet.
- Public subnet instance gets public IP, we can connect to it.
- Private subnet instance does not get public IP.
- Log in to public instance via public IP, then SSH jump to private instance using private IP.
- Sir said VPC endpoints and VPC peering will be discussed later. Basic VPC is done.

> 🎓 **Result to remember:** Create VPC first, then launch EC2 in selected subnet. Public gets public IP, private does not.

📍 Recording 39:28 – 46:02
