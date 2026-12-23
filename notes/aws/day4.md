# AWS Day 4 — Learning List

Topic: AWS · Class day: Day 4
Source: Day 4 class recording (AWS-DAY-04.mp4). Examples below are as sir showed in class.

## 1. NAT gateway — why private subnet instance needs it
- One-line: Private subnet instance needs NAT gateway to go out to internet for installing/updating packages, without becoming public.
- Interview Q: How will an instance residing in a private network access the internet?
- Speak answer: Suppose instance is in private subnet and I need to install Jenkins or nginx, or update OS packages using sudo yum install or sudo yum update. Jenkins package is residing in internet, so private server needs access to internet to go out, get information and install it. This can be achieved with NAT gateway.
- Used for: Installing packages and updating OS on private instances.
- Example (class): sudo yum install Jenkins / sudo yum install nginx on private EC2 instance.
- Must know: Yes · Asked: 0 · 📍 Recording 02:30

## 2. NAT gateway — where to create and route
- One-line: Spin up NAT gateway in public subnet and add it to private route table.
- Interview Q: Where do you create NAT gateway? How do you attach it?
- Speak answer: NAT gateway is Network Address Translator. We spin up NAT gateway in public subnet. Similarly how we add internet gateway to public route table, we add NAT gateway to private route table.
- Used for: Giving private subnet a route to go out to internet.
- Example (class): VPC with public subnet, private subnet, IGW with public route table, NAT gateway added to private route table.
- Must know: Yes · Asked: 0 · 📍 Recording 03:35

## 3. How NAT gateway works — translates private IP to public IP
- One-line: NAT gateway stores/maps private IP, sends request using its public IP, gets data and hands it back to private IP.
- Interview Q: What is NAT gateway? How does it work?
- Speak answer: As soon as we run sudo yum install Jenkins on private server, request comes to route table and reaches NAT gateway. NAT gateway has a public IP. It stores the private IP address and maps it to public IP. Then NAT gateway sends request using public IP to outside world, which is internet. It gets information from internet and hands over data to private IP address. My private IP is not going out via internet; NAT is translating my address.
- Used for: Outbound internet access from private instance.
- Example (class): Mom cannot move out of house, Suraj goes out, brings groceries and hands over to mom. Groceries were needed for mother, not Suraj. Same way request is generated from private instance, NAT goes out and hands information back.
- Must know: Yes · Asked: 0 · 📍 Recording 04:46

## 4. NAT gateway — instance still remains private
- One-line: Even with NAT, private instance has no public IP and cannot be accessed from internet; first SSH to public instance, then jump to private.
- Interview Q: After NAT gateway, can we directly access private instance from internet?
- Speak answer: No. Still instance does not have public IP because internet gateway is not attached to that subnet. It is still a private instance, not visible to outside world, you cannot access it over internet. You first login to instance in public network, then switch/SSH from that system to private instance since they are in same VPC network. But private instance can access internet through NAT.
- Used for: Security — outbound access only, no inbound exposure.
- Example (class): SSH to public EC2, then SSH from public EC2 to private EC2, then run install command.
- Follow-up: What is needed to expose instance to outside world? Public IP with IGW attached to its subnet.
- Must know: Yes · Asked: 0 · 📍 Recording 07:53

## 5. VPC peering — connect two VPCs
- One-line: VPC peering connects two VPCs bi-directionally so instances in different VPCs can connect.
- Interview Q: Instance is in VPC 1 and another instance is in VPC 2. How can they connect?
- Speak answer: If instances are in same VPC, we can SSH from public instance to private instance. But if one instance is in public subnet of VPC 1 and another is in private subnet of VPC 2, we cannot connect because they are not in same network. To establish connection between two VPCs, we use VPC peering. Peering is connecting two VPCs, it is bi-directional. Once VPC peering is established, we can connect from one instance to another instance.
- Used for: Connecting instances across two different VPCs in same project.
- Example (class): VPC 1 public subnet instance wants to connect to VPC 2 private subnet instance.
- Must know: Yes · Asked: 0 · 📍 Recording 09:48

## 6. VPC peering limitation 1 — CIDR should not overlap
- One-line: Two VPCs with same/overlapping CIDR can be created, but they cannot be peered.
- Interview Q: Can we create multiple VPCs with same CIDR? Can we peer them?
- Speak answer: Yes, we can create multiple VPCs with same CIDR, there is no restriction, and we can spin up instances and use them individually. But if we want to peer them, it is not possible. CIDR should not overlap, not even a single IP address should overlap. If it overlaps, it creates ambiguity with IP addresses and peering connection itself cannot be made.
- Used for: Planning VPC CIDR ranges before creating VPCs.
- Example (class): Both VPCs 10.0.0.0/24, public subnet 10.0.0.0/25 and private subnet 10.0.0.128/25 in both. Private IPs like 10.0.0.4 and 10.0.0.125 repeat in both VPCs. If we SSH to 10.0.0.125, which instance will it connect to? Same confusion like two students named Arun in same class.
- Follow-up: Basic rule? Always create VPC with different CIDR, because in future you may need to peer.
- Must know: Yes · Asked: 0 · 📍 Recording 13:59

## 7. Non-overlapping CIDR — peering possible
- One-line: If CIDR ranges do not overlap at all, VPC can be created and peering can be established.
- Interview Q: First VPC is 10.0.0.0/24. Can second VPC start inside that range?
- Speak answer: No. If second CIDR range comes inside first range, even one IP overlaps, so peering is not possible. Second VPC should have a completely different CIDR range, for example next range starting after first range ends, with its own 256 IP addresses. Then no CIDRs are overlapping, we can create VPC and establish VPC peering connection.
- Used for: Choosing CIDR for new VPCs in an organization.
- Example (class): 10.0.0.0/24 goes till 10.0.0.255, so a CIDR starting inside it like .73 or .254 overlaps; a new range after it does not overlap.
- Must know: Yes · Asked: 0 · 📍 Recording 22:26

## 8. VPC peering limitation 2 — transitive peering not allowed
- One-line: A peered to B and B peered to C does not connect A to C; A-C needs its own peering.
- Interview Q: VPC A is peered with B, B is peered with C. Can A connect to C?
- Speak answer: No. Transitive peering is not allowed. Peering connection is established between A and B and between B and C, but peering is not established between A and C. If instance in A wants to connect to instance in C, again we need to establish peering connection between VPC A and VPC C also. There should always be direct connection between two VPCs to establish connection.
- Used for: Understanding peering design for multiple VPCs.
- Example (class): VPC A, VPC B, VPC C — A-B peering and B-C peering, still A cannot connect to C.
- Must know: Yes · Asked: 0 · 📍 Recording 25:13

## 9. Problem with peering many VPCs — mesh topology
- One-line: With many VPCs, peering every VPC with every other VPC creates too many connections, hard to maintain and debug.
- Interview Q: What is the problem of VPC peering when there are many VPCs?
- Speak answer: Suppose we have around 20 VPCs and all VPCs should be connected. Since transitive peering is not allowed, peering connection should be established between each and every VPC. Connections keep increasing and become jumbled. If any one connection is not properly established or not routed, connection will break, and debugging this network becomes very tedious. If we add one more VPC later, again we need to peer it with all VPCs.
- Used for: Deciding when peering is not the right choice.
- Example (class): Sir drew many VPCs and counted 9 peering connections from first VPC, then 8 more from next, and so on — too many connections.
- Must know: Yes · Asked: 0 · 📍 Recording 28:58

## 10. Transit gateway — hub and spoke topology
- One-line: Create hub VPC with transit gateway, connect every spoke VPC to hub using transit gateway attachments.
- Interview Q: How do you connect many VPCs without mesh peering?
- Speak answer: We create hub VPC and spoke VPCs. This is hub and spoke topology. We create transit gateway in hub network and attach all spokes using transit gateway attachments. Every spoke connects only to hub. Once spoke connects to hub, it has connectivity to all VPCs through hub. Instance in one VPC can connect to instance in any other VPC. In this way we reduce mesh topology and have very limited connections.
- Used for: Connecting many VPCs in organization.
- Example (class): One hub VPC in centre, many spoke VPCs around it, each spoke attached to hub.
- Must know: Yes · Asked: 0 · 📍 Recording 32:07

## 11. VPC peering vs transit gateway — when to use which
- One-line: Peering is fine for few VPCs (3-4); transit gateway is better and most widely used when VPCs are more.
- Interview Q: What is advantage of transit gateway over VPC peering? I don't want to use VPC peering, what else can I use?
- Speak answer: Both are for connecting VPCs. VPC peering works only if we have lesser networks, around 3 to 4 VPCs is fine. If number of VPCs increases, connections become messed up and tedious to maintain. With transit gateway and transit gateway attachments, we have single hub and spoke topology, number of connections reduces and maintaining connections is easier. So if VPCs are more, it is better to go with transit gateway.
- Used for: Choosing VPC connection method in interview and project.
- Example (class): In AWS console both options are present — peering connections, and transit gateway and transit gateway attachments.
- Must know: Yes · Asked: 0 · 📍 Recording 34:58

## 12. Transit gateway — other uses, on-premises to cloud
- One-line: Transit gateway is not only for VPC peering; it can handle VPC traffic, VPNs and on-premises to cloud connection.
- Interview Q: Is transit gateway used only for connecting VPCs?
- Speak answer: No. Transit gateway can handle traffic between VPCs, it can be used for VPNs, and it can also be used for connection between on-premises network and cloud network. If we have VPC in AWS cloud and network in on-premises, and these two networks need to be connected, we can use transit gateway.
- Used for: Connecting on-premises network to AWS VPC.
- Example (class): On-premises network on one side, AWS cloud VPC on other side, connected using transit gateway.
- Must know: Yes · Asked: 0 · 📍 Recording 37:11

## 13. VPC endpoint — why needed, EC2 to S3 problem
- One-line: Without VPC endpoint, EC2 to S3 data goes via public internet and then comes back, so important data has hacking risk.
- Interview Q: EC2 instance copies file to S3 bucket. How does request travel? What is the risk?
- Speak answer: S3 bucket is data storing service. Suppose we write shell script connect-to-s3.sh on EC2 instance to copy file from instance to S3 bucket and run it. Both are in AWS account, but connection should go via public internet and then come back to S3. If it is very important crucial file, once it reaches internet risk is more, someone can hack and get that information.
- Used for: Understanding need of private connection to AWS services.
- Example (class): Person carrying 50 lakhs travelling in public place by metro/bus — risk someone can steal it. Same risk when data travels via public internet.
- Must know: Yes · Asked: 0 · 📍 Recording 40:37

## 14. VPC endpoint — private tunnel to AWS service
- One-line: VPC endpoint creates private tunnel from VPC/instance to service like S3 or DynamoDB, data travels privately not via internet.
- Interview Q: What are VPC endpoints? What is the need of it?
- Speak answer: VPC endpoints are used to transfer data via private network. As soon as we create VPC endpoint, it creates private tunnel from instance to that service, and all communication happens through this private tunnel. If we don't use VPC endpoints, data will reach internet and then reach corresponding service. In organization we create VPC endpoints to transfer data to S3 or DynamoDB or couple of other services. Only few services are supported; all services do not support private endpoints.
- Used for: Secure private data transfer to S3, DynamoDB and supported services.
- Example (class): Dedicated enclosed tunnel from home to destination place — no one can enter tunnel, data/money is highly secured.
- Follow-up: Where is it in console? Endpoints, also called PrivateLink and Lattice section sir showed.
- Must know: Yes · Asked: 0 · 📍 Recording 45:59

## 15. Types of VPC endpoints — interface and gateway
- One-line: Two types of endpoints are there — interface endpoints and gateway endpoints.
- Interview Q: What are types of VPC endpoints? What is difference between interface endpoint and gateway endpoint?
- Speak answer: There are two types of endpoints, one is interface endpoints and another is gateway endpoints. Sir said they will ask difference between interface endpoints and gateway endpoints in interview. In this class sir only named the two types and showed creating endpoint; detailed difference was not explained in recording.
- Used for: Knowing endpoint types to study/practice.
- Example (class): Sir opened Endpoints in VPC console to show where to create it.
- Must know: Yes · Asked: 0 · 📍 Recording 47:21

## 16. EC2 — instance is like a laptop/server
- One-line: EC2 instance needs OS (AMI), RAM, storage (EBS), processor (instance type), purchasing option, security group, VPC and subnet — like laptop specifications.
- Interview Q: What is EC2? What things do you check while launching EC2 instance?
- Speak answer: EC2 is Elastic Compute Cloud. Think instance like your laptop. Laptop needs specifications like storage, RAM and processor. Same way instance needs operating system, in AWS we call it AMI, RAM specification, storage which is Elastic Block Storage, and processor which is instance type. We also have instance purchasing options, security options like security group, and VPC and subnet where instance will spin up. In organization we cannot simply launch instance with defaults; we need to do each and every configuration.
- Used for: Launching server in AWS with correct configuration.
- Example (class): Purchasing laptop — check storage, RAM, processor (Intel, AMD, Apple, NVIDIA), rent if no money, antivirus for security. Same thinking for EC2. Battery/power is handled by AWS behind the scene, we don't worry.
- Must know: Yes · Asked: 0 · 📍 Recording 49:14

## 17. AMI — Amazon Machine Image, OS plus applications
- One-line: AMI is not just operating system; it contains OS along with application server/applications for instance.
- Interview Q: What is AMI? Why is it not simply called operating system?
- Speak answer: AMI is Amazon Machine Image. Without operating system we cannot interact with hardware/server. AMI is not just operating system, it has applications also packed in. Some AMIs come by default with Docker, Jenkins like applications. If we want only operating system, that is also available. In launch instance page we select AMI, we can browse AMIs, many AMIs are present including Mac, whichever OS we want we can opt and spin up instance.
- Used for: Selecting OS and pre-installed applications for EC2.
- Example (class): AMI contains operating system and application server or applications for your instance — line sir showed on screen.
- Must know: Yes · Asked: 0 · 📍 Recording 57:02

## 18. Instance types — categories
- One-line: Instance type is processor and RAM configuration; categories are general purpose, compute optimized, memory optimized, accelerated computing, storage optimized and HPC optimized.
- Interview Q: What are types of instances in EC2?
- Speak answer: Processor and RAM can be configured in instance types. AWS has categorized instances into general purpose, compute optimized, memory optimized, accelerated computing, storage optimized and HPC optimized instances. General purpose is balance of compute, memory and networking resources. Compute optimized is ideal for compute bound applications that benefit from high performance processors. Memory optimized is for memory related operations and processing huge data sets. It depends on application how we choose instance type. RAM can start from 0.5 GB till terabytes.
- Used for: Selecting correct processor/RAM for workload.
- Example (class): General purpose instance family shown with combinations like 2 cores CPU, 0.5 GB RAM, CPU credits and maximum network output.
- Follow-up: Do we need to remember sub-versions like t2.micro, t3.micro? Sir said remember major classification, not sub-versions.
- Must know: Yes · Asked: 0 · 📍 Recording 58:38

## 19. Choosing instance type — based on workload and environment
- One-line: Choose instance type based on requirement/workload and environment; architect decides in project, configuration is fixed.
- Interview Q: How do you choose instance type?
- Speak answer: Based on requirements. If requirement is just open Gmail and attend couple of meetings, i3 is enough. If we want to run local AI model, we need i7 processor. Similarly depending on needs we select instance type, we can compare instances in console. In organization architect will let us know type of processor needed, we search and select it. For dev and sandbox lesser processor, for QA better processor, for non-prod still better, for production huge configuration processor. Instance type configuration is fixed; we cannot increase CPU/memory of t3.micro, we need to select other instance type, like i3 cannot be tuned to become i5.
- Used for: Cost and performance balance per environment.
- Example (class): Gmail/meetings — i3; local AI model — i7.
- Must know: Yes · Asked: 0 · 📍 Recording 61:13

## 20. Key pair — connect to instance, cannot re-download
- One-line: Key pair is used to connect to instance; once generated it cannot be downloaded again, secure it in a place.
- Interview Q: What is key pair? Can I re-download key pair?
- Speak answer: Key pair is mainly used to connect to the instance. Once key pair has been generated, we cannot download this key pair again, there is no option of re-downloading it. We need to secure it in a place.
- Used for: SSH login to EC2 instance.
- Example (class): Key pair section in launch instance page.
- Must know: Yes · Asked: 0 · 📍 Recording 63:15

## 21. Network settings — VPC, subnet and public IP
- One-line: While launching, select VPC and subnet (public/private) and decide whether to assign public IP.
- Interview Q: What network settings do you configure while launching EC2?
- Speak answer: We already created VPC and subnet. We select where we want to spin up instance, whether in public subnet or private subnet, and whether we want to assign public IP to it. If we assign public IP, instance can be accessed over internet. If we don't assign public IP, we will not be able to access over internet.
- Used for: Placing instance in correct network with correct exposure.
- Example (class): Public subnet instance with public IP accessed over internet; private subnet instance without public IP not accessed.
- Must know: Yes · Asked: 0 · 📍 Recording 64:21

## 22. Security group — controls ports of instance
- One-line: Security group secures instance by controlling ports; it is not antivirus, only relation sir gave.
- Interview Q: What is security group?
- Speak answer: In our system lot of ports are available. Security group is used to secure our instance by controlling ports of our system. Don't think of security group as antivirus; sir gave relation only, like antivirus protects laptop from malware because it is connected to internet. Similarly security group protects instance by controlling which ports are open.
- Used for: Allowing only needed traffic to instance, like Jenkins port 8080.
- Example (class): Jenkins hosted on port 8080, that port needs to be opened in security group.
- Must know: Yes · Asked: 0 · 📍 Recording 54:50

## 23. Inbound rule vs outbound rule
- One-line: Inbound is traffic allowed into instance from outside world; outbound is traffic that can go out of instance.
- Interview Q: What is inbound rule and outbound rule in security group?
- Speak answer: Inbound rule means whatever traffic we want to allow into my system from outside world. Outbound traffic means what can go out of the system. Inbound is like opening gate to enter society/home, so we should open only specified needed ports, otherwise anyone can get inside. Outbound means we are sending data to outside world, we can send anything out.
- Used for: Controlling incoming and outgoing traffic separately.
- Example (class): Opening all inbound ports is like opening all doors of home to outside world.
- Must know: Yes · Asked: 0 · 📍 Recording 65:26

## 24. Opening port — custom TCP, source restriction
- One-line: Add rule with needed port like 8080 custom TCP and restrict source; 0.0.0.0/0 means allowed for everyone in world.
- Interview Q: How do you open port 8080 only for your IP?
- Speak answer: In security group add rule, select custom TCP, give port 8080, and give source to whom we should allow. If source is 0.0.0.0/0, it means allowed for everyone in the world. If we want to restrict only to my IP, give my public IP with /32. Then only I can connect. We can also give VPC CIDR range of IP addresses to whom we want to open; it need not be specific IP only.
- Used for: Opening application port securely.
- Example (class): Custom TCP port 8080; source 0.0.0.0/0 anywhere IPv4, or my IP only.
- Must know: Yes · Asked: 0 · 📍 Recording 68:27

## 25. SSH port 22 — three things needed to login
- One-line: To login to instance we need public IP, key pair and port 22 open; restrict 22 to specific IP, not anywhere.
- Interview Q: I give you public IP and key pair. Can you login to my instance? Is it good practice to open SSH for all?
- Speak answer: If port 22 is open, yes, anyone can login to any instance if they have public IP, key pair and port 22 open. If we don't open port 22, we cannot connect via SSH. It is not good practice to open SSH for all network; always restrict IPs. If I open port 22 only for my specific public IP, only I can connect, even if others have public IP and PEM key they will not be able to connect.
- Used for: Secure SSH access to EC2.
- Example (class): Sir gave public IP and key pair example, then restricted SSH source to his own IP.
- Must know: Yes · Asked: 0 · 📍 Recording 69:10

## 26. All traffic all ports anywhere — security flaw
- One-line: Never open all traffic, all ports to anywhere in organization; open only ports that are needed.
- Interview Q: Can we open all traffic in security group?
- Speak answer: If all traffic is opened only to my specific IP, ports are open but only I can access, it is still secure in that sense. But if all traffic, all ports, anywhere IPv4 is opened, anyone can connect and all ports are open to public. In organization never ever open all traffic all ports; this is security flaw. Open whatever ports are needed, if port is not listed specify custom port and open to specific source.
- Used for: Avoiding security flaws in production.
- Example (class): All traffic anywhere vs all traffic only to my IP — sir showed both.
- Must know: Yes · Asked: 0 · 📍 Recording 72:03

## 27. Security group is stateful — outbound default open
- One-line: Security group is called stateful; by default outbound all traffic is open from AWS, we mainly control inbound.
- Interview Q: Why is security group called stateful? Can we control outbound rules?
- Speak answer: Security group is also called stateful. We are only controlling inbound rules, we are not controlling outbound ones by default. Outbound we can open to all traffic because we are sending to outside world. Can we control outbound? Yes, we can delete and configure our own, but by default everything will be open from AWS, it is default behaviour. In launch instance page it only shows inbound options like allow SSH, allow HTTP, allow HTTPS; to open other ports we go to security group itself and customize ports. Allow SSH from my IP automatically fetches my IP.
- Used for: Understanding default security group behaviour.
- Example (class): Launch page shows only SSH/HTTP/HTTPS allow options; custom ports need security group page.
- Must know: Yes · Asked: 0 · 📍 Recording 73:37

## 28. Reuse security group for multiple instances
- One-line: Same security group can be applied to multiple instances if ports and source are matching.
- Interview Q: Can I reuse a security group?
- Speak answer: Yes, same security group can be applied to multiple instances if ports and source are matching. We need not create security group for each and every instance; we can leverage same security group across multiple instances.
- Used for: Easy management of same-type instances.
- Example (class): Instances needing same ports and same source share one security group.
- Must know: No · Asked: 0 · 📍 Recording 75:06

## 29. EBS volume — disk for instance, SSD vs HDD
- One-line: EBS volume is disk where data is stored; SSD is faster than HDD, boot time is less.
- Interview Q: What is EBS volume? SSD or HDD, which is better?
- Speak answer: Disk is place where we store data. While purchasing laptop also we have disk options SSD and HDD. SSD is faster; if OS is loaded on SSD, system boots in seconds, less than 1 minute. If HDD, it will take 3-4 minutes just to come up. Earlier magnetic disks were used and read/write takes lot of time. In AWS storage is Elastic Block Storage, EBS volumes.
- Used for: Storing OS and data on EC2 instance.
- Example (class): SSD laptop boot in seconds vs HDD laptop boot in 3-4 minutes.
- Must know: Yes · Asked: 0 · 📍 Recording 75:41

## 30. EBS volume types — SSD and HDD classifications
- One-line: SSD based volumes are io2, io1, gp3, gp2; HDD based volumes include throughput optimized HDD and magnetic older generation.
- Interview Q: What are types of EBS volumes? Difference between io2 and io1, io2 and gp2?
- Speak answer: Amazon EBS volume types are SSD based volumes and HDD based volumes. In SSD based volumes we have io2, io1, gp3 and gp2 categories. Difference is read and write cycles, input/output operations. Higher performance, higher price, like DDR3, DDR4, DDR5 RAM difference is performance. io volumes have quite good input/output operations compared to gp volumes. In HDD we have throughput optimized HDD, and magnetic is older generation disk where read/write takes lot of time. In organization normally we go with SSD itself, no one goes for HDD and magnetic.
- Used for: Selecting disk performance and price for workload.
- Example (class): Sir showed Amazon EBS volume types page with SSD based and HDD based volumes.
- Follow-up: Remember broader classification SSD and HDD, and classifications within them.
- Must know: Yes · Asked: 0 · 📍 Recording 77:57

## 31. Root volume — must be SSD, additional volumes
- One-line: Root volume is where OS gets installed and must be SSD; additional volumes can be HDD, many volumes can be attached with chosen size.
- Interview Q: What is root volume? Can root volume be HDD? Can we attach additional volumes?
- Speak answer: Root volume is place where operating system gets installed. In AWS they will not allow to install operating system on HDD volume; whichever we opt for root volume should be SSD, we cannot opt HDD for root. Can we add additional volumes? Yes, we can add additional volumes, there we have option of selecting HDD also. We can attach n number of volumes and select size also that we want.
- Used for: Configuring OS disk and extra data disks.
- Example (class): Root volume dropdown shows only SSD types; additional volume dropdown shows HDD types also.
- Must know: Yes · Asked: 0 · 📍 Recording 79:39

## 32. User data — install software at launch time
- One-line: User data script executes as soon as instance launches, so Docker/Jenkins can install without logging in.
- Interview Q: I want to install Docker but I don't want to login to system. As soon as I spin up instance it should install Docker. Can we do that?
- Speak answer: Yes, with user data in advanced details. If we want to install something as soon as we spin up instance, write complete script in user data or select a file. As soon as we click launch instance, it launches instance with configuration and also executes whatever we have written. We need to enter proper script; if commands are wrong it will execute and leave. We can write shell script, or Python if Python is available in that OS package. For Windows OS, write in PowerShell or default language of that OS.
- Used for: Automatic software installation/configuration at first launch.
- Example (class): User data script to install Docker or Jenkins at spin-up time.
- Must know: Yes · Asked: 0 · 📍 Recording 81:22

## 33. Custom AMI — golden image / base image / hardened image
- One-line: Configure one instance with all software and security hardening, create own AMI, use it to spin up many instances with software pre-installed.
- Interview Q: What is golden image / base image / hardened image? How do you spin up 100 instances with Docker?
- Speak answer: Logging into each of 100 instances and installing Docker is not good practice. We spin up first EC2 instance, choose base OS like RHEL or CentOS, install Docker, Python and needed software, update OS and configure everything. Then we create our own AMI out of it, called my AMI. While spinning up 100 instances we use my AMI, so all instances have software already pre-installed. In organization they harden image with all necessary packages and no security flaws, and call it golden image, base image or hardened image. Same image is used across multiple instances.
- Used for: Standard, secure, ready-to-use instances at scale.
- Example (class): 100 laptops for users with Chrome and needed software installed from one prepared image.
- Must know: Yes · Asked: 0 · 📍 Recording 83:40

## 34. How to create and select own AMI
- One-line: Select instance, go to Image, click Create image; AMI sits in Images/AMIs and is selected from My AMIs while launching.
- Interview Q: How do you create AMI? How do you select your AMI while launching instance?
- Speak answer: Assume this is instance I want to take AMI of. Go to that instance, click Image, click Create image, which basically creates AMI. That AMI comes and sits in Images, AMIs section. While launching new instance, browse more AMIs and select My AMIs; if we have created our own AMIs it will sit there, select it and launch.
- Used for: Reusing prepared image for new instances.
- Example (class): Sir showed Create image option on instance and My AMIs in browse AMIs.
- Must know: Yes · Asked: 0 · 📍 Recording 87:53

## 35. AMI cannot upgrade existing instance
- One-line: AMI is used only at time of creation of instance; existing instance upgrade is manual or using Ansible.
- Interview Q: I created new AMI with Python 3.13. Can I use it to upgrade existing instances?
- Speak answer: No, it is not possible. AMI is used only at time of creation of instance, we cannot use AMI to upgrade existing instance, complete OS and data will go off. If Docker or Python version changes, we create one more AMI version like 1.1 for spinning up new instances. Existing instances we need to manually upgrade by logging in, or use Ansible tool to upgrade packages.
- Used for: Planning version updates for existing vs new instances.
- Example (class): AMI version 1.0 used on 15 instances, Python upgrade needed — create AMI 1.1 for new instances, Ansible/manual for existing.
- Must know: Yes · Asked: 0 · 📍 Recording 88:58

## 36. Instance purchasing options — overview
- One-line: Purchasing options are on-demand, savings plan, reserved instance, spot instance, dedicated host/instance and capacity reservation; commitment gives discount.
- Interview Q: What are instance purchasing options in EC2?
- Speak answer: AWS is commercial product, so there are different instance purchasing options where they give discount. Options sir listed are savings plan, reserved instance plan, dedicated host, on-demand, spot instance, dedicated instance and capacity reservation. Like set-top box yearly plan is cost efficient compared to monthly because paying upfront gives discount/free months. Same way commitment in AWS gives discount.
- Used for: Reducing EC2 cost based on usage commitment.
- Example (class): TV set-top box monthly Rs.350 vs yearly plan cheaper per month with free months.
- Follow-up: Difference instance type vs purchasing option? Instance type is t3, general purpose, i5/i3 processor configuration; purchasing option is on-demand or reserved like how we pay.
- Must know: Yes · Asked: 0 · 📍 Recording 93:07

## 37. On-demand instance
- One-line: On-demand means pay per second for instance we launch, billing starts at launch, no discount.
- Interview Q: What is on-demand instance?
- Speak answer: On-demand means as soon as we launch instance they start billing. There is no discount, whatever fixed rate for that specification they will charge. Clicking Launch instance in console itself is on-demand. Pay by the second for instance that we launch.
- Used for: Starting usage, testing, unknown workload.
- Example (class): Launch instance from console — that itself is on-demand, like monthly plan.
- Must know: Yes · Asked: 0 · 📍 Recording 95:11

## 38. Savings plan — commitment to consistent usage
- One-line: Savings plan reduces EC2 cost by committing to consistent usage for a term.
- Interview Q: What is savings plan?
- Speak answer: Savings plan reduces Amazon EC2 cost by making commitment to consistent usage. Suppose CPU utilization is consistently 70% and RAM usage is consistent, then they will give discounted price for savings plan. But we need to give commitment for the term and upfront payment as per plan.
- Used for: Cost saving when usage is steady.
- Example (class): Consistent 70% CPU utilization example sir gave.
- Must know: Yes · Asked: 0 · 📍 Recording 96:08

## 39. Reserved instance — commitment to consistent configuration
- One-line: Reserved instance reduces cost by committing to consistent instance configuration for term; configuration should not change.
- Interview Q: What is reserved instance? Difference savings plan vs reserved instance?
- Speak answer: Reserved instance reduces EC2 cost by making commitment of consistent instance configuration. Savings plan commitment is consistent usage, reserved instance commitment is consistent instance configuration. If we go for i5 processor for 1 year, we should not change configuration. Then they give discounted price.
- Used for: Cost saving when instance type is stable for long term.
- Example (class): Commit i5 processor configuration for 1 year without changing.
- Must know: Yes · Asked: 0 · 📍 Recording 96:43

## 40. Spot instance — bidding, can terminate automatically
- One-line: Spot instance is like bidding; if price matches fixed value, instance will get terminated automatically.
- Interview Q: What is spot instance?
- Speak answer: Spot instance is like bidding. We fix a value and AWS also fixes value; if value matches, instance will get terminated automatically. Sir said no one will go for spot instance in organization for normal work.
- Used for: Knowing purchasing option that can terminate.
- Example (class): Fix value Rs.50 example — if price matches, instance terminates.
- Must know: Yes · Asked: 0 · 📍 Recording 97:29

## 41. Dedicated host, dedicated instance and capacity reservation
- One-line: Dedicated host/instance gives dedicated physical server; capacity reservation reserves capacity for instance in specific Availability Zone.
- Interview Q: What are dedicated host, dedicated instance and capacity reservation?
- Speak answer: Dedicated host and dedicated instance are different purchasing options where we get dedicated physical server. Capacity reservation means they will reserve some capacity for EC2 instance in a specific Availability Zone. Sir only named these briefly in this class as part of purchasing options list.
- Used for: Knowing remaining purchasing option names.
- Example (class): Sir listed dedicated host, dedicated instance and capacity reservation on purchasing options screen.
- Must know: No · Asked: 0 · 📍 Recording 98:06

## 42. When to move from on-demand to reserved — test first, then commit
- One-line: Normally start on-demand, run application, check performance and stable usage, then commit reserved to reduce cost.
- Interview Q: Which purchasing option will you go for in project?
- Speak answer: Normally we go for on-demand instance and reserved instance. We will not directly opt reserved instance; we need to see usage first. We don't know if i5 processor is suitable or not, we deploy application and run for six months or one year, see performance, CPU and RAM. If everything looks good and we are stable with instance, then we commit to AWS for reserved instance so cost reduces to organization. Sometimes organization says cloud expenditure is too much and we need to reduce it, then we do these things.
- Used for: Cost optimization without wrong commitment.
- Example (class): Test i5 for some days/months first, then commit if stable.
- Must know: Yes · Asked: 0 · 📍 Recording 98:47

---
Next: Practice NAT gateway, VPC peering, transit gateway and VPC endpoints — sir gave assignment to implement VPC peering and transit gateway connecting two VPCs. VPC and EC2 are very important topics.
