# 🎨 Docker Day 1 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Docker Day 1 revision summary](docker-day1-revision-summary.png)

## 🔵 Why Docker
- Bare metal: 1 app/machine, resources wasted (16 GB, app uses 8 GB)
- VM: hypervisor, full guest OS, static resources, slow, 10–30 GB
- Container: mini OS only, dynamic resources, image in MBs, fast
- Host down = all containers down; Kubernetes = many machines

## 🟢 Dockerfile
- Ask owner: mini OS, dependencies, code, port, starting point
- `FROM ubuntu:22.04` · `RUN` install · `COPY app.py /tmp/`
- `EXPOSE 8000` · `CMD ["python3", "/tmp/app.py"]`

## ▶️ Build + Run
- `docker build -t first:1.0 .` (no tag = `latest`)
- `docker run -d --name mycontainer -p 8000:8000 first:1.0`
- Image = package, container = running instance

## 🔍 Check
- `docker images` · `docker ps` / `ps -a` · `docker logs mycontainer`
- `curl localhost:8000` · `docker exec -it mycontainer bash` · `docker stats`
- Registry shares layered image; public Hub only for open source
