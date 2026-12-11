# EnglishCoach Official Download Website — Deployment Report

- **Repository URL:** https://github.com/chunchiech/englishcoach-download
- **Public Website URL:** https://chunchiech.github.io/englishcoach-download/
- **Branch:** `main`
- **Commit SHA:** `b1f53a569b4e5587c674ba9834368454c20bb941`
- **Workflow Status:** `success` (Run ID: `48699705593`, Workflow: `.github/workflows/pages.yml`, Trigger: `workflow_dispatch`)
- **Deployment Timestamp:** `2026-12-11T02:38:47Z` (`2026-12-11 10:38:47 +08:00`)

---

## 1. Pre-Deploy Audit & Authentication

- Verified all 9 local project files in `/Users/andy/GitHub/englishcoach-download` with zero secrets or credentials detected.
- Verified HTML5 tag balance, CSS syntax & mobile-first breakpoints, JavaScript syntax (`node --check`), and `.github/workflows/pages.yml`.
- Verified `gh auth status` authenticated as `chunchiech` (`repo`, `workflow` scopes).
- Confirmed `chunchiech/englishcoach-download` did not exist remotely, created it as a public repository, initialized Git on `main`, committed (`feat: launch EnglishCoach official landing page`), and pushed to `origin/main`.

## 2. GitHub Pages & HTTPS Verification

- **GitHub Pages Configuration:** `build_type: workflow`, `https_enforced: true`
- **Live Endpoint Checks:**
  - `https://chunchiech.github.io/englishcoach-download/` → `HTTP 200`
  - `https://chunchiech.github.io/englishcoach-download/assets/css/style.css` → `HTTP 200`
  - `https://chunchiech.github.io/englishcoach-download/assets/js/main.js` → `HTTP 200`
  - `https://chunchiech.github.io/englishcoach-download/assets/images/purple_parrot.png` → `HTTP 200`
  - `https://chunchiech.github.io/englishcoach-download/assets/images/mascot-parrot.svg` → `HTTP 200`
- **App Store & Google Play Links:**
  - iOS (`https://apps.apple.com/tw/app/id6800965329`) → `HTTP 200` (browser User-Agent GET)
  - Android (`https://play.google.com/store/apps/details?id=com.andy.englishcoach`) → `HTTP 200` (HEAD)

## 3. Remaining Issues / Notes

- **Non-blocking GitHub Actions Annotation:** The runner emitted a Node.js 20 deprecation notice for `actions/checkout@v4`, `actions/configure-pages@v5`, `actions/deploy-pages@v4`, and `actions/upload-artifact@v4` (executed on Node.js 24). Deployment succeeded cleanly.
- **Legacy Unused SVG Files:** `assets/images/mascot-parrot.svg` and `assets/images/favicon.svg` remain in the repository from Sprint 01 (unreferenced by `index.html`, `style.css`, or `main.js`, which use the official `assets/images/purple_parrot.png`).
- **Initial Push Run:** The very first automatic `push` run (`4869952...`) failed because GitHub Pages (`build_type: workflow`) was enabled immediately afterward; the subsequent `workflow_dispatch` run (`48699705593`) succeeded.
