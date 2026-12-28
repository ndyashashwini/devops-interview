# Assignment 2 — Commands used

```bash
ssh -i ~/Downloads/"Pairing keys"/assignment-key.pem ec2-user@<EC2-1_PUBLIC_IP>
ping -c 4 10.20.1.116
exit

ssh -i ~/Downloads/"Pairing keys"/assignment-key.pem ec2-user@<EC2-2_PUBLIC_IP>
ping -c 4 10.10.1.170
exit
```

Troubleshooting commands used:
```bash
nc -vz -G 5 <PUBLIC_IP> 22
ssh -v -i ~/Downloads/"Pairing keys"/assignment-key.pem ec2-user@<PUBLIC_IP>
```
Ctrl+C stops a hanging command. exit leaves SSH session.

Console values: VPC-1 10.10.0.0/16, VPC-2 10.20.0.0/16, peering Assessment-2-Peering Active, routes other-CIDR to pcx both sides, ICMP from other VPC CIDR both SGs, SSH My IP only.
