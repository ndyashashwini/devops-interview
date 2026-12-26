# 🚀 Production Scaling, Load Balancing, Zero Downtime and Blue-Green Deployment Day 7 — Detailed Notes 🌈

Topic: Deployment / Production scaling · Day 7
Source: Recording 10 class recording only, first part. Examples are as sir showed in class. Opening motivation talk, opening complete CI/CD recap already in Recording 9, QA/UAT recap, break and closing recap are not repeated here. Jenkins security part is in rec10b. No password, token, key, email, IP or credential value is written here — only placeholders.

**🌟 Today in one line:** Many customers → load balancer distributes, auto scaling adds/removes servers, deploy server-by-server with zero downtime, blue-green compares current vs new.

- 🔵 **Blue topic** = quality script point + curl
- 🟢 **Green topic** = load balancer — round robin and least-load
- 🟠 **Orange topic** = auto scaling — CPU threshold, minimum servers
- 🟣 **Purple topic** = zero downtime + blue-green deployment

Read one topic at a time. Pictures are inside the topic, only where they help.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Quality percent will not fail job alone; curl displays page 🧪

**🏠 Real life first:** Exam marks alone do not stop you; a rule must say "below 70, fail". Same in Jenkins script. *(Learning aid.)*

**💻 Technical meaning:**

- SonarQube checks quality of source code. Sir example required quality **70 percent**.
- Jenkins job **will not fail** by itself, even at **0 percent**.
- To mark job failed: write script, get percent, if less than 70 give **exit 1**.
- **exit 0** = Jenkins job success. **exit 1** = Jenkins job fail.
- To access/display a URL page in Linux, sir showed **curl** command: `curl <website>` displays that web page.

> 💡 **Remember:** Quality percent is information. Exit code decides Jenkins pass/fail.

> ⚠️ **Common mistake:** Saying low Sonar quality automatically fails Jenkins job.

> ✅ **Result:** Pipeline stops only when script explicitly exits 1.

📍 Recording 04:55 – 06:55

---

## 🟢 Topic 2 — Load balancer: round robin and least-load ⚖️

**🏠 Real life first:** One shop counter with many customers becomes slow. Open many counters and send customers to different counters. *(Learning aid; sir example is Tomcat server with many customers.)*

**💻 Technical meaning:**

- Production application on one Tomcat server, accessed by IP colon 8080.
- Many customers log in → server can **crash** or application becomes **slow**. Load timing is not known.
- **Vertical scaling** = increase capacity/memory/resources of same server. Sir said very rare.
- **Horizontal scaling** = add similar servers. Normally we go for this.
- **Load balancer** has single IP/name. Users access it; it **distributes load to different servers**.
- Configure load balancer with IP addresses of all servers. Actual creation in AWS class, sir said.
- Each server has **different IP**; two servers cannot have same IP.

**Round robin fashion:**

- Request 1 → server1, 2 → server2, 3 → server3, 4 → server1 again, 5 → server2, 6 → server3.
- Problem: some users log out immediately, others keep using. One server overloaded, others free. Order alone does not check present load.

**Least-load type — sir called it "least occurrence":**

- Checks which server has **least load/requests**, redirects new request there.
- If user logged out and server free, next request goes to free server.
- If all equal load, picks any/random server.
- Choose load balancer type based on requirement.

![Load balancer and auto scaling](jenkins-day7-load-balancer-autoscaling.png)

**Load balancer down doubt:** Monitoring tool keeps monitoring; production issue known immediately. Load balancer issue very rare because it just redirects. Sir did not name monitoring tool here.

> 💡 **Remember:** Load balancer = distribute. Round robin = order. Least-load = check present load.

> ⚠️ **Common mistake:** Mixing vertical/horizontal. Vertical = same server bigger. Horizontal = more servers.

> ✅ **Result:** Customer load shared across servers instead of crashing one server.

📍 Recording 10:05 – 20:50, 40:15 – 42:35

---

## 🟠 Topic 3 — Auto scaling: scale up high, scale down less 📈

**🏠 Real life first:** Shop opens extra counters in rush hour and closes extra counters when crowd is less, but minimum counters always stay open. *(Learning aid.)*

**💻 Technical meaning:**

- Even three servers can get overloaded. Manual checking load every time is not possible.
- **Auto scaling:** scale up resources when load high, scale down resources when load less.
- Configure rule example:
  - Average CPU **more than 70%** → add 1 or 2 servers.
  - Added server shares load, CPU comes down.
  - Again reaches 70% → add again.
  - Average CPU **less than 40%** → delete 2 servers.
  - Again less than 40% → delete 2 more.
  - **Minimum maintain** configured servers, sir example minimum 3 always running.
- How many to add depends on project/business: 1 server in some companies, 10 or 100 in very big project.
- Any application going live: **load balancing + auto scaling mandatory**, sir said.
- New server: auto scaling takes **copy of server like a file**, creates another server with environment. Shown in AWS later.

> 💡 **Remember:** Load balancer distributes to present servers. Auto scaling changes number of servers.

> ⚠️ **Common mistake:** Saying server count/threshold is fixed for all projects. Sir said depends on business.

> ✅ **Result:** Resources increase in high load, decrease in less load, minimum always safe.

📍 Recording 20:50 – 31:30

---

## 🟣 Topic 4 — Zero downtime deployment 🔄

**🏠 Real life first:** Repair one shop counter at a time while other counters serve customers; shop never closes. *(Learning aid; sir example build 1.1 to 1.5.)*

**Problem:** Build **1.1** running on both servers behind load balancer. Deploy new build **1.5**. Bring both down → application down, business/customers lost.

**👣 Steps as sir showed:**

1. Identify low-load time. Example midnight **3 AM**, very less customers.
2. **Disable auto scaling** during deployment.
3. Disconnect **one server** from load balancer.
4. Stop Tomcat.
5. Take backup of build and application logs.
6. Copy new build **1.5**, start Tomcat.
7. Once up and running, connect back to load balancer. Requests use new version.
8. Disconnect second server, same procedure, connect back.
9. Enable everything after deployment.

**Four servers:** Disconnect two, deploy, bring up, check, connect; then other two. Users may see old application first, new after few minutes.

![Zero downtime and blue-green](jenkins-day7-zero-downtime-blue-green.png)

> 💡 **Remember:** One part deploy, other part serves. Application not down even a minute.

> ⚠️ **Common mistake:** Deploying both/all production servers together without planning.

> ✅ **Result:** New version live with zero downtime.

📍 Recording 32:50 – 40:15

---

## 🟣 Topic 5 — Blue-green deployment 🔵🟢

**🏠 Real life first:** Keep old working version beside new version, compare both, then give new to everyone if good. *(Learning aid.)*

**💻 Technical meaning:**

- Two **identical environments/servers**: one current version, one new version.
- Class example: one server build **1.1**, other build **1.5**.
- Sir's colour naming in audio was unclear, so remember safely: **current version vs new version** running together.
- Normally used for **testing purpose** / test environment, sir said.
- Compare stable current with new before production.
- If new is good/super, deploy new only to **all environments**.
- Next build comes, keep comparing next version with current.
- Deploy new to one server by same steps: disconnect, backup build/logs, deploy, connect.
- Load balancer does not know version; distributes equally. User hitting new server sees new feature, old server sees old.

> 💡 **Remember:** Blue-green = current + new together for test/compare.

> ⚠️ **Common mistake:** Saying load balancer knows which version is new. It just redirects.

> ✅ **Result:** New build checked beside stable build before full production move.

📍 Recording 42:48 – 51:00
