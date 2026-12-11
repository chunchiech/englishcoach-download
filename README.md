# EnglishCoach Official Download Website

Official download landing page for **EnglishCoach** (iOS & Android), featuring the purple parrot mascot, purple visual theme, bilingual support (Traditional Chinese & English), and mobile-first responsive design.

## Repository

`chunchiech/englishcoach-download`

## Download Links

- **iOS (App Store):** https://apps.apple.com/tw/app/id6800965329
- **Android (Google Play):** https://play.google.com/store/apps/details?id=com.andy.englishcoach

## Project Structure

```text
englishcoach-download/
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── images/
│       ├── mascot-parrot.svg
│       └── favicon.svg
├── .github/
│   └── workflows/
│       └── pages.yml
├── BUILD_REPORT.md
└── README.md
```

## Local Preview

```bash
cd /Users/andy/GitHub/englishcoach-download
python3 -m http.server 8080
```

Then open `http://localhost:8080` in a browser (or `?lang=en` to preview English directly).
