# AGENTS.md

## Project

Static website for **8BIT Coffee**, a Slovak cafe with a gaming/PC zone. Content language: Slovak.

## Stack

- Single page: `index.html`
- Tailwind CSS via CDN (`https://cdn.tailwindcss.com`), config in `tailwind.config.js`
- Custom styles: `index.css`
- Images: `static/` (`logo.png`, `photo1.jpeg`, `photo2.jpeg`)
- No build step, no package manager. Open `index.html` in a browser.

## Page content

- Nav with anchors `#Ponuka` and `#Kontakt`
- Intro: coffee, playing games or working, workshops, student discounts
- Info board: opening hours (Mon-Sat 7:00-24:00, Sun closed), PC zone (10 PCs, 4 EUR/hour, "REZERVOVAT PC" button), chill zone, cafe zone
- Drink and snack menu, contact section

## Conventions

- Keep text in Slovak, with diacritics.
- Save files as UTF-8 (no BOM issues; broken diacritics were seen when reading with the default Windows encoding).
- Prefer Tailwind utility classes over custom CSS.
- Keep the site static; do not add a framework or build tooling unless asked.
- The README is empty; update it if project docs are needed.
