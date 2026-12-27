# Production Scaling, Load Balancing, Zero Downtime and Blue-Green Deployment Day 7 — Learning List

Topic: Deployment / Production scaling · Day 7
Source: Recording 10 class recording only, first part (quality percent script point, curl, load balancer, auto scaling, zero downtime and blue-green deployment). Opening motivation talk, opening complete CI/CD recap already in Recording 9, QA/UAT environment recap, break time and closing complete-flow recap are not included as new points. Jenkins security part of same recording is in rec10b. No password, token, key, email, IP or credential value is written here — only placeholders.

## 1. Quality percent alone will not fail Jenkins job — script exit 1
- One-line: SonarQube quality percent by itself does not fail Jenkins; script must exit 1 below limit.
- Interview Q: If SonarQube quality is below 70%, will Jenkins job fail automatically?
- Speak answer: No. Even at 0 percent Jenkins job will not fail by itself. We need to write a script, get the percent, and if it is less than 70 give exit 1. Then only Jenkins job will fail. Exit 0 means Jenkins job success.
- Used for: Making quality gate actually stop pipeline.
- Example (class): Sir used 70 percent as required quality example.
- Follow-up: What does exit 0 mean? Jenkins job success.
- Must know: Yes · Asked: 0 · 📍 Recording 04:55

## 2. curl — display web page in Linux
- One-line: curl command displays a web page / URL content in Linux terminal.
- Interview Q: How do you display a web page in Linux?
- Speak answer: Use curl command. For example curl and then give the website address; it will display that particular web page in Linux.
- Used for: Accessing/displaying URL from server terminal, e.g. to get quality percent page sir mentioned.
- Example (class): Sir showed curl with a public website example and page displayed. Exact URL not needed here.
- Follow-up: Why did sir mention curl here? To access a URL/page from script.
- Must know: Yes · Asked: 0 · 📍 Recording 05:28

## 3. Many customers on one production server — slow or crash
- One-line: If many customers access application on one Tomcat server, server can crash or application becomes slow.
- Interview Q: What happens if many customers access production application on one server?
- Speak answer: More customers accessing from browser means more load. This one server will crash or application becomes slow. We do not know when more customers will log in and when less.
- Used for: Understanding why scaling is needed in production.
- Example (class): Sir used Tomcat application accessed by server IP colon 8080, then many customers logging in.
- Follow-up: How to resolve? Scaling — next points.
- Must know: Yes · Asked: 0 · 📍 Recording 10:05

## 4. Vertical scaling — increase capacity of same server
- One-line: Vertical scaling means add more memory/resources to the same existing server.
- Interview Q: What is vertical scaling?
- Speak answer: Vertical scaling means increase the capacity of the server itself — add more memory and more resources to this particular server. We do not add new servers.
- Used for: Handling more load by making one server bigger.
- Example (class): Sir first said add memory/resources to this server; later clarified this is vertical, not horizontal.
- Follow-up: Is vertical commonly used? Sir said very rare; normally horizontal.
- Must know: Yes · Asked: 0 · 📍 Recording 10:58

## 5. Horizontal scaling — add similar servers
- One-line: Horizontal scaling means add similar servers when load is more, decrease when load is less.
- Interview Q: What is horizontal scaling?
- Speak answer: Horizontal scaling means add similar servers. Increase number of servers when load is high, decrease servers when load is less. Normally we go for horizontal scaling only.
- Used for: Handling changing customer load in production.
- Example (class): Sir added multiple similar servers behind load balancer.
- Follow-up: Vertical vs horizontal? Same server bigger vs more servers.
- Must know: Yes · Asked: 0 · 📍 Recording 11:28

## 6. Load balancer — single IP or name, distributes load
- One-line: Load balancer has single IP/name; users access it and it distributes load to different servers.
- Interview Q: What is a load balancer?
- Speak answer: We configure load balancer and add multiple servers. Load balancer will have a single IP or single name. When we access that, it will distribute the load to different servers.
- Used for: Sharing customer requests across servers.
- Example (class): Sir drew load balancer in front of server 1, 2 and 3.
- Follow-up: Why use load balancer? Distribute load to different servers.
- Must know: Yes · Asked: 0 · 📍 Recording 11:40

## 7. Round robin fashion — request 1, 2, 3, then 1 again
- One-line: Round robin sends requests in order: first to server1, second to server2, third to server3, fourth to server1 again.
- Interview Q: What is round robin load balancing?
- Speak answer: First request goes to first server, second to second, third to third, fourth goes to first server again. Fifth to second, sixth to third. This we call round robin fashion.
- Used for: Simple equal distribution of requests in turn.
- Example (class): Sir used a public website example with server 1, 2, 3.
- Follow-up: Is round robin always equal load? No — next point.
- Must know: Yes · Asked: 0 · 📍 Recording 12:27

## 8. Round robin problem — logout makes one server overloaded
- One-line: If some users log out quickly, round robin can still leave only one server overloaded while others are free.
- Interview Q: What problem can round robin have?
- Speak answer: Suppose second and third users log in and immediately log out, but first and fourth keep using. Only one server gets overloaded, other servers are free. Round robin only follows order, it does not check present load.
- Used for: Choosing better load balancer type based on requirement.
- Example (class): Sir drew login/logout users on three servers.
- Follow-up: Which type helps here? Least-load type, next point.
- Must know: Yes · Asked: 0 · 📍 Recording 13:37

## 9. Least-load redirect — sir called it least occurrence
- One-line: This load balancer checks which server has least load/requests and redirects new request there.
- Interview Q: What is least occurrence / least-load load balancing as sir explained?
- Speak answer: Sir called it least occurrence: which server has least load, it will redirect request to that particular server. If a user logged out and that server becomes free, next request can go to that free server. If servers have equal load, it picks any/randomly.
- Used for: Balancing actual present load, not only order.
- Example (class): Sir re-drew login/logout example: free server gets next request.
- Follow-up: What if all servers equal? Any one server is picked.
- Must know: Yes · Asked: 0 · 📍 Recording 14:51

## 10. Configure load balancer with server IPs — AWS class later
- One-line: To configure load balancer, take IP address of all servers and configure them in load balancer; sir said creating it will be done in AWS class.
- Interview Q: How do you configure a load balancer?
- Speak answer: You need to configure load balancer first. Take IP address of all servers and configure this in the load balancer. You need to create the load balancer; sir said you will do it in AWS class.
- Used for: Connecting multiple servers behind one load balancer.
- Example (class): Sir mentioned AWS class for actual creation; steps not shown in this recording.
- Follow-up: Each server IP same or different? Different — later point.
- Must know: Yes · Asked: 0 · 📍 Recording 20:22

## 11. Three servers also overloaded — load balancer alone not enough
- One-line: Even after adding three servers, sometimes lot of load makes all three overloaded and application slow.
- Interview Q: What if all load-balanced servers are overloaded?
- Speak answer: We already added three servers, these three servers are getting overloaded, application is still slow. We cannot keep checking manually when load is high. That is why we have another feature called auto scaling.
- Used for: Need for automatic adding/removing servers.
- Example (class): Sir asked: when do we add, how check load high? Then introduced auto scaling.
- Follow-up: What feature solves this? Auto scaling.
- Must know: Yes · Asked: 0 · 📍 Recording 20:50

## 12. Auto scaling — scale up high load, scale down less load
- One-line: Auto scaling scales up resources when load is high and scales down resources when load is less.
- Interview Q: What is auto scaling?
- Speak answer: Auto scaling means it will scale up the resources when the load is high, it will scale down the resources when the load is less. We do not know when load is high or less, so we configure load balancer and auto scaling.
- Used for: Automatic handling of changing load.
- Example (class): Sir repeated this definition at start and end of class.
- Follow-up: Who configures it? DevOps — sir asked at closing recap.
- Must know: Yes · Asked: 0 · 📍 Recording 21:42

## 13. Auto scaling CPU threshold — above 70 percent add server
- One-line: Example rule: average CPU more than 60/70 percent, add one or two servers; load distributes and CPU comes down.
- Interview Q: How does auto scaling decide to add servers?
- Speak answer: In auto scaling you can configure: if average CPU on all servers is more than 70 percent, add one server or two servers. When server is added, load gets distributed to this server also and CPU comes down. If again it reaches 70, it adds again.
- Used for: Automatic scale-up based on CPU.
- Example (class): Sir used 70 percent threshold, adding one/two servers example.
- Follow-up: Fixed number for all projects? No, depends on business.
- Must know: Yes · Asked: 0 · 📍 Recording 21:58

## 14. Auto scaling scale down — below 40 percent delete, minimum maintain
- One-line: Example rule: average CPU less than 40 percent, delete two servers, but minimum servers configured must always run.
- Interview Q: How does auto scaling scale down?
- Speak answer: If CPU is less than 40 percent on average, it will delete two servers. Again if less than 40, delete two more. But minimum it should maintain three servers as configured — even if load is very less, three servers will be running.
- Used for: Saving resources while keeping minimum capacity.
- Example (class): Sir configured minimum three servers example.
- Follow-up: Why minimum? Application must always have servers running.
- Must know: Yes · Asked: 0 · 📍 Recording 23:02

## 15. How many servers to add depends on business
- One-line: Number added at threshold is not fixed; small project adds one, big project may add 10 or 100.
- Interview Q: Is auto scaling server count fixed?
- Speak answer: It depends on your project and business, how big your business is. Some companies add only one server when load is high. Very big project may add 10 servers or 100 servers when it reaches 70 percent.
- Used for: Configuring auto scaling as per project size.
- Example (class): Sir gave one, two, ten and hundred server examples.
- Follow-up: Threshold also project based? Sir used 70 as example.
- Must know: Yes · Asked: 0 · 📍 Recording 25:32

## 16. Horizontal normally, vertical very rare
- One-line: Normally we go for horizontal scaling; vertical scaling is very rare, sir said.
- Interview Q: Which scaling is normally used?
- Speak answer: Normally we go for horizontal scaling only — add similar servers. Vertical scaling, increasing capacity of server itself, is very rare.
- Used for: Choosing scaling approach in production.
- Example (class): Sir clarified after student confusion about reverse order.
- Follow-up: Student confusion cleared how? Sir re-explained both.
- Must know: Yes · Asked: 0 · 📍 Recording 24:57

## 17. Go-live mandatory — load balancing and auto scaling both
- One-line: Any application going live must configure load balancing and auto scaling, sir said mandatory.
- Interview Q: What must be configured when application goes live?
- Speak answer: Any project which goes live, configure these two things, it is mandatory: load balancing and auto scaling. Load balancer distributes load, auto scaling increases/decreases resources.
- Used for: Production readiness for customer load.
- Example (class): Sir said any application you take, if going live these should be configured.
- Follow-up: New server environment from where? Copy of server — next point.
- Must know: Yes · Asked: 0 · 📍 Recording 30:29

## 18. New auto-scaled server — copy of existing server
- One-line: Auto scaling takes copy of server, like a file, and using that creates another server with environment; shown in AWS later.
- Interview Q: How does auto scaling create new server with environment?
- Speak answer: It will take copy of the server, like a file, and using that file we create another server. Auto scaling can do it. Sir said we will show in AWS.
- Used for: New server ready with same environment.
- Example (class): Sir answered student doubt; AWS demo not in this recording.
- Follow-up: Exact AWS steps? Not shown here, later class.
- Must know: Yes · Asked: 0 · 📍 Recording 30:57

## 19. Zero downtime problem — bringing both servers down stops application
- One-line: If both production servers are brought down for deployment, application will be down for customers.
- Interview Q: How to deploy new build when build 1.1 is running on both servers?
- Speak answer: Current version build 1.1 is running on both servers, we want deploy build 1.5. If we disconnect and bring down both servers, application will be down. So we deploy one server at a time.
- Used for: Planning production deployment without downtime.
- Example (class): Sir used two servers behind load balancer, 1.1 to 1.5.
- Follow-up: Solution name? Zero downtime deployment.
- Must know: Yes · Asked: 0 · 📍 Recording 32:50

## 20. Plan deployment at low-load time — 3 AM example
- One-line: Identify when load/customers are less and plan deployment at that time.
- Interview Q: When do we plan production deployment?
- Speak answer: First identify when load is less, less number of customers accessing application. For example very less customers at midnight 3 AM, we can plan deployment during that time.
- Used for: Reducing customer impact during deployment.
- Example (class): Sir gave Facebook deployment at 3 AM as example.
- Follow-up: Only time planning enough? No, one-by-one steps also.
- Must know: Yes · Asked: 0 · 📍 Recording 34:37

## 21. Deploy one server — disconnect, backup, copy new build, reconnect
- One-line: Disconnect one server from load balancer, stop Tomcat, backup build and logs, copy new build 1.5, start Tomcat, reconnect when up.
- Interview Q: What are zero downtime deployment steps for one server?
- Speak answer: Disconnect this one from load balancer, stop Tomcat, take backup of this build and application logs, copy new build 1.5 and start Tomcat. Once it is up and running, connect to load balancer. Then requests start using new version.
- Used for: Updating one server while other serves customers.
- Example (class): Sir followed deployment procedure steps on first server.
- Follow-up: Backup of what? Build and application logs.
- Must know: Yes · Asked: 0 · 📍 Recording 35:00

## 22. Then second server — application not down even a minute
- One-line: After first server is up with new version, disconnect second, same procedure, reconnect; application not down even a minute/second.
- Interview Q: How is zero downtime completed?
- Speak answer: Make sure first is up and running, then disconnect second server, same procedure: backup build, copy new war file 1.5, bring up application, connect back. Application is not down for a minute also, second also, because we deploy to one server first then second.
- Used for: No customer downtime during release.
- Example (class): Sir repeated for two servers; requests go to running server.
- Follow-up: Users may see old then new? Yes, later point.
- Must know: Yes · Asked: 0 · 📍 Recording 35:53

## 23. Disable auto scaling during deployment
- One-line: At deployment time disable auto scaling; it will not create copy of old build server during deployment.
- Interview Q: Will auto scaling create old-build server when we disconnect one?
- Speak answer: No. At time of deployment we disable everything, auto scaling will not happen at time of deployment. After both servers have new build, we enable everything.
- Used for: Preventing old version servers coming back.
- Example (class): Student asked this doubt; sir answered disable during deployment.
- Follow-up: Enable again when? After deployment complete.
- Must know: Yes · Asked: 0 · 📍 Recording 37:30

## 24. Four servers — disconnect two, deploy, reconnect, then other two
- One-line: With four servers, disconnect two, deploy and bring up, connect to load balancer, then deploy other two.
- Interview Q: How zero downtime works with four servers?
- Speak answer: If there are four servers, disconnect two servers and do deployment to these, bring up, check working fine, connect to load balancer. Again do deployment to other two servers and connect back. Users may see old application, after five minutes new application.
- Used for: Deploying to half servers at a time.
- Example (class): Sir gave four-server example and old/new app experience.
- Follow-up: Why old app seen first? Other servers still old version.
- Must know: Yes · Asked: 0 · 📍 Recording 38:57

## 25. Zero downtime deployment — name and meaning
- One-line: Deploying new version server by server so application is never down is zero downtime deployment.
- Interview Q: What is zero downtime deployment?
- Speak answer: This is zero downtime deployment. We deploy to one part of servers, connect back, then deploy to rest. Application will not be down even for a minute. We cannot just deploy to production without planning, whole business will go down.
- Used for: Production release without stopping business.
- Example (class): Sir named it after two-server and four-server explanation.
- Follow-up: Downtime in working hours effect? Lose customers/business.
- Must know: Yes · Asked: 0 · 📍 Recording 39:49

## 26. Each server has different IP — two servers cannot have same IP
- One-line: Any server created has different IP; load balancer has single IP/name in front.
- Interview Q: Do all scaled servers have same IP?
- Speak answer: Any server you create, it has a different IP. Two servers cannot have same IP. Users access load balancer single IP or name, it redirects to servers.
- Used for: Understanding server identity behind load balancer.
- Example (class): Student asked unique IP doubt; sir said discuss in AWS.
- Follow-up: Load balancer IP? Single IP/name sir said earlier.
- Must know: Yes · Asked: 0 · 📍 Recording 40:15

## 27. Load balancer down — monitoring tool informs immediately
- One-line: Monitoring tool keeps monitoring load balancer/application; if production issue, team gets to know immediately. LB issue is rare.
- Interview Q: What if load balancer itself goes down?
- Speak answer: We have monitoring tool, it will keep monitoring. Issue with load balancer is very rare because it just redirects load. If application goes down or not working in production, we will immediately get to know. We keep monitoring application servers.
- Used for: Production monitoring and alerting awareness.
- Example (class): Student asked after break; sir answered monitoring tool.
- Follow-up: Monitoring tool name? Sir did not name one here.
- Must know: Yes · Asked: 0 · 📍 Recording 41:55

## 28. Blue-green deployment — two identical environments, current and new version
- One-line: Blue-green: two identical environments/servers, one running current version 1.1, another new version 1.5.
- Interview Q: What is blue-green deployment?
- Speak answer: We have two identical environments. One is current version of application, another is new version. For example server one build 1.1 running, other build 1.5 running. Running these two versions, current and new, we call blue-green deployment.
- Used for: Comparing/testing new version beside current.
- Example (class): Sir drew load balancer with two servers 1.1 and 1.5.
- Follow-up: Colour mapping? Sir's colour words were unclear in audio; remember current vs new.
- Must know: Yes · Asked: 0 · 📍 Recording 42:48

## 29. Blue-green purpose — test and compare before production
- One-line: Normally blue-green used for testing: compare new with stable current; if good, deploy new to all environments.
- Interview Q: Why do we use blue-green deployment?
- Speak answer: Normally we use it for testing purpose. Previous version running stable and new version, we compare both before move to production. If new is good/super compared to current, deploy this only to all environments. Next build, keep comparing next version with current.
- Used for: Safe testing/comparison of new build.
- Example (class): Sir said test environment normally; compare 1.1 and 1.5.
- Follow-up: After new approved? Deploy to all environments.
- Must know: Yes · Asked: 0 · 📍 Recording 45:37

## 30. Load balancer does not know version — distributes equally
- One-line: In blue-green, load balancer does not know old/new version; it just redirects/distributes to servers equally.
- Interview Q: Will load be distributed equally in blue-green?
- Speak answer: Yes, if load balancer is there it will be equally distributed. Load balancer does not know old version or new version running, it will just redirect to servers. User hitting new server sees new feature, hitting old sees old.
- Used for: Understanding user experience in blue-green.
- Example (class): Student asked equal distribution doubt.
- Follow-up: How deploy new to one server? Disconnect, backup, deploy, connect — same steps.
- Must know: Yes · Asked: 0 · 📍 Recording 46:20
