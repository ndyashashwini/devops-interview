## What I did — simple

1. **S3 bucket** `yash-ec2-inventory-report-2026` · Block Public Access **ON**
2. **IAM role** `Lambda-EC2-Inventory-Role` · trusted by Lambda
3. **Policies** EC2 read-only · S3 `PutObject` only to this bucket · basic execution role for CloudWatch logs
4. **Lambda** `EC2-Inventory-Report` · Python 3.13 · Boto3
5. **Code** `describe_instances` → running / stopped / terminated → CSV with 7 columns
6. **Upload** timestamped CSV to S3 with `put_object`
7. **Test** manual invoke · timeout increased 3s → 30s · success ✅
8. **Proof** CSV appeared in S3 · downloaded and verified 7 columns

## 🎤 1-minute speak

“Sir, I created an S3 bucket for the report and an IAM execution role for Lambda. The role can read EC2 inventory, upload only to my report bucket, and write CloudWatch logs. My Python Lambda uses Boto3 `describe_instances`, collects Instance ID, Name, Type, State, Availability Zone, Private IP and Public IP, creates a timestamped CSV in memory, and uploads it to S3. First it timed out at 3 seconds, so I checked CloudWatch logs, added the basic execution role, increased timeout to 30 seconds, tested again successfully, and verified the downloaded CSV.”

## Short code idea

```python
response = ec2.describe_instances(
    Filters=[{
        "Name": "instance-state-name",
        "Values": ["running", "stopped", "terminated"]
    }]
)

s3.put_object(
    Bucket="yash-ec2-inventory-report-2026",
    Key=file_name,
    Body=csv_buffer.getvalue(),
    ContentType="text/csv"
)
```

## If sir asks

- **Why IAM role?** Lambda needs permission; no access keys inside code.
- **Why least privilege?** S3 upload only to this one bucket, not all S3.
- **Why CloudWatch basic execution role?** Without it, Lambda logs cannot be written properly.
- **Why timeout 30 seconds?** First test timed out at 3 seconds before finishing.
- **Why timestamp file name?** Every run creates a new report, old report is not overwritten.
- **Terminated instances?** Included only while AWS still retains them in `describe_instances` results.
- **Trigger?** Manual test invoke only. No schedule, trigger or alarm in this assessment.
