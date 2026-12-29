## Architecture

![Unattached EBS Volume Report architecture](architecture.png)

**Flow:** Manual Lambda test invoke → Lambda lists EBS volumes with state `available` using Boto3 → creates CSV in memory → uploads timestamped CSV to S3 folder `unattached-ebs-reports/` → download CSV and verify.

**Region:** Sydney `ap-southeast-2`

## Resources used

- **S3 bucket:** `yash-ec2-inventory-report-2026` (reused from Assessment 4, not newly created)
- **S3 folder:** `unattached-ebs-reports/`
- **IAM role:** `Lambda-EC2-Inventory-Role` (reused from Assessment 4)
- **Lambda function:** `Unattached-EBS-Volume-Report`
- **Runtime:** Python 3.13, x86_64, author from scratch
- **Memory:** 128 MB
- **Timeout:** 1 minute (60 seconds)
- **Handler:** `lambda_function.lambda_handler`
- **Test event:** `Test-EBS-Report` with `{}`
- **Test volume:** 1 GiB, gp3, `ap-southeast-2b`, state `available`, deliberately not attached
- **Trigger:** none — manual invocation only
- **Schedule / alarm:** none

## Step 1 — Reuse S3 bucket

The same report bucket from Assessment 4 was reused:

```text
yash-ec2-inventory-report-2026
```

This assessment's reports go into a separate folder inside the bucket:

```text
unattached-ebs-reports/
```

An S3 folder is only a prefix in the object name. It is created automatically when Lambda uploads the first CSV with that prefix, so no folder had to be created manually. The Assessment 4 CSV in the bucket was left untouched.

## Step 2 — Reuse IAM execution role

The same execution role from Assessment 4 was reused:

```text
Lambda-EC2-Inventory-Role
```

- **Trusted entity:** AWS Lambda
- **Purpose:** Lambda assumes this role when it runs. No access keys are stored in code.

Attached policies:

1. `AmazonEC2ReadOnlyAccess` — allows Lambda to describe/read EC2 resources, including `ec2:DescribeVolumes` for EBS volumes.
2. `AWSLambdaBasicExecutionRole` — allows Lambda to write CloudWatch logs.
3. Custom policy `Lambda-EC2-Inventory-S3-Upload` — allows only `s3:PutObject` to the report bucket objects. This policy was updated for this assessment.

## IAM policy code

Custom S3 upload policy `Lambda-EC2-Inventory-S3-Upload`, updated version used for this assessment:

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "AllowUploadInventory",
            "Effect": "Allow",
            "Action": "s3:PutObject",
            "Resource": [
                "arn:aws:s3:::yash-ec2-inventory-report-2026/*",
                "arn:aws:s3:::yash-ec2-inventory-report-2026/unattached-ebs-reports/*"
            ]
        }
    ]
}
```

This is least privilege: Lambda can upload objects only into this bucket. It does not get full S3 access, and it cannot delete objects.

Small note: the second resource line for `unattached-ebs-reports/*` is already covered by the first line `yash-ec2-inventory-report-2026/*`, because `/*` means all objects in the bucket. Keeping both lines is harmless. One reusable policy was kept for all Lambda report assessments instead of creating a separate policy for every assignment.

## Step 3 — Create a test unattached volume

First the existing EBS volumes were checked in EC2 → Volumes. All 8 existing volumes were `in-use`, meaning attached to instances. So there was no unattached volume for the report to find, and the CSV would have had only the header row.

To prove the report properly, one small test volume was created:

- **Size:** 1 GiB
- **Type:** gp3
- **Availability Zone:** `ap-southeast-2b`
- **State:** `available`
- **Attached to:** nothing — deliberately left unattached

Volume states to remember:

- `available` — unattached, not connected to any instance. This is what the report collects.
- `in-use` — attached to an instance.

An unattached volume still charges storage cost, so finding unattached volumes helps cleanup and saves money.

## Step 4 — Create Lambda function

Created Lambda function:

```text
Unattached-EBS-Volume-Report
```

Settings used:

- **Runtime:** Python 3.13
- **Architecture:** x86_64
- **Creation:** author from scratch
- **Execution role:** existing role `Lambda-EC2-Inventory-Role`
- **Memory:** 128 MB
- **Timeout:** 1 minute (60 seconds)
- **Handler:** `lambda_function.lambda_handler`
- **Invocation:** manual test invoke
- **Test event name:** `Test-EBS-Report`
- **Test event JSON:** `{}`

No trigger, schedule or alarm was created for this assessment.

## Lambda code

The code uses Boto3 EC2 and S3 clients. It calls `describe_volumes` with a filter for status `available`, so only unattached volumes are returned.

CSV columns, in order:

1. Volume ID
2. Size (GiB)
3. Volume Type
4. Availability Zone
5. Creation Date
6. State

Full Lambda code:

```python
import boto3
import csv
import io
from datetime import datetime, timezone


def lambda_handler(event, context):
    # Create AWS clients
    ec2 = boto3.client("ec2")
    s3 = boto3.client("s3")

    # Retrieve only unattached EBS volumes
    response = ec2.describe_volumes(
        Filters=[
            {
                "Name": "status",
                "Values": ["available"]
            }
        ]
    )

    volumes = response.get("Volumes", [])

    # Create CSV content in memory
    csv_buffer = io.StringIO()
    writer = csv.writer(csv_buffer)

    # CSV header
    writer.writerow([
        "Volume ID",
        "Size (GiB)",
        "Volume Type",
        "Availability Zone",
        "Creation Date",
        "State"
    ])

    # Add one row per unattached volume
    for volume in volumes:
        writer.writerow([
            volume.get("VolumeId", ""),
            volume.get("Size", ""),
            volume.get("VolumeType", ""),
            volume.get("AvailabilityZone", ""),
            volume.get("CreateTime", "").isoformat()
            if volume.get("CreateTime") else "",
            volume.get("State", "")
        ])

    # Generate timestamped filename
    timestamp = datetime.now(timezone.utc).strftime(
        "%Y-%m-%d-%H-%M-%S"
    )

    bucket_name = "yash-ec2-inventory-report-2026"
    object_key = (
        f"unattached-ebs-reports/"
        f"unattached-ebs-{timestamp}.csv"
    )

    # Upload CSV to S3
    s3.put_object(
        Bucket=bucket_name,
        Key=object_key,
        Body=csv_buffer.getvalue(),
        ContentType="text/csv"
    )

    return {
        "statusCode": 200,
        "body": (
            f"Successfully uploaded {object_key}. "
            f"Found {len(volumes)} unattached EBS volume(s)."
        )
    }
```

Code explanation, part by part:

- `boto3.client("ec2")` and `boto3.client("s3")` — Boto3 clients to talk to EC2 and S3. Permission comes from the IAM execution role, no access keys in code.
- `describe_volumes` with filter `status = available` — AWS itself filters and returns only unattached volumes.
- `io.StringIO()` — creates the CSV in memory. No file is saved inside Lambda.
- `csv.writer` — writes the header row, then one row per volume.
- `CreateTime` is converted with `isoformat()` so the date and time can be written as text in the CSV.
- Timestamp file name uses UTC date and time, so every run creates a new file and the old report is not overwritten.
- `s3.put_object` — uploads the CSV to the `unattached-ebs-reports/` folder in the bucket.
- Return value shows `statusCode` 200, the uploaded file path, and how many unattached volumes were found.

## Step 5 — Test the Lambda function

Ran the manual test event `Test-EBS-Report` with `{}`.

Test succeeded ✅

- Found **1 unattached EBS volume** — the 1 GiB gp3 test volume.
- Response confirmed the CSV was successfully uploaded to `unattached-ebs-reports/` in S3.

## Step 6 — Verify S3 CSV

After the successful test, in S3 bucket `yash-ec2-inventory-report-2026` → folder `unattached-ebs-reports/`:

```text
unattached-ebs-2026-12-29-07-51-34.csv
```

- Downloaded the CSV.
- Opened it in a spreadsheet and verified 6 columns: Volume ID, Size (GiB), Volume Type, Availability Zone, Creation Date and State.
- The row showed the test volume: size 1 GiB, type gp3, state `available`.

## Troubleshooting / notes

- **No unattached volume at first:** all 8 existing volumes were `in-use`. Fixed by creating one small 1 GiB gp3 test volume and leaving it unattached.
- **IAM policy confusion:** the role already had 3 policies attached. Checked IAM → Roles → `Lambda-EC2-Inventory-Role` → Permissions and confirmed `AmazonEC2ReadOnlyAccess`, `AWSLambdaBasicExecutionRole` and `Lambda-EC2-Inventory-S3-Upload`.
- **One reusable policy:** updating a customer-managed policy affects every function using it, so the old JSON was noted before updating, and Assessment 4 was kept working. The bucket-wide `/*` resource already covers the new folder.
- No Lambda execution error, IAM denial or code error happened in this assessment.

## Result

Assessment 5 completed successfully:

- Python Lambda `Unattached-EBS-Volume-Report` created with Boto3.
- IAM role and S3 bucket reused, custom upload policy updated.
- Unattached volumes listed using filter `status = available`.
- Volume ID, Size, Type, AZ, Creation Date and State collected.
- Timestamped CSV generated and uploaded to S3.
- Test succeeded, found 1 unattached volume.
- Downloaded CSV verified.

## Cleanup note

The test EBS volume is still unattached and charges a small storage cost. Delete it only after the demo and documentation are complete. Keep the Lambda function, IAM role, S3 bucket and CSV reports for sir checking, because the same role and bucket are reused in the other Lambda assessments.
