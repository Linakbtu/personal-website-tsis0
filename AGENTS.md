# AGENTS.md — rules for anyone (or any agent) editing this project

## Scope

A static single-page portfolio: plain HTML5, CSS and vanilla JavaScript. No frameworks, no build step, no npm packages, no backend. The site is deployed as-is to InfinityFree shared hosting.

## Conventions

- **Every `data-i18n` element carries the Russian default as its static content** — so the page is readable with JavaScript disabled. `js/lang/kk.js`, `js/lang/ru.js`, `js/lang/en.js` remain the **source of truth for all languages**: on load and on every switch, JS replaces the static content from the language files. The three files must always contain identical key structures. List containers (`data-i18n-list`) and the project grid also ship their Russian items as static markup; JS re-renders them from the language data on switch.
- Translations are inserted with **`textContent` only — never `innerHTML`** (XSS rule, NFR-05).
- Default language is `ru`. First visit is always `ru`; there is no browser-language auto-detection. Language choice persists in `localStorage` key `portfolio.language`.
- Course names stay in English in every language file.
- Mobile-first CSS. One accent color: `#9F1239`. Breakpoint at 768px for the desktop nav.
- Scroll animations use `IntersectionObserver` and must stay disabled when `prefers-reduced-motion: reduce` is set.
- External links: `target="_blank"` with `rel="noopener noreferrer"`.
- New pages/sections must keep the single-`h1` rule and semantic landmarks (`header`, `nav`, `main`, `section`, `footer`).

## Must never

- Never add a contact form (FR-08 forbids it).
- Never add phone number, postal address, grades, transcripts, student ID or any personal documents to any file.
- Never add analytics, trackers, cookies or third-party scripts (NFR-04).
- Never put secrets, tokens or API keys in the code (NFR-05).
- Never use Marvel, anime or other copyrighted images or logos.
- Never add user-visible strings to `index.html` or JS logic that aren't in the language files, except the Russian default content of `data-i18n`/`data-i18n-list` elements and static project-card markup, which must always mirror `ru.js` exactly.
- Never remove the skip link, focus styles, or `aria` attributes added for accessibility (NFR-03).
- Never switch the site to `innerHTML`-based rendering or template literals injected as HTML.

## Acceptance criteria

- **AC-01** On load, the name, "KBTU" and "Information Systems" are visible without scrolling.
- **AC-02** Clicking a language button translates all text, menu, alt/aria attributes, `<title>` and `lang`, and the user stays in the same section.
- **AC-03** After reload, the site opens in the previously chosen language.
- **AC-04** On the live HTTPS site, choosing Kazakh renders all Kazakh letters and leaves no Russian/English strings.
- **AC-05** Each project card shows name, status, stack and role; project links open in a new tab.
- **AC-06** At 375 px, opening the menu and tapping an item closes the menu and scrolls to the section with no horizontal scroll.
- **AC-07** In Contact, email/LinkedIn/GitHub open the mail app or the profile; no phone or address appears anywhere.
- **AC-08** Keyboard-only navigation shows visible focus; menu, language switcher and skip link all work.
