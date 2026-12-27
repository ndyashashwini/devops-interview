# ⚖️ AWS Day 5 — Detailed Notes 🌈

Topic: AWS · Day 5 (load balancer, Auto Scaling, Route 53, data and other services)
Source: Day 5 class recording only. Examples are as sir showed in class.

**🌟 Today in one line:** Load balancer distributes, Auto Scaling adds instances, Route 53 gives name, data services store data.

- 🔵 **Blue topics** = load balancer and types
- 🟢 **Green topics** = Auto Scaling, launch template
- 🟠 **Orange topics** = Route 53 DNS, records, routing policies
- 🟣 **Purple topics** = RDS, DynamoDB, ECR, EKS, ECS, Lambda, S3

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Load balancer: first hit, then backend instance ⚖️

**🏠 Real life first:** Application running on instances, mapped to corresponding load balancer. Request first hits load balancer, not backend directly.

**💻 Technical meaning:**

- **Load balancer** decides to which backend instance to divert traffic.
- **Path-based routing:** domain name remains constant, **target path changes**. Load balancer routes based on that path.
- Class example: AWS console — domain same, path changes from ec2 to vpc to sns. Same in Flipkart-type applications.
- **Distribute equally / by percentage:** if all servers do same task, distribute traffic equally or by percentage, not by path. Sir gave three servers example, each serving EC2, VPC and SNS in path thinking.
- **Health check:** load balancer frequently checks backend health. Registered path like /ec2 checked for **200 response**. No 200 response means unhealthy, **no load sent there**.
- **Container level:** now applications run in containers, so traffic must be distributed at container level, using **ingress in Kubernetes**. Sir said this will come later in Kubernetes classes.

> 💡 **Remember:** User → load balancer first → healthy backend instance next.

📍 Recording 00:06 – 06:09

---

## 🔵 Topic 2 — Types of load balancers in AWS 🧭

**🏠 Real life first:** Sir showed Create load balancer screen in AWS console. Amazon website displaying contents — ALB is enough, normal organisation use. Real-time audio/video streaming and gaming company example for NLB.

**💻 Technical meaning:**

- Types sir listed: **Application, Network, Gateway and Classic** load balancers.
- Sir also mentioned one newly added type and said need not worry about it now. Mainly talk about these types.
- **Application Load Balancer (ALB):** distributes traffic at **HTTP and HTTPS level**, based on URL/request. Normally used in organisations.
- **Network Load Balancer (NLB):** distributes traffic at **TCP and UDP level**, for ultra-high-performance applications. Connection level.
- **Classic Load Balancer:** old type, distributes traffic **only to instances**, handles both connection and request level.
- ALB vs NLB difference: ALB is HTTP/HTTPS request level, NLB is TCP/UDP connection level.

> ⚠️ **Common mistake:** Mixing ALB and NLB levels. ALB = HTTP/HTTPS request. NLB = TCP/UDP connection.

📍 Recording 08:11 – 13:45

---

## 🟢 Topic 3 — Auto Scaling: horizontal scaling, launch template 📈

**🏠 Real life first:** Three instances not enough, bring up one more instance. Like recruiting one more person when work is more. Recipe book example — two cups rice, three cups water, anyone can replicate same dish.

**💻 Technical meaning:**

- **Auto Scaling is horizontal scaling.** When load increases, Auto Scaling automatically spins up new instance, attaches it to load balancer, load gets distributed.
- **Vertical scaling** means increase capacity/configuration of existing instance. Auto Scaling does **not** do it, we do it manually.
- Horizontal = add instance. Vertical = increase capacity of same instance.
- **Launch template** records what type of instance Auto Scaling should spin up. It is like a **recipe book**. Same way Auto Scaling replicates instance.
- Template version, AMI, instance type, key pair and network settings are given in launch template.
- **Auto Scaling Group:** create group using launch template, integrate with load balancing, set group size and scaling, add SNS notification and tags. Sir showed Create Auto Scaling Group screen in console.
- **Minimum, maximum and desired:** minimum is least instances needed, desired is always wanted, maximum is highest it can scale to.
- Sir's money example: 50 rupees — 30 rupees minimum to survive, 50 rupees desired and happy, maximum up to 100 rupees.
- **Auto Scaling Group vs HPA:** AWS Auto Scaling increases **instances**. In Kubernetes, **HPA (Horizontal Pod Autoscaler)** increases containers/pods. Worker nodes in Kubernetes scaled with Auto Scaling, containers scaled with HPA.

![Load balancer and Auto Scaling](aws-day5-load-balancer-autoscaling.png)

> ✅ **Class result:** Load increases → new instance from launch template → attached to load balancer → load distributed.

📍 Recording 14:40 – 21:28

---

## 🟠 Topic 4 — Route 53 DNS, Elastic IP, domain and hosted zone 🌐

**🏠 Real life first:** Jenkins on EC2 accessed by public IP. Flipkart accessed by flipkart.com domain name. Domain name is easy to remember, IP is not.

**💻 Technical meaning:**

- **Route 53 handles DNS.** It maps easy domain name like flipkart.com to backend IP or load balancer.
- **Public IP changes on stop/start:** public IP is allocated by AWS, not ours. Stop instance and AWS takes it back and can give it to someone else. Sir compared with laptop Wi-Fi public IP assigned by internet provider, taken back when not used, new IP given on reconnect.
- **Elastic IP is static public IP.** It is purchased static IP assigned to instance. It does not change on stop/start.
- Class example: fix Jenkins public IP with Elastic IP, then map domain like app.jenkins.com type name.
- **Buy domain and create hosted zone:** purchase unique domain in Route 53, then create hosted zone to map domain to backend.
- Searching flipkart.com — cannot take it, already taken by someone. Domain must be unique.

> 💡 **Remember:** Public IP can change. Elastic IP is fixed static public IP for mapping domain.

📍 Recording 24:43 – 35:00

---

## 🟠 Topic 5 — A record, CNAME record, TTL, how Route 53 works 📇

**🏠 Real life first:** Class flow sir gave — www.flipkart.com → Route 53 → information back to browser → browser to load balancer → backend servers.

**💻 Technical meaning:**

- **A record:** maps domain name directly to **IP address** of backend server. Example: Jenkins server public IP mapped to domain.
- **CNAME record:** maps domain name to **another domain/host name**, mainly load balancer URL ending amazonaws.com.
- Which record for load balancer? **CNAME**, as sir taught.
- **Route 53 does not route traffic.** It only returns backend address information to browser. Browser then goes to load balancer/server.
- **TTL = time to live.** It is how long DNS information is saved in browser cache. Sir showed TTL 300 seconds in record set creation. After that time, ask Route 53 again.

![Route 53 DNS](aws-day5-route53-dns.png)

> ⚠️ **Common mistake:** Thinking Route 53 sends traffic to server. No — Route 53 gives information, browser goes to backend.

📍 Recording 38:21 – 45:27

---

## 🟠 Topic 6 — Routing policies: simple, failover, geolocation and other names 🛣️

**🏠 Real life first:** Single Jenkins server example for simple policy. Two servers with same application, second kept as backup for failover. Mumbai server for India users, USA server for USA users for geolocation.

**💻 Technical meaning:**

- **Routing policy** decides how traffic is distributed to backend.
- **Simple routing policy:** for single resource/server.
- **Failover routing policy — active-passive:** application on two synced servers. If main goes off, request automatically goes to backup server.
- **Geolocation routing policy:** route user to nearest server based on location of user/customer, so latency is lesser.
- **Other policy names sir named:** geoproximity, latency, IP-based and weighted routing policies also. Know the names.
- Full list from class: simple, failover, geolocation, geoproximity, latency, IP-based and weighted. Sir explained simple, failover and geolocation in detail, others he named for reference. Sir showed routing policy dropdown in record creation.

> 💡 **Remember:** Simple = one server. Failover = backup server. Geolocation = nearest server by user location.

📍 Recording 46:04 – 50:10

---

## 🟣 Topic 7 — Structured vs unstructured data, RDS, DynamoDB 🗄️

**🏠 Real life first:** Customer name, mobile, address is structured data with definite format. Image and video files are unstructured, no proper structure. JSON file example for DynamoDB.

**💻 Technical meaning:**

- **Structured data** has definite format like name, mobile, address. **Unstructured data** like images/videos has no proper structure.
- Structured is SQL thinking, unstructured is NoSQL thinking, as sir divided.
- **RDS = Relational Database Service**, mainly used to hold structured data.
- Sir showed creating database in RDS console instead of manually installing PostgreSQL/MySQL on EC2.
- **Databases supported in RDS:** Aurora MySQL, Aurora PostgreSQL, MySQL, PostgreSQL, MariaDB, Oracle, Microsoft SQL Server and IBM Db2. Sir showed database creation screen with engine options.
- **DevOps role in RDS:** we create and maintain database, hand over connection string, username and password to backend. We do not query data. No real password is written in these notes.
- **DynamoDB and DocumentDB are NoSQL services** for unstructured data. Each NoSQL database is itself a service. DynamoDB itself is a service, Amazon DocumentDB itself is another service.
- We create tables and maintain databases there. For DynamoDB we need not specify instance configuration, just create table, AWS handles rest.
- RDS vs DynamoDB configuration difference: RDS needs instance, VPC, security group, username/password configuration. DynamoDB just create table, AWS handles rest.

> ⚠️ **Common mistake:** Thinking DevOps will query RDS data. Our work is create, maintain, hand over connection details to backend.

📍 Recording 51:57 – 56:57

---

## 🟣 Topic 8 — ECR, EKS, ECS, Lambda, S3 tour 🚀

**🏠 Real life first:** External hard disk example sir gave for S3 — copy data to external disk and take it, same way save data in S3 bucket. CPU utilisation check plus email notification script example for Lambda.

**💻 Technical meaning:**

- **ECR = Elastic Container Registry.** AWS in-house registry to store and manage Docker images. Create repository, push image to ECR.
- **EKS = Elastic Kubernetes Service.** AWS in-house Kubernetes service. ECR plus EKS combination used in most organisations. Sir said more context will come in Kubernetes classes.
- **ECS = Elastic Container Service.** Runs Docker containers in AWS without going for Kubernetes/EKS. Same Docker image deployed on ECS.
- **Lambda is serverless functions.** Give code/function to Lambda, AWS maintains infrastructure and runs it. Pay only for **execution time**.
- Sir showed create function in Lambda, write program, click run.
- **Lambda use case:** instead of EC2 running 24x7 for one small script, run that script as Lambda function with trigger/cron. Example: CPU check and email notification script.
- Sir said they will ask explain any two use cases of Lambda for automation.
- **S3** is mainly used to store data in **buckets**. Buckets are like disks where we save data. If we want to access data from S3, we can directly access it by calling an API. It is a very simple service.

> 🎓 **Sir's closing instruction:** Go through RDS, DynamoDB, Lambda and other services discussed, understand how to create them and their use cases. Kubernetes classes will cover container load balancing (ingress) and HPA in detail.

📍 Recording 58:50 – 65:12
