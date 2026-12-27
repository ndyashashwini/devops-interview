# ☁️ AWS Day 1 — Detailed Notes 🌈

Topic: AWS · Day 1 (cloud basics + IAM)
Source: Day 1 class recording only. Examples are as sir showed in class. No real keys, account numbers or passwords are written here — only placeholders like `<access-key>`.

**🌟 Today in one line:** Cloud gives server in minutes, IAM controls who can use what.

- 🔵 **Blue topics** = what is cloud, on-premises problem
- 🟢 **Green topics** = AWS services, service vs resource, region
- 🟠 **Orange topics** = IAM users, console and CLI access
- 🟣 **Purple topics** = groups and policies

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — What is cloud? On-premises problem 🏢

**🏠 Real life first:** In class, students answered — storage located somewhere, many services, delivery of computing services over internet instead of physical services.

**💻 Technical meaning:**

- **Cloud** = delivery of computing services like servers and storage over the **internet**, instead of using our own physical servers.
- Cloud is **not only storage**. It provides infrastructure and many services.
- **On-premises (on-prem)** = physical servers kept **inside our organisation**, in our own server room. Applications are deployed there and users are allocated on them to log in and work.
- On-prem needs huge office space, server racks, centralized AC and a dedicated team.

**On-prem problem — slow start:**

1. Procure huge office space, set up centralized AC.
2. Appoint team members, take quotations.
3. Procure, install and configure servers.
4. Only server room setup takes **almost 2 to 3 months**. Application work starts after that.

> 💡 **Remember:** On-prem = our room, our servers, our team. Setup itself takes 2 to 3 months.

📍 Recording 01:32 – 04:11

---

## 🔵 Topic 2 — Cloud providers and server in 5 minutes ⚡

**🏠 Real life first:** Earlier 2 to 3 months for server room. Today server is handy within 5 minutes — sir called this the beauty of cloud.

**💻 Technical meaning:**

- Major cloud providers: **AWS, Azure from Microsoft, and Google Cloud**. IBM and Oracle also exist.
- Create cloud account with email ID and password and log in — AWS, Azure or Google account.
- In cloud we can **spin up a server in one or two minutes, maximum five minutes**, allocate users, and deploy application on the same day itself.
- **EC2 instance:** generally it is a server, in AWS they call it **instance**. Go to EC2 service → Instances → **Launch instance** → configure details → launch. Instance spins up and we can log in.
- Physical server is there in background, but **cloud provider procures, installs, configures and manages it**. We just pay for it.
- Cloud is not only instance. Many services are there. Even if we have just code, we give code to cloud, cloud brings up servers, installs components and runs code. We need not worry about infrastructure.
- Some projects are still on-prem, but they are already migrating towards cloud.

![Cloud vs on-premises](aws-day1-cloud-vs-onprem.png)

> ✅ **Class result:** Server/instance launched automatically from EC2, without setting up our own server room.

📍 Recording 05:46 – 09:46

---

## 🟢 Topic 3 — What is AWS? Service vs resource 🧩

**🏠 Real life first:** Sir showed service groups in AWS console — compute, containers, databases and many others.

**💻 Technical meaning:**

- **AWS** is a major cloud provider with around **250 or 300 plus services**, categorized in groups like compute, containers, databases, analytics, blockchain, business application and cloud financial management.
- All services are **not mandated to learn**. Learn important services for our work.
- For DevOps engineer, main services: **compute, VPC, databases**, monitoring like **CloudWatch and CloudTrail**, queuing like **SQS and SNS**. Sir said we will explore each important service one by one.

**Service vs resource — very important difference:**

- Whatever we see in AWS are **services**. Whatever we create **within** a service is a **resource**.
- EC2 is a service → instances we create inside EC2 are resources.
- S3 is a service → buckets created in S3 are resources.
- RDS is a service → database we create is a resource.
- Groups like compute, containers, databases are groups; inside group we see services.

> ⚠️ **Common mistake:** Calling instance a service. EC2 is service, instance is resource. This matters because policies can restrict at service level or resource level.

📍 Recording 10:41 – 12:08

---

## 🟢 Topic 4 — Region: server near customers 🌍

**🏠 Real life first:** Sir gave application example — Indian users with Indian server get response as soon as possible. USA server takes more time.

**💻 Technical meaning:**

- If application users are in India, server should be in India itself.
- If server is in USA, request from India travels to USA and response comes back. Distance increases, **latency increases**.
- So we place servers **very near to customers** to reduce latency.
- **Region** = area where AWS has a **physical data center**. Dots on global infrastructure map are regions.
- In India there are two regions — **Mumbai and Hyderabad**. Earlier only Mumbai was there, later AWS expanded to Hyderabad also.
- While launching instance, we **select region**. If we select Hyderabad and click Launch instance, server is allocated from data centers maintained in Hyderabad.

**Primary and secondary region:**

- For personal work we can spin up server anywhere, no restriction.
- In organisation they restrict to **two specific regions**, one primary and other secondary, like Mumbai primary and Hyderabad secondary or reverse.
- Resources are created only in those regions, depending on company standards. Sir said primary/secondary detail will be seen later.

> 💡 **Remember:** Region decides where our server physically comes from. Near customers = less latency.

📍 Recording 15:46 – 23:25

---

## 🟠 Topic 5 — IAM, root user and IAM user 👥

**🏠 Real life first:** Team example sir gave — 3 development, 3 testing, 2 DevOps and manager. One account, all onboarded with permissions. Not 10 separate accounts.

**💻 Technical meaning:**

- **IAM = Identity and Access Management.** Service used to onboard users onto **one AWS account** with permissions.
- If team has 10 people, we should not create 10 AWS accounts because collaboration will not happen. Create one account for project at organisation level, onboard all team members onto same account using IAM.
- **Root user** = who created AWS account with email ID. He has **complete permission** on all services and resources, like super user. He can create, delete, modify any resource.
- Root login uses root user email, password and MFA if enabled.
- **IAM users** are users onboarded onto account created by root user. Root creates them and controls their permissions.
- IAM user login needs **account ID/number, username and password** provided by root user. Sign-in page shows two options — IAM user sign in, and sign in using root user email.
- IAM user can get admin permission like root if admin policy is assigned, but we can also control/restrict.

> ⚠️ **Common mistake:** Creating separate AWS account for each team member. Correct way is one project account + IAM users with permissions.

📍 Recording 24:50 – 29:57

---

## 🟠 Topic 6 — Console access vs CLI access 💻

**🏠 Real life first:** Console — click Launch instance in browser. CLI — type commands in terminal. Same actions, two ways.

**👣 Steps as sir showed:**

1. **Console access** = accessing AWS services via UI/browser. Log in and click, like EC2 create instance.
2. **CLI access** = using command prompt/terminal and AWS CLI commands.
3. First **install AWS CLI package** for our operating system. Windows example sir gave — download MSI installer and install. Same on EC2 machine if CLI not installed.
4. Run `aws configure` — it asks **access key, secret key and region**. Give correct credentials like `<access-key>`, `<secret-key>`, `<region>`.
5. Run `aws ec2 describe-instances` — lists instances present in that account/region, output in **JSON format**. Sir configured for us-east-1 region and listed instances there.
6. Similarly we can create and modify instance through CLI commands.

> ⚠️ **Common mistake:** Running `aws configure` before installing AWS CLI — system says **aws command not found**. Pressing enter without credentials in configure gave authentication failed in class.

📍 Recording 32:58 – 36:05

---

## 🟣 Topic 7 — Create IAM user, group and permission denied ✅

**🏠 Real life first:** Sir created user in class and gave console access. When that user tried S3 bucket, it was denied because only EC2 permission was given.

**👣 Steps as sir showed:**

1. While creating IAM user, give **console access** if user should access via UI — "Provide user access to AWS Management Console".
2. Check **user must create new password at next sign-in**. Reason: if I create user and set password, I will know his password, which I should not. At first login, user resets his own password.
3. Password can be auto-generated or given by us. Session duration / auto logout time can also be set.
4. **Three ways to assign permissions:** add user to group, copy permissions from existing user, or attach policies directly like AdministratorAccess or Amazon S3 full access.
5. **IAM group:** create group like development team, assign permission at group level, add users to group. All users **inherit** group permissions. No need to assign to each user again.
6. Extra permission only for one user — attach permission at individual user level.
7. On Create user, we get username, password and console URL. Download CSV and pass details to that user. User logs in with account ID, IAM username and password, resets password, lands as IAM user in same account.

![IAM group and policy](aws-day1-iam-group-policy.png)

**Permission denied result in class:**

- User had EC2 permission from group. He tried to create S3 bucket — **access denied**, S3 create bucket permission required.
- He can access only EC2 service, not S3.
- First check: user added to group or not, and policy attached. After adding to EC2 group correctly, EC2 details showed after refresh.

**Access key for CLI:**

- For CLI we do not use console username/password. Go to user → Security credentials → Create access key → select Command Line Interface → create key.
- Access key and secret access key are created, download CSV. User installs AWS CLI, runs `aws configure` with access key, secret key and region. Then `aws ec2 describe-instances` worked in class.

> ✅ **Class result:** IAM user with EC2 group permission could see EC2, but S3 bucket creation was denied.

📍 Recording 38:00 – 48:19

---

## 🟣 Topic 8 — Policies: managed, customer, identity, resource, inline 📜

**🏠 Real life first:** Sir searched policies in class — search admin gives AdministratorAccess, search EC2 gives Amazon EC2 full access and EC2 read-only access.

**💻 Technical meaning:**

- **Policies are permission sets.** Permission can give access to user or restrict access of user.
- **AWS managed policies:** predefined policies created and managed by AWS, around **1651 policies**, written in **JSON format**. We directly apply them. We cannot delete AWS managed policies.
- AdministratorAccess gives whole access, same level as root.
- EC2 read-only vs full access: read-only can see instances but cannot modify/delete/terminate. Full access can do everything in EC2.
- **Customer managed policy:** if AWS policy does not match requirement, click Create policy and create our own. Select service like EC2 and select actions to allow — list, read, write, permission management, tagging actions. Class example counts sir showed: list 226, read 63, write 527, permission management 23, tagging 2. Select only required action, like only describe one thing and nothing else.
- **Service level vs resource level:** select all resources — permissions apply on all resources of that service. Select specific instance/resource — permission restricted to that resource only.
- **Identity-based policy:** policy applied on a user or a role.
- **Resource-based policy:** policy applied directly on resource.
- **Inline policy:** specific to one user/role/resource only, created while creating user itself. Cannot reuse it for other users. Normal policy in policy section can be reused many times.
- **SCP and RCP** — Service Control Policies and Resource Control Policies come at organisation level. **Roles** also important concept. Sir only named these at end of Day 1, detail will be covered later.

> 🎓 **Sir's closing instruction:** Practice today — create IAM users, assign permissions, create groups/policies and access AWS through CLI. Sir may ask anyone to share screen tomorrow and show CLI configuration.

📍 Recording 52:13 – 63:07
