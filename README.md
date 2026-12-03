# Gogl’s 24 Little Surprises · შენთვის (For you · Für dich)

## Run locally
Extract the ZIP. Keep index.html and content.js together. Open index.html in Chrome, Edge or another modern browser. No installation, build or backend is needed. Alternatively use VS Code Live Server.

## Edit daily gifts
Open content.js. CALENDAR contains the title and settings; QUESTIONS contains the question, numeric answer (unquoted integer), and optional hint for each day; DAYS contains the gift title and blocks. Keep commas between entries. The questions for all 24 days are editable starter ideas, not all personal questions. Gift content is currently included for days 1–4. A day needs a valid question and at least one content block. Types: note, song, quote, memory, photo, fact, georgian, question (an optional conversation prompt inside the gift), voucher, link, and pet (Momo, the interactive Highland cow; care progress is saved locally and unlocks her dance). Momo can also say “Menatrebi!”, wear a crown, receive kisses, and eat animated khinkalis. Day 4 has an interactive Spotify song link, a Georgian word card, and a personal note.

Photos: put files in photos/ and use a relative path, e.g. photos/our-date.jpg. Songs: paste Spotify/YouTube share links. Use the template for syntax.

## Preview and unlock logic
Set previewDay: 24 in CALENDAR to make all calendar dates eligible for testing (empty days remain pending). Restore previewDay: null before sharing. Preview mode does not save unlocked gifts. Regular mode remembers solved days on the same browser using localStorage, subject to browser settings. Past and current dates can be opened; future dates wait until midnight in Europe/Berlin. The counter shows calendar days since October 6, 2026 in German time (first date = day zero); no exact time of the first date was assumed.

## Publish for free with GitHub Pages
Create a public repository at https://github.com/new, e.g. gogl-gifts. Upload index.html and content.js directly into the repository root, plus photos/ when you have photos. Commit the files. In Settings > Pages, choose Deploy from a branch, main, / (root), Save. GitHub displays the published URL after deployment. To update, open content.js in GitHub and click the pencil icon, edit, then commit changes. Upload new photos with their paths preserved. The website URL stays the same. Refresh after deployment. If the site is already published, replace the two files in its existing repository instead of creating a new one.

## Privacy and limitations
This is a static public website. Questions and date locks are a game, not access control. Answers and uploaded gifts/photos are visible in source code to anyone who finds the site, even before their dates. Do not upload sensitive details or private photos without permission. noindex is only a request to search engines, not privacy protection. Upload future gifts just before they are needed if you want to avoid publishing them early. Genuine privacy and secure release require authentication and a backend.
