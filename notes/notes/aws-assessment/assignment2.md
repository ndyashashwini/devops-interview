# AWS Practical Assignment 2 — VPC Peering

## Question
1. Create VPC 1 and VPC 2 with different CIDRs.
2. Launch one EC2 instance in each VPC.
3. Create the VPC peering connection.
4. Accept the peering request.
5. Update both route tables.
6. Configure security groups.
7. Test connectivity using private IP addresses.

**Region:** Sydney `ap-southeast-2`

## Architecture
![Assignment 2 architecture](assignment2-00-architecture.png)

VPC Peering is a private connection between two VPCs. Ping traffic uses private IPs, not public internet. CIDRs must not overlap. Peering is not transitive.

## Resources
- **VPC-1:** Assessment-2-VPC-1, 10.10.0.0/16, Subnet-1 10.10.1.0/24, AZ 2a
- **VPC-2:** Assessment-2-VPC-2, 10.20.0.0/16, Subnet-2 10.20.1.0/24, AZ 2b
- **EC2-1:** Assessment-2-EC2-1, t3.micro, Amazon Linux 2023, private 10.10.1.170
- **EC2-2:** Assessment-2-EC2-2, t3.micro, Amazon Linux 2023, private 10.20.1.116
- **SG-1:** SSH My IP, ICMP from 10.20.0.0/16
- **SG-2:** SSH My IP, ICMP from 10.10.0.0/16
- **Peering:** Assessment-2-Peering, Active
- **IGW:** IGW-1 VPC-1, IGW-2 VPC-2, only for SSH public IP

## Step 1 — Two VPCs
![VPC-1](assignment2-01-vpc1.png)
![VPC-2](assignment2-02-vpc2.png)

## Step 2 — Subnets and IGW
![Subnet-1](assignment2-03-subnet1.png)
![Subnet-2](assignment2-04-subnet2.png)
![Internet Gateways](assignment2-05-igw.png)

## Step 3 — EC2 both VPCs
![EC2 both Running](assignment2-06-ec2.png)

## Step 4 — Security groups
Ping uses ICMP. SG-1 allows ICMP from VPC-2 CIDR, SG-2 allows ICMP from VPC-1 CIDR. SSH only My IP.
![SG-1](assignment2-07-sg1.png)
![SG-2](assignment2-08-sg2.png)

## Step 5 — Peering create and accept
First Pending acceptance, then Accept request, status Active. Active alone is not enough, routes also needed.
![Peering pending](assignment2-09-peering-pending.png)
![Peering Active](assignment2-10-peering-active.png)
![Peering list Active](assignment2-11-peering-list.png)

## Step 6 — Route tables both sides
VPC-1:
```text
10.10.0.0/16 -> local
10.20.0.0/16 -> peering pcx
0.0.0.0/0 -> IGW-1
```
VPC-2:
```text
10.20.0.0/16 -> local
10.10.0.0/16 -> peering pcx
0.0.0.0/0 -> IGW-2
```
![Route table VPC-1](assignment2-12-route-vpc1.png)
![Route table VPC-2](assignment2-13-route-vpc2.png)
![Peering route tables](assignment2-14-peering-routes.png)

## Step 7 — Ping private IPs
```bash
ssh -i ~/Downloads/"Pairing keys"/assignment-key.pem ec2-user@<EC2-1_PUBLIC_IP>
ping -c 4 10.20.1.116
ssh -i ~/Downloads/"Pairing keys"/assignment-key.pem ec2-user@<EC2-2_PUBLIC_IP>
ping -c 4 10.10.1.170
```
Both ways 4 sent, 4 received, 0% packet loss.
![Ping EC2-1 to EC2-2](assignment2-15-ping-1-to-2.png)
![Ping EC2-2 to EC2-1](assignment2-16-ping-2-to-1.png)

## Troubleshooting fixed
- Wrong route destination 0.0.0.0/16 to peering corrected to other VPC CIDR.
- SSH timeout because no IGW/default route. Created IGW both VPCs, added 0.0.0.0/0 IGW route, SSH worked.
- Ping fail check: peering Active, routes both sides, ICMP both SGs.

## Result
VPC Peering working both directions private IP, 0% loss.
