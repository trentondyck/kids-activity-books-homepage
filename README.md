# JJ Doodle Press homepage

The public website for JJ Doodle Press, published with GitHub Pages from `main` (root).

Live: https://jjdoodle.ca/ (custom domain set by `CNAME`; DNS is on Cloudflare and must stay "DNS only", not proxied)

- `index.html` is the home page and each book has its own `<slug>/index.html`. All pages share `style.css`. There is no build step.
- `sitemap.xml` and `robots.txt` are for search engines.
- `img/` holds the covers, sample pages and logo. They are made in the private book repo
  (`../kids-activity-books`, `src/web_assets.py` → `marketing/web/`). Copy them here and
  convert the covers and samples to WebP with `cwebp -q 82`.

Publishing: commit and push to `main`. GitHub Pages redeploys in about a minute.
