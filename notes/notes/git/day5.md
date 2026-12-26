# 🍴 GitHub Fork, Pull Request and Complete CI/CD Day 5 — Detailed Notes 🌈

Topic: GitHub and Jenkins CI/CD · Day 5
Source: Recording 9 class recording only. Examples are as sir showed in class. Jenkins-plugin part is in separate rec9a set; recap and break time are not repeated here. No password, token, key, email, IP, repository URL or credential value is written here — only placeholders.

**🌟 Today in one line:** Developer forks central repository, raises PR, merge triggers Jenkins — build, Artifactory, SonarQube, deploy, test.

- 🔵 **Blue topic** = fork repository — exact replica
- 🟢 **Green topic** = raise PR, review, merge
- 🟠 **Orange topic** = Artifactory and SonarQube quality gate
- 🟣 **Purple topic** = complete CI/CD flow

Read one topic at a time. Pictures are inside the topic, only where they help.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Fork: developers do not push directly to central 🍴

**🏠 Real life first:** Company main notebook is kept safe with admin. Every developer gets his own exact copy notebook to write in. Main notebook changes only after senior checks and approves the copy's changes. *(Learning aid; sir's class example is central repository and fork below.)*

**💻 Technical meaning:**

- GitHub repository in company/project account is **central repository**.
- Developers **will not push code directly** to central repository. They are not allowed to commit/push directly there.
- Only **admin** can modify central repository. Developers don't have admin access; they have their own GitHub account.
- So each developer creates **fork repository**.
- **Fork = exact replica** of central repository in developer's own account.
- 100 developers → 100 fork repositories, one for each developer.
- Developer modifies code in fork, **push/pull only to fork**. Cannot push to central.

![Fork and pull request flow](git-day5-fork-pr-flow.png)

**Class demo:**

- Sir cannot fork his own repository, so he took a student's repository link from chat.
- Sir clicked Fork, created fork repository. It clearly showed **forked from** that repository.
- Sir added a test file in fork. Student could **not** see that file in his central repository.
- Proof: fork change does not reflect in central automatically.
- Developer can also **clone fork to Linux server**, work, push back to fork, then raise PR. Only then work is considered done.
- If another team's PR merged to central, **update existing fork** code; do not fork again. Exact update clicks were not clearly shown in recording.

> 💡 **Remember:** Central = company safe copy, admin only. Fork = developer's exact replica. Work happens in fork.

> ⚠️ **Common mistake:** Saying in interview "developers push code directly to GitHub central repository." Sir corrected this: fork first, PR next.

> ✅ **Result:** Central code stays protected; every developer works safely in his own copy.

📍 Recording 33:57 – 43:40, 56:39 – 65:10

---

## 🟢 Topic 2 — Raise PR, review, merge or close 🔀

**🏠 Real life first:** PR is like asking senior: "Please check my copy's changes and merge them into main notebook if correct." Senior can accept, comment, or reject. *(Learning aid.)*

**👣 Steps as sir showed:**

1. In fork, click **Pull requests**, then **New pull request**.
2. GitHub shows changed files: for example **one changed file, additions, zero deletions**.
3. Click **Create pull request**, give reason/issue why you are pushing changes.
4. Central owner/approver sees PR. **Approvers/reviewers/team lead/manager** review.
5. Reviewer can **merge** it, or put comment and **close** it to reject.
6. After merge, file appears in central code; history shows who added it.

**Merge options sir named:**

- **Squash and merge** — club multiple commits into single commit, then merge.
- **Rebase and merge** — history retained.
- **Merge** — normal merge.

**PR status:**

- **Open** = no action taken yet.
- **Closed** = rejected/closed. Can be **reopened**.
- **Merged** = accepted, code merged to central.
- Class result: three PRs, one merged, others closed/open; sir merged one and closed one live.

**Assignment sir gave:** Fork sir's test repository, add actual C or Java source code, raise PR. Sir will review and merge if required.

> 💡 **Remember:** PR = pull request = request to merge fork changes to central, after approval only.

> ⚠️ **Common mistake:** Thinking raising PR itself merges code. No — approver must merge; PR can also be closed/rejected.

> ✅ **Result:** Only reviewed, approved changes reach central repository. Moment merge happens, Jenkins pipeline gets triggered.

📍 Recording 43:40 – 56:39, 59:20 – 62:46

---

## 🟠 Topic 3 — Artifactory for binaries, SonarQube for source quality 📦

**🏠 Real life first:** Sir's cooking example: vegetables and ingredients are good, then taste can be expected good. Source code is ingredients; binary/product quality depends on it. Washing machine example: if machine itself is not working, you don't check its material quality. *(Both examples are sir's.)*

### JFrog Artifactory — store binaries only

- Build stage generates **binary**. We do not directly deploy it first.
- **Artifact means binary only.** Famous artifact tool is **JFrog Artifactory**.
- GitHub stores **source code, scripts, human-understandable things**.
- Artifactory stores **only binaries/executables**, like war build files sir named.
- Many builds get stored. Testing team says which build is **good** and which has **issues**. Good build only goes to next environment; bad build does not go to production.
- Install **Artifactory plugin** in Jenkins and give its project URL to store binaries, sir mentioned.
- Some middle build-naming explanation was not clear in recording, so do not quote exact build naming from this class.

### SonarQube — quality of source code, not build

- **SonarQube** checks **quality of source code** in GitHub repository.
- Not quality of build/binary. Raw material good → product good.
- Run it **once binary is generated and build is success**, before deploy.
- Build broken/failed → **do not run** quality check. Product not working, quality check has no point.

### Quality gate — set of rules

- In SonarQube create **quality gate**, any name, for example quality gate 1.
- Define **set of rules**: number of comment lines less than limit, repetitive/duplicate lines less than limit, depending on project.
- Each file is validated against rules. All rules pass → 100%, but normally **100% does not come**.
- **65–70% quality = good.** Below 70% → tell developer quality is less.
- 80–90% possible, but developers must work a lot and modify code a lot.
- **Multiple quality gates**: quality gate 1 rules for one repository, quality gate 2 different rules for another repository; give repository URL to its gate.
- Rules are defined by **development team**. DevOps integrates quality gate with Jenkins.
- All companies use it? **Depends on company**; some don't check quality at all, sir said.

### Integrate quality gate with Jenkins

1. Install **quality gate plugin** in Jenkins.
2. In job configure page, quality gate option appears.
3. Give **quality gate name** and **SonarQube credentials** (username/password placeholders only). Save.
4. Run Jenkins job → Jenkins triggers quality gate in SonarQube.
5. Result percentage shows in **SonarQube dashboard only**. To display in Jenkins also, write a script and get result there.
6. Not configured in Jenkins? Manually log in to SonarQube and click run quality gate.

> 💡 **Remember:** Artifactory = binaries store. SonarQube = source code quality. Quality gate = rules set. 65–70% = good.

> ⚠️ **Common mistake:** Saying SonarQube checks build quality, or storing binaries in GitHub. Sir separated both clearly.

> ✅ **Result:** Good binary is stored safely, and source quality is checked before deployment.

📍 Recording 65:10 – 84:00, 88:40 – 92:00

---

## 🟣 Topic 4 — Complete CI/CD flow sir wrote from scratch 🚀

**💻 Speak this flow in interview:**

1. Company central repository is in GitHub. All developers **fork** it in their own account.
2. Developers make changes, push to fork, **raise PR**.
3. Approvers review and **merge PR** to central repository.
4. Moment merge happens, **Jenkins pipeline job gets triggered**. Three stages: **build, deploy, test**.
5. **Build stage:** pull source code, compile, generate binary. Store binary in **Artifactory**. Run **SonarQube** to check source code quality.
6. **Deploy stage:** deploy build to **QA environment**, run **BVT** (build verification test — basic functionality check).
7. **Test stage:** run test cases given by testing team.
8. Test failures → testing team takes care, informs development team. Build environment issues → **DevOps engineers** fix.

![Complete CI/CD flow](git-day5-complete-cicd.png)

**Trigger options sir mentioned at end:** Based on commit, push, merge, pull request — options are available to configure in GitHub webhook, so merge triggers Jenkins automatically.

**Next classes:** Sir said first finish Jenkins basics, then show how to create Jenkins pipeline job. Pipeline job creation was **not** shown in this recording.

> 💡 **Remember:** Fork → PR → merge → Jenkins build → Artifactory + SonarQube → deploy QA + BVT → test.

> ⚠️ **Common mistake:** Starting CI/CD answer from "developer pushes to GitHub." Start from fork and PR, as sir taught company flow.

> ✅ **Result:** Approved code automatically builds, quality-checks, deploys to QA and gets tested, without manual triggering.

📍 Recording 84:00 – 96:18
