# 🎨 AWS Day 3 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![AWS Day 3 revision summary](aws-day3-revision-summary.png)

## 🌐 Public vs Private IP
- Public IP exposed to internet, unique, AWS pool
- Private IP inside network only, under our control
- Stop instance: public IP goes back, private stays
- Jump: laptop → public instance → private IP

## 📏 Private Ranges + CIDR
- RFC 1918 only: 10…, 172.16…, 192.168… ranges
- Same private range reused, no conflict
- IPs = 2 power (32 − slash); /24 = 256
- Divide /24 into two /25 subnets, 128 each

## 🏡 Subnets
- Public subnet: public IP, exposed to internet
- Private subnet: only private IP, database here
- SSH jump via public instance to private
- House example: parking/lawn public, living private

## 🚪 IGW + Route Table
- IGW gives internet connectivity to public subnet
- Route table routes traffic to correct subnet
- IGW via route table + association = public subnet
- Default VPC vs our own VPC; create VPC first
