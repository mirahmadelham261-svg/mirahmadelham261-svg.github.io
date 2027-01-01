# ROYAL ISLAMIC LEARNING

A responsive, installable Progressive Web App based on the original Afghan Mashoom Royal project. The original three photographs and the five original Qur'an reciter URL bases are retained.

## Run locally

For the full PWA experience, serve this folder over HTTP (service workers do not run from `file://`):

```bash
python -m http.server 8080
```

Open `http://localhost:8080`.

## GitHub Pages deployment

1. Create a GitHub repository and upload the **contents** of this folder to the repository root.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then Save.
5. Wait for the Pages deployment and open the HTTPS URL shown by GitHub.

## Install on Android (Chrome)

1. Open the published HTTPS website in Chrome.
2. Open Chrome's menu and choose **Install app** or **Add to Home screen** (wording varies by version).
3. Confirm the installation.

## Updating

Replace the repository files with the new version and push the changes. The service worker uses a versioned cache; increment `CACHE_NAME` in `sw.js` when changing the offline shell so clients receive the new cache.

## Current scope and verification notes

- Six visual themes, responsive layout, saved preferences, three interface-language controls, install manifest, icons, and a same-origin offline app shell are included.
- The language selector currently translates the main navigation, selected dashboard/settings/exit labels. It does **not yet translate every lesson, prayer explanation, dua, saying, or surah translation**.
- The five original audio source bases are preserved unchanged: Alafasy, Abdul Basit, Husary, Minshawi, and Al-Sudais. Audio availability depends on the external CDN and network; no external audio is cached for offline playback.
- The source includes Arabic text for the ten requested short surahs, but complete Pashto/Dari/English verse translations and independent Qur'anic text review remain outstanding.
- Prayer rak'ah overview is a learning summary, not a substitute for a checked Hanafi reference. Detailed jurisprudential review is still required before public release.
- The ten listed supplications are Qur'anic supplications with surah/ayah references; they are not presented as a verified collection of daily prophetic duas.
- The sayings are general educational advice, not hadith quotations.

## Team

میراحمد الهام · مصباح منصور · حکیم الله منصور
