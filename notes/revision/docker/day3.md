# 🎨 Docker Day 3 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Docker Day 3 revision summary](docker-day3-revision-summary.png)

## 💾 Volume
- Container storage temporary; stateful data lost with container
- `-v /opt:/etc/foo` host folder mounted inside; test.txt survives delete
- Registry volume: `-v /opt:/var/lib/registry`
- Volume only at container creation; same volume, many containers, many commands

## 🗂️ Named Volume
- Scattering host folders is hard to manage
- `docker volume create myvol` · `docker volume ls`
- All under `/var/lib/docker/volumes`; mount `-v myvol:/etc`

## 🌐 Networks
- bridge (default, docker0, 172.17.0.2), host, none
- host = IP crunch risk; none = no network, security analysis
- `docker network ls` · `docker network inspect bridge`

## 🔍 Remember
- docker run search: local → private registry → public registry → error
- Same bridge network containers talk directly
