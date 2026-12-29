## Architecture

![Security Group Audit architecture](architecture.png)

**Flow:** Manual Lambda test invoke → Lambda lists all security groups with Boto3 → checks inbound rules for CIDR `0.0.0.0/0` → creates CSV in memory → uploads timestamped CSV to S3 folder `security-group-audit-reports/` → download CSV and verify.

**Region:** Sydney `ap-southeast-2`

## Resources used

- **S3 bucket:** `yash-ec2-inventory-report-2026` (reused from Assessment 4 and 5, not newly created)
- **S3 folder:** `security-group-audit-reports/`
- **IAM role:** `Lambda-EC2-Inventory-Role` (reused from Assessment 4 and 5)
- **Lambda function:** `security-group-audit`
- **Runtime:** Python 3.13, x86_64, author from scratch
- **Handler:** `lambda_function.lambda_handler`
- **Test event:** `SecurityGroupAuditTest` with `{}`
- **Trigger:** none — manual invocation only
- **Schedule / alarm:** none

## Step 1 — Reuse S3 bucket

The same report bucket from Assessment 4 and 5 was reused:

```text
yash-ec2-inventory-report-2026
```

This assessment's reports go into a separate folder inside the bucket:

```text
security-group-audit-reports/
```

An S3 folder is only a prefix in the object name. It is created automatically when Lambda uploads the first CSV with that prefix, so no folder had to be created manually.

## Step 2 — Reuse IAM execution role

The same execution role from Assessment 4 and 5 was reused:

```text
Lambda-EC2-Inventory-Role
```

- **Trusted entity:** AWS Lambda
- **Purpose:** Lambda assumes this role when it runs. No access keys are stored in code.

Attached policies:

1. `AmazonEC2ReadOnlyAccess` — allows Lambda to describe/read EC2 resources, including security groups.
2. `AWSLambdaBasicExecutionRole` — allows Lambda to write CloudWatch logs.
3. Custom policy `Lambda-EC2-Inventory-S3-Upload` — allows only `s3:PutObject` to the report bucket objects.

## IAM policy code

Custom S3 upload policy `Lambda-EC2-Inventory-S3-Upload`, final version used for this assessment:

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "AllowUploadInventoryAndEBSReports",
            "Effect": "Allow",
            "Action": [
                "s3:PutObject"
            ],
            "Resource": [
                "arn:aws:s3:::yash-ec2-inventory-report-2026/*",
                "arn:aws:s3:::yash-ec2-inventory-report-2026/unattached-ebs-reports/*"
            ]
        }
    ]
}
```

This is least privilege: Lambda can upload objects only into this bucket. It does not get full S3 access, and it cannot delete objects.

The first resource line `yash-ec2-inventory-report-2026/*` means all objects in the bucket, so it already covers the `security-group-audit-reports/` folder used in this assessment. That is why the same policy worked without any change for Assessment 6.

## Step 3 — Create Lambda function

Created Lambda function:

```text
security-group-audit
```

Settings used:

- **Runtime:** Python 3.13
- **Architecture:** x86_64
- **Creation:** author from scratch
- **Execution role:** existing role `Lambda-EC2-Inventory-Role`
- **Handler:** `lambda_function.lambda_handler`
- **Invocation:** manual test invoke
- **Test event name:** `SecurityGroupAuditTest`
- **Test event JSON:** `{}`

No trigger, schedule or alarm was created for this assessment.

## Lambda code

The code uses Boto3 EC2 and S3 clients. It calls `describe_security_groups` to list all security groups, then checks every inbound rule. Only rules with CIDR `0.0.0.0/0` are collected, because `0.0.0.0/0` means open to the whole internet.

CSV columns, in order:

1. SecurityGroupID
2. Name
3. VPCID
4. Protocol
5. Port
6. CIDR
7. SecurityStatus

Full Lambda code:

```python
import boto3
import csv
import io
from datetime import datetime, timezone

ec2 = boto3.client('ec2')
s3 = boto3.client('s3')

BUCKET_NAME = 'yash-ec2-inventory-report-2026'
S3_FOLDER = 'security-group-audit-reports/'

def lambda_handler(event, context):

    # Get all security groups
    response = ec2.describe_security_groups()

    report = []

    for sg in response['SecurityGroups']:

        sg_id = sg['GroupId']
        sg_name = sg.get('GroupName', 'N/A')
        vpc_id = sg.get('VpcId', 'N/A')

        # Check inbound rules
        for rule in sg.get('IpPermissions', []):

            protocol = rule.get('IpProtocol', 'N/A')
            from_port = rule.get('FromPort', 'N/A')
            to_port = rule.get('ToPort', 'N/A')

            for ip_range in rule.get('IpRanges', []):

                cidr = ip_range.get('CidrIp')

                if cidr == '0.0.0.0/0':

                    if protocol == '-1':
                        port = 'All'
                    elif from_port == to_port:
                        port = str(from_port)
                    else:
                        port = f'{from_port}-{to_port}'

                    if protocol == '-1':
                        protocol_name = 'All'
                    else:
                        protocol_name = protocol

                    if protocol == '-1' or (
                        protocol == 'tcp' and
                        (from_port == 22 or from_port == 3389)
                    ):
                        security_status = 'SSH/RDP or All Ports'
                    else:
                        security_status = 'Public Access'

                    report.append({
                        'SecurityGroupID': sg_id,
                        'Name': sg_name,
                        'VPCID': vpc_id,
                        'Protocol': protocol_name,
                        'Port': port,
                        'CIDR': cidr,
                        'SecurityStatus': security_status
                    })

    # Generate CSV
    output = io.StringIO()

    fieldnames = [
        'SecurityGroupID',
        'Name',
        'VPCID',
        'Protocol',
        'Port',
        'CIDR',
        'SecurityStatus'
    ]

    writer = csv.DictWriter(output, fieldnames=fieldnames)
    writer.writeheader()
    writer.writerows(report)

    csv_content = output.getvalue()

    # Generate timestamped filename
    timestamp = datetime.now(timezone.utc).strftime('%Y%m%d_%H%M%S')

    file_name = f'security_group_audit_{timestamp}.csv'

    s3_key = S3_FOLDER + file_name

    # Upload CSV to S3
    s3.put_object(
        Bucket=BUCKET_NAME,
        Key=s3_key,
        Body=csv_content.encode('utf-8'),
        ContentType='text/csv'
    )

    return {
        'statusCode': 200,
        'body': {
            'message': 'Security Group Audit completed successfully',
            'total_security_groups': len(response['SecurityGroups']),
            'public_rules_found': len(report),
            's3_bucket': BUCKET_NAME,
            's3_file': s3_key
        }
    }
```

Code explanation, part by part:

- `boto3.client('ec2')` and `boto3.client('s3')` — Boto3 clients to talk to EC2 and S3. Permission comes from the IAM execution role, no access keys in code.
- `describe_security_groups()` — lists all security groups in the region.
- `IpPermissions` — inbound rules of a security group. Inbound means who can come inside, so only inbound is checked.
- `IpRanges` and `CidrIp` — the source IP range allowed by the rule. If it is `0.0.0.0/0`, the port is open to the whole internet.
- Protocol `-1` means all protocols and all ports, so the code writes protocol `All` and port `All`.
- If from port and to port are the same, it is a single port, for example `22`. If different, it is a port range, for example `8000-8010`.
- `SecurityStatus` is an extra column: `SSH/RDP or All Ports` when all ports are open or TCP 22 (SSH) / 3389 (RDP) is open, because login ports open to the internet are most risky. Other public rules, like HTTP 80, are marked `Public Access`.
- `io.StringIO()` and `csv.DictWriter` — creates the CSV in memory with the 7 columns. No file is saved inside Lambda.
- Timestamp file name uses UTC date and time, so every run creates a new file and the old report is not overwritten.
- `s3.put_object` — uploads the CSV to the `security-group-audit-reports/` folder in the bucket.
- Return value shows `statusCode` 200, total security groups checked, public rules found, bucket name and file path.

Note: this code checks IPv4 `0.0.0.0/0` only. IPv6 `::/0` is not checked in this version.

## Step 4 — Test the Lambda function

Ran the manual test event `SecurityGroupAuditTest` with `{}`.

Test succeeded ✅

```text
statusCode: 200
message: Security Group Audit completed successfully
total_security_groups: 10
public_rules_found: 3
```

So 10 security groups were checked and 3 public inbound rules were found.

## Step 5 — Verify S3 CSV

After the successful test, in S3 bucket `yash-ec2-inventory-report-2026` → folder `security-group-audit-reports/`:

```text
security_group_audit_20261229_083727.csv
```

- Downloaded the CSV.
- Opened it in a spreadsheet and verified 7 columns: SecurityGroupID, Name, VPCID, Protocol, Port, CIDR and SecurityStatus.
- The 3 public rules found, all with CIDR `0.0.0.0/0`:

| Protocol | Port | SecurityStatus |
|---|---|---|
| All | All | SSH/RDP or All Ports |
| tcp | 22 | SSH/RDP or All Ports |
| tcp | 80 | Public Access |

The security groups list in the EC2 console was also checked to confirm the inbound rules: all traffic open, TCP 22 open, and HTTP 80 open from `0.0.0.0/0`.

## Troubleshooting / notes

- **IAM policy checking:** before creating the function, the existing role's policies were checked in IAM → Roles → `Lambda-EC2-Inventory-Role` → Permissions, and confirmed `AmazonEC2ReadOnlyAccess`, `AWSLambdaBasicExecutionRole` and `Lambda-EC2-Inventory-S3-Upload` were attached. The same role and policy from Assessment 4 and 5 were reused, so no new role was needed.
- **Why SSH/RDP is marked separately:** HTTP 80 open can be intentional for a web server, but SSH 22 and RDP 3389 are login ports. Open to `0.0.0.0/0` means anyone on the internet can try to login, so they are marked most risky.
- No Lambda execution error, IAM denial or code error happened in this assessment.

## Result

Assessment 6 completed successfully:

- Python Lambda `security-group-audit` created with Boto3.
- IAM role and S3 bucket reused.
- All 10 security groups listed and inbound rules checked.
- Public rules with CIDR `0.0.0.0/0` identified, including SSH 22 open to the internet.
- Security Group ID, Name, VPC ID, Protocol, Port, CIDR and SecurityStatus collected.
- Timestamped CSV generated and uploaded to S3.
- Test succeeded, 3 public rules found.
- Downloaded CSV verified.

## Cleanup note

Lambda, S3 and IAM in this assessment are low-cost and no hourly resource was created by this task. Keep the function, bucket, role and CSV for sir checking, because the same role and bucket are reused in the other Lambda assessments. The public rules found in the report should be fixed in real use: SSH should be allowed only from my IP, not from `0.0.0.0/0`.
