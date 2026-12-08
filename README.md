# Elham AI Luxury Edition — Version 3.0

This project merges the uploaded Mir Ahmad Elham portfolio with the Elham AI local-first workspace. The original portrait and banner image are preserved. The original image filename mismatch in the old HTML is fixed by using `assets/profile.jpg`.

## Features
- Luxury dark interface with gold accents, glass-style panels and subtle animations
- Responsive desktop and mobile navigation
- Original portfolio profile, projects and skills sections
- Elham AI local assistant with basic commands (not a connected LLM)
- Task manager and notes stored in browser localStorage
- Local text-file preview
- Five color themes: Royal Gold, Ocean Blue, Emerald, Royal Violet, Rose
- Optional interface sound effects using browser audio
- Optional text-to-speech and speech recognition where supported
- JSON backup export/import
- PWA manifest and offline service worker

## Publish on your existing GitHub Pages repository
Repository: `mirahmadelham261-svg.github.io`

1. Download and extract this ZIP on your device.
2. Open your GitHub repository.
3. Choose **Add file → Upload files**.
4. Upload the contents of this folder to the repository root, replacing the old `index.html` and adding `manifest.webmanifest`, `sw.js`, and the `assets` folder.
5. Commit the changes to the `main` branch.
6. Wait for GitHub Pages to deploy. Your existing website URL should serve the new index page.
7. On Android Chrome, open the site menu and choose **Add to Home screen** if available.

Do not delete the old repository before confirming the new site works. Keep a local copy of the old files as backup.

## Important limitations
- GitHub Pages is static hosting. It does not run Python/FastAPI servers.
- The assistant chat in this version uses basic local commands and is not a generative AI model.
- A real AI connection requires a model provider and a secure backend. Never put a secret API key in public HTML, JavaScript, or GitHub.
- Tasks, notes and chat are stored in each browser separately. They do not sync automatically between devices. Export and import a JSON backup to move data.
- Sound and speech support depends on browser permissions and capabilities. Browsers may require a tap before audio can play.
- This project does not include login, multi-user accounts, encrypted cloud sync or server-side file storage.
