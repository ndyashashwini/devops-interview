## What I did — simple

1. **Reused S3 bucket** `yash-ec2-inventory-report-2026` · folder `unattached-ebs-reports/`
2. **Reused IAM role** `Lambda-EC2-Inventory-Role` from Assessment 4
3. **Policies** EC2 read-only · S3 `PutObject` only to this bucket · basic execution role for CloudWatch logs
4. **Test volume** all 8 existing volumes were in-use, so created one 1 GiB gp3 volume and left it unattached (`available`)
5. **Lambda** `Unattached-EBS-Volume-Report` · Python 3.13 · Boto3 · timeout 1 minute
6. **Code** `describe_volumes` with filter `status = available` → CSV with 6 columns
7. **Upload** timestamped CSV to S3 with `put_object`
8. **Test** `Test-EBS-Report` succeeded ✅ found 1 unattached volume
9. **Proof** CSV appeared in S3 · downloaded and opened

## 🎤 1-minute speak

“Sir, for the unattached EBS volume report I reused the same S3 bucket and IAM execution role from Assessment 4. The role can read EC2 volumes, upload only to my report bucket, and write CloudWatch logs. First all my existing volumes were in-use, so I created one small 1 GiB gp3 test volume and left it unattached, in available state. My Python Lambda uses Boto3 `describe_volumes` with a filter for status available, collects Volume ID, Size, Volume Type, Availability Zone, Creation Date and State, creates a timestamped CSV in memory, and uploads it to the unattached-ebs-reports folder in S3. I tested it manually, it found one unattached volume, and I downloaded and verified the CSV.”

## Short code idea

```python
response = ec2.describe_volumes(
    Filters=[
        {
            "Name": "status",
            "Values": ["available"]
        }
    ]
)

s3.put_object(
    Bucket="yash-ec2-inventory-report-2026",
    Key=object_key,
    Body=csv_buffer.getvalue(),
    ContentType="text/csv"
)
```

## If sir asks

- **What is an unattached EBS volume?** A volume not attached to any EC2 instance. Its state is `available`. It still costs storage money, so finding it helps cleanup.
- **Why filter `available`?** `available` means unattached. `in-use` means attached to an instance.
- **Why create a test volume?** All 8 existing volumes were in-use, so the report would have been empty. One small volume was created and left unattached to prove the report.
- **Why reuse role and bucket?** Same permissions were already correct, so no duplicate role or bucket was needed.
- **Why least privilege?** S3 upload only to this one bucket, not all S3.
- **Why timestamp file name?** Every run creates a new report, old report is not overwritten.
- **Trigger?** Manual test invoke only. No schedule or trigger in this assessment.
- **Cleanup?** Delete the test volume after demo and documentation, because it charges small storage cost.
