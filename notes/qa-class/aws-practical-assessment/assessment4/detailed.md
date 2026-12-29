## Architecture

![EC2 Inventory Report architecture](architecture.png)

**Flow:** Manual Lambda test invoke → Lambda reads EC2 inventory with Boto3 → creates CSV in memory → uploads timestamped CSV to S3 → download CSV and verify.

**Region:** Sydney `ap-southeast-2`

## Resources created

- **S3 bucket:** `yash-ec2-inventory-report-2026`
- **Block Public Access:** ON
- **IAM role:** `Lambda-EC2-Inventory-Role`
- **Lambda function:** `EC2-Inventory-Report`
- **Runtime:** Python 3.13, x86_64
- **Handler:** `lambda_function.lambda_handler`
- **Test event:** `EC2-Inventory-Test` with `{}`
- **Trigger:** none — manual invocation only
- **Schedule / alarm:** none

## Step 1 — Create S3 bucket

Created the destination bucket:

```text
yash-ec2-inventory-report-2026
```

Block Public Access was kept ON, so the inventory CSV is not public. Lambda uploads the report into this bucket using its IAM role permission.

## Step 2 — Create IAM execution role

Created IAM role:

```text
Lambda-EC2-Inventory-Role
```

- **Trusted entity:** AWS Lambda
- **Purpose:** Lambda assumes this role when it runs. No access keys are stored in code.

Attached policies:

1. `AmazonEC2ReadOnlyAccess` — allows Lambda to describe/read EC2 inventory.
2. Custom policy `Lambda-EC2-Inventory-S3-Upload` — allows only `s3:PutObject` to the report bucket objects.
3. `AWSLambdaBasicExecutionRole` — added later so Lambda can write CloudWatch logs.

Custom S3 upload policy:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowLambdaInventoryCsvUpload",
      "Effect": "Allow",
      "Action": "s3:PutObject",
      "Resource": "arn:aws:s3:::yash-ec2-inventory-report-2026/*"
    }
  ]
}
```

This is least privilege: Lambda can upload objects only into this bucket. It does not get full S3 access.

## Step 3 — Create Lambda function

Created Lambda function:

```text
EC2-Inventory-Report
```

Settings used:

- **Runtime:** Python 3.13
- **Architecture:** x86_64
- **Execution role:** existing role `Lambda-EC2-Inventory-Role`
- **Handler:** `lambda_function.lambda_handler`
- **Invocation:** manual test invoke
- **Test event name:** `EC2-Inventory-Test`
- **Test event JSON:** `{}`

No trigger, schedule or alarm was created for this assessment.

## Step 4 — Lambda Python code

The code uses Boto3 EC2 and S3 clients. It calls `describe_instances` with a state filter for running, stopped and terminated instances. Terminated instances appear only while AWS still retains them in the API result.

CSV columns, in order:

1. Instance ID
2. Name
3. Type
4. State
5. Availability Zone
6. Private IP
7. Public IP

Full code:

```python
import boto3
import csv
import io
from datetime import datetime, timezone

ec2 = boto3.client("ec2")
s3 = boto3.client("s3")

BUCKET_NAME = "yash-ec2-inventory-report-2026"


def lambda_handler(event, context):
    response = ec2.describe_instances(
        Filters=[
            {
                "Name": "instance-state-name",
                "Values": ["running", "stopped", "terminated"]
            }
        ]
    )

    csv_buffer = io.StringIO()
    writer = csv.writer(csv_buffer)

    writer.writerow([
        "Instance ID",
        "Name",
        "Type",
        "State",
        "Availability Zone",
        "Private IP",
        "Public IP"
    ])

    for reservation in response.get("Reservations", []):
        for instance in reservation.get("Instances", []):
            name = ""
            for tag in instance.get("Tags", []):
                if tag.get("Key") == "Name":
                    name = tag.get("Value", "")
                    break

            writer.writerow([
                instance.get("InstanceId", ""),
                name,
                instance.get("InstanceType", ""),
                instance.get("State", {}).get("Name", ""),
                instance.get("Placement", {}).get("AvailabilityZone", ""),
                instance.get("PrivateIpAddress", ""),
                instance.get("PublicIpAddress", "")
            ])

    timestamp = datetime.now(timezone.utc).strftime("%Y-%m-%d-%H-%M-%S")
    file_name = f"ec2-inventory-{timestamp}.csv"

    s3.put_object(
        Bucket=BUCKET_NAME,
        Key=file_name,
        Body=csv_buffer.getvalue(),
        ContentType="text/csv"
    )

    return {
        "statusCode": 200,
        "body": f"EC2 inventory report uploaded to S3: {file_name}"
    }
```

## Step 5 — First test and troubleshooting

First manual test failed with a Lambda timeout:

```text
Task timed out after 3000 milliseconds
```

Then CloudWatch log group was not available as expected. Reason: the Lambda execution role did not yet have the basic execution permission needed to write logs.

Fixes done:

1. Attached `AWSLambdaBasicExecutionRole` to `Lambda-EC2-Inventory-Role`.
2. Checked CloudWatch logs. Logs showed timeout, not a Python code error.
3. Increased Lambda timeout from **3 seconds** to **30 seconds**.
4. Ran the test again.

After this, Lambda execution succeeded.

## Step 6 — Verify S3 CSV

After successful test:

- Timestamped CSV file appeared in bucket `yash-ec2-inventory-report-2026`.
- File name pattern:

```text
ec2-inventory-YYYY-MM-DD-HH-MM-SS.csv
```

- Downloaded the CSV.
- Verified the CSV opened correctly with 7 columns: Instance ID, Name, Type, State, Availability Zone, Private IP and Public IP.

## Result

Assessment 4 completed successfully:

- S3 bucket created with Block Public Access ON.
- IAM execution role created with EC2 read, limited S3 upload and CloudWatch logs permission.
- Python Lambda created with Boto3.
- EC2 inventory collected for running, stopped and terminated instances where retained.
- Timestamped CSV generated and uploaded to S3.
- Lambda test succeeded after timeout fix.
- Downloaded CSV verified.

## Cleanup note

Lambda, S3 and IAM in this assessment are low-cost and there is no hourly EC2 created by this task. Keep the function, bucket, role and CSV for sir checking. Delete later only if no longer needed: first save the CSV proof, then remove Lambda function, empty and delete bucket, and delete the custom policy/role if not reused.

## Note about Assessment 3

Assignment 3 Transit Gateway was kept on hold because creating a Transit Gateway was blocked by an explicit deny policy in the account setup. That is why Assessment 4 is shown here without an Assessment 3 bubble.
