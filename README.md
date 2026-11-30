# Lina Kaldanova — Personal Portfolio

A static, single-page portfolio website (HTML/CSS/vanilla JavaScript, no build step) built for a university Software Engineering assignment at KBTU.

## Purpose

A personal portfolio presenting education, courses, skills, hobbies, achievements, projects, plans and contact information in three languages (Kazakh, Russian, English).

## Structure

```
index.html          single page; every visible text node has a data-i18n key
css/styles.css      all styling; mobile-first, one accent color (#9F1239)
js/main.js          mobile menu, scroll fade-in animations, mailto assembly
js/i18n.js          language switching logic (textContent only)
js/projects.js      project card rendering from language data
js/lang/ru.js       Russian strings (default language)
js/lang/en.js       English strings
js/lang/kk.js       Kazakh strings
README.md           this file
AGENTS.md           scope, conventions and rules for future edits
```

## How to run

No build step and no dependencies. Either:

- open `index.html` directly in a browser (double-click), or
- serve the folder locally, e.g. `python3 -m http.server` and open `http://localhost:8000`.

## How to deploy to InfinityFree

1. Log in to the InfinityFree control panel and open the hosting account's file manager (or use FTP).
2. Upload **the contents of this folder** (not the folder itself) into `htdocs/`, keeping the structure: `index.html` at the top level, plus `css/`, `js/`, `js/lang/`.
3. Enable the free SSL certificate for the domain in the control panel (Settings → SSL) and make sure the site is opened via `https://`.
4. Note: the HTTPS requirement (NFR-05) is a hosting configuration matter; there is no HTTPS logic in the code. Verify the padlock after deployment.

## Languages

- Default language: Russian (`ru`). No browser-language auto-detection.
- The chosen language is saved in `localStorage` (key `portfolio.language`) and restored on reload. `localStorage` is used **only** for this; the site sets no cookies and uses no trackers.
- Switching updates all text, `aria-label`s, `<html lang>`, `<title>` and the meta description, and keeps the scroll position.
- **Every `data-i18n` element ships its Russian default as static HTML** (graceful failure: the page is readable with JavaScript off). The `js/lang/*.js` files remain the source of truth; JS replaces the static content on load and on switch. List containers (`data-i18n-list`) and the project cards also carry static Russian markup that JS re-renders.
- **Adding a new language = one new file + two one-line registrations:**
  1. create `js/lang/<code>.js` with the same keys as the existing files (copy `en.js` as a template);
  2. add `<script src="js/lang/<code>.js" defer></script>` in `index.html` before `js/i18n.js`;
  3. add a `<button class="lang-btn" data-lang="<code>" lang="<code>" aria-pressed="false">Label</button>` to the switcher in `index.html` (with the short-label spans used below 400px).

## Third-party assets and licenses

- Font: [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts, loaded over HTTPS (SIL Open Font License 1.1). Supports the Kazakh Cyrillic letters (ә ғ қ ң ө ұ ү һ і). If the font fails to load, the system font stack is used.
- Favicon: an inline SVG monogram generated for this site, no third-party rights.
- No photos, no logos, no copyrighted images (no Marvel/anime artwork) are used.
