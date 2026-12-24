# JJ Doodle Press homepage — notes for Claude

- This is a **public** repo served by GitHub Pages (`main`, root). Everything pushed is live within about a minute.
  Never commit anything private, such as the book PDFs, the owner's real name or email, or ASIN reports.
- The book sources, final PDFs and brand files live in the private repo `~/claude-projects/kids-activity-books`.
  The site pictures are generated there (`cd src && python3 web_assets.py` → `marketing/web/`) and copied into `img/`.
  Covers and samples are WebP (`cwebp -q 82`); the logo and favicon are PNG. SVG logos are not used because they need the Sniglet font installed.
- Amazon buttons use `https://www.amazon.com/dp/<ASIN>`; the ASINs are in the private repo's README. Little Thinkers has none yet, so it says "Coming soon".
  `store.js` picks the main button by time zone (Canada → .ca, UK/Ireland → .co.uk, Australia/NZ → .com.au, else .com; same ASINs on all four, checked 2026-12-23); a second link always offers .com (or .ca for .com visitors) (`a.buy` and `a.other-store`).
- There is no contact section yet. Add one only with an email address the owner gives you.
- Before pushing a layout change, check it at desktop and phone widths with Playwright's headless Chromium:
  `~/.cache/ms-playwright/chromium_headless_shell-1155/chrome-linux/headless_shell --no-sandbox --hide-scrollbars --window-size=390,2400 --virtual-time-budget=8000 --screenshot=/tmp/x.png file://$PWD/index.html`
- Adding a book: add an `<article class="book">` block to `index.html`, a `<slug>/index.html` page (copy an existing one: title, description, canonical, og tags, JSON-LD), its URL in `sitemap.xml`, and a link in the other books' "More in the series". Update the hero fan if it should be shown there.
- The hero cover fan is driven by `fan.js` (drag/swipe, click, ←/→, dots, hint, 5 s auto-advance, reduced-motion aware).
  It sets `--x/--y/--r/--k/--side` on each `.fan a`; the CSS `nth-child` defaults are the no-JS layout. Dot colours are inline `--c` on the buttons.
- When a page changes, update its `lastmod` in `sitemap.xml`. Styles for all pages are in `style.css`.
- GitHub Pages lets browsers cache files for 10 minutes, so new HTML can load with an old `style.css` and break the layout.
  Whenever `style.css`, `store.js` or `fan.js` changes, bump the `?v=` on every link to it in all four `index.html` files.
