## What I did — simple

1. **Reused S3 bucket** `yash-ec2-inventory-report-2026` · folder `security-group-audit-reports/`
2. **Reused IAM role** `Lambda-EC2-Inventory-Role` from Assessment 4 and 5
3. **Policies** EC2 read-only · S3 `PutObject` only to this bucket · basic execution role for CloudWatch logs
4. **Lambda** `security-group-audit` · Python 3.13 · Boto3
5. **Code** `describe_security_groups` → check inbound rules → keep only CIDR `0.0.0.0/0`
6. **Danger mark** SSH 22 / RDP 3389 / all ports open = `SSH/RDP or All Ports`, other public rules = `Public Access`
7. **Upload** timestamped CSV to S3 with `put_object`
8. **Test** `SecurityGroupAuditTest` succeeded ✅ 10 security groups, 3 public rules found
9. **Proof** CSV appeared in S3 · downloaded and opened

## 🎤 1-minute speak

“Sir, for the security group audit I reused the same S3 bucket and IAM execution role. My Python Lambda uses Boto3 `describe_security_groups` to list all security groups, then checks every inbound rule. If the CIDR is 0.0.0.0/0, it means that port is open to the whole internet, so the code collects the Security Group ID, Name, VPC ID, Protocol, Port and CIDR. SSH port 22, RDP port 3389 and all-ports rules are marked as SSH/RDP or All Ports because they are most risky, and other public rules are marked Public Access. The Lambda creates a timestamped CSV and uploads it to the security-group-audit-reports folder in S3. In my test it checked 10 security groups and found 3 public rules, and I downloaded and verified the CSV.”

## Short code idea

```python
response = ec2.describe_security_groups()

for sg in response['SecurityGroups']:
    for rule in sg.get('IpPermissions', []):
        for ip_range in rule.get('IpRanges', []):
            if ip_range.get('CidrIp') == '0.0.0.0/0':
                # public rule found — add to report
                report.append(...)
```

## If sir asks

- **What does `0.0.0.0/0` mean?** Open to the whole internet, any IP address can reach that port.
- **Why is SSH 22 / RDP 3389 open risky?** Anyone on the internet can try to login to the server. It should be open only to my IP.
- **Inbound or outbound?** Code checks inbound rules only (`IpPermissions`), because inbound is who can come inside.
- **What is SecurityStatus column?** Extra column I added: `SSH/RDP or All Ports` for most risky rules, `Public Access` for other public rules like HTTP 80.
- **HTTP 80 open is also public?** Yes, but for a web server it can be intentional. SSH/RDP open is the danger.
- **IPv6 checked?** No. This code checks IPv4 `0.0.0.0/0` only, not IPv6 `::/0`.
- **Why reuse role and bucket?** Same permissions were already correct, so no duplicate role or bucket was needed.
- **Trigger?** Manual test invoke only. No schedule or trigger in this assessment.
