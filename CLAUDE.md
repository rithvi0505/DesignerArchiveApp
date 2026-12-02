# Designer's Archive

A CEED (design entrance exam) practice web app. It's a static site served by
GitHub Pages from the `production` branch.

## Structure (on `dev`)

- `index.html`: page shell
- `styles.css`: all styles
- `app.js`: all app logic (large, about 10 MB)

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
