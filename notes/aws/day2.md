# AWS Day 2 — Learning List

Topic: AWS · Class day: Day 2
Source: Her handwritten notes pics (IMG_8895–IMG_8899, Drive AWS-DAY-02 folder). No recording for Day 2 — sir forgot to record, as written in notes. Examples below are as in her notes.

## 1. IAM Role — permission for service to access another service
- One-line: In AWS each service is independent; a role gives one service permission to access another service.
- Interview Q: What is an IAM role? Why do we need it?
- Speak answer: In AWS, each service is independent of each other. One service cannot access another service directly. Here we need to create a role and attach it, so permission is given through the role.
- Used for: Service-to-service access, temporary user access and account switching.
- Example (notes): Python program stored in S3 bucket, trying to run it gives permission denied — this is service accessing another service, so create role and attach to EC2 instance.
- Follow-up: Role vs user? User is for a person, role is assumed by service/user for permission.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8895

## 2. Services independent — permission denied by default
- One-line: AWS services do not have access to each other by default; access must be given.
- Interview Q: Why do we get permission denied when EC2 tries to access S3?
- Speak answer: Because in AWS each service is independent of each other. EC2 has no permission to access S3 by default, so we get permission denied. We create a role with required permission and attach it to the EC2 instance.
- Used for: Understanding why role/policy is needed before access works.
- Example (notes): Python code stored in S3 bucket, running it gave permission denied.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8895

## 3. S3 has no computation capability
- One-line: S3 is storage only; it cannot create or write its own code.
- Interview Q: Can S3 run code?
- Speak answer: S3 does not have computation capability. It cannot create or write its own code. Code runs on compute like EC2, and that EC2 needs role permission to access S3.
- Used for: Choosing right service — storage in S3, compute in EC2.
- Example (notes): Python code stored in S3, run from EC2 instance.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8895

## 4. Create role — IAM, Roles, Create role steps
- One-line: IAM → Roles → Create role → use case select EC2 → permission select required → role name → Create.
- Interview Q: How do you create an IAM role for EC2?
- Speak answer: Go to IAM, then Roles, click Create role. In use case select EC2, in permission select the required permission, give a name for the role we are creating, and click Create. Role is created.
- Used for: Giving EC2 permission to access other services like S3.
- Variations: Use case changes based on who will assume role — EC2 service, account, etc.
- Example (notes): IAM → Roles → create role → use case EC2 → permission → role name → click Create, role created.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8895

## 5. Attach role to EC2 instance
- One-line: After creating role, go to EC2 instance, attach the created role and update instance.
- Interview Q: How do you attach a role to an EC2 instance?
- Speak answer: First create the role in IAM. Then go to the EC2 instance, attach the created role and update the EC2 instance. Now the instance gets permission through that role.
- Used for: EC2 accessing S3 without storing access keys in instance.
- Example (notes): Go to EC2 instance → attach created role → update EC2 instance.
- Follow-up: Can we attach role when we launch instance? This was assessment question in notes.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8895

## 6. User accessing service vs service accessing service
- One-line: User with permission accessing S3 is user-access; EC2 accessing S3 is service-access needing role.
- Interview Q: What is difference between user accessing a service and service accessing a service?
- Speak answer: If I login with AWS configure and I have permission, I can access S3 — this is example of user accessing service. If EC2 instance wants to access S3, that is service accessing another service, and here role is needed.
- Used for: Deciding user permission vs role.
- Example (notes): AWS configure → S3 is user access; EC2 python → S3 is service access.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8896

## 7. Use cases of Roles — three main uses
- One-line: Roles used between services, temporary permission to users, and short-duration access.
- Interview Q: What are the use cases of IAM roles?
- Speak answer: Roles can be used between services. We can give temporary permissions to users. And we can give access to a user for short duration of time. Account switching also uses roles.
- Used for: Service access, temporary credentials, cross-account access.
- Example (notes): EC2 to S3, person2 temporary work, account1 to account2 switching.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8896

## 8. Temporary credentials — short time access without permanent credentials
- One-line: Admin creates temporary credentials so another person can work temporarily without permanent credentials.
- Interview Q: How do you give temporary access to a user?
- Speak answer: Me being admin, I do not like person2 having permanent credentials. But I want person2 to work temporarily on my account. So we create temporary credentials using a role, for short duration.
- Used for: Short-time work access, security.
- Example (notes): Person2 works temporarily on admin account using temp credentials.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8896

## 9. aws sts assume-role command
- One-line: `aws sts assume-role` with role name and duration generates temporary credentials.
- Interview Q: Which command generates temporary credentials from a role?
- Speak answer: We use aws sts assume-role command with role name and duration. Temporary credentials are generated — access key, secret key and session token.
- Used for: Assuming a role from CLI.
- Variations: Duration decides how long temp credentials are valid.
- Example (notes): `aws sts assume-role --role <rolename> -duration` as written in notes.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8896

## 10. Temporary credential parts — access key, secret key, session token
- One-line: Temp credential has three parts: access key, secret key and session token.
- Interview Q: What does temporary credential contain?
- Speak answer: When we assume role, temporary credential is generated. It contains access key, secret key and session token. Session token is extra compared to permanent credentials.
- Used for: Logging in / working with temp access.
- Example (notes): Temp → Access key, Secret key, Session token — temp credential generated.
- Follow-up: How is temp different from permanent? Temp expires after duration and has session token.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8896

## 11. Assume role — person2 assumed as me
- One-line: Person2 is not logging in as themselves; they are assumed as admin and access account assuming as admin.
- Interview Q: What happens when a user assumes a role?
- Speak answer: Person2 is not logging in to the account as person2. Here person2 was assumed as me, and they will access the account assuming as me, with role permissions for that duration.
- Used for: Temporary delegated access.
- Example (notes): Assessment — create role, generate temp credentials, use temp credentials to login to account.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8896

## 12. Account switching using roles
- One-line: Roles help switch from AWS Account 1 to Account 2 without separate login credentials.
- Interview Q: How do you switch between AWS accounts?
- Speak answer: Now I am in account1 and I need to login to account2. Here we can use roles to switch from Account 1 to Account 2. This is account switching using roles.
- Used for: Cross-account access, managing multiple accounts.
- Example (notes): AWS Account 1 and AWS Account 2 boxes, switch using roles.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8896

## 13. Cross-account service access — Python in Account1, S3 in Account2
- One-line: Python/EC2 in Account1 accessing S3 in Account2 needs switch account role and trust relationship.
- Interview Q: EC2 in one account needs S3 in another account. How?
- Speak answer: Here python of Account1 needs to access S3 of Account2. We need to create switch account role and create trust relationship, so EC2 instance can access S3 in the other account.
- Used for: Cross-account service access.
- Example (notes): AWS-1 box with Python, AWS-2 box with S3, EC2 instance access S3.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8897

## 14. Trust relationship — on whom we want to give permission
- One-line: Trust relationship says who can assume the role — EC2 instance or account.
- Interview Q: What is trust relationship in IAM role?
- Speak answer: In IAM, permissions and trust relationship together decide access. Trust relationship is on whom we want to give permission — it can be EC2 instance or an account. Only trusted entity can assume that role.
- Used for: Controlling who can assume role.
- Variations: Trust for EC2 service, trust for another account.
- Example (notes): Trust relationship → EC2 instance, Account.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8897

## 15. IAM policies, permissions, roles — check for permission issues
- One-line: For any permission problem, check IAM policies, permissions and roles.
- Interview Q: Access denied in AWS, what will you check first?
- Speak answer: I will check IAM policies, permissions and roles. Service access needs correct role attached, correct permission policy, and correct trust relationship. If any one is missing, permission denied comes.
- Used for: Troubleshooting permission denied.
- Example (notes): IAM policies, permissions, Roles → need to check for permission.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8897

## 16. CloudWatch — monitoring tool
- One-line: CloudWatch is AWS monitoring tool for resources and applications.
- Interview Q: What is CloudWatch?
- Speak answer: CloudWatch is a monitoring tool in AWS. It monitors services and resources automatically and sends info to CloudWatch. CloudWatch is infra monitoring for resources, and logs for applications.
- Used for: Monitoring CPU, disk and other metrics, alarms, logs.
- Example (notes): EC2 CPU utilization and disk utilization metrics monitored.
- Follow-up: CloudWatch vs CloudTrail? CloudWatch monitoring, CloudTrail auditing.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8898

## 17. CloudTrail — auditing tool
- One-line: CloudTrail is auditing tool; it tracks what happened, who made changes, what actions performed.
- Interview Q: What is CloudTrail?
- Speak answer: CloudTrail is an auditing tool. It is a service used to track what is happening, who is making changes and what actions were performed in the account.
- Used for: Audit, security checking, finding who deleted/changed resource.
- Example (notes): Create S3 bucket, permission change, delete S3 tracked as events.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8898, IMG_8899

## 18. Metrics — CPU and disk utilization
- One-line: Metrics are measurable values like CPU utilization and disk utilization of a service.
- Interview Q: What are metrics in CloudWatch?
- Speak answer: CPU utilization and disk utilization are metrics. Like this there are lot of metrics to monitor a single service like EC2, S3. Monitoring all individual metrics manually is difficult.
- Used for: Knowing health/performance of resource.
- Example (notes): EC2 shell → top → 80% → email SMTP → user, manual process for one metric.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8898

## 19. Manual monitoring problem — shell script for each process
- One-line: Manual monitoring means writing shell script and cron for each metric; monitoring tool makes it automatic.
- Interview Q: Why do we need CloudWatch when shell script can monitor?
- Speak answer: Manually we write shell script for each and every process, like top command checking 80 percent and sending email. It will be difficult to monitor all metrics manually. Monitoring tool makes this easy — AWS will automatically monitor and send info to CloudWatch.
- Used for: Automatic monitoring without many scripts.
- Example (notes): EC2 → shell → top → 80% → email (SMTP) → user, cron tab — one metric manual process.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8898

## 20. CloudWatch auto monitoring from service start to stop
- One-line: When we create a service, CloudWatch starts monitoring it individually from start to stop.
- Interview Q: When does CloudWatch start monitoring a service?
- Speak answer: When we create a service, CloudWatch will creep in and start monitoring from service start to stop, individually for each service. We do not need to set up basic monitoring manually.
- Used for: Default metrics for EC2, S3 and other services.
- Example (notes): Single service like EC2, S3 monitored individually.
- Must know: No · Asked: 0 · 📍 Notes pic IMG_8898

## 21. CloudWatch Alarm — create alarm on metric
- One-line: CloudWatch → Alarm → Create alarm sets trigger condition on a metric.
- Interview Q: How do you create a CloudWatch alarm?
- Speak answer: Go to CloudWatch, then Alarm, then create alarm. We set triggering condition on a metric. When service hits the triggering set, alarm action runs.
- Used for: Alert/action when CPU or other metric crosses limit.
- Example (notes): CloudWatch → Alarm → create alarm.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8898

## 22. Alarm Lambda action — run script when trigger hits
- One-line: Alarm can trigger Lambda action; write script and run script when service hits triggering set.
- Interview Q: What action can CloudWatch alarm take?
- Speak answer: CloudWatch alarm can have Lambda action. We write script in Lambda and run script when service hits the triggering set. So action is automatic, not only email alert.
- Used for: Automatic remediation/action on alarm.
- Example (notes): Lambda action → write script → run when service hit triggering set.
- Must know: No · Asked: 0 · 📍 Notes pic IMG_8898

## 23. Auto Scaling in EC2 — CPU above 90 percent system slow
- One-line: If EC2 CPU utilization goes above 90 percent, system becomes slow; Auto Scaling helps.
- Interview Q: Why Auto Scaling in EC2?
- Speak answer: If EC2 instance CPU utilization is greater than 90 percent, system becomes slow. Auto Scaling in EC2 helps handle load by scaling instances based on metric like CPU.
- Used for: Handling high load, keeping application fast.
- Example (notes): EC2 CPU utilization >90% → system become slow.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8898

## 24. CloudWatch Logs — integrate logs of a service
- One-line: We can integrate logs to CloudWatch of a particular service; logs are for applications.
- Interview Q: What is CloudWatch Logs used for?
- Speak answer: We can also integrate logs to CloudWatch of a particular service. CloudWatch is infra monitoring for resources, and logs are for applications. Both come in same monitoring tool.
- Used for: Application log checking in one place.
- Example (notes): CloudWatch → infra monitoring for resource, logs for applications.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8898

## 25. CloudTrail Event History — default 90 days
- One-line: By default only 90 days of activity is stored in Event History; previous will be deleted.
- Interview Q: How long does CloudTrail store event history by default?
- Speak answer: CloudTrail Event History stores activity by default only for 90 days. Previous activity will be deleted. By default AWS will track only management events that too till 90 days.
- Used for: Checking recent account activity.
- Example (notes): CloudTrail → Event history → 90 days activity stored.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8899

## 26. Own trail — for particular time period events
- One-line: Create own trail if we want events for a particular time period beyond default.
- Interview Q: Why create your own CloudTrail trail?
- Speak answer: Need to create own trails if we want the particular time period events. If we want data events or particular time period management events, we need to create new trail.
- Used for: Longer audit history, data event tracking.
- Example (notes): Create own trail for particular time period.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8899

## 27. Management events — create, permission, delete bucket
- One-line: Management events track resource actions like create S3 bucket, permission change, delete S3.
- Interview Q: What are management events in CloudTrail?
- Speak answer: Create S3 bucket, permission S3 and delete S3 are management events. If I delete or modify bucket, it was tracked in management event. By default AWS tracks only management events.
- Used for: Auditing resource-level changes.
- Example (notes): Create S3 bucket, permission S3, delete S3 → management event.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8899

## 28. Data events — activity at data level inside service
- One-line: Data events track activity at data level inside service, like data inside bucket modified.
- Interview Q: What are data events in CloudTrail?
- Speak answer: Data events track the activity at data level inside a service. If data inside bucket was modified, it is tracked in data event. Data events are not tracked by default; we need to create new trail for them.
- Used for: Tracking object/data level changes.
- Example (notes): Data inside bucket modified → data event; bucket delete/modify → management event.
- Follow-up: Management vs data event? Bucket action is management, data inside bucket is data.
- Must know: Yes · Asked: 0 · 📍 Notes pic IMG_8899

## 29. Insights and Network events in CloudTrail
- One-line: Apart from management and data events, there are Insights and Network events also.
- Interview Q: What types of events are there in CloudTrail?
- Speak answer: CloudTrail has management events and data events. There are Insights and Network events also, as noted in class. By default only management events are tracked till 90 days.
- Used for: Knowing event types for audit design.
- Example (notes): There are insights, network events also.
- Must know: No · Asked: 0 · 📍 Notes pic IMG_8899
