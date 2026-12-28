# 🧪 AWS Assignment 2 — Simple Revision

## Question
1. Create VPC 1 and VPC 2 with different CIDRs.
2. Launch one EC2 in each VPC.
3. Create VPC peering connection.
4. Accept peering request.
5. Update both route tables.
6. Configure security groups.
7. Test connectivity using private IPs.

![Assignment 2 architecture](assignment2-00-architecture.png)

## What I did — simple
1. **VPC-1** 10.10.0.0/16 · **VPC-2** 10.20.0.0/16 · no overlap
2. **EC2-1** 10.10.1.170 AZ 2a · **EC2-2** 10.20.1.116 AZ 2b
3. **Peering** Assessment-2-Peering · Accept · **Active**
4. **Routes** VPC-1 10.20.0.0/16 → pcx · VPC-2 10.10.0.0/16 → pcx
5. **SG** SSH My IP · ICMP from other VPC CIDR both sides
6. **Ping private IP both ways** · 0% loss ✅

## 🎤 1-minute speak
“Sir, I created VPC-1 10.10.0.0/16 and VPC-2 10.20.0.0/16, launched one EC2 in each, created and accepted VPC peering, added routes in both route tables, allowed ICMP from other VPC CIDR in both security groups, and pinged private IPs both ways with 0% packet loss. So VPC Peering is working privately.”

## Proof
![Peering Active](assignment2-11-peering-list.png)
![Route VPC-1](assignment2-12-route-vpc1.png)
![Route VPC-2](assignment2-13-route-vpc2.png)
![Ping 1 to 2](assignment2-15-ping-1-to-2.png)
![Ping 2 to 1](assignment2-16-ping-2-to-1.png)

## Commands
```bash
ssh -i ~/Downloads/"Pairing keys"/assignment-key.pem ec2-user@<EC2-1_PUBLIC_IP>
ping -c 4 10.20.1.116
ssh -i ~/Downloads/"Pairing keys"/assignment-key.pem ec2-user@<EC2-2_PUBLIC_IP>
ping -c 4 10.10.1.170
```

## If sir asks
- **Peering?** Private VPC-to-VPC connection, private IPs
- **CIDR overlap?** Not allowed, routing confusion
- **Active but ping fail?** Routes both sides + ICMP both SGs
- **Private IP why?** Proves peering, public is internet
- **Transitive?** No, many VPCs → Transit Gateway
- **IGW why?** SSH only, peering ping no IGW needed
