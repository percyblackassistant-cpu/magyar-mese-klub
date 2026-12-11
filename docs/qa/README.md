# Night shift: automated QA of the live site

Every night at 00:05 a script loads the live site in a real browser, walks three scripted journeys, and then has six learner personas and two experts review what happened. It writes this folder: one dated report per night, with screenshots as evidence.

Nothing here changes the site. The first nights are report-only, deliberately.

## Who reviews

Six learners, fixed so night-to-night results are comparable, plus one wildcard that rotates through a pool:

- Emma, 14, UK, A1, on a phone
- Lukas, 27, Germany, A2, laptop
- Aiko, 34, Japan, true beginner, laptop
- Margaret, 58, UK, A1, laptop
- Rafael, 72, Brazil, true beginner, laptop at 125 percent zoom
- a rotating wildcard (Turkey, Italy, Ghana, Sweden in the current pool)

Two experts review the same evidence: a senior product designer and a front-end and accessibility lead. Both are held to the measured probes: a criterion can only be marked pass or fail if the probes or the screenshots show it, otherwise it must be "unclear".

## What the browser actually does

Four scripted journeys, run against the live public site, desktop and phone viewport:

1. Home page, then the first lesson from the level map, press a word play button, answer a quiz question, scroll to the end.
2. The first story page, switch to the 15 minute version, then the 10 minute panel, answer a quiz, place three word tiles and press Check.
3. The same first visit on a phone, with touch emulation.
4. A returning learner with six words seeded as due for review.

Each step records a screenshot, the visible text, and measured facts: contrast ratios below WCAG AA, tap targets under 44px, missing accessible names, images without alt, heading structure, landmarks, horizontal overflow, plus whether audio really played (the audio object's current time and duration) and whether the 200 percent text test actually changed anything.

## The standards rubric

`config/standards.md` holds 17 criteria distilled from five independent sources (W3C WAI design tips, MDN mobile accessibility checklist, Vercel web interface guidelines, Chrome modern web guidance, W3C WCAG2Mobile). Each night the experts audit three criteria, rotated by date, so the whole rubric gets covered over about a week without re-litigating everything nightly.

## What happens with the findings

The reviews go to a product manager pass whose brief is the owner's: polish and trust, easy understandability. It may propose at most three changes, each small, each with the evidence attached. Layout changes are capped at one a week. It is not allowed to touch Hungarian teaching content, only to raise it as a question.

The report is published here and summarised in Discord in the morning.

## Running it by hand

```
cd ~/.hermes/qa-nightshift
NODE_PATH=/home/bence/.npm-global/lib/node_modules node run.js --dry --publish
```

`--personas 2` shortens the run, `--date YYYY-MM-DD` overrides the folder name, and dropping `--publish` leaves the report local.

Scheduling and sleep handling live in the Hermes cron jobs `QA night shift` (00:05) and `QA night shift: restore sleep settings` (08:00).
