# GitHub Day 4 — Learning List

Topic: GitHub · Day 4
Source: Recording 4 class recording only, second part. Examples below are as sir showed in class. Sir said clearly: today he showed only one step in GitHub — create the repository — and will explain how GitHub repository works tomorrow. Makefile / build part of this same recording is in Recording 4 part A, separate file. No password, token, email or code value is written here — only placeholders.

## 1. Store .c files in Git repository, pull from there
- One-line: All .c source files are stored in a Git repository; we pull them from there to build.
- Interview Q: Where is source code stored for build?
- Speak answer: We store all these things, all the .c files, in a Git repository. We pull it from the Git repository. That is why all of you need to create GitHub account.
- Used for: Connecting Makefile build with GitHub.
- Example (class): Sir's main.c, big3.c, fact.c, pal.c and Makefile to be stored in repository.
- Follow-up: Why store source? Build product anytime from source.
- Must know: Yes · Asked: 0 · 📍 Recording 75:57

## 2. Create GitHub account — sign up, email, password, username, code
- One-line: Sign up with email id, give password, give username, enter code that comes to email, then log in with username and password.
- Interview Q: How do you create a GitHub account?
- Speak answer: Go to sign up, give email id, continue, give password, continue, give username. Then enter the code — code will come to this email id, you need to enter the code. After that it asks username and password, enter and log in. This is how GitHub looks.
- Used for: First step before creating repository.
- Example (class): Sir created a new GitHub account live in class using an email id.
- Follow-up: What details are needed? Email id, password, username, email code.
- Must know: Yes · Asked: 0 · 📍 Recording 76:15

## 3. Create repository on GitHub — cproject, public, copy URL
- One-line: Click create repository, give name cproject, create public repository, copy the URL you get.
- Interview Q: How do you create a repository in GitHub?
- Speak answer: In GitHub you need to create a repository. Click create repository, let's create cproject, just create the repository, public repository. Now you get a URL, copy this URL and go to your Linux server.
- Used for: Creating central repository on GitHub.
- Example (class): Repository name sir gave: cproject.
- Follow-up: What do we do with URL? Clone using that URL on server.
- Must know: Yes · Asked: 0 · 📍 Recording 83:07

## 4. Clone GitHub repository first time to Linux server
- One-line: For Git repository first time, git clone with URL; cproject folder comes, empty except .git repository inside.
- Interview Q: How do you bring GitHub repository to your server first time?
- Speak answer: Go to Linux server, clone it — what do you do for Git repository for first time? git clone. You can see cproject here, go to cproject, you can't see anything, you can see .git repo when you clone it. Here we don't have anything yet.
- Used for: First-time copy of GitHub repo to local workspace.
- Example (class): Cloned cproject was empty, only .git inside.
- Follow-up: Clone every time? No, clone first time, later pull.
- Must know: Yes · Asked: 0 · 📍 Recording 83:57

## 5. Test file committed, git pull brings it to server
- One-line: Sir added one test file and committed it; using git pull on server, test file became visible there.
- Interview Q: How do you get new committed file from GitHub to server?
- Speak answer: Let's add at least one test file, this is test, committed it. Next time instead of clone you can use git pull here. It is pulled, you can see test file here now.
- Used for: Updating existing cloned workspace.
- Example (class): Test file appeared in cproject after git pull.
- Follow-up: Clone or pull for update? Pull, clone only first time.
- Must know: Yes · Asked: 0 · 📍 Recording 84:37

## 6. Copy only source and Makefile to cproject — remove .o and abc
- One-line: Remove *.o files and abc binary, copy only .c files and Makefile into cproject repository folder.
- Interview Q: Which files do you push to GitHub repository?
- Speak answer: In build tools folder you have all C files. Remove rm -rf *.o and abc, we don't need all these things. We want only source files. Copy these things to cproject. Go to cproject, you can see them along with test file.
- Used for: Pushing source, not generated binary files.
- Example (class): main.c, big3.c, fact.c, pal.c and Makefile copied to cproject.
- Follow-up: Why remove .o and abc? They are generated; build again from source anytime.
- Must know: Yes · Asked: 0 · 📍 Recording 85:36

## 7. git status, add and commit in cproject before push
- One-line: git status shows untracked .c files and Makefile; add them and commit in cproject repository.
- Interview Q: What steps before pushing files to GitHub?
- Speak answer: If I run git status you can see untracked files, C files and Makefile. Add it to this repository, commit it. Commit done in cproject, now what next? Push it back to repository.
- Used for: Preparing committed work for push.
- Example (class): Status showed copied .c files and Makefile as untracked.
- Follow-up: Push without commit? No, add and commit first, then push.
- Must know: Yes · Asked: 0 · 📍 Recording 86:19

## 8. git push with account password — authentication failed
- One-line: git push asks username and password, but account password will not work; authentication failed message comes.
- Interview Q: Why did git push fail with password?
- Speak answer: We need to push, git push, give URL also, give username. Password won't work — suppose you give this password, the password which I have given, it won't work. Authentication failed, you can see that.
- Used for: Understanding GitHub push security.
- Example (class): Sir pushed with username and account password, authentication failed.
- Follow-up: Then what to give instead of password? Token.
- Must know: Yes · Asked: 0 · 📍 Recording 86:47

## 9. Password will not work for push — generate token
- One-line: GitHub has secured pushing; password will not work when pushing to GitHub repository, so generate a token.
- Interview Q: Why is token needed for GitHub push?
- Speak answer: Now you need to generate the token. Password will not work when you are pushing from repository to GitHub repository, they have secured it. That is why go to account settings, developer settings, there generate the token. Steps sir mentioned in the note also.
- Used for: Secure push from server to GitHub.
- Example (class): Sir pointed to token steps mentioned in his note.
- Follow-up: Where to generate? Settings → Developer settings.
- Must know: Yes · Asked: 0 · 📍 Recording 87:44

## 10. Generate personal access token — Settings, Developer settings
- One-line: Go to Settings, Developer settings, Personal access tokens, generate new token for general use, give note / name and repository access.
- Interview Q: How do you generate a personal access token in GitHub?
- Speak answer: Go to settings, in settings you can see developer settings, click on that. Generate access personal tokens — generate personal access token, generate new token, generate token for general use. Give a note, for what purpose, give token name, give access to repository, select options, then generate token.
- Used for: Creating token for push.
- Example (class): Sir generated token with a name like test in class demo.
- Follow-up: Token name needed? Yes, give token name / note.
- Must know: Yes · Asked: 0 · 📍 Recording 88:54

## 11. Copy token and keep safe — not visible after some time
- One-line: Once token is generated, copy it and paste somewhere safe immediately; after some time token will not be visible.
- Interview Q: What to do immediately after generating token?
- Speak answer: Token is generated, copy this and keep it safe. Once token is generated it will not be visible after some time. You need to copy it and paste it somewhere. Moment you see token, copy and paste. You can generate any time again also.
- Used for: Not losing token for next push.
- Example (class): Sir copied token and pasted it to use for push.
- Follow-up: Token lost? Generate new token again.
- Must know: Yes · Asked: 0 · 📍 Recording 90:03

## 12. Select access options while generating token — else permission denied
- One-line: First token failed because access options were not selected at generation time; sir said select repo / all options, they have changed it recently.
- Interview Q: Token generated but push still not working — why?
- Speak answer: Still not able to push. I have not selected at time of generating token what all things I need to do. Permission denied came. We need to select repo, select all the things — they have changed it recently. Select all options because we don't know what all things we do; pushing now, later deleting repo or something also may need it.
- Used for: Fixing token permission problem.
- Example (class): First token push failed, new token generated after selecting options, push succeeded.
- Follow-up: Delete old token and generate again? Sir did that in class.
- Must know: Yes · Asked: 0 · 📍 Recording 91:01

## 13. Push with username and token instead of password — files visible
- One-line: git push, give username, when it asks password give token; push succeeds and files are visible in GitHub repository.
- Interview Q: How do you push code to GitHub using token?
- Speak answer: I will push it, use username, token I have copied. It is pushed, you can see that. Once pushed, go to repository, you will be able to see files here. Every time I push it will ask password, but you need to give token instead of password. Password will not work here.
- Used for: Completing push to GitHub.
- Example (class): .c files and Makefile became visible in cproject repository on GitHub.
- Follow-up: Every push asks again? Yes, give token each time it asks password.
- Must know: Yes · Asked: 0 · 📍 Recording 94:38

## 14. GitHub repository is central repository — not git init --bare
- One-line: GitHub repository is considered central repository; we don't create it using git init --bare, we create in GitHub, pull from there and push to there.
- Interview Q: Is GitHub repository a central repository?
- Speak answer: It is like a central repository, GitHub is like a central repository. Central repository you create using git init --bare — we don't create GitHub repository using git init --bare. We create GitHub repository in GitHub only, we pull it from there and we push it. We consider GitHub repository as central repository. It is also like a server.
- Used for: Connecting Git central repo concept with GitHub.
- Example (class): cproject created in GitHub, cloned, pulled and pushed from Linux server.
- Follow-up: Can we modify in central / GitHub repo? Sir said he will explain modify concept tomorrow, forget modifying for now.
- Must know: Yes · Asked: 0 · 📍 Recording 97:40

## 15. Only create-repository step today — practice and come tomorrow
- One-line: Sir showed only creating GitHub repository today; how repository works and difference will be explained tomorrow, practice creating repository and come.
- Interview Q: What was covered in GitHub today?
- Speak answer: I just showed you today one step in GitHub, that is to create the repository, that's it. I'll explain how repository works, what is difference between repositories we have. You practice and come tomorrow, we'll explain GitHub.
- Used for: Knowing scope, not assuming full GitHub covered.
- Example (class): Task: create GitHub account, create repository, push files using token.
- Follow-up: Next class? GitHub repository working in detail.
- Must know: Yes · Asked: 0 · 📍 Recording 98:50
