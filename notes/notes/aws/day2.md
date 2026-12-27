# 🎭 AWS Day 2 — Detailed Notes 🌈

Topic: AWS · Day 2 (IAM roles, CloudWatch, CloudTrail)
Source: **Your handwritten notes pictures only.** There is **no recording for Day 2 — sir forgot to record**, as written in your notes. So no recording times are given in these notes. Examples are as in your handwritten notes. No real keys or account numbers are written here — only placeholders.

**🌟 Today in one line:** Role gives permission between services, CloudWatch monitors, CloudTrail audits.

- 🔵 **Blue topics** = IAM role, service to service permission
- 🟢 **Green topics** = temporary credentials, account switching
- 🟠 **Orange topics** = CloudWatch monitoring, metrics, alarm, logs
- 🟣 **Purple topics** = CloudTrail auditing, event types

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — IAM Role: service accessing another service 🔑

**🏠 Real life first:** Notes example — Python program stored in S3 bucket, trying to run it gives **permission denied**. That is service accessing another service.

**💻 Technical meaning:**

- In AWS, **each service is independent** of each other. One service cannot access another service directly.
- Services do not have access to each other by default. Access must be given.
- **IAM Role** gives one service permission to access another service. Create role and attach it, permission is given through the role.
- **S3 has no computation capability.** S3 is storage only. It cannot create or write its own code.
- Code runs on compute like EC2, and that EC2 needs role permission to access S3.
- Role vs user: user is for a person, role is assumed by service/user for permission.

**User access vs service access:**

- If I login with `aws configure` and I have permission, I can access S3 — this is **user accessing service**.
- If EC2 Python code tries to access S3 — this is **service accessing service**, needing role.

![IAM role EC2 to S3](aws-day2-role-ec2-s3.png)

> 💡 **Remember:** Permission denied between services = check role first. Services are independent by default.

📍 Source: handwritten notes pictures (no recording for Day 2)

---

## 🔵 Topic 2 — Create role and attach to EC2 instance ✅

**🏠 Real life first:** Notes steps — create role in IAM, then go to EC2 instance and attach created role.

**👣 Steps as in your notes:**

1. Go to **IAM → Roles → Create role**.
2. In **use case select EC2**.
3. In permission, select the required permission.
4. Give a name for the role we are creating, like `<role-name>`.
5. Click **Create**. Role is created.
6. Go to the **EC2 instance**, attach the created role and **update** the EC2 instance.
7. Now the instance gets permission through that role.

- Use case changes based on who will assume role — EC2 service, account, etc.
- Assessment question in notes: can we attach role when we launch instance?

> ✅ **Notes result:** Role created and attached to EC2 instance, so EC2 can access S3 through role permission, without storing access keys in instance.

📍 Source: handwritten notes pictures (no recording for Day 2)

---

## 🟢 Topic 3 — Three uses of roles and temporary credentials ⏳

**🏠 Real life first:** Notes examples — EC2 to S3, person2 temporary work, Account 1 to Account 2 switching.

**💻 Technical meaning:**

- **Three main uses of roles:** between services, temporary permission to users, and short-duration access / account switching.
- **Temporary credentials:** admin creates temporary credentials so another person can work temporarily **without permanent credentials**.
- Person2 works temporarily on admin account using temp credentials.

**Command from your notes:**

- `aws sts assume-role` with role name and duration generates temporary credentials.
- As written in notes: `aws sts assume-role --role <rolename> -duration`
- Duration decides how long temp credentials are valid.
- **Temporary credential has three parts:** access key, secret key and **session token**.
- Temp is different from permanent because temp **expires after duration** and has session token. No real key values are written in these notes.

**Assume role meaning:**

- Person2 is not logging in as themselves. They are **assumed as admin** and access account assuming as admin.
- Assessment in notes: create role, generate temp credentials, use temp credentials to login to account.

> ⚠️ **Common mistake:** Giving permanent credentials for temporary work. Correct way from notes is temporary credentials with duration.

📍 Source: handwritten notes pictures (no recording for Day 2)

---

## 🟢 Topic 4 — Account switching, cross-account access, trust relationship 🔀

**🏠 Real life first:** Notes drawing — AWS Account 1 box with Python, AWS Account 2 box with S3. EC2 instance in Account 1 wants to access S3 in Account 2.

**💻 Technical meaning:**

- **Account switching using roles:** roles help switch from AWS Account 1 to Account 2 without separate login credentials.
- **Cross-account service access:** Python/EC2 in Account 1 accessing S3 in Account 2 needs switch account role and **trust relationship**.
- **Trust relationship** says who can assume the role — on whom we want to give permission. Notes examples: trust relationship → EC2 instance, Account.
- Trust for EC2 service, trust for another account — use case changes based on who assumes role.
- For any permission problem, check **IAM policies, permissions and roles**.

> 💡 **Remember:** Permission issue checklist from notes — IAM policies, permissions, roles. Trust relationship decides who can assume the role.

📍 Source: handwritten notes pictures (no recording for Day 2)

---

## 🟠 Topic 5 — CloudWatch: monitoring tool, metrics 📊

**🏠 Real life first:** Manual monitoring example in notes — EC2 shell, `top` command, 80% CPU, email through SMTP to user, cron tab. That is manual process for only one metric.

**💻 Technical meaning:**

- **CloudWatch is AWS monitoring tool** for resources and applications.
- **Metrics** are measurable values like **CPU utilization and disk utilization** of a service.
- Manual monitoring means writing shell script and cron for **each metric**. Monitoring tool makes it automatic.
- When we create a service, **CloudWatch starts monitoring it individually from start to stop**. Single service like EC2, S3 monitored individually.
- Notes line: CloudWatch → infra monitoring for resource, logs for applications.

**CloudWatch vs CloudTrail — do not mix:**

- CloudWatch = **monitoring**.
- CloudTrail = **auditing**.

![CloudWatch vs CloudTrail](aws-day2-cloudwatch-cloudtrail.png)

> 💡 **Remember:** CloudWatch answers "how is it performing?" — CPU, disk, metrics.

📍 Source: handwritten notes pictures (no recording for Day 2)

---

## 🟠 Topic 6 — CloudWatch Alarm, Lambda action, Auto Scaling, Logs 🚨

**🏠 Real life first:** Notes example — EC2 CPU utilization above 90%, system becomes slow.

**💻 Technical meaning:**

- **CloudWatch Alarm:** CloudWatch → Alarm → **Create alarm** sets trigger condition on a metric.
- **Alarm Lambda action:** alarm can trigger Lambda action. Write script and run script when service hits triggering set. Action is automatic, not only email alert.
- **Auto Scaling in EC2:** if EC2 CPU utilization goes **above 90 percent**, system becomes slow. Auto Scaling helps handle load by scaling instances based on metric like CPU.
- **CloudWatch Logs:** we can integrate logs to CloudWatch of a particular service. Logs are for applications.

> ✅ **Notes result:** Metric crosses trigger → alarm → Lambda script runs automatically.

📍 Source: handwritten notes pictures (no recording for Day 2)

---

## 🟣 Topic 7 — CloudTrail: auditing tool, Event History 🕵️

**🏠 Real life first:** Notes examples — create S3 bucket, permission change, delete S3. These actions are tracked as events.

**💻 Technical meaning:**

- **CloudTrail is auditing tool.** It tracks what happened, who made changes, what actions were performed.
- **Event History:** by default only **90 days** of activity is stored. Previous will be deleted.
- Notes line: CloudTrail → Event history → 90 days activity stored.
- **Own trail:** create own trail if we want events for a particular time period beyond default.
- By default only management events are tracked till 90 days, as noted in class notes.

> ⚠️ **Common mistake:** Thinking CloudTrail history is forever by default. Default is 90 days only. For longer period, create own trail.

📍 Source: handwritten notes pictures (no recording for Day 2)

---

## 🟣 Topic 8 — Management events, data events, Insights, Network events 📜

**🏠 Real life first:** Bucket action vs data inside bucket — notes difference. Bucket delete/modify is management event. Data inside bucket modified is data event.

**💻 Technical meaning:**

- **Management events:** track resource actions like create S3 bucket, permission change, delete S3.
- **Data events:** track activity at **data level inside service**, like data inside bucket modified.
- Apart from management and data events, there are **Insights and Network events** also, as noted in class.
- Knowing event types helps in audit design — what level of activity we want to track.

> 💡 **Remember:** Bucket itself = management event. Data inside bucket = data event. CloudTrail = who did what.
