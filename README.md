# BuildLog — Static Construction Website

A responsive two-page website for documenting a home construction project. It uses plain HTML, CSS and JavaScript, so it can be hosted free with GitHub Pages. No backend or build tools are required.

## Pages
- `index.html` — home page, construction topics, site address and contact details.
- `gallery.html` — photo gallery with full-screen viewing.

## Before publishing: personalize the content

### 1. Contact details
Open `index.html` and replace:
- `+91 XXXXX XXXXXX` with your phone number (also update the `tel:` link).
- `yourname@example.com` with your email address (also update the `mailto:` link).
- Edit the site address if you want to show a more precise address.

### 2. Change or add photos
Photos live in `assets/` (`site-01.jpg` to `site-05.jpg`). To change one, replace the file and keep its name. To add one, copy a `<figure>` in `gallery.html`, update its `src`, `width`, `height`, `alt` and caption, and set `--r` to width divided by height.

## Publish using GitHub Pages
1. Sign in to GitHub and create a new **public** repository, for example `construction-site`.
2. Upload all files and folders from this project. Keep `index.html`, `gallery.html`, `style.css` and `script.js` in the repository root. Keep photos inside `assets/`.
3. Open the repository **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then click **Save**.
6. Wait for the deployment to finish. Your website address will look like `https://YOUR-USERNAME.github.io/construction-site/`.

If you use a custom domain later, configure it under Settings → Pages.

## Notes
- This is a static website: it does not collect form submissions or store visitor data.
- The map link opens a Google Maps search for the site area.
- The site text is in Tamil. All photos are local, from `assets/`.
- Google Fonts are also loaded online; the site falls back to system fonts if unavailable.
