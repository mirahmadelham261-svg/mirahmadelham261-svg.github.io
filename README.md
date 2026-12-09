# Elham AI 4.0 — Luxury AI Assistant

This project contains a GitHub Pages frontend and a Cloudflare Worker backend. The backend calls Cloudflare Workers AI through an `AI` binding. No model API key is placed in the public website.

## 1. Update the GitHub Pages website

Upload and replace the files in the root of your existing repository with the files in this package: `index.html`, `manifest.webmanifest`, `sw.js`, and the `assets` folder. Keep the repository public if you want GitHub Pages to serve it. The website remains a static frontend.

## 2. Create the AI backend in Cloudflare (phone-friendly dashboard method)

1. Sign in to your Cloudflare account.
2. Open **Workers & Pages** and choose **Create** → **Worker** (or **Create application** → **Start with Hello World**, depending on the dashboard layout).
3. Name it `elham-ai-api` and deploy the starter Worker.
4. Open the new Worker, choose **Edit code**, replace the starter code with the complete contents of `worker.js`, and save/deploy.
5. Open **Settings** → **Bindings** → **Add binding** → **Workers AI**. Set the variable/binding name to exactly `AI`, select the Workers AI resource if asked, and save. If the dashboard asks to redeploy, do so.
6. Open the Worker URL ending in `.workers.dev`. Add `/health` to the end. It should return JSON containing `"ok": true`.

## 3. Connect the website

1. Open `https://mirahmadelham261-svg.github.io/`.
2. Open **Settings** → **Connect Elham AI**.
3. Paste the Worker URL, for example `https://elham-ai-api.YOUR-SUBDOMAIN.workers.dev` (use your actual URL). Do not include `/health` or `/api/chat`.
4. Tap **Save & test**. The status should say Connected successfully.
5. Open AI Assistant and send a test question.

## 4. Optional CLI deployment

If you use Wrangler on a computer, this folder includes `wrangler.jsonc` and `worker.js`. From this folder run `npx wrangler deploy`. The `AI` binding is already declared in the config.

## Important limits and privacy

- Workers AI currently includes a free daily allocation, not unlimited usage. Limits and model availability can change. Check Cloudflare's current pricing page before relying on it.
- The Worker checks the website Origin and validates request sizes, but Origin checks alone are not strong authentication. Configure Cloudflare rate limiting for the Worker endpoint before sharing it widely.
- Chat history, notes and tasks remain in the visitor's browser local storage. They do not sync between devices.
- Do not enter passwords, financial details, government ID numbers, or other sensitive personal information.
- Browser speech recognition and speech synthesis vary by device/browser.

## Official documentation

- Workers AI getting started: https://developers.cloudflare.com/workers-ai/get-started/workers-wrangler/
- Workers AI pricing: https://developers.cloudflare.com/workers-ai/platform/pricing/
