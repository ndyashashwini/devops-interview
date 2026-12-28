# AWS Practical Assignment 2 — VPC Peering

## 1. Create VPC 1 and VPC 2 with different CIDRs
- One-line: Assessment-2-VPC-1 10.10.0.0/16 and Assessment-2-VPC-2 10.20.0.0/16, Sydney, non-overlapping.
- Interview Q: Why must VPC CIDRs be different for peering?
- Answer: Peering CIDRs must not overlap. If both VPCs have same IP range, routing cannot decide which VPC a private IP belongs to, so AWS does not allow peering with overlapping CIDRs. I used 10.10.0.0/16 and 10.20.0.0/16.
- Example: Subnet-1 10.10.1.0/24 AZ 2a, Subnet-2 10.20.1.0/24 AZ 2b.
- Follow-up: VPC only, manually configured subnet, IGW, route table.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 2

## 2. Launch one EC2 instance in each VPC
- One-line: EC2-1 10.10.1.170 in VPC-1, EC2-2 10.20.1.116 in VPC-2, t3.micro Amazon Linux 2023.
- Interview Q: Where did you launch the EC2 instances?
- Answer: Assessment-2-EC2-1 in VPC-1 subnet 10.10.1.0/24 AZ 2a, private IP 10.10.1.170. Assessment-2-EC2-2 in VPC-2 subnet 10.20.1.0/24 AZ 2b, private IP 10.20.1.116. Both t3.micro, Amazon Linux 2023, same key assignment-key, public IP enabled for SSH.
- Example: Both Running, 3/3 status checks passed.
- Follow-up: IGW attached both VPCs only for SSH from Mac, peering ping does not need IGW.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 2

## 3. Create and accept VPC peering connection
- One-line: Assessment-2-Peering requester VPC-1 accepter VPC-2, Pending then Active.
- Interview Q: What is VPC Peering and how did you create it?
- Answer: VPC Peering is private connection between two VPCs using private IPs. I created Assessment-2-Peering with requester VPC-1 and accepter VPC-2, same account same region Sydney. Status first Pending acceptance, then Actions Accept request, status became Active. Active alone is not enough, routes are also needed.
- Example: pcx-010460bacfc665258 Active, 10.10.0.0/16 to 10.20.0.0/16.
- Follow-up: Peering is not transitive, A-B and B-C does not give A-C.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 2

## 4. Update both route tables for peering
- One-line: VPC-1 route 10.20.0.0/16 to pcx, VPC-2 route 10.10.0.0/16 to pcx, plus IGW default routes.
- Interview Q: Which routes did you add?
- Answer: In VPC-1 route table I kept 10.10.0.0/16 local and added 10.20.0.0/16 to peering connection. In VPC-2 route table I kept 10.20.0.0/16 local and added 10.10.0.0/16 to peering connection. Routes both sides are needed for request and reply. Default route 0.0.0.0/0 to IGW is separate, for internet and SSH.
- Example: Wrong destination 0.0.0.0/16 to peering will not work, correct destination is other VPC CIDR.
- Follow-up: Peering Active but no routes means no traffic.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 2

## 5. Configure security groups for SSH and ping
- One-line: SG-1 ICMP from 10.20.0.0/16, SG-2 ICMP from 10.10.0.0/16, SSH My IP both.
- Interview Q: Which security group rules are needed for ping?
- Answer: Ping uses ICMP protocol. In SG-1 I allowed All ICMP IPv4 from 10.20.0.0/16, VPC-2 CIDR. In SG-2 I allowed All ICMP IPv4 from 10.10.0.0/16, VPC-1 CIDR. SSH port 22 is allowed only from My IP in both. Without ICMP rule ping fails even if peering and routes are correct.
- Example: Assessment-2-SG-1 and Assessment-2-SG-2, 2 inbound rules each.
- Follow-up: Never open SSH to 0.0.0.0/0.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 2

## 6. Test connectivity using private IP addresses
- One-line: Ping 10.20.1.116 from EC2-1 and 10.10.1.170 from EC2-2, both 0% packet loss.
- Interview Q: How did you verify VPC Peering is working?
- Answer: I SSH into EC2-1 and ran ping -c 4 10.20.1.116, private IP of EC2-2. Result 4 transmitted, 4 received, 0% packet loss. Then SSH into EC2-2 and ping -c 4 10.10.1.170, also 0% loss. Private IP ping proves peering path, public IP ping would be internet path and not proof.
- Example: Average latency about 0.633 ms and 0.660 ms.
- Follow-up: If ping fails check peering Active, routes both sides, ICMP both SGs.
- Must know: Yes · Asked: 0 · 📍 AWS Assignment 2
