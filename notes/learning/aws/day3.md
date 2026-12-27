# AWS Day 3 — Learning List

Topic: AWS · Class day: Day 3
Source: Day 3 class recording (AWS-DAY-03.mp4). Examples below are as sir showed in class.

## 1. VPC — Virtual Private Cloud, networking and IP address
- One-line: VPC is our own private network in AWS; networking is connectivity, and every device needs an IP address to connect and communicate.
- Interview Q: What is VPC? What is networking?
- Speak answer: VPC means Virtual Private Cloud. It is the network we create in AWS and allocate IP addresses to our instances. Networking means connectivity. To connect to any server, the first thing we need is its IP address, because devices are identified and communicate through IP addresses.
- Used for: Creating our own network in AWS and connecting instances.
- Example (class): Mobile, laptop, TV and other home devices connected to internet — each device has a specific IP address, like we need a person's name to call him.
- Follow-up: Why is VPC important? Sir said it is a very important topic, regularly asked in interviews.
- Must know: Yes · Asked: 0 · 📍 Recording 00:29

## 2. Public IP address — exposed to internet
- One-line: Public IP address is exposed to the internet, so we can connect to the EC2 instance from our laptop using it.
- Interview Q: What is a public IP address?
- Speak answer: Public IP address is the IP address which is exposed to the internet. Our EC2 instance is provisioned by AWS in their data centre. From our local laptop we copy the public IP address, hit it in PuTTY, use the PPK file and connect to that instance over the internet.
- Used for: Connecting to EC2 from outside, from our laptop.
- Example (class): Copy public IP of EC2, give it in PuTTY with PPK file and connect.
- Must know: Yes · Asked: 0 · 📍 Recording 03:27

## 3. Private IP address — within the network only
- One-line: Private IP address is within our network and not exposed to the internet, so we cannot connect from outside using private IP.
- Interview Q: What is a private IP address? Difference between public IP and private IP?
- Speak answer: The same EC2 instance also has a private IP address. Private IP addresses are within the network and are not exposed over the internet. So from our laptop we cannot connect to the server using private IP address; we need public IP to connect from outside.
- Used for: Communication inside our own network/VPC.
- Example (class): Same instance has both public IP and private IP.
- Follow-up: Can I connect directly using private IP? No, because it is not exposed to outside world.
- Must know: Yes · Asked: 0 · 📍 Recording 05:20

## 4. Stopped instance — private IP stays, public IP goes back
- One-line: When instance is stopped, private IP is still seen but public IPv4 address is not seen, because public IP is assigned and handled by AWS.
- Interview Q: What happens to public IP when you stop an EC2 instance?
- Speak answer: Even though the instance has been stopped, we can still see the private IP address, but we cannot see the public IPv4 address. That is because public IPv4 address is assigned and handled by AWS, not by us.
- Used for: Understanding who controls public IP.
- Example (class): Sir showed a stopped instance in EC2 console — private IP visible, public IPv4 not visible.
- Must know: Yes · Asked: 0 · 📍 Recording 06:17

## 5. Public IP is unique — identity of the server
- One-line: Same public IP cannot be given to two systems, because public IP identifies the device to the outside world.
- Interview Q: Can the same public IP address be given to two servers?
- Speak answer: No. Public IP address identifies our device to the outside world and any person in the world can access the machine with that public IP. If the same public IP is given to another system there will be a conflict, like the same email ID cannot be allocated to two persons. It is the identity of the server and it is handled by AWS.
- Used for: Identifying a server uniquely on the internet.
- Example (class): Email ID example — same email ID cannot be given to two persons.
- Must know: Yes · Asked: 0 · 📍 Recording 06:42

## 6. Public IP changes after stop/start — back to pool
- One-line: On stopping, public IP goes back to AWS pool and can be given to someone else; on starting, an available public IP from the pool is assigned, so it does not remain constant.
- Interview Q: Does public IP remain same after stop and start of instance? Why?
- Speak answer: No, public IP does not remain constant. Public IPv4 addresses will get exhausted if AWS keeps assigning and does not take them back. So when an instance is stopped, AWS takes the public IP back to the pool and can allocate it to a different person. When we start again, whatever public IP is available in the pool is assigned to our instance. We are not controlling public IPv4 addresses; they are owned and controlled by AWS.
- Used for: Knowing public IP is temporary and managed by AWS.
- Example (class): Start and stop the instance — public IP changes.
- Must know: Yes · Asked: 0 · 📍 Recording 08:21

## 7. Private IP is under our control — our VPC network
- One-line: Private IPv4 addresses are under our control because we create our own network, called VPC, and assign private IP range to it.
- Interview Q: Who controls private IP addresses in VPC?
- Speak answer: Private IPv4 addresses are under our control. We build our own network called VPC and assign IP addresses to our network, which is the private IP address range. Once we create the VPC and spin up an instance within our network, the corresponding private IP address will be assigned. These private IPs are not exposed to the internet and are used within the system.
- Used for: Designing our own network and IP range in AWS.
- Example (class): Create VPC network, then instance inside it gets private IP from that range.
- Must know: Yes · Asked: 0 · 📍 Recording 09:04

## 8. Jump inside network using private IP
- One-line: First connect to an instance using public IP, then inside the same network jump from that server to another server using private IP.
- Interview Q: How do you connect to another instance inside the same VPC?
- Speak answer: From laptop I connect to one EC2 instance using its public IP, because it should be exposed over the internet. Once I have connected and I am inside the same network, I can jump from this system to another system using private IP. To get inside the network first, I need a public IP address.
- Used for: Reaching instances that are inside the VPC.
- Example (class): Laptop → public IP instance → private IP of next instance in same network.
- Must know: Yes · Asked: 0 · 📍 Recording 10:57

## 9. Private IP ranges — RFC 1918, only three ranges
- One-line: We cannot select any private IP range we want; only the specific private ranges allocated by RFC 1918 can be used.
- Interview Q: What are the private IP address ranges?
- Speak answer: There is a specific private IP address range allocated by RFC 1918, and we should use only these addresses to create our private network. First is 10.0.0.0 to 10.255.255.255, around 16.7 million addresses, commonly used in large enterprise networks and cloud environments. Second is 172.16.0.0 to 172.31.255.255, around 1 million addresses, often used in mid-size networks and Docker containers or networks. Third is 192.168.0.0 to 192.168.255.255, mainly used in routers, home networks and small offices. Normally organisations use the first two ranges, 10 and 172.16, and do not normally use 192.168 because it is used for home routers.
- Used for: Selecting VPC private IP range.
- Variations: Home broadband router login IP always starts with 192.168.
- Example (class): Sir copied the three ranges and said remember them; if someone asks private IP ranges, we should be able to tell them.
- Follow-up: Can I create private network with any IP I like? No, only within these ranges.
- Must know: Yes · Asked: 0 · 📍 Recording 12:17

## 10. Public IP ranges are purchased — AWS and ISPs
- One-line: Addresses outside private ranges are public addresses handled for providers; AWS purchases public IP ranges and assigns public IPs to our instances.
- Interview Q: From where does AWS get public IP addresses?
- Speak answer: All addresses apart from private IP addresses are handled to host public IP addresses and are given to providers. If AWS has to assign a public IP to our EC2 instance, AWS needs to purchase a bunch of public IP addresses first. AWS publishes its public IP ranges and assigns from those purchased ranges. Similarly, Jio has its own public IP range to allocate to set-top boxes and internet devices. That is why we cannot use a public IP as our private IP range.
- Used for: Understanding why public IP is not in our hands.
- Example (class): Sir showed AWS published public IP ranges starting like 3.x and 15.x; Jio public IP range example.
- Must know: Yes · Asked: 0 · 📍 Recording 15:40

## 11. Same private IP range can be reused — no conflict
- One-line: Many companies can create networks with the same private range like 10.0.0.0, because private IP is not exposed outside, so there is no conflict.
- Interview Q: Can two companies use the same private IP address range 10.0.0.0?
- Speak answer: Yes. ABC company can create a network with 10.0.0.0 and XYZ company can also create with 10.0.0.0. Private IP address is used inside our network and will not go outside, so it will not conflict. Any number of people can create their network using the same private IPv4 ranges. Conflict happens only for public IP, because that is exposed to the outside world.
- Used for: Reusing private ranges in different VPCs/companies.
- Example (class): Pet name example — same pet name can be used in another home, because it is used only inside the home.
- Must know: Yes · Asked: 0 · 📍 Recording 18:09

## 12. Public IP of laptop is assigned by ISP
- One-line: Public IP is not in our hands; it is assigned by the internet service provider, like Jio assigns public IP to our laptop.
- Interview Q: Who assigns public IP address to your laptop?
- Speak answer: Public IP address is assigned by the internet service provider to us. If we search "my public IP", it shows our public IP address. That public IP is assigned by the service provider, for example Reliance Jio, because we are sitting in the Jio network and getting internet from Jio, so we are able to communicate to the outside world.
- Used for: Understanding public IP at home vs in AWS.
- Example (class): Sir searched "my public IP" on his laptop and showed the Jio-assigned public IP.
- Must know: No · Asked: 0 · 📍 Recording 21:43

## 13. VPC CIDR slash value — calculate number of IPs
- One-line: Slash value decides how many IPs our VPC gets: number of IPs = 2 to the power of (32 − slash value); /24 gives 256 IPs.
- Interview Q: How do you calculate number of IP addresses in a VPC CIDR? How many IPs in 10.0.0.0/24?
- Speak answer: I start my network with 10.0.0.0, but I cannot assign 16.7 million addresses to my network. If I need 256 IP addresses, I add slash 24. Formula is 2 to the power of 32 minus slash value, so 2 to the power of 32 minus 24 is 2 to the power of 8, which is 256 IP addresses. Starting address is 10.0.0.0 and last address is 10.0.0.255. Depending on how many IPs we need, we select the slash value. Normally in organisations they go with /16.
- Used for: Designing VPC size and IP range.
- Variations: Slash 0 means 2 to the power of 32 addresses, as sir showed in the formula.
- Example (class): 10.0.0.0/24 → 256 IPs, 10.0.0.0 to 10.0.0.255.
- Must know: Yes · Asked: 0 · 📍 Recording 24:00

## 14. Subnet — divide VPC into smaller networks
- One-line: After creating VPC, we create two smaller networks inside it called subnets — one planned as public subnet and one as private subnet.
- Interview Q: What is a subnet?
- Speak answer: Once we create our own network VPC, we create two networks over here and call them subnets. One is public subnet and the other is private subnet. But remember, as soon as we create a subnet it is just a subnet; it is not yet public or private. It becomes public or private based on internet gateway and route table configuration.
- Used for: Dividing VPC IPs and separating public and private resources.
- Example (class): House plot example — private living space inside house, and public space outside like car parking and lawn which people can see.
- Must know: Yes · Asked: 0 · 📍 Recording 25:42

## 15. Public subnet — resources get public IP, exposed to internet
- One-line: Resources spun up in public subnet get public IP address and are exposed to internet, so they can be accessed over the internet.
- Interview Q: What is a public subnet?
- Speak answer: Public subnet means whatever resources we spin up over here will have a public IP address. If it is having a public IP address, it is exposed to the outside world and exposed to internet, and we can access these devices over the internet.
- Used for: Instances that should be reachable from outside.
- Example (class): Public space of house — people outside can see car parked and lawn.
- Must know: Yes · Asked: 0 · 📍 Recording 27:47

## 16. Private subnet — only private IP, no direct internet access
- One-line: Instance in private subnet has only private IP and no public IP, so we cannot connect to it directly via internet.
- Interview Q: What is a private subnet? Can you connect directly to a private subnet instance from internet?
- Speak answer: Private means the instance does not have a public IP address; it only has private IP address. If it does not have public IP, we cannot connect to that instance directly via internet. First we need to connect to an instance residing in public subnet, then from that instance, using private IP address, we jump into the private instance.
- Used for: Keeping instances hidden from outside world.
- Example (class): Private living space of house — no one can enter without approval or opening the main door; they cannot bypass public space and directly get into the house.
- Must know: Yes · Asked: 0 · 📍 Recording 28:37

## 17. Connect to private instance via public instance — SSH jump
- One-line: SSH first to public subnet instance using public IP, then SSH from there to private instance using its private IP, since both are in same VPC network.
- Interview Q: How do you connect to an EC2 instance in a private subnet?
- Speak answer: If I spin up an EC2 instance in private subnet, it will not have public IP, only private IP, so I cannot connect directly via internet. I first connect to an instance spun up in public subnet which has public IP. Once I am inside the VPC network, I SSH from this instance to the private instance using its private IP address, since they are staying in the same network.
- Used for: Accessing private instances safely through public instance.
- Example (class): Laptop → public instance → SSH using private IP → private instance.
- Must know: Yes · Asked: 0 · 📍 Recording 29:05

## 18. Database in private subnet
- One-line: Private subnet is mainly used for databases, because database has secured customer information and should not be exposed to outside world.
- Interview Q: Where do you place a database in VPC, public subnet or private subnet? Why?
- Speak answer: Private subnet or private network is mainly used to create and manage our databases, because database consists of secured information and customer-related information. For example, Flipkart stores user information, saved card details and address in database, and asks only CVV next time. We should not expose this database to the outside world. So we spin up an instance in private network with private IP, install MySQL and store data there. It has no public IP and is not exposed outside, but we can access it once we are inside the network through a public instance.
- Used for: Protecting database and customer data.
- Example (class): Flipkart saved card and address example; MySQL installed on private instance.
- Must know: Yes · Asked: 0 · 📍 Recording 32:29

## 19. Internet Gateway — IGW
- One-line: IGW is Internet Gateway; it gives internet connectivity to the public subnet so instances there can be reached from outside.
- Interview Q: What is Internet Gateway (IGW) in VPC?
- Speak answer: To make a subnet public or private, we first create an IGW. IGW is nothing but Internet Gateway, which provides internet connectivity to the public subnet. Then we create route tables and attach the internet gateway through the route table.
- Used for: Connecting VPC public subnet to internet.
- Example (class): Create IGW first, then public and private route tables.
- Must know: Yes · Asked: 0 · 📍 Recording 34:57

## 20. Route table — routes traffic to correct subnet/instance
- One-line: Route table stores address/route details and helps route traffic to the correct instance/subnet; we create one public route table and one private route table.
- Interview Q: What is a route table in VPC?
- Speak answer: Route table has complete details of which instance is located in which subnet and helps to route the signal/traffic to that particular instance. We do not need to feed all addresses manually; route tables learn the network and keep track of which private IP is in which location, as sir explained. We create two route tables — one public route table for public network and one private route table for private network.
- Used for: Directing traffic inside VPC and to internet gateway.
- Example (class): Going from Majestic to Whitefield — first we need the address, then only we can plan and travel; similarly route table needs addresses to route.
- Must know: Yes · Asked: 0 · 📍 Recording 35:24

## 21. When does a subnet become public subnet?
- One-line: A subnet becomes public only when internet gateway is attached via its route table and the subnet is associated to that route table; without IGW it remains private.
- Interview Q: When does a subnet become a public subnet? How is IGW attached?
- Speak answer: If we just create a subnet, it is just a subnet. A subnet becomes public subnet when an internet gateway is attached to the subnet, and it is attached via route table. We configure the internet gateway in the route table and associate the subnet to this route table, then it becomes public subnet. If we attach IGW to the other route table also, that subnet also becomes public. If we do not attach internet gateway, it remains private subnet.
- Used for: Making one subnet public and keeping another private.
- Example (class): Public route table with IGW + associated subnet = public subnet; private route table without IGW = private subnet.
- Follow-up: Is naming a subnet "public" enough? No, IGW through route table makes it public.
- Must know: Yes · Asked: 0 · 📍 Recording 38:26

## 22. Divide VPC IPs into subnets — /25 each, 128 IPs
- One-line: VPC 10.0.0.0/24 with 256 IPs is divided into two subnets of /25 each with 128 IPs each.
- Interview Q: VPC is 10.0.0.0/24. How do you divide it into two subnets?
- Speak answer: We have allocated 10.0.0.0/24, which is 256 IP addresses. Now we divide it exactly into half for two subnets. First subnet is 10.0.0.0/25. Calculate using 2 to the power of 32 minus 25, which is 2 to the power of 7, which is 128 IP addresses, from 10.0.0.0 to 10.0.0.127. Remaining 128 addresses go to second subnet starting from 10.0.0.128, so second subnet is 10.0.0.128/25, from 10.0.0.128 to 10.0.0.255. In this way first 128 addresses are allocated to first subnet and second 128 to second subnet.
- Used for: Allocating IP ranges to public and private subnets without overlap.
- Example (class): Chocolates example — first 128 chocolates to first house, next 128 to second house.
- Must know: Yes · Asked: 0 · 📍 Recording 39:28

## 23. Default VPC vs our own VPC
- One-line: AWS creates a default VPC for us so we can spin up instances without creating VPC, but organisations create their own VPC and spin up instances in their own network.
- Interview Q: What is default VPC? Do organisations use default VPC?
- Speak answer: Till now we were simply spinning up instances without creating any VPC, because AWS has created a default VPC for us. Default VPC is the VPC created and managed by AWS. If we do not specify any VPC, instances are spun up in default VPC. But no organisation will use default VPC; they need to create their own VPC network and then spin up instances in their own network. An instance cannot be spun up without a network.
- Used for: Understanding why we must create VPC in real projects.
- Example (class): Launching instance without selecting VPC uses default VPC created by AWS.
- Must know: Yes · Asked: 0 · 📍 Recording 44:26

## 24. Create VPC first, then launch EC2 in selected subnet — class task
- One-line: First create VPC, public subnet and private subnet, then launch EC2 selecting our VPC and subnet; public subnet instance gets public IP, private subnet instance does not.
- Interview Q: What are the steps to create VPC and launch instances in it?
- Speak answer: First we create a VPC, create public subnet and private subnet, then come to EC2 service and create an instance. While launching, we select our own VPC and the subnet in which we want to deploy. If we create instance in public subnet, that instance will have public IP address and we can connect to it. If we create instance in private subnet, the instance will not have public IP address. Then we log in to public instance via public IP and jump to private instance using private IP with SSH.
- Used for: Practical VPC setup and testing public/private access.
- Example (class): Today's task — create VPC, spin up one instance in public subnet and one in private subnet, connect to public, then SSH jump to private using private IP.
- Follow-up: What will be covered later? VPC endpoints and VPC peering will be discussed later; basic VPC is done.
- Must know: Yes · Asked: 0 · 📍 Recording 46:02

---
Next: VPC endpoints and VPC peering later, as sir said. Basic VPC is done.
