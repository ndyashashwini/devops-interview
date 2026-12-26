# 🔐 Jenkins Security and Matrix-Based Security Day 8 — Detailed Notes 🌈

Topic: Jenkins security · Day 8
Source: Recording 10 class recording only, second part. Examples are as sir showed in class. Production scaling/deployment part is in rec10a; closing complete CI/CD recap and fork/PR doubt are not repeated here. Example user names are as sir used; no password, token, key, email or credential value is written here — only placeholders like <email> and <password>.

**🌟 Today in one line:** Secure Jenkins with matrix-based security or LDAP — DevOps full permission, developer/testing read-only to check logs.

- 🔵 **Blue topic** = why secure Jenkins, who needs what access
- 🟢 **Green topic** = matrix-based security steps
- 🟠 **Orange topic** = authenticated vs anonymous, Ajay read-only example
- 🟣 **Purple topic** = LDAP and interview answer

Read one topic at a time. Pictures are inside the topic, only where they help.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Why secure Jenkins 👥

**🏠 Real life first:** Office building: manager gets all keys, visitor gets only waiting-room entry. *(Learning aid.)*

**💻 Technical meaning:**

- New development/testing team members joining project need Jenkins access.
- They should **login and check logs/error** if job failed.
- They should **not create Jenkins job** and should not have other access.
- DevOps engineers have **full permission**.

> 💡 **Remember:** Give access, but only required access.

> ⚠️ **Common mistake:** Giving full Jenkins access to every developer/tester.

> ✅ **Result:** Team can check failure logs; Jenkins configuration stays safe.

📍 Recording 51:52 – 52:57

---

## 🟢 Topic 2 — Matrix-based security steps ✅

**🏠 Real life first:** Permission chart: name in row, tick mark in boxes for what that person can do. *(Learning aid.)*

**👣 Steps as sir showed:**

1. **Manage Jenkins → Security**.
2. Select **Jenkins own user database**, **allow users to sign up**.
3. Select **matrix-based security**.
4. Add user, example **XYZ**. User appears in matrix.
5. **Tick/check boxes** to give permissions to that user.
6. Sir gave full permission to example users **ABC/XYZ**.
7. Sir gave **Ajay** only restricted read: overall read, job read, view read.
8. Save.
9. **Register** added user: full name, email `<email>`, password `<password>`, create. Then login.

![Jenkins matrix security](jenkins-day8-jenkins-matrix-security.png)

> 💡 **Remember:** Matrix = add user + tick permission boxes.

> ⚠️ **Common mistake:** Forgetting overall read — user gets access denied, dashboard not visible. Sir realised this live.

> ✅ **Result:** Each user gets only ticked permissions.

📍 Recording 52:57 – 60:25

---

## 🟠 Topic 3 — Authenticated, anonymous and Ajay read-only ⚠️

**Authenticated users:**

- Means all users who log in.
- Permission given to authenticated users applies to **all** logged-in users.
- Sir first gave authenticated full permission, so Ajay also got more access.
- Sir **removed authenticated full**, gave full only to ABC/XYZ, Ajay read-only. Save again.

**Anonymous user:**

- Do **not** give full permission to anonymous.
- Otherwise anybody/everyone will have full access.

**Ajay read-only result:**

- No **Manage Jenkins** in dashboard.
- No **New Item**, cannot create job.
- Cannot install plugin or add slave machine.
- Can open Jenkins job and **check log**.
- Cannot trigger/Build Now, configure, or delete job.
- Full user ABC login shows Manage Jenkins, New Item, everything.

![Full vs read-only Jenkins user](jenkins-day8-jenkins-full-vs-readonly.png)

> 💡 **Remember:** Authenticated permission affects every logged-in user, including restricted user.

> ⚠️ **Common mistake:** Restricting one user but leaving authenticated group full.

> ✅ **Result:** Developer checks logs only; DevOps manages Jenkins fully.

📍 Recording 54:57 – 64:50

---

## 🟣 Topic 4 — LDAP and interview answer 🏢

**LDAP as sir mentioned:**

- Jenkins security methods: **matrix-based security or LDAP**.
- LDAP server will be there; usernames defined in company.
- Configure LDAP in Jenkins Security.
- Some companies use LDAP only. Depends on authentication method used.
- Full LDAP configuration was not shown in this recording.

**Speak in interview:**

> We secure Jenkins using matrix-based security or LDAP. In matrix-based security, we add users and tick permission boxes. DevOps team gets full permission. Developer and testing team get only read permission to login and check logs. They cannot see Manage Jenkins, create job, configure or trigger job. We do not give full permission to anonymous or all authenticated users.

> 💡 **Remember:** Matrix = tick boxes in Jenkins. LDAP = company server usernames.

> ⚠️ **Common mistake:** Saying only matrix; sir named LDAP also.

> ✅ **Result:** Jenkins secured with role-wise access.

📍 Recording 52:57, 62:44 – 66:20
