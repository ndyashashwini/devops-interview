# 🎨 Docker Day 2 — Revision Summary

Fast glance, 5 minutes. Full explanation is in Detailed Notes. Short practice points stay separate in Learning.

![Docker Day 2 revision summary](docker-day2-revision-summary.png)

## 🧹 Stop / Remove
- `docker start` stopped container (name or ID)
- Stop first, then `docker rm` container
- `docker rmi` image fails if container linked; `rmi -f` for many names

## 📤 Docker Hub
- Account → `docker tag first:1.0 <username>/first:1.0` (alias, same ID)
- `docker login` → `docker push <username>/first:1.0`, public by default
- `docker pull` brings image back; direct push = permission denied

## 🍰 Layers + Cache
- FROM, RUN, COPY = layers; EXPOSE, CMD = no layer
- Checksum same = “using cache” / “layer already exists”
- Changed layer + all next layers rebuild; only delta pushes

## 🏢 Private Registry + ECR
- `docker run -d --name private -p 5000:5000 registry:2`
- `curl localhost:5000/v2/_catalog` lists images, no UI
- Tag `localhost:5000/first:1.0`; ECR = cloud registry, IAM, paid by storage
