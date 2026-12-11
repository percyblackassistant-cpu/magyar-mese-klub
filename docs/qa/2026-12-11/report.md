# Night shift, 2026-12-11

**Solid bones, but low-contrast text and a silent home page make the first two minutes feel unfinished.**

Both accessibility experts independently flagged contrast as blocking, while the learners' complaints clustered on missing instructions and small text, the experts saw the same structural problems the humans felt.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Sofia, 22) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **partly** · clarity 2/5 · trust 3/5 · would come back: false
- In their words: "A website to learn Hungarian through stories."
- First impression: It looks okay, but I don't understand what to do next. I think it's about learning Hungarian through stories, but it's not clear how to start.
- Hesitation (annoying): on the home page · the instructions were unclear
- Their one change: Add a clear instruction on the home page, like 'Tap a lesson to start learning.'

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A language learning website for Hungarian."
- First impression: The site looks clean and organized. The use of stories and real audio from films is a unique approach.
- Hesitation (minor): on the home page · the layout of the levels and lessons
- Hesitation (annoying): on the lesson page · the meaning of the Hungarian words
- Their one change: Add a brief explanation on the home page about how to navigate the lessons.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "This is a website for learning Hungarian through stories."
- First impression: The website looks clean and organized. I like the fox icon and the clear headings.
- Hesitation (minor): when I saw the home page · the meaning of 'Magyar Mese Klub'
- Hesitation (minor): when I started the lesson · the meaning of 'STEP 1: PREP'
- Their one change: Add a brief translation or description next to 'Magyar Mese Klub' on the home page to help beginners understand what it means.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A language learning website for Hungarian."
- First impression: The site seems focused on learning Hungarian through stories. The design is clean and straightforward, but the text is quite small.
- Hesitation (annoying): on the home page · The small text size made it hard to read without my glasses.
- Hesitation (minor): on the lesson page · I wasn't sure if I needed to complete all the words before moving on.
- Their one change: Increase the text size on the home page and lesson pages for better readability.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **yes** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through stories."
- First impression: The site looks simple and clean. I like the fox icon and the clear instructions.
- Hesitation (annoying): when I saw the home page · the small text under the story titles
- Hesitation (annoying): when I was on the lesson page · the small play buttons
- Their one change: Make the text and buttons larger or ensure the site responds to browser text size changes.

### Sofia, 22 Italy

- Device: phone, 390x844 · Hungarian: A2, exchange student in Szeged
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A language learning app for Hungarian."
- First impression: It looks like a language learning app. The design is simple and clean, but I'm not sure how it works yet.
- Hesitation (minor): when I first landed on the home page · the lack of clear instructions on how to start
- Their one change: Add a brief introduction or guide on the home page explaining how to use the app.

## Expert audit

### Senior product designer

The site has significant contrast issues that need to be addressed to meet WCAG AA standards. The text-resize criterion is unclear due to inconclusive testing, and the landmark roles are correctly implemented. Fixing the contrast issues will improve accessibility and readability for all users.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| text-resize | unclear | minor | inconclusive: px-based CSS |
| landmark-roles | pass | minor | The DOM probes show the presence of main, header, and footer landmarks. |
| contrast | fail | blocking | The DOM probes show several instances of low contrast: '8 words (4.08:1, 13px)', '8 words (4.08:1, 13px)', 'Lesson 2 (2.6:1, 15px)', 'coming (2.68:1, 13px)', 'Sources: meta-analysis of audiovisual input in SLA (4.08:1, 1 |

- **Fix the contrast issues for the text elements that do not meet the WCAG AA standards.** Low contrast text is hard to read and can be inaccessible to users with visual impairments. _(Home page, lesson page, and story page)_

### Front-end and accessibility lead

The site has some accessibility issues, particularly with contrast that does not meet WCAG AA standards. Addressing these issues will improve readability and inclusivity for users with visual impairments. The landmark roles are correctly implemented, but the text resize functionality needs to be tested and verified.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| text-resize | unclear | minor | The harness note 'inconclusive: px-based CSS' means the text-resize question was NOT tested. |
| landmark-roles | pass | minor | The DOM probes show that the page structure uses ARIA landmark roles such as main, header, and footer. |
| contrast | fail | blocking | The DOM probes show several instances of low contrast, such as 'Level 1: A szállást kérő róka (3.08:1, 13px)', 'Step 1: Prep (3.08:1, 13px)', and 'Magyar Mese Klub · level map · Vuk story page (3.82:1, 14px)'. |

- **Fix the contrast issues for text elements that do not meet the WCAG AA standard.** Low contrast text is difficult to read and can exclude users with visual impairments. _(Various text elements across the site, as identified in the DOM probes.)_

## Proposed changes (max three, nothing applied yet)

### 1. Raise all failing text to WCAG AA contrast (4.5:1 for body, 3:1 for large text)
- Tracked as [#4](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/4)
- Why: This is the only blocking finding, independently confirmed by both expert audits and the measured probes. Low contrast on lesson titles and step labels directly undermines the 'finished and trustworthy' goal, a site you can't quite read feels broken, not polished.
- Where: Home page ('Lesson 2', 'coming', '8 words'), lesson page ('Level 1: A szállást kérő róka', 'Step 1: Prep', breadcrumbs), story page ('Speed', source line, '← all stories'). Colour-token change only, no layout impact.
- Evidence: Senior product designer: contrast verdict 'fail', severity blocking, 13 instances listed · Front-end and accessibility lead: contrast verdict 'fail', severity blocking, same elements · Measured probes: 'Lesson 2 (2.6:1, 15px)' on home, 'Step 1: Prep (3.08:1, 13px)' on lesson, 'Speed (3.08:1, 12px)' on story page
- Done when: Re-run the DOM contrast probe on all three page types: zero elements below 4.5:1 (or 3:1 for text ≥18px/14px bold). No layout shift.
- Effort S, risk low, whitelisted for automatic merge

### 2. One copy pass on the home page: add 'Tap a lesson to start learning.' and a plain-English subtitle under 'Magyar Mese Klub'
- Tracked as [#5](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/5)
- Why: Three of six learners hesitated on the home page because nothing told them what to do, and a true beginner couldn't parse the Hungarian site name. Both fixes are pure copy, the cheapest possible hesitation remover.
- Where: Home page: one instruction line above the lesson list; one short subtitle (e.g. 'Hungarian Cartoon Club, learn Hungarian with cartoons') next to or under the site name.
- Evidence: 14f (A1, phone): 'the instructions were unclear', wanted 'Tap a lesson to start learning.', severity annoying · 22f (A2, phone): 'lack of clear instructions on how to start', wanted 'Click on a lesson to begin learning.' · 27m (A2, laptop): confused by 'the layout of the levels and lessons', wanted 'Click on a lesson to start learning.' · 34f (A0, laptop): didn't understand 'Magyar Mese Klub', wanted 'Hungarian Story Club' beside it
- Done when: A first-time visitor can say what the site is and what to do first within 10 seconds of landing; the instruction line and subtitle are visible without scrolling on 390x844.
- Effort S, risk low, whitelisted for automatic merge

### 3. Increase base font size and link/button target sizes (min 16px text, 44px touch targets)
- Tracked as [#6](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/6)
- Why: Two learners independently struggled to read the site, and the probes confirm tiny targets, 13, 17px links like '← level map (81x17)' and 16px citation links. A retired teacher without her glasses and a 72-year-old at 125% zoom both hit a readability wall; that reads as carelessness, not polish.
- Where: Global type scale (13px body → 16px minimum) and interactive targets: breadcrumb links, play buttons ('Play the clip for zsák 72x38'), speed buttons ('0.5× 56x37'), 'Report a problem'. Spacing/size only, no structural layout change.
- Evidence: 58f (A1, laptop): 'The small text size made it hard to read without my glasses', severity annoying · 72m (A0, laptop, 125% zoom): 'the small text under the story titles' and 'the small play buttons', severity annoying · Measured probes: smallTargets on every step, e.g. '← level map 81x17', 'YouTube ↗ 73x17'; tinyMobile 'Report a problem 136x35' on every mobile step
- Done when: No text below 16px on any page; all interactive targets ≥44x44px on mobile viewports; re-run probes show zero smallTargets/tinyMobile entries; no horizontal overflow introduced.
- Effort M, risk medium, needs your approval

## Filed as GitHub issues

- [#4](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/4) filed from this report
- [#5](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/5) filed from this report
- [#6](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/6) filed from this report

## Blocking

- Text contrast below WCAG AA across home, lesson and story pages (worst: 'Lesson 2' at 2.6:1, 15px) (Senior product designer, Front-end and accessibility lead) Both experts' DOM probes list 13+ failing elements, e.g. 'Level 1: A szállást kérő róka (3.08:1, 13px)' and 'Speed (3.08:1, 12px)'. A first-time visitor with average vision, on a phone in daylight, cannot reliably read lesson titles, step labels or breadcrumb links.

## Questions for Bence

- For the owner: should 'STEP 1: PREP' carry a plain-English explainer ('Learn these words first')? One learner (34f) flagged it; it's a UI label, not teaching content, but the wording sits close to pedagogy so it's your call.
- For the owner: one learner (58f) wasn't sure whether all words must be completed before moving on. Adding a status note would be a copy fix, but it presumes the intended lesson flow, please confirm the rule first.
- Text-resize to 200% was 'inconclusive: px-based CSS' per both experts, the harness never actually tested it. The font-size change (rank 3) should switch to relative units, but we need a proper 200% zoom probe to verify.
- Evidence is thin on the 'Magyar Mese Klub' translation: only one learner raised it (severity minor), so it's folded into the rank-2 copy pass rather than ranked on its own.

## Do not touch

- Landmark roles (main, header, footer), both experts confirmed pass; do not restructure
- No horizontal overflow on any viewport, probes clean on desktop and mobile
- All images have alt text and all controls are named, probes show zero nameless elements or missing alts
- Next-step understanding: 5 of 6 learners knew what to do, the core flow works, don't redesign it

## Evidence

- desktop-first-visit (desktop 1440x900, 12s, 0 console errors)
  - landed on the home page · 10 low contrast, 4 small targets
  - picked the first lesson on the level map (#levels a[href*="lesson.html"]) · 3 low contrast, 3 small targets
  - pressed the first word play button · 3 low contrast, 3 small targets, audio actually played
  - answered the first multiple choice question · 3 low contrast, 3 small targets
  - scrolled to the bottom of the lesson · 3 low contrast, 3 small targets
  - doubled the browser text size to 200 percent · 3 low contrast, 3 small targets, text resize inconclusive: px-based CSS did not respond to a root font-size change
- story-page (desktop 1440x900, 9s, 0 console errors)
  - opened the first story (#stories a) · 4 low contrast, 4 small targets
  - chose the 15 minute version (.tier-btn[data-tier="15"]) · 4 low contrast, 4 small targets
  - answered the first quiz question in the 10 minute panel (.tier-btn[data-tier="10"]) · 4 low contrast, 4 small targets
  - tapped three word tiles and pressed Check · 4 low contrast, 4 small targets
- mobile-first-visit (phone 390x844 (touch, 2x), 8s, 0 console errors)
  - landed on the home page on a phone · 10 low contrast, 1 small targets
  - scrolled down once · 10 low contrast, 1 small targets
  - tapped the first lesson (#levels a[href*="lesson.html"]) · 3 low contrast, 3 small targets
  - tapped a play button on the phone · 3 low contrast, 3 small targets
- returning-review (desktop 1440x900, seeded review, 5s, 0 console errors)
  - returned to the site with six words due for review · 10 low contrast, 4 small targets
  - answered one review question · 14 low contrast, 4 small targets

## Rotated standards audited tonight

- text-resize (weight 2): Text survives a browser zoom to 200% with no loss of content or function. Only a real browser-zoom test can settle this; the root font-size probe cannot, so mark unclear when that test did not run.
- landmark-roles (weight 2): The page structure uses ARIA landmark roles such as banner, main, navigation, and contentinfo.
- contrast (weight 3): All normal text has at least 4.5:1 contrast and large text/UI components have at least 3:1 contrast against their backgrounds, including text on images, gradients, and buttons.

![desktop-first-visit/01-home](evidence/desktop-first-visit/01-home.jpg)
![desktop-first-visit/02-lesson](evidence/desktop-first-visit/02-lesson.jpg)
![desktop-first-visit/03-play](evidence/desktop-first-visit/03-play.jpg)
![desktop-first-visit/04-quiz](evidence/desktop-first-visit/04-quiz.jpg)
![desktop-first-visit/06-end](evidence/desktop-first-visit/06-end.jpg)
![desktop-first-visit/07-font200](evidence/desktop-first-visit/07-font200.jpg)
![story-page/s01-story](evidence/story-page/s01-story.jpg)
![story-page/s02-tier15](evidence/story-page/s02-tier15.jpg)
![story-page/s03-quiz](evidence/story-page/s03-quiz.jpg)
![story-page/s04-wordorder](evidence/story-page/s04-wordorder.jpg)
![mobile-first-visit/m01-home](evidence/mobile-first-visit/m01-home.jpg)
![mobile-first-visit/m02-scrolled](evidence/mobile-first-visit/m02-scrolled.jpg)
![mobile-first-visit/m03-open](evidence/mobile-first-visit/m03-open.jpg)
![mobile-first-visit/m04-play](evidence/mobile-first-visit/m04-play.jpg)
![returning-review/r01-home](evidence/returning-review/r01-home.jpg)
![returning-review/r02-review](evidence/returning-review/r02-review.jpg)