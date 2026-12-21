# Kshitish Bhatt, portfolio

React 19 + Vite 8. White editorial design, technical grid, Matrix-green accents, light and dark themes.

    npm install
    npm run dev
    npm run build
    npm run lint

## Edit your content

Everything lives in `src/data.js`: links, experience, projects, skills, certifications,
Currently, Achievements, Beyond the Terminal cards, Journal notes and the visitor counter.

## Profile photo

Put your photo in `src/assets/profile/` (for example `IMG-20251022-WA0222.webp`).
It appears in the About section automatically. Until then the frame shows a "KB." monogram.

## Journal

Add objects to `JOURNAL` in `src/data.js`:

    { title: "...", description: "...", category: "Notes", date: "2027-01-15", readingTime: "4 min", href: "https://..." }

`date`, `readingTime` and `href` are optional. While the array is empty a short empty state is shown.

## Visitor counter (GoatCounter)

Off by default, so no number is ever shown unless it is real.

1. Create a free site at goatcounter.com. It is cookieless and stores no personal visitor data.
2. In its settings turn on "Allow adding visitor counts on your website" (off by default).
3. Put the site code (the part before `.goatcounter.com`) in `COUNTER.code` in `src/data.js`.

Limits: GoatCounter caches the count for up to four hours, ad blockers may block its script and
under-count, and traffic from localhost is ignored. Check their terms for personal-use eligibility.

## Deploy on GitHub Pages

`vite.config.js` uses `base: "./"`, so it works under `username.github.io/repo/` and on a custom domain.
In the repo go to Settings, Pages, and set Source to "GitHub Actions". Pushing to `main` then runs
`.github/workflows/deploy.yml`.

## Hidden detail

Type "matrix" anywhere on the page.
