# Project memory

## Product intent & audience

- Personal portfolio website (bilingual/multilingual candidate showcase: skills, courses, achievements, projects).
- Languages: Kazakh (kk), Russian (ru, fallback default), English (en).
- Deployment target: InfinityFree (static site, HTTPS enforced via .htaccess).
- Requirements spec lives in `AGENTS.md`: FR-01..FR-12, NFR-01..NFR-08, AC-01..AC-08.

## Brand personality & voice

- Privacy-conscious, no trackers, no third-party builders referenced in production.
- Formal but accessible tone; Russian used as the no-JS fallback language for all `data-i18n` elements.

## Visual design & UX direction

- Static HTML/CSS/vanilla JS stack (not using the template's JSX/React/Tailwind path); no npm/build step.
- Inter font; responsive down to 320px (NFR-01).
- Language switcher (three buttons) + burger menu in header; header row is tight at 320px.
- Mobile menu closes on Escape and outside click; focus management present but has edge-case bugs.
- `prefers-reduced-motion` respected at load time.
- 404 page styled with shared CSS.
- All rendering uses `textContent`; external links carry `rel="noopener noreferrer"`.

## Decisions, constraints & rationale

- i18n architecture: `data-i18n` elements carry Russian text as static HTML fallback; `js/lang/{kk,ru,en}.js` dictionaries are source of truth; `js/i18n.js` applies translations; `js/main.js` renders lists (courses, skills, achievements, projects) and mailto.
- Project content (name, status, stack, link) is currently duplicated across all three lang files — known drift risk vs NFR-07; preferred direction is a single `js/projects-data.js`.
- Email obfuscation via JS-assembled mailto is acknowledged as not truly effective; plaintext exists in HTML and lang files.
- `.htaccess` handles HTTPS redirect on InfinityFree proxy; HSTS header not yet set.
- Removed npm scaffold earlier; `package-lock.json` is a leftover.

## Open questions & assumptions

- NFR-06, Lighthouse/WAVE, and HTTPS-runtime halves of NFR-05/NFR-08 are deferred to post-deploy testing on the live site.
- 320px header overflow (F-07) needs real-device testing; may require shortened mobile lang labels or flex-wrap.
- Kazakh loanwords "Стек" and "портфолио" may warrant native-speaker review for preferred alternatives.
- Whether to keep or properly implement email obfuscation is undecided.
- AGENTS.md "no hardcoded strings" rule is stale relative to the intentional Russian fallback convention and needs rewriting.