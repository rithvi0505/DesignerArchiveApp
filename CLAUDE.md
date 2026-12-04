# Designer's Archive

A CEED (design entrance exam) practice web app. It's a static site served by
GitHub Pages from the `production` branch.

## Project goals

1. **CEED 2027 portfolio**: show it as a UI/UX case study (research, design
   process, iteration).
2. **Job applications**: a resume project for fresher UI/UX designer or
   full-stack developer roles.

Every feature and decision should be something I can explain to a professor
or recruiter: what user problem it solves and why it was built that way.

## Current focus

Build the basic, necessary features first. I'm running user research
(surveys) alongside, but CEED study time comes first, so keep each step small.

Roadmap, in order (each one is its own PR):
1. ~~**Move images out of `app.js`** into an images folder.~~ Done (merged into `dev`).
2. **Save progress** in the browser, so attempts survive between visits.
3. **Mock test mode**: a 1-hour Part A test with the score shown at the end.

## Current app

Practice CEED questions from 2018 to 2026 by question type:
- Part A (NAT, MCQ, MSQ): question images, answer input, checked against
  answer keys
- Part B (sketching, creativity, visual and form sensitivity, problem
  identification): question images only, no answer key

Progress is held in memory only, so it's lost on reload.

## Structure (on `dev`)

- `index.html`: page shell
- `styles.css`: all styles
- `app.js`: all app logic and question data (about 40 KB)
- `images/<year>/<number>.webp`: question images (`B1`, `B2`… for Part B)
- `scripts/extract-images.js`: one-time script that moved the images out of
  `app.js`. Not used by the app.

There's no build step. The files are served as they are.

## Branches and release flow

- `dev`: day-to-day work happens here
- `main`: integration branch. Changes arrive through PRs from `dev` → `main`
- `production`: live site (GitHub Pages). Released from `main` → `production`

Never commit straight to `main` or `production`.

## How to work with me

- Follow industry-standard practices.
- Go step by step and briefly explain *why* each step matters.
- Don't write or change code until I say so.
- I run git commands myself (commit, push, branch, merge). Suggest the
  commands, but don't run them.

## Keeping this file current

When I share new project plans, context or rules, update this file to match,
then tell me what changed so I can commit it.
