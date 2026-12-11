# AGENTS.md

## Stack

- Build plain HTML, CSS, and JS. No framework, no bundler, no build step.
- Serve with `python3 -m http.server 8765`; open `index.html` directly.
- Keep styles in `assets/css/site.css` and logic in `assets/js/app.js`. Version-stamp both with `?v=N` in HTML when you change them.

## Data

- Treat `assets/data/*.json` as the database, never as source of truth to hand-edit.
- Regenerate it with `python3 scripts/build.py` after changing `STORIES` in that script.
- Ship `stories.json` as the index and one `<id>.json` per story; keep ids in sync with `index.html`/`story.html` routing.

## Language

- Write every user-facing string in English, including labels, buttons, errors, and metadata.
- Use Hungarian only as the language being taught: words, example sentences, grammar terms.
- Never translate the interface into Hungarian and never mix untranslated UI copy.

## Audio

- Never add text-to-speech or synthesized voice.
- Cut every clip from the source film's own audio track via `scripts/build.py` (ffmpeg, `-ss`, 64 kbps mono).
- Keep clips short (about 3 seconds) and re-check that the target word is audible before shipping.

## Accessibility

- Label every control: `<label>` for inputs, `aria-label` for icon-only buttons, `alt` for images.
- Announce dynamic state with `aria-live` (quiz feedback, tile results).
- Keep keyboard focus working: visible focus, `tabindex` on interactive cards, Enter/Space activation, logical tab order.
- Preserve the existing `role="tablist"`/`role="tab"` semantics on session-length controls.

## README

- Attach a source URL to every factual claim, study, or statistic.
- Link primary sources (DOI or the actual PDF); do not cite memory or unsourced numbers.
- Keep the "Sources" section current with links used in the body.
