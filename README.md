# shagunjindal.com

Personal website. Plain static HTML/CSS/JS, no build step. Hosted on GitHub Pages (custom domain in `CNAME`).

## Structure

```
index.html              home (/)
about/ values/ thoughts/ contact/    section pages (/about/, ...)
essays/<slug>/          one folder per essay (/essays/brave/, ...)
assets/css/             one stylesheet per page (home.css, essay-brave.css, ...)
assets/js/              menu.js (shared mobile menu) + page-specific scripts
assets/images/<page>/   images, grouped by the page that uses them; shared/ for reused ones
404.html                not-found page
favicon.svg
```

The old flat files (`1aboutsection.html`, `Essay1-brave.html`, ...) at the repo root are tiny redirect stubs so
old links keep working. GitHub Pages cannot do real redirects.

## Adding an essay

1. Copy an existing `essays/<slug>/index.html` and `assets/css/essay-<slug>.css`.
2. Put images in `assets/images/essays/<new-slug>/`, resized to about 1600px wide JPEG (quality ~80).
3. Add a card on `thoughts/index.html`.

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000. You can also double-click any `index.html`: paths are relative, and
`assets/js/local-links.js` makes folder links work when a page is opened from disk.
