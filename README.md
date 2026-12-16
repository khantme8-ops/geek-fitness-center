# Geek Fitness Center

Static, mobile-friendly fitness and nutrition calculator.

## Project structure

- `index.html` — application markup and metadata
- `assets/css/style.css` — original styles
- `assets/js/app.js` — original application logic (kept as one script to preserve its shared scope and behavior)

## Run locally

Open `index.html` in a browser, or serve this folder with any static HTTP server.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Use the project root as the Root Directory.
4. Framework Preset: **Other**. Build Command: leave empty. Output Directory: `.`.
5. Deploy.

## Authentication configuration

The existing `APP_CONFIG` placeholders are in `assets/js/app.js`. Google and Telegram sign-in require their respective provider setup and the correct deployed domain. Do not put private API secrets in browser-side JavaScript.

## Preservation note

The original HTML markup, CSS rules, and JavaScript application code were extracted into separate files without intentionally changing their contents or application behavior. The dynamically generated PWA manifest and service worker logic remain in the original JavaScript.
