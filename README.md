# Fiza Maroof — Portfolio

A modern, responsive personal portfolio website for **Fiza Maroof**, a Finance & Accounting professional. Built as a fast, dependency-free static site (HTML, CSS, JavaScript) so it can be deployed anywhere in seconds.

## Preview locally

No build step required — just open the file, or serve it:

```bash
# Option 1: open directly
open index.html

# Option 2: run a local server (recommended)
python3 -m http.server 5173
# then visit http://localhost:5173
```

## Deploy

This is a static site, so any static host works. Pick one:

### Netlify (drag & drop)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the whole project folder onto the page. Done.

### Vercel
```bash
npm i -g vercel
vercel
```
Accept the defaults (framework: **Other**, no build command, output dir: current folder).

### GitHub Pages
1. Push this folder to a GitHub repo.
2. Repo **Settings → Pages → Source**: deploy from `main` branch, `/root`.
3. Your site goes live at `https://<username>.github.io/<repo>/`.

## Customize

| What | Where |
|------|-------|
| Text / content | `index.html` |
| Colors, fonts, spacing | CSS variables at the top of `styles.css` (`:root`) |
| Animations / menu behavior | `script.js` |

To change the accent colors, edit `--brand` (deep green) and `--gold` in `styles.css`.

## Files
```
index.html   → page structure & content
styles.css   → all styling (responsive, animations)
script.js    → nav, scroll progress, reveal-on-scroll
```
