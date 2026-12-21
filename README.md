# DevOps Interview

Everyday learn and practice app for DevOps interview Q/A. Version 1 — simple core.

## What it does
- First page with Interview Q/A Prep card and topic cards: Linux, Shell Script, Docker, Git, Jenkins, AWS, Summary, More topics.
- Q/A topics are editable inside the app (select/unselect, main topic, optional date). Nothing is hard-coded.
- Learn mode: add points manually, dropdown details, Learnt tick, asked count badge.
- Practice mode: Cards (speak answer, hidden answer) + List quick glance, Smart mix shuffle, Confident / Still doubt, Reset practice.
- Asked count with Most asked mark, Backup / Restore data, installable PWA.

## Run locally
```bash
npm test
npm run build
npm start
```
Then open http://localhost:4173

## Deploy
Push to GitHub `main`. GitHub Actions runs tests, builds `dist/`, and deploys to GitHub Pages.
In the repo, enable Settings → Pages → Source: GitHub Actions.

## Data
Points are saved in the app on the device (browser local storage). Use Summary → Backup data regularly.
Content updates need no code push: add points manually inside the app.

## Version 20261222-2

- Manage topics: edit name/icon/status and delete any topic.
- Topic status is editable in the app, not hard-coded.
- Learn list groups points by class day (Day 1, Day 2, Day 3) with dropdown sections.

## Version 20261222-3

- Every topic card has ✏️ edit and 🗑️ delete symbols at the top right.
- The same symbols are on the topic page, so status can be changed directly there.

## Version 20261222-4

- Topic status has only three choices: Yet to start, In progress, Completed.
