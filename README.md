# Designing Dreams – Interior Designing & Home Solutions

Single-page website for an interior design studio in Agartala, Tripura. Built with plain HTML, CSS and JavaScript. No build step and no dependencies.

## Structure
```
index.html          Page markup, SEO tags and structured data (JSON-LD)
css/styles.css      All styling
js/script.js        WhatsApp links, project data, portfolio filter and interactions
images/             Project photographs (JPEG)
```

## Run locally
Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Common edits
- **WhatsApp number and default message:** `NUM` and `MSG` at the top of `js/script.js`.
- **Portfolio projects:** the `PR` array in `js/script.js`. Each entry is category, image key, title, description, materials, palette and image focus point.
- **Project photos:** add a JPEG to `images/` and map it in the `IMG` object in `js/script.js`.
- **Business details for Google:** the JSON-LD block in `index.html`.

## Deploy with GitHub Pages
1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**, choose the `main` branch and the `/ (root)` folder, then save.
3. The site will be live at `https://<your-username>.github.io/<repo-name>/`.
