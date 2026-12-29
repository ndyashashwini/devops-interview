## What I did — simple

1. **IAM user** `assignment7-user` created · no console password
2. **Policy** `AmazonEC2ReadOnlyAccess` attached directly to the user
3. **Group note** `Assignment7-Developers` group was **not created** — the User groups feature was not available in my account and activating advanced features asked for a paid upgrade, which I did not do. Direct policy attachment is an alternative, it does not fully satisfy group management.
4. **IAM role** `Assignment7-EC2-S3-Role` · trusted entity EC2 · policy `AmazonS3ReadOnlyAccess`
5. **CloudTrail** trail `Assignment7-CloudTrail` enabled · status Logging · logs go to an auto-created S3 log bucket
6. **EC2** `Assignment7-CloudTrail-EC2` · Amazon Linux 2023 · t3.micro · launched in Assignment-VPC public subnet
7. **Role attach** instance launched without an IAM profile first, then fixed with EC2 → Actions → Security → Modify IAM role
8. **Stop / start** instance stopped, then started again
9. **Proof in CloudTrail** Event history shows `RunInstances`, `StopInstances` and `StartInstances` for the same instance on 29 Dec 2026

## 🎤 1-minute speak

“Sir, in this assessment I worked with IAM and CloudTrail. I created an IAM user assignment7-user without a console password and attached the AmazonEC2ReadOnlyAccess managed policy directly to the user. The group part I could not complete because the User groups feature was not available in my account and it asked for a paid upgrade, so I used direct policy attachment as an alternative. Then I created an IAM role Assignment7-EC2-S3-Role with EC2 as the trusted entity and AmazonS3ReadOnlyAccess policy, so an EC2 instance can read S3 without storing access keys. I enabled a CloudTrail trail Assignment7-CloudTrail, launched an EC2 instance, attached the role using Modify IAM role, and stopped and started the instance. Finally, in CloudTrail Event history I identified the API activities RunInstances, StopInstances and StartInstances with their exact times. This proves CloudTrail records who did what API action and when.”

## If sir asks

- **Why is the group not created?** The User groups feature was not available in my account. Activating advanced features asked for a paid upgrade, which I did not do. So I attached the policy directly to the user as an alternative. I know this does not fully satisfy group management — in a normal account, the policy should be attached to the group and the user added to the group, so permissions are managed for many users together.
- **IAM user vs group vs role?** User is one person or application identity. Group is a collection of users who share the same policies. Role is a temporary identity that a service like EC2 or Lambda assumes; it has no password or permanent access keys.
- **What is a trusted entity?** It says who is allowed to assume the role. For `Assignment7-EC2-S3-Role`, the trusted entity is EC2, so only EC2 instances can use this role.
- **Why attach a role to EC2 instead of access keys?** The instance gets temporary credentials automatically. No access keys are stored on the server, so there is nothing to leak or rotate manually.
- **What does `AmazonS3ReadOnlyAccess` allow?** Read-only access to S3 — list buckets and get objects. It does not allow upload, delete or change.
- **What does `AmazonEC2ReadOnlyAccess` allow?** Read-only access to EC2 — describe and view instances and related resources. It does not allow launch, stop or terminate.
- **What is CloudTrail?** A service that records API activity in the AWS account — who made the call, what action, when, and from where. It is used for audit and security investigation.
- **CloudTrail vs CloudWatch?** CloudTrail records API calls (who did what). CloudWatch records metrics and logs (how the resource is performing).
- **Where do trail logs go?** To an S3 bucket that CloudTrail created automatically during quick create. Event history in the console shows the last 90 days of management events.
- **What is an instance profile?** The container that passes an IAM role to an EC2 instance. When we attach a role to EC2, AWS creates and associates the instance profile.
- **Commands used?** None. All work was done in the AWS Console.
