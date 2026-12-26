# 🎨 Production Scaling and Deployment Day 7 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Production Scaling and Deployment Recording 10 revision summary](jenkins-day7-revision-summary.png)

## ⚖️ Load Balancer
- Single IP/name in front
- Distributes to servers
- Round robin: 1,2,3,1 again
- Least-load: free server first

## 📈 Auto Scaling
- Scale up when load high
- Scale down when load less
- CPU >70%: add servers
- CPU <40%: delete, keep min

## 🔄 Zero Downtime
- Deploy at low-load time
- Disconnect one, backup, deploy
- Reconnect, then next server
- Disable auto scaling in deploy

## 🔵🟢 Blue-Green + Quality
- Current 1.1 + new 1.5 together
- Test/compare before production
- Quality <70: script exit 1
- curl displays web page
