# AWS Practical Assignment 4 — EC2 Inventory Report using Lambda

1. Create an S3 bucket as the destination for the CSV report.
2. Create an IAM execution role for Lambda with permission to describe EC2 instances and upload the report to S3.
3. Create a Python Lambda function using Boto3.
4. Collect EC2 inventory: Instance ID, Name, Type, State, Availability Zone, Private IP and Public IP.
5. Generate a CSV report for running, stopped and terminated instances where AWS still retains them.
6. Upload the timestamped CSV file to S3.
7. Test the Lambda function and verify the result and the downloaded CSV.

**Region:** Sydney `ap-southeast-2`
