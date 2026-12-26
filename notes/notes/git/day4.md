# 🐙 GitHub Day 4 — Detailed Notes 🌈

Topic: GitHub · Day 4
Source: Recording 4 class recording only, second part. Examples are as sir showed in class. Sir said today he showed only one GitHub step — create the repository — and will explain GitHub working tomorrow. Makefile part of same recording is Recording 4 part A. No password, token, email, username value or code is written here — only placeholders like `<token>`.

**🌟 Today in one line:** Create GitHub account and repository, clone it, commit source files, and push using token instead of password.

- 🔵 **Blue topics** = GitHub account and repository creation
- 🟢 **Green topics** = clone, pull, prepare files, commit
- 🟠 **Orange topics** = password fails, token generation
- 🟣 **Purple topics** = push success, GitHub as central repository

Read one topic at a time. Picture is inside the topic, only where it helps.
Your short Learning / practice points stay separate — your ✓ Learnt / Practised marks will not be erased.

---

## 🔵 Topic 1 — Create GitHub account: sign up, code, log in 👤

**🏠 Real life first:** Before keeping things in a bank locker, first open account in bank. Before keeping source code in GitHub, first create GitHub account.

**👣 What sir showed live:**

1. All `.c` files are stored in Git repository; we pull from there. So everybody create **GitHub account**.
2. Go to **sign up**, give **email id**, continue.
3. Give **password**, continue.
4. Give **username**.
5. **Enter the code** — code comes to that email id.
6. After code, it asks username and password. Enter and **log in**.
7. Sir showed: this is how GitHub looks after login.

> 💡 **Remember:** Email id + password + username + email code = account ready. Keep your own password safe, never share it.

📍 Recording 75:57 – 83:07

---

## 🔵 Topic 2 — Create repository cproject and copy URL 📁

**🏠 Real life first:** After bank account, open one locker for one project. Repository is that locker space for one project code.

**👣 What sir showed:**

1. In GitHub, click **create repository**.
2. Give name **`cproject`**.
3. Create **public repository**, as sir selected in class.
4. GitHub gives a **URL**. **Copy this URL.**
5. Go to your **Linux server** with that URL.

> ✅ **Result:** Empty central repository ready on GitHub, URL ready for clone. Sir did not explain public vs private difference in this part.

📍 Recording 83:07 – 83:57

---

## 🟢 Topic 3 — Clone first time, pull for update ⬇️

**🏠 Real life first:** First time bring full locker copy home is clone. Later only bring new item added in locker is pull.

**👣 What sir showed:**

1. First time for Git repository: **`git clone <URL>`** on Linux server.
2. `cproject` folder came. Inside, nothing visible except **`.git`** repository. Repository was empty.
3. Sir added one **test file** and committed it. Sir showed the file committed, then on server used **`git pull`**.
4. After pull, **test file visible** in cproject on server.
5. Rule from earlier class also repeated here: clone first time, pull to update existing workspace.

> ⚠️ **Common mistake:** Cloning again and again for every update. Clone once, then pull.

📍 Recording 83:57 – 85:36

---

## 🟢 Topic 4 — Prepare source files, status, add, commit 🧺

**🏠 Real life first:** Pack only raw ingredients and recipe in box to send. Do not pack cooked food that can be cooked again anytime.

**👣 What sir showed:**

1. Build folder had all `.c` files, Makefile, plus generated `.o` files and `abc` binary.
2. Remove generated files: **`rm -rf *.o`** and abc. We don't need those in repository.
3. Copy only **`.c` files and Makefile** into `cproject` folder, along with test file already there.
4. Run **`git status`** — copied `.c` files and Makefile shown as untracked.
5. **Add** files to repository and **commit** them in cproject.
6. Next step after commit: **push** back to GitHub repository.

> 💡 **Remember:** Push source + Makefile. Binary and `.o` can be built again from source in fraction of second, as sir showed in Makefile part.

📍 Recording 85:36 – 86:47

---

## 🟠 Topic 5 — Push with account password fails 🔒

**🏠 Real life first:** Bank locker does not open with house key. GitHub push does not open with account password. Separate special key is needed — token.

**👣 What sir showed:**

1. Run **`git push`**, give URL, give **username**.
2. It asks password. Sir gave account password.
3. Result: **authentication failed**.
4. Sir explained clearly: **password won't work** when pushing to GitHub repository. They have **secured it**.
5. So we need to **generate token**. Sir said token steps are mentioned in his note also.

> ⚠️ **Common mistake:** Trying account password again and again for push. It will fail. Generate token and use token.

📍 Recording 86:47 – 88:54

---

## 🟠 Topic 6 — Generate personal access token 🎟️

**🏠 Real life first:** Token is like special pass given by bank for locker work. Pass is shown once, copy it and keep safe.

**👣 Steps sir showed:**

1. Go to **Settings**.
2. In settings, click **Developer settings**.
3. Go to **Personal access tokens**.
4. Click **generate new token** / generate token for general use, as sir showed.
5. Give **note / token name** — for what purpose. Sir gave a name like test in demo.
6. Give **access to repository**, select options.
7. Click **generate token**.
8. **Copy token immediately and keep safe** — paste somewhere safe. After some time token **will not be visible**.
9. Token can be generated again any time if lost.

**Problem sir faced live, important lesson:**

1. First token push still did not work — **permission denied**.
2. Reason sir found: at generation time, **access options were not selected**.
3. Sir deleted / generated again, selected **repo / all options**. Sir said they have changed it recently, select all options because we don't know what all things we may do later — push now, delete repository or something later.
4. New token with options selected worked.

![GitHub push with token](git-day4-github-push-token.png)

> ⚠️ **Common mistake:** Generating token without selecting access options, or closing page without copying token. Select options, copy at once, keep safe. Never write token value in notes or share it.

📍 Recording 88:54 – 94:38

---

## 🟣 Topic 7 — Push with token, files visible in GitHub ✅

**🏠 Real life first:** Special pass shown at locker counter, locker opens. Token given at password place, push opens.

**👣 What sir showed:**

1. Run `git push` again, give **username**.
2. It asks password — give **`<token>` instead of password**.
3. **Pushed successfully**, sir showed.
4. Go to GitHub repository `cproject` — **files visible** there.
5. Every time we push, it will ask password; every time give **token, not password**.

> ✅ **Result:** `.c` files and Makefile reached GitHub repository. Work is now in central place, not only on Linux server.

📍 Recording 94:38 – 97:40

---

## 🟣 Topic 8 — GitHub repository is central repository 🏢

**🏠 Real life first:** Head office locker is central place; branch offices take copy, work, and send back. GitHub repository is central place for all developers.

**👣 What sir explained:**

1. GitHub repository is **like a central repository**. We consider GitHub repository as central repository. It is also **like a server**.
2. Central repository in Git class was created using **`git init --bare`**.
3. GitHub repository we **don't create using `git init --bare`**. We create it **in GitHub only**.
4. From GitHub we **pull / clone**, and to GitHub we **push**.
5. Student doubt came: can we modify in central / GitHub repository? Sir said: **forget modifying for now, I will explain modify concept tomorrow.**

![GitHub central repository](git-day4-github-central.png)

> 💡 **Remember:** Only create-repository step covered today. How GitHub repository works in detail, difference between repositories, and modify concept — sir will explain tomorrow. Practice creating account, repository and token push, and come.

📍 Recording 97:40 – 99:13
