# 🎨 Deployment Day 1 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Deployment Recording 5 revision summary](jenkins-day1-revision-summary.png)

## 💻 C vs Java
- C: install directly on hardware
- Java web: deploy to web app server
- Servers: Tomcat, WebSphere, JBoss
- abc.war alone will not work
- SIM + phone example

## 🌐 Deploy WAR
- Install Tomcat first on server
- webapps folder gets created
- Copy war file into webapps
- Browser: server IP colon 8080
- Not visible: restart Tomcat

## 🔁 Redeploy Steps
- 1 Stop Tomcat service
- 2 Backup application logs
- 3 Backup current build
- 4 Copy new build to webapps
- 5 Start Tomcat, new build works

## 🎒 Remember
- Never store binary in Git / GitHub
- Builds in separate repository tool
- Hand environment to testing team
- Assignment: Java project + pom.xml
- Build war, deploy Tomcat, push source
