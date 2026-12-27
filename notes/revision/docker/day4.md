# 🎨 Docker Day 4 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Docker Day 4 revision summary](docker-day4-revision-summary.png)

## 🔐 Custom Network
- Default bridge: all talk, one compromised = all at risk
- Group services: `docker network create mynet --subnet=192.168.0.0/16`
- Run with `--network mynet`; ping across networks fails
- `docker network connect bridge second` adds eth1; disconnect removes

## 🎼 Compose
- YAML file: version, services, networks; one command for all
- build/image, ports, volumes, networks, links; expose = internal only
- Web + Redis: `docker compose -f compose.yaml up -d`, down removes all

## 🚀 Orchestration
- Single machine down = whole app down; Compose for dev/test
- Need HA, scheduling, scaling, upgrade without downtime
- Kubernetes 99% used; Swarm basic; EKS/AKS/GKE paid cloud

## 🔁 Life Cycle
- Dockerfile → build image → run container → stop
- Push to registry → pull → run again anywhere
