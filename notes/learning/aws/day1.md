# AWS Day 1 — Learning List

Topic: AWS · Class day: Day 1
Source: Day 1 class recording (AWS-DAY-01.mp4, 64:04). Examples below are as sir showed in class.

## 1. What is cloud — computing services over internet
- One-line: Cloud is delivery of computing services over internet instead of using our own physical servers.
- Interview Q: What do you mean by cloud?
- Speak answer: Cloud means we get computing services like servers, storage and many other services over the internet. We do not buy and maintain physical servers ourselves. The cloud provider creates the infrastructure and we use it as a service.
- Used for: Getting servers and services without setting up our own server room.
- Example (class): Students answered — storage located somewhere, many services, and delivery of computing services over internet instead of physical services.
- Follow-up: Is cloud only storage? No, it provides infrastructure and many services.
- Must know: Yes · Asked: 0 · 📍 Recording 01:32

## 2. On-premises server — servers in our organization
- One-line: On-prem means servers are located inside our organization, in our own server room.
- Interview Q: What is on-premises / on-prem server?
- Speak answer: On-premises servers are physical servers kept in the organization itself. We need office space, server racks, centralized AC and a dedicated team to manage them. Applications are deployed on these servers and users are allocated on them to log in and work.
- Used for: Earlier way of hosting applications inside company.
- Example (class): Huge server racks in office server room, virtual machines allocated to users from those servers.
- Must know: Yes · Asked: 0 · 📍 Recording 02:05

## 3. On-prem problem — 2 to 3 months just to set up server room
- One-line: In on-prem, procuring space, servers and team itself takes 2 to 3 months before application work starts.
- Interview Q: What is the problem with on-premises setup?
- Speak answer: First we procure huge office space, set up centralized AC, appoint team members, take quotations, then procure, install and configure servers. Only server room setup takes almost 2 to 3 months. So bringing up an application becomes very slow.
- Used for: Understanding why companies move to cloud.
- Example (class): Sir listed steps — office space, AC, team, quotation, procure machines, install, configure, dedicated team to handle servers.
- Must know: Yes · Asked: 0 · 📍 Recording 04:11

## 4. Cloud providers — AWS, Azure, Google
- One-line: Major cloud providers in market are AWS, Azure from Microsoft and Google Cloud; IBM and Oracle also exist.
- Interview Q: Name some cloud providers.
- Speak answer: Predominantly used cloud providers are AWS, Azure and Google Cloud. There are other vendors like IBM and Oracle also. As of today major market share is with AWS, Azure or Google, and we are learning AWS.
- Used for: Choosing cloud platform for project.
- Example (class): Create cloud account with email ID and password and log in — it can be AWS, Azure or Google account.
- Must know: Yes · Asked: 0 · 📍 Recording 05:46

## 5. Spin up server in cloud — maximum 5 minutes
- One-line: In cloud we can spin up a server and allocate users within maximum 5 minutes.
- Interview Q: How much time to get a server in cloud vs on-prem?
- Speak answer: In on-prem procuring and configuring servers takes lot of time. In cloud, after creating account, we can easily spin up a server in one or two minutes, maximum five minutes. We can deploy application on same day itself. This is the beauty of cloud.
- Used for: Fast provisioning of servers for application.
- Example (class): Earlier 2 to 3 months for server room; today server handy within 5 minutes.
- Must know: Yes · Asked: 0 · 📍 Recording 06:47

## 6. EC2 instance — server in AWS is called instance
- One-line: In AWS server is called instance; go to EC2 service, Instances, click Launch instance and configure details.
- Interview Q: What is an instance in AWS? How do you launch it?
- Speak answer: Generally it is a server, in AWS they call it instance. In EC2 service we go to Instances, click Launch instance, configure details asked and click launch. Instance will spin up in five minutes and we can log in to that server.
- Used for: Creating virtual server in AWS.
- Example (class): EC2 → Instances → Launch instance → server/instance launched automatically.
- Follow-up: Server and instance same? Yes, AWS name is instance.
- Must know: Yes · Asked: 0 · 📍 Recording 07:51

## 7. Cloud provider maintains physical servers — we just pay
- One-line: Physical servers in background are procured, installed, configured and managed by cloud provider; we just pay for them.
- Interview Q: Who maintains physical servers in cloud?
- Speak answer: If instance is allocated to us, there is a physical server in background. Cloud provider like AWS maintains those servers and takes responsibility of managing them. AWS procures, installs and configures everything and allocates server when we request through software platform. We just pay for it.
- Used for: No need to manage hardware ourselves.
- Example (class): Instead of we setting up and managing, we tell AWS to manage it.
- Must know: Yes · Asked: 0 · 📍 Recording 08:42

## 8. Why cloud — many services, even run code without server
- One-line: Cloud is not only instance; many services are there, we can handle disks, systems, even give only code and cloud runs it.
- Interview Q: Why are companies moving to cloud?
- Speak answer: Provisioning servers and bringing up application became very simple, so everyone is moving to cloud. It is not only instance, lot of other services are provided. Even if we have just code, we give code to cloud, cloud brings up servers, installs components and runs code; we need not worry about infrastructure.
- Used for: Faster application deployment, less infrastructure worry.
- Example (class): Some projects still on-prem, but they are already migrating towards cloud environment.
- Must know: Yes · Asked: 0 · 📍 Recording 09:46

## 9. What is AWS — provider with 250-300+ services in groups
- One-line: AWS is a cloud provider which provides multiple services, around 250 or 300 plus, categorized in groups.
- Interview Q: What is AWS? How many services are there?
- Speak answer: AWS is a major cloud provider which mainly provides multiple services to us. Services are categorized in groups like compute, containers, databases, analytics, blockchain, business application and cloud financial management. Around 250 or 300 plus services are there, all are not mandated to learn.
- Used for: Using ready services instead of building everything ourselves.
- Example (class): Sir showed service groups in AWS console — compute, containers, databases and many others.
- Follow-up: Should we learn all services? No, only important services for our work.
- Must know: Yes · Asked: 0 · 📍 Recording 10:41

## 10. Important AWS services for DevOps engineer
- One-line: For DevOps main services to cover are compute, VPC, databases, monitoring like CloudWatch and CloudTrail, queuing like SQS and SNS.
- Interview Q: Which AWS services should a DevOps engineer learn?
- Speak answer: As DevOps engineer first main things are compute, VPC and databases. Also monitoring tools like CloudWatch and CloudTrail, and queuing services like SQS and SNS. We will explore each important service one by one.
- Used for: Focusing learning on job-important services.
- Example (class): Sir listed compute, VPC, databases, CloudWatch, CloudTrail, SQS, SNS.
- Must know: Yes · Asked: 0 · 📍 Recording 11:42

## 11. Service vs resource
- One-line: Whatever we see in AWS are services; whatever we create within a service is a resource.
- Interview Q: What is difference between service and resource in AWS?
- Speak answer: EC2 is a service and instances we create inside EC2 are resources. Similarly S3 is a service and buckets created in S3 are resources. In RDS, database we create is a resource. So service is the AWS offering, resource is what we create inside it.
- Used for: Understanding at what level sir/policy is speaking — service level or resource level.
- Variations: Groups like compute, containers, databases are groups; inside group we see services.
- Example (class): EC2 → instance, S3 → bucket, RDS → database.
- Follow-up: Why is this important? Policies can restrict at service level or resource level.
- Must know: Yes · Asked: 0 · 📍 Recording 12:08

## 12. Region — place servers near customers to reduce latency
- One-line: Server should be near customers; more distance means more latency in request and response.
- Interview Q: Why are regions needed in AWS?
- Speak answer: If application users are in India, server should be in India itself. If server is in USA, request from India travels to USA and response comes back to India, distance increases and latency increases. So we place servers very near to customers to reduce latency.
- Used for: Fast application access for users.
- Example (class): www.google.com type application — Indian users, Indian server gives response as soon as possible; USA server takes more time.
- Follow-up: Users in USA, where server? In USA region.
- Must know: Yes · Asked: 0 · 📍 Recording 15:46

## 13. Region means AWS data center in that area — Mumbai and Hyderabad
- One-line: Region is area where AWS has physical data center; in India two regions — Mumbai and Hyderabad.
- Interview Q: What is a region? Which AWS regions are in India?
- Speak answer: Regions are nothing but AWS has a physical data center present in that particular area. Dots on global infrastructure map are regions. In India there are two locations, Mumbai and Hyderabad; earlier only Mumbai was there, later AWS expanded to Hyderabad also.
- Used for: Selecting where our server/resources will be physically allocated from.
- Example (class): AWS procured land in Mumbai/Hyderabad, created data centers and maintains physical data centers there.
- Must know: Yes · Asked: 0 · 📍 Recording 19:57

## 14. Select region while launching instance
- One-line: While spinning up server we select region; server is allocated from data center of that region.
- Interview Q: If you select Hyderabad region and launch instance, from where is server allocated?
- Speak answer: In EC2 service we get option to select region, which means where we want to spin up server. If we select Hyderabad and click Launch instance, server will be allocated from data centers maintained in Hyderabad.
- Used for: Controlling location of our resources.
- Example (class): Select Hyderabad region → Launch instance → instance from Hyderabad data center.
- Must know: Yes · Asked: 0 · 📍 Recording 21:38

## 15. Primary and secondary region in organization
- One-line: Organization restricts resources to specific primary and secondary regions only, not any region we like.
- Interview Q: Can we create resources in any region in a company?
- Speak answer: For personal work we can spin up server anywhere, no restriction. But in organization they restrict to two specific regions, one primary and other secondary, like Mumbai primary and Hyderabad secondary or reverse. Depending on company standards, resources are created only in those regions.
- Used for: Following company standards and keeping application near customers.
- Example (class): India project — Mumbai primary, Hyderabad secondary; none of other regions utilized.
- Follow-up: What is primary/secondary region in detail? Sir said we will see later.
- Must know: Yes · Asked: 0 · 📍 Recording 23:25

## 16. IAM — Identity and Access Management, onboard users to one account
- One-line: IAM is service used to onboard users onto one AWS account with permissions, instead of creating separate account for each person.
- Interview Q: What is IAM? Why not create AWS account for each team member?
- Speak answer: IAM means Identity and Access Management. If team has 10 people, we should not create 10 AWS accounts because collaboration will not happen. We create one AWS account for project at organization level and onboard all team members onto same account with permissions using IAM.
- Used for: Giving team members access to same project account in controlled way.
- Example (class): 3 development, 3 testing, 2 DevOps and manager — one account, all onboarded with permissions.
- Must know: Yes · Asked: 0 · 📍 Recording 24:50

## 17. Root user — account creator, complete admin permission
- One-line: Root user is who created AWS account with email ID; he has complete permission on all services and resources, like super user.
- Interview Q: What is root user in AWS?
- Speak answer: Account we create by giving email ID and card details is root account. Whoever created account has complete permission sets and is admin user. He can create, delete, modify any resource in that AWS account. He is super user.
- Used for: Creating account and managing everything initially.
- Variations: Root login uses root user email, password and MFA if enabled.
- Example (class): Our own AWS accounts created with our email IDs are root accounts.
- Must know: Yes · Asked: 0 · 📍 Recording 27:34

## 18. IAM user — created and managed by root user
- One-line: IAM users are users onboarded onto account created by root user; root creates them and controls their permissions.
- Interview Q: What is IAM user? Difference between root user and IAM user?
- Speak answer: Root user first creates AWS account, then creates IAM users and onboards them onto same account. IAM user login needs account ID/number, username and password provided by root user. Root has complete access, IAM user access can be restricted with policies.
- Used for: Team members working in same account with limited access.
- Example (class): Sign-in page shows two options — IAM user sign in and sign in using root user email.
- Follow-up: Can IAM user get admin permission like root? Yes, if admin policy is assigned, but we can also control/restrict.
- Must know: Yes · Asked: 0 · 📍 Recording 29:57

## 19. Two ways to access AWS — console access and CLI access
- One-line: Console access is via UI/browser; CLI access is via command line interface using commands.
- Interview Q: What are ways to access AWS account?
- Speak answer: There are two ways of accessing AWS. Console access means accessing AWS services via UI, log in and click like EC2 create instance. CLI access means using command prompt/terminal and AWS CLI commands. Whatever we do on console by clicking, same actions can be done through CLI commands also.
- Used for: Working by UI or by commands/scripts.
- Example (class): Console — click Launch instance; CLI — type commands in terminal.
- Must know: Yes · Asked: 0 · 📍 Recording 32:58

## 20. aws configure — access key, secret key and region
- One-line: aws configure asks access key, secret key and region to log in to AWS account from CLI.
- Interview Q: How do you configure AWS CLI?
- Speak answer: In terminal we type aws configure. It asks for access key, secret key and region which we want to log in to. After giving correct credentials we can access AWS account through CLI. If credentials are not provided, authentication will fail.
- Used for: Logging in to AWS from command line.
- Example (class): aws configure → access key, secret key, region; pressing enter without credentials gave authentication failed.
- Must know: Yes · Asked: 0 · 📍 Recording 33:36

## 21. AWS CLI command example — aws ec2 describe-instances
- One-line: aws ec2 describe-instances lists instances present in that account/region in JSON format.
- Interview Q: How do you list EC2 instances from CLI?
- Speak answer: We run aws ec2 describe-instances command in terminal. It lists all instances present as part of that particular account in that region, output comes in JSON format. Similarly we can create and modify instance through CLI commands.
- Used for: Checking instances without opening console.
- Example (class): After configure for us-east-1 region, describe-instances listed instances present in us-east-1.
- Must know: Yes · Asked: 0 · 📍 Recording 34:29

## 22. Install AWS CLI first — otherwise command not found
- One-line: Before aws configure, install AWS CLI package for our operating system; otherwise system says aws command not found.
- Interview Q: aws configure gives command not found. What is reason?
- Speak answer: System should understand aws command, so first we need to install AWS CLI package on our system/server. Download AWS CLI for corresponding operating system and install it. Only then aws configure will work, otherwise it says command not found.
- Used for: Setting up CLI access on laptop or EC2 machine.
- Example (class): Windows — download MSI installer and install; same on EC2 Red Hat machine if CLI not installed, error comes.
- Must know: Yes · Asked: 0 · 📍 Recording 36:05

## 23. Create IAM user with console access — password reset at first login
- One-line: While creating IAM user, give console access if user should access via UI, and check user must create new password at next sign-in.
- Interview Q: Why force password change at first login for IAM user?
- Speak answer: Provide user access to AWS Management Console means user can access AWS via UI. If I create user Sachin and set password, I will know his password, which I should not. So we check user must create new password at next sign-in; when Sachin logs in first time, he resets his password.
- Used for: Secure onboarding of new user.
- Variations: Password can be auto-generated or given by us; session duration/auto logout time can also be set.
- Example (class): Creating user test001/Sachin, console access enabled, reset password asked at first login.
- Must know: Yes · Asked: 0 · 📍 Recording 38:00

## 24. IAM group — assign permission at group level, users inherit
- One-line: Create group, assign permissions to group, add users to group; users inherit group permissions.
- Interview Q: What is IAM group? Why use group instead of giving permission to each user?
- Speak answer: Instead of assigning permission to each user separately, we create group like development team and assign permission at group level. If we add users Manoj, Sachin, Ajay to group, all users inherit permissions assigned to group. We need not assign to each user again.
- Used for: Managing common permissions for team easily.
- Variations: Extra permission only for one user like Manoj — attach permission at individual user level.
- Example (class): Development group with Amazon EC2 full access; adding user to group gave EC2 permission.
- Must know: Yes · Asked: 0 · 📍 Recording 40:13

## 25. Three ways to assign permissions while creating user
- One-line: Add user to group, copy permissions from existing user, or attach policies directly.
- Interview Q: How can permissions be assigned to IAM user?
- Speak answer: While creating user we have options — add user to group which already has permissions, copy permissions from another existing user, or attach specific policies directly like AdministratorAccess or Amazon S3 full access. There are many predefined policies to search and select for required service.
- Used for: Controlling what service user can access.
- Example (class): Copy from user Ajay, or attach S3 full access, or add to group with EC2 full access.
- Must know: Yes · Asked: 0 · 📍 Recording 43:05

## 26. After creating user — pass username, password and console URL
- One-line: On create user we get username, password and console URL; download CSV and pass details to that user.
- Interview Q: What details do you share with new IAM user?
- Speak answer: As soon as we click Create user, we get username, password and console URL. We can download CSV which has necessary information and pass/email these details to user. User goes to console login, gives account ID, IAM username and password, resets password and logs in.
- Used for: Handing over login details to team member.
- Example (class): Sachin logged in with account ID, username and password, reset password, landed as IAM user in same account.
- Must know: No · Asked: 0 · 📍 Recording 44:34

## 27. Permission denied example — only EC2 permission, S3 bucket denied
- One-line: User with only EC2 permission cannot create S3 bucket; access denied because S3 permission not given.
- Interview Q: IAM user gets access denied for S3. Why?
- Speak answer: User does not have permission to all services, only permission given to him. In class user had EC2 permission from group, when he tried to create S3 bucket it said S3 create bucket permission required. He can access only EC2 service, not S3.
- Used for: Understanding least/restricted access in real work.
- Example (class): Sachin tried create bucket in S3 — denied; after adding to EC2 group correctly, EC2 details showed after refresh.
- Follow-up: What to check first? User added to group or not, and policy attached.
- Must know: Yes · Asked: 0 · 📍 Recording 46:20

## 28. Access key and secret access key — for CLI login
- One-line: For CLI we don't use console username/password; create access key under Security credentials and use access key + secret key.
- Interview Q: How does IAM user access AWS through CLI?
- Speak answer: Go to user, Security credentials, Create access key, select Command Line Interface and create key. Access key and secret access key are created, download CSV. User installs AWS CLI, runs aws configure and gives access key, secret key and region to log in.
- Used for: CLI/programmatic access for IAM user.
- Example (class): Sachin access keys created, aws configure with access key, secret key, us-east-1 region, then describe-instances worked.
- Must know: Yes · Asked: 0 · 📍 Recording 48:19

## 29. Policies — permission sets to give or restrict access
- One-line: Policies are permission sets; permission can give access to user or restrict access of user.
- Interview Q: What is a policy in IAM?
- Speak answer: Policies are nothing but permissions/permission sets which we allocate to users. Permission can be used to provide access or restrict access to services/resources. By attaching policy we control what user can do in AWS account.
- Used for: Controlling IAM user/group access.
- Example (class): EC2 full access policy, S3 full access policy, AdministratorAccess policy.
- Must know: Yes · Asked: 0 · 📍 Recording 52:13

## 30. AWS managed policies — predefined, 1651 policies, JSON format
- One-line: AWS already created and manages predefined policies, around 1651, written in JSON; we directly apply them, cannot delete them.
- Interview Q: What are AWS managed policies?
- Speak answer: There are predefined policies created and managed by AWS, around 1651 policies for different services. These policies are written in JSON format. We can directly apply depending on service, like AdministratorAccess gives whole access same level as root. We cannot delete AWS managed policies.
- Used for: Quickly giving standard permissions without writing policy.
- Example (class): Search admin → AdministratorAccess; search EC2 → Amazon EC2 full access, EC2 read-only access.
- Follow-up: EC2 read-only vs full access? Read-only can see instances but cannot modify/delete/terminate; full access can do everything in EC2.
- Must know: Yes · Asked: 0 · 📍 Recording 52:43

## 31. Customer managed policy — create our own policy with actions
- One-line: If AWS policy does not match requirement, create our own customer managed policy selecting service and actions to allow.
- Interview Q: What is customer managed policy? When do we create it?
- Speak answer: If we don't find policy designed as per our requirement, we click Create policy and create our own. Select service like EC2 and select actions to allow — list, read, write, permission management, tagging actions are there. These are customer managed policies, created and managed by customer.
- Used for: Giving only specific permission, like only describe one thing and nothing else.
- Example (class): EC2 actions shown — list 226, read 63, write 527, permission management 23, tagging 2; select only required action.
- Must know: Yes · Asked: 0 · 📍 Recording 55:27

## 32. Policy at service level vs resource level
- One-line: Policy can apply to all resources of a service, or restrict to specific resource/instance only.
- Interview Q: Can policy be restricted to specific resource?
- Speak answer: While creating policy, if we select all resources, permissions apply on all resources created in that service. If we want specific resource, select that specific instance/resource and define it. So policies can be created at service level or resource level.
- Used for: Tight control — user can work only on his specific instance.
- Example (class): EC2 policy with all resources vs specific instance selected in resource section.
- Must know: Yes · Asked: 0 · 📍 Recording 57:17

## 33. Identity-based policy vs resource-based policy
- One-line: Policy applied on user or role is identity-based; policy applied on resource is resource-based.
- Interview Q: What are identity-based and resource-based policies?
- Speak answer: If policy we create is applied on a user or a role, it is identity-based policy. If same policy is applied directly on resource, it is resource-based policy. Policies can be attached to users/roles and also to resources.
- Used for: Knowing where policy is attached and who gets permission.
- Example (class): Attach policy to IAM user — identity-based; attach policy to resource — resource-based.
- Follow-up: What is role? Sir said we will see role later.
- Must know: Yes · Asked: 0 · 📍 Recording 59:51

## 34. Inline policy — specific to one user/role/resource, cannot reuse
- One-line: Inline policy is aligned to specific user/role/resource only; cannot reuse it for other users.
- Interview Q: What is inline policy? Difference from managed policy?
- Speak answer: Normal policy in policy section can be reused n number of times for multiple users. Inline policy created while creating user is specific to that user only, or that role/resource only. It cannot be used for other users.
- Used for: One-off special permission for single user.
- Example (class): Create inline policy option while creating user itself.
- Must know: Yes · Asked: 0 · 📍 Recording 61:50

## 35. SCP, RCP and roles — only mentioned, will see later
- One-line: Service Control Policies and Resource Control Policies come at organization level; roles also important concept, both will be covered later.
- Interview Q: What other policy types are there?
- Speak answer: Apart from identity-based, resource-based and inline policies, there are SCP and RCP — service control policies and resource control policies, very important at organization level. Roles is also one important concept. Sir said we will see these later in detail.
- Used for: Knowing names for now, detail in coming classes.
- Example (class): Sir only named SCP/RCP and roles at end of Day 1, no detail taught.
- Must know: No · Asked: 0 · 📍 Recording 63:07

---
Next: Practice today — create IAM users, assign permissions, create groups/policies and access AWS through CLI. Sir may ask anyone to share screen tomorrow and show CLI configuration.
