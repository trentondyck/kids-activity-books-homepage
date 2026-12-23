# JJ Doodle Press homepage — notes for Claude

- This is a **public** repo served by GitHub Pages (`main`, root). Everything pushed is live within about a minute.
  Never commit anything private, such as the book PDFs, the owner's real name or email, or ASIN reports.
- The book sources, final PDFs and brand files live in the private repo `~/claude-projects/kids-activity-books`.
  The site pictures are generated there (`cd src && python3 web_assets.py` → `marketing/web/`) and copied into `img/`.
  Covers and samples are WebP (`cwebp -q 82`); the logo and favicon are PNG. SVG logos are not used because they need the Sniglet font installed.
- Amazon buttons currently point to Amazon **search** URLs. Replace them with `https://www.amazon.com/dp/<ASIN>` once the ASINs are known.
- There is no contact section yet. Add one only with an email address the owner gives you.
- Before pushing a layout change, check it at desktop and phone widths with Playwright's headless Chromium:
  `~/.cache/ms-playwright/chromium_headless_shell-1155/chrome-linux/headless_shell --no-sandbox --hide-scrollbars --window-size=390,2400 --virtual-time-budget=8000 --screenshot=/tmp/x.png file://$PWD/index.html`
- Adding a book: add an `<article class="book">` block (cover + 3 sample pages + tags + Amazon button), and update the hero fan if it should be shown there.
