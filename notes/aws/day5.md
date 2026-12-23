# AWS Day 5 — Learning List

Topic: AWS · Class day: Day 5
Source: Day 5 class recording. Examples below are as sir showed in class.

## 1. Load balancer — first hit, then backend instance
- One-line: Request first hits load balancer; load balancer decides to which backend instance to divert traffic.
- Interview Q: How does a load balancer work?
- Speak answer: Our application runs on instances and is mapped to a load balancer. As soon as a request comes, first it hits the load balancer. Then load balancer decides on to which instance it needs to divert the traffic.
- Used for: Distributing incoming traffic among backend servers.
- Example (class): Application running on instances, mapped to corresponding load balancer.
- Must know: Yes · Asked: 0 · 📍 Recording 00:06

## 2. Path-based routing — target path
- One-line: Domain name remains constant, target path changes; load balancer routes based on that path.
- Interview Q: What is path-based routing in a load balancer?
- Speak answer: Main domain name remains same, only target path changes, like /ec2, /vpc and /sns in AWS console. In load balancer we create targets for each path. If user hits /ec2, load balancer checks target path and routes traffic to that backend server. If user hits /vpc, it routes to the VPC server.
- Used for: Sending different URL paths to different backend servers.
- Example (class): AWS console — domain same, path changes from ec2 to vpc to sns; same in Flipkart-type applications.
- Follow-up: What remains constant? Domain name. What changes? Target path.
- Must know: Yes · Asked: 0 · 📍 Recording 02:31

## 3. Distribute load equally / by percentage
- One-line: If all servers do same task, distribute traffic equally or by percentage, not by path.
- Interview Q: Can load balancer distribute traffic without path-based routing?
- Speak answer: Yes. If all backend servers serve same application, like all serve EC2, VPC and SNS, we do not route by path. We distribute load equally among backend servers, based on percentage we want to distribute.
- Used for: Sharing load when every server can handle every request.
- Example (class): Three servers, each serving EC2, VPC and SNS.
- Must know: Yes · Asked: 0 · 📍 Recording 04:13

## 4. Load balancer health check
- One-line: Load balancer frequently checks backend health; no 200 response means unhealthy, no load sent there.
- Interview Q: How does load balancer know an instance is unhealthy?
- Speak answer: Load balancer keeps checking health of instances in background. We register a path like /ec2. It hits that endpoint URL and checks whether it is getting 200 response. If not getting 200, or not able to reach that domain, it treats that node as unhealthy and will not distribute load to it.
- Used for: Sending traffic only to healthy instances.
- Example (class): Registered path /ec2 checked for 200 response.
- Must know: Yes · Asked: 0 · 📍 Recording 05:10

## 5. Load balancing at container level — ingress (Kubernetes, coming later)
- One-line: Now applications run in containers, so traffic must be distributed at container level, using ingress in Kubernetes.
- Interview Q: How is load balancing different with containers?
- Speak answer: We moved from instance-based deployment to container-based deployment. So we are not distributing traffic at instance level, we need to distribute at container level. In Kubernetes we use ingress controllers / ingress load balancers for path-based and host-based routing to backend containers. Sir said understand this properly in Kubernetes classes.
- Used for: Routing traffic to containers, not only servers.
- Example (class): Applications running in containers instead of directly on servers.
- Must know: Yes · Asked: 0 · 📍 Recording 06:09

## 6. Types of load balancers in AWS
- One-line: Application, Network, Gateway and Classic load balancers; sir also mentioned one newly added type and said need not worry about it now.
- Interview Q: What are the different types of load balancers in AWS?
- Speak answer: In AWS we have Application Load Balancer, Network Load Balancer, Gateway Load Balancer and Classic Load Balancer. Sir showed these in Create load balancer screen. He also mentioned a newly added load balancer type and said need not worry about it, mainly talk about these.
- Used for: Choosing load balancer type as per application need.
- Example (class): Create load balancer screen in AWS console.
- Follow-up: Which one is normally used in organisations? Application Load Balancer.
- Must know: Yes · Asked: 0 · 📍 Recording 08:11

## 7. Application Load Balancer (ALB) — HTTP/HTTPS, request level
- One-line: ALB distributes traffic at HTTP and HTTPS level, based on URL/request.
- Interview Q: What is Application Load Balancer?
- Speak answer: Application Load Balancer mainly distributes traffic at HTTP and HTTPS layer, which is request level. It checks the URL and request generated, and based on that routes traffic to backend servers, containers or Lambda function. For simple web applications, we go for ALB.
- Used for: Web applications, path-based routing.
- Example (class): Amazon website displaying contents — ALB is enough; normal organisation use.
- Must know: Yes · Asked: 0 · 📍 Recording 11:34

## 8. Network Load Balancer (NLB) — TCP/UDP, connection level
- One-line: NLB distributes traffic at TCP and UDP level, for ultra-high-performance applications.
- Interview Q: What is Network Load Balancer? When do you use it?
- Speak answer: Network Load Balancer distributes traffic at TCP and UDP layers, at connection level, not request level. Application needs to handle where request should go. We choose NLB when ultra-high performance is needed, like real-time audio and video streaming, or gaming company. Console also mentions TLS offloading at scale, UDP support and static IP addresses.
- Used for: High-performance, streaming and gaming type applications.
- Example (class): Real-time audio/video streaming; gaming company.
- Follow-up: ALB vs NLB? ALB is HTTP/HTTPS request level, NLB is TCP/UDP connection level.
- Must know: Yes · Asked: 0 · 📍 Recording 12:27

## 9. Classic Load Balancer — old, instance level only
- One-line: Classic Load Balancer distributes traffic only to instances, handles both connection and request level.
- Interview Q: What is Classic Load Balancer?
- Speak answer: Classic Load Balancer mainly distributes traffic only to instances. It cannot divert traffic to containers. It handles only instance level, and handles both connection level as well as request level. It is the old type, sir said do not give importance to it now.
- Used for: Old instance-based setups.
- Example (class): Shown in console along with other load balancer types.
- Must know: No · Asked: 0 · 📍 Recording 13:45

## 10. Auto Scaling — horizontal scaling
- One-line: When load increases, Auto Scaling automatically spins up new instance, attaches it to load balancer, load gets distributed.
- Interview Q: What is Auto Scaling? What is horizontal scaling?
- Speak answer: We do not know when load is high and when load is low. Auto Scaling checks utilisation of existing instances. If load increases and three instances cannot suffice the load, it automatically spins up one more instance, attaches it to existing load balancer, and traffic gets distributed across backend servers. Adding one more instance to existing instances is horizontal auto scaling.
- Used for: Handling high load automatically.
- Example (class): Three instances not enough, bring up one more instance; like recruiting one more person when work is more.
- Must know: Yes · Asked: 0 · 📍 Recording 14:40

## 11. Vertical scaling — increase capacity, manual
- One-line: Vertical scaling means increase capacity/configuration of existing instance; Auto Scaling does not do it, we do it manually.
- Interview Q: What is vertical scaling? Difference from horizontal scaling?
- Speak answer: Vertical scaling means increase capacity of existing server. There is no AWS service that automatically increases capacity of an instance. Auto Scaling is only horizontal. For vertical, we manually go to instance and change its configuration to suffice the load.
- Used for: Making one server bigger.
- Example (class): Changing instance configuration manually.
- Follow-up: Horizontal = add instance. Vertical = increase capacity of same instance.
- Must know: Yes · Asked: 0 · 📍 Recording 16:04

## 12. Launch template — recipe book for new instance
- One-line: Launch template records what type of instance Auto Scaling should spin up; it is like a recipe book.
- Interview Q: What is a launch template? Why is it needed for Auto Scaling?
- Speak answer: If Auto Scaling has to automatically spin up instance, AWS needs to know what type of instance, in which VPC, which key pair, which AMI and application. Launch template is recipe book where we record all these details. Auto Scaling uses this launch template configuration to spin up instances. Creating launch template is similar to creating instance, but we are creating template, not instance.
- Used for: Telling Auto Scaling exactly what instance to create.
- Variations: Template version, AMI, instance type, key pair and network settings are given in launch template.
- Example (class): Recipe book — two cups rice, three cups water; anyone can replicate same dish. Same way Auto Scaling replicates instance.
- Must know: Yes · Asked: 0 · 📍 Recording 17:12

## 13. Auto Scaling Group — create and integrate with load balancer
- One-line: Create Auto Scaling Group using launch template, integrate with load balancing, set group size and scaling, add SNS notification and tags.
- Interview Q: How do you create an Auto Scaling Group?
- Speak answer: First create launch template. Then create Auto Scaling Group, give name and submit launch template. Next integrate with other services like load balancing. Then configure group size and scaling capability, add SNS notification, add tags and create. Based on load, instance will scale up and get added to load balancer.
- Used for: Automatically increasing/decreasing number of instances based on load.
- Example (class): Create Auto Scaling Group screen shown in console.
- Must know: Yes · Asked: 0 · 📍 Recording 19:37

## 14. Minimum, maximum and desired instances
- One-line: Minimum is least instances needed, desired is always wanted, maximum is highest it can scale to.
- Interview Q: What are minimum, maximum and desired capacity in Auto Scaling?
- Speak answer: Minimum means at least how many instances it needs to have, like minimum one. Maximum means it can auto scale up to how many, like four instances. Desired means always we need to have that many instances to suffice load, like two instances.
- Used for: Controlling how much Auto Scaling can scale.
- Example (class): 50 rupees example — 30 rupees minimum to survive, 50 rupees desired and happy, maximum up to 100 rupees.
- Must know: Yes · Asked: 0 · 📍 Recording 20:14

## 15. Auto Scaling Group vs HPA — instance level vs container level
- One-line: AWS Auto Scaling increases instances; in Kubernetes, HPA (Horizontal Pod Autoscaler) increases containers/pods.
- Interview Q: How do you autoscale containers in Kubernetes?
- Speak answer: Auto Scaling Group is mainly used to increase or decrease number of instances based on load, not at container level. In Kubernetes, application resides in containers, so we use Horizontal Pod Autoscaler, HPA, to increase number of containers. At worker node level we can still do Auto Scaling to scale instance up or down. Sir said understand HPA and load balancing in Kubernetes classes, that is most important now.
- Used for: Scaling instances in AWS, scaling pods in Kubernetes.
- Example (class): Worker nodes in Kubernetes scaled with Auto Scaling; containers scaled with HPA.
- Must know: Yes · Asked: 0 · 📍 Recording 21:28

## 16. Route 53 — DNS, domain name instead of IP
- One-line: Route 53 handles DNS; it maps easy domain name like flipkart.com to backend IP or load balancer.
- Interview Q: What is Route 53? Why do we need a domain name?
- Speak answer: We access Jenkins using http and public IP and port, but we cannot give IP address URL to customers. No one can remember IP addresses of all applications. Domain name like flipkart.com, amazon.com is user friendly and sits in mind. Route 53 is AWS service mainly used to handle DNS, Domain Name System. It maps IP or load balancer URL to a domain name.
- Used for: Accessing application by friendly name instead of IP.
- Example (class): Jenkins on EC2 accessed by public IP; Flipkart accessed by flipkart.com.
- Must know: Yes · Asked: 0 · 📍 Recording 24:43

## 17. Public IP changes on stop/start — AWS managed
- One-line: Public IP is allocated by AWS, not ours; stop instance and AWS takes it back and can give it to someone else.
- Interview Q: Why does public IP change when instance is stopped and started?
- Speak answer: Public IP address is not our IP address, it is allocated and managed by AWS and it is charged. If we stop instance, AWS automatically takes public IP back because we are not using it, and assigns same IP to some other person in need. So on restart we get different public IP and domain mapping to old IP will go off. Private IP does not change like this, it is used within our VPC network.
- Used for: Understanding why fixed mapping needs static IP.
- Example (class): Laptop Wi-Fi public IP assigned by internet provider, taken back when not used, new IP given on reconnect.
- Must know: Yes · Asked: 0 · 📍 Recording 30:26

## 18. Elastic IP — static public IP
- One-line: Elastic IP is purchased static IP assigned to instance; it does not change on stop/start.
- Interview Q: What is Elastic IP?
- Speak answer: Elastic IP is static IP. If we purchase Elastic IP and assign that static IP to our instance, even if we turn instance off and on, IP will not change. AWS will not assign that IP to anyone else because we purchased it. This fixes public IP before mapping domain name.
- Used for: Fixed public IP for domain mapping.
- Example (class): Fix Jenkins public IP with Elastic IP, then map domain like app.jenkins.com type name.
- Must know: Yes · Asked: 0 · 📍 Recording 30:34

## 19. Buy domain and create hosted zone
- One-line: Purchase unique domain in Route 53, then create hosted zone to map domain to backend.
- Interview Q: How do you get a domain name in Route 53?
- Speak answer: Domain name can be procured from Route 53. No two domains can be same, like no two phone numbers or vehicle numbers can be same, it will create conflict. So choose a valid available domain, proceed to checkout and purchase it. Then create hosted zone, give domain name, select public hosting and create. In hosted zone we map domain name to backend IP or load balancer.
- Used for: Owning domain and managing its records.
- Example (class): Searching flipkart.com — cannot take it, already taken by someone.
- Must know: Yes · Asked: 0 · 📍 Recording 35:00

## 20. A record — domain name to IP address
- One-line: A type record maps domain name directly to IP address of backend server.
- Interview Q: What is A record in Route 53?
- Speak answer: A type record set means mapping domain name to an IP address. If there is no load balancer and application is directly on a server, we select A record and give value as public IP of that instance.
- Used for: Domain pointing directly to one server.
- Example (class): Jenkins server public IP mapped to domain.
- Must know: Yes · Asked: 0 · 📍 Recording 38:21

## 21. CNAME record — domain name to another domain name
- One-line: CNAME maps domain name to another domain/host name, mainly load balancer URL.
- Interview Q: What is CNAME record? Difference from A record?
- Speak answer: CNAME, canonical name, means mapping domain name to another domain name or host name. Load balancer also gets a domain name created and managed by AWS, like alb.amazonaws.com type URL. If requests are accepted by load balancer, we map our domain to load balancer URL using CNAME. A record is domain to IP, CNAME is domain to domain.
- Used for: Domain pointing to load balancer.
- Example (class): Domain mapped to ALB URL ending amazonaws.com.
- Follow-up: Which record for load balancer? CNAME, as sir taught.
- Must know: Yes · Asked: 0 · 📍 Recording 38:55

## 22. Route 53 does not route traffic — it gives information to browser
- One-line: Route 53 only returns backend address information to browser; browser then goes to load balancer/server.
- Interview Q: Does Route 53 route traffic to backend servers?
- Speak answer: No. If user hits www.flipkart.com, request first reaches Route 53. Route 53 fetches backend load balancer address and hands that information back to laptop/browser. Details get stored in cache, then request reaches backend load balancer from browser. Route 53 will not route the traffic, it is just a person who gives information back to browser.
- Used for: Understanding DNS flow correctly.
- Example (class): www.flipkart.com → Route 53 → information back to browser → browser to load balancer → backend servers.
- Must know: Yes · Asked: 0 · 📍 Recording 42:28

## 23. TTL — time to live, DNS cache time
- One-line: TTL is how long DNS information is saved in browser cache; after that, ask Route 53 again.
- Interview Q: What is TTL in Route 53?
- Speak answer: Route 53 sends information along with TTL, time to live. TTL 300 seconds means information will be saved in browser cache for 300 seconds. After 300 seconds it will go off, and if we access same application again, it needs to hit Route 53 again and get updated information. We cannot store it lifelong because backend mapping can change. High TTL means less traffic on DNS, low TTL means more traffic on DNS, so configure TTL accordingly.
- Used for: Controlling how long DNS answer is cached.
- Example (class): TTL 300 seconds in record set creation.
- Must know: Yes · Asked: 0 · 📍 Recording 45:27

## 24. Routing policy and simple routing policy
- One-line: Routing policy decides how traffic is distributed to backend; simple policy is for single resource/server.
- Interview Q: What is routing policy in Route 53? What is simple routing policy?
- Speak answer: Routing policy means how we want to distribute traffic to backend servers. Simple routing policy is used for a single resource. If application is deployed on single EC2 instance, like one Jenkins server, domain is mapped to that public IP and there is no complication, we select simple routing policy.
- Used for: One server behind domain.
- Example (class): Single Jenkins server.
- Must know: Yes · Asked: 0 · 📍 Recording 46:04

## 25. Failover routing policy — active-passive
- One-line: Application on two synced servers; if main goes off, request automatically goes to backup server.
- Interview Q: What is failover routing policy?
- Speak answer: Failover routing policy is used to configure active-passive failover. Application is deployed on two servers and data is always in sync, second is backup copy but not exposed. If main application goes off someday, with failover routing policy request should automatically reach backup backend server.
- Used for: Backup server when main server fails.
- Example (class): Two servers with same application, second kept as backup.
- Must know: Yes · Asked: 0 · 📍 Recording 47:22

## 26. Geolocation routing policy — based on user location
- One-line: Route user to nearest server based on location of user/customer, so latency is lesser.
- Interview Q: What is geolocation routing policy?
- Speak answer: Geolocation routing is used when we want to route traffic based on location of users. If server is in Mumbai and another server is in USA, Indian customer request should go to Mumbai server because latency will be lesser. USA customer request should go to USA server. Based on request origin, we distribute traffic to nearest server.
- Used for: Serving users from nearest region.
- Example (class): Mumbai server for India users, USA server for USA users.
- Must know: Yes · Asked: 0 · 📍 Recording 48:35

## 27. Other Route 53 routing policies — names
- One-line: Sir named geoproximity, latency, IP-based and weighted routing policies also; know the names.
- Interview Q: What are different types of routing policies in Route 53?
- Speak answer: There are simple routing policy, failover routing policy, geolocation routing policy, geoproximity routing policy, latency routing policy, IP-based routing policy and weighted routing policy. All these can be configured in Route 53 record. Sir explained simple, failover and geolocation in detail, others he named for reference.
- Used for: Answering list question in interview.
- Example (class): Routing policy dropdown in record creation.
- Must know: Yes · Asked: 0 · 📍 Recording 50:10

## 28. Structured vs unstructured data — SQL vs NoSQL
- One-line: Structured data has definite format like name, mobile, address; unstructured data like images/videos has no proper structure.
- Interview Q: Difference between structured and unstructured data? SQL vs NoSQL?
- Speak answer: Structured data means we have definite format, like name, mobile number, address and card details in tabular format. Unstructured data has no proper structure or classification, like hundred thousand image files, video files and files without sequence. For structured data we use SQL databases, for unstructured data we use NoSQL databases.
- Used for: Choosing correct database type.
- Example (class): Customer name/mobile/address is structured; image and video files are unstructured.
- Must know: Yes · Asked: 0 · 📍 Recording 51:57

## 29. RDS — relational database for structured data
- One-line: RDS is Relational Database Service, mainly used to hold structured data.
- Interview Q: What is RDS?
- Speak answer: RDS provides Relational Database Service. It is mainly used to store structured data like name, contact number, mobile and address. Behind the scene database is configured on an instance, AWS spins up instance and installs required database we ask for. We select database type, instance configuration, VPC and other configurations in RDS.
- Used for: Hosting SQL/relational databases.
- Example (class): Creating database in RDS console instead of manually installing PostgreSQL/MySQL on EC2.
- Must know: Yes · Asked: 0 · 📍 Recording 53:27

## 30. Databases supported in RDS
- One-line: Aurora MySQL, Aurora PostgreSQL, MySQL, PostgreSQL, MariaDB, Oracle, Microsoft SQL Server and IBM Db2.
- Interview Q: What are different databases supported in RDS?
- Speak answer: In RDS we have Aurora MySQL, Aurora PostgreSQL, MySQL, PostgreSQL, MariaDB, Oracle, Microsoft SQL Server and IBM Db2. All SQL databases are in single service RDS. Some were not highlighted in class because it was free-tier/reader type account.
- Used for: Naming RDS engines in interview.
- Example (class): Database creation screen showing engine options.
- Must know: Yes · Asked: 0 · 📍 Recording 55:27

## 31. DevOps role in RDS — create, maintain, hand over connection
- One-line: We create and maintain database, hand over connection string, username and password to backend; we do not query data.
- Interview Q: What is your role with RDS in project?
- Speak answer: We are responsible for creating and maintaining database. We configure instance type, VPC, security group, username and password, create database, and hand over connection string and username and password to backend team. We are not responsible for querying data or data-related operations.
- Used for: Clear interview answer on responsibility.
- Example (class): Create RDS, give connection details to backend, that's it.
- Must know: Yes · Asked: 0 · 📍 Recording 56:27

## 32. DynamoDB and DocumentDB — NoSQL databases
- One-line: DynamoDB and DocumentDB are NoSQL services for unstructured data; each NoSQL database is itself a service.
- Interview Q: Which NoSQL databases have you worked on?
- Speak answer: For NoSQL, each database itself is a service. DynamoDB itself is a service, Amazon DocumentDB itself is another service. These are mainly used for unstructured data, like JSON file without sequence. We create tables and maintain databases there. For DynamoDB we need not specify instance configuration, we just create tables and AWS handles it.
- Used for: Storing unstructured/NoSQL data.
- Example (class): JSON file example for DynamoDB.
- Follow-up: RDS vs DynamoDB configuration? RDS needs instance, VPC, security group, username/password configuration. DynamoDB just create table, AWS handles rest.
- Must know: Yes · Asked: 0 · 📍 Recording 56:57

## 33. ECR — Elastic Container Registry
- One-line: ECR is AWS in-house registry to store and manage Docker images.
- Interview Q: What is ECR?
- Speak answer: ECR is Elastic Container Registry, in-house registry from AWS mainly used to store and manage Docker images. We create repository in ECR and push our images onto ECR. Docker Hub is another registry where we can also create private registries and store images. It is up to us where we store Docker images.
- Used for: Storing Docker images in AWS.
- Example (class): Create repository, push image to ECR.
- Must know: Yes · Asked: 0 · 📍 Recording 58:50

## 34. EKS — Elastic Kubernetes Service
- One-line: EKS is AWS in-house Kubernetes service; sir said more context will come in Kubernetes classes.
- Interview Q: What is EKS?
- Speak answer: EKS is Elastic Kubernetes Service, in-house service from AWS. Once we understand Kubernetes, we will understand EKS. Most organisations use combination of ECR and EKS — images stored in ECR, containers run through EKS.
- Used for: Running containers using Kubernetes in AWS.
- Example (class): ECR plus EKS combination used in most organisations.
- Must know: Yes · Asked: 0 · 📍 Recording 59:56

## 35. ECS — Elastic Container Service
- One-line: ECS runs Docker containers in AWS without going for Kubernetes/EKS.
- Interview Q: What is ECS? Difference from EKS?
- Speak answer: If we do not want to go for EKS, we can run containers on ECS, Elastic Container Service. Same Docker image can be used to deploy containers onto ECS instead of Kubernetes. Most organisations will not use it, they go with ECR and EKS combination, but ECS option is there.
- Used for: Running containers without Kubernetes.
- Example (class): Same Docker image deployed on ECS.
- Must know: No · Asked: 0 · 📍 Recording 60:27

## 36. Lambda — serverless functions, pay for execution time
- One-line: Give code/function to Lambda, AWS maintains infrastructure and runs it; pay only for execution time.
- Interview Q: What is Lambda? What is serverless?
- Speak answer: Lambda is serverless platform. Serverless means we are not spinning up any servers, we create functions and give script/code to Lambda. AWS brings backend infrastructure, runs program and produces output. We are not responsible for maintaining infrastructure. We pay only for execution time — if program runs two minutes, pay for two minutes; ten minutes, pay for ten minutes. We can write Python, Java, JavaScript code, different runtimes are supported.
- Used for: Automating small tasks without running a server 24x7.
- Example (class): Create function in Lambda, write program, click run.
- Must know: Yes · Asked: 0 · 📍 Recording 60:43

## 37. Lambda use case — CPU check and email notification
- One-line: Instead of EC2 running 24x7 for one small script, run that script as Lambda function with trigger/cron.
- Interview Q: Explain a use case where you leveraged Lambda to automate tasks.
- Speak answer: Suppose we want to check CPU utilisation of instance and send email notification. Without Lambda, we spin up whole instance, write cpu.sh script, configure email and schedule it in cron. Running entire instance 24x7, 365 days for a simple script is useless and costs more. With Lambda, we give code, AWS maintains infrastructure and runs it. We can set cron and do multiple triggerings using Lambda functions.
- Used for: Automation tasks like checks and notifications.
- Example (class): CPU utilisation check plus email notification script.
- Follow-up: Sir said they will ask explain any two use cases of Lambda for automation.
- Must know: Yes · Asked: 0 · 📍 Recording 60:58

## 38. S3 — buckets to store data
- One-line: S3 is mainly used to store data in buckets; access data by calling API.
- Interview Q: What is S3?
- Speak answer: S3 service is mainly used to store data. In S3 we create a bucket, buckets are like disks where we save data. If we want to access data from S3, we can directly access it by calling an API. It is a very simple service.
- Used for: Storing data/files in AWS.
- Example (class): External hard disk example — copy data to external disk and take it; same way save data in S3 bucket.
- Must know: Yes · Asked: 0 · 📍 Recording 65:12

---
Next: Sir said go through RDS, DynamoDB, Lambda and other services discussed, understand how to create them and their use cases. Kubernetes classes will cover container load balancing (ingress) and HPA in detail.
