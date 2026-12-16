# Night shift, 2026-12-16

**The home page still stalls first-timers after four nights of the same finding, ship the copy fixes, add the missing skip link, and stop there.**

Learners consistently understand the site and want to return (five of six at clarity 4, all would return), while both accessibility experts independently fail the site on one concrete item (no skip link) and flag text-resize as untested, a narrower, more technical set of problems than the learners' first-two-minutes hesitations.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Kwame, 35) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoons."
- First impression: It looks simple and easy to use. I like that it uses cartoons to teach.
- Hesitation (minor): when I saw the home page · the Hungarian text
- Their one change: Add a brief explanation on the home page about what to expect in the lessons.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: The design is clean and straightforward. The instructions are clear, and the layout is easy to navigate.
- Hesitation (annoying): on the home page · the lack of a clear starting point
- Their one change: Add a prominent 'Start Here' button on the home page to guide new users.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoon stories."
- First impression: The site looks clean and simple. I like that it uses cartoons to teach Hungarian.
- Hesitation (minor): when I saw the home page · the meaning of 'Magyar Mese Klub'
- Hesitation (annoying): when I started the lesson · what 'STEP 1: PREP' means
- Their one change: Add a brief explanation of what 'STEP 1: PREP' entails at the beginning of the lesson.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoon stories."
- First impression: The site looks clean and straightforward. The fox logo is cute and makes it feel friendly.
- Hesitation (annoying): on the home page · I wasn't sure if I needed to create an account.
- Hesitation (minor): on the lesson page · I wasn't sure how to proceed after hearing the words.
- Their one change: Add a brief introduction about the creators or the organization behind the site on the home page.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: The site looks clean and simple. The text is large enough to read, but I wish the buttons were bigger.
- Hesitation (annoying): on the home page · the small text under the level titles
- Hesitation (annoying): on the lesson page · the small play buttons
- Their one change: Make the play buttons bigger and more prominent on the lesson page.

### Kwame, 35 Ghana

- Device: laptop, 1366x768 · Hungarian: A1, self-study for a year
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoon stories."
- First impression: The site looks clean and straightforward. The use of cartoons and simple language makes it inviting.
- Hesitation (minor): when I saw the home page · the layout and the amount of text
- Hesitation (annoying): when I clicked on the first lesson · the structure of the lesson page
- Their one change: Add a brief introduction or guide on the home page to help new users understand the site's structure and navigation.

## Expert audit

### Senior product designer

The site meets the touch-targets criterion but fails the skip-link criterion. The text-resize criterion is unclear due to inconclusive testing. Adding a skip link and ensuring the site responds to browser zoom will improve accessibility.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| touch-targets | pass | minor | The play buttons and other interactive elements appear to be sufficiently large for touch targets. |
| skip-link | fail | annoying | The DOM probes show no skip link on any page. |
| text-resize | unclear | minor | The harness note indicates that the text-resize question was not tested. |

- **Add a skip link to the top of each page.** To allow keyboard and screen reader users to bypass the navigation and go straight to the main content. _(On every page of the site.)_
- **Ensure the site responds correctly to browser zoom to 200%.** To ensure accessibility for users who need to increase text size for better readability. _(On every page of the site.)_

### Front-end and accessibility lead

The site meets the touch-target size guidelines but fails to include a skip link, which is essential for accessibility. Additionally, the text-resize criterion is unclear due to the use of px-based CSS, which requires a browser-zoom test to settle. Addressing these issues will improve the site's accessibility and usability.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| touch-targets | pass | minor | The play buttons and other interactive elements appear to be larger than the BBC mobile touch-target size guideline of 44px. |
| skip-link | fail | annoying | The probe results indicate that there is no skip link present on the pages. |
| text-resize | unclear | minor | The harness note indicates that the text-resize question was not tested due to px-based CSS. |

- **Add a skip link to the pages.** This will help users navigate the site more efficiently, especially those using screen readers. _(All pages)_
- **Ensure the site can handle browser zoom to 200% without loss of content or function.** This is important for users who need to increase text size for better readability. _(All pages)_

## Follow-up on the teacher's ideas from 2026-12-15

### Translate the story title on the lesson page and tie it to the pattern note
- Status: not shipped yet, no verdict possible

### Make the word card instruction a speaking task, not a listening one
- Status: not shipped yet, no verdict possible

## Proposed changes (max three, nothing applied yet)

### 1. Home page copy pass: one reassurance line plus an English gloss of the site name
- Tracked as [#21](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/21)
- Why: Five of six learners hesitated in their first minute on the home page: unsure whether an account was needed, unsure where to start, and unable to parse 'Magyar Mese Klub' or the small text under level titles. This is the same blocking finding from 12-13 and 12-14; the copy evidently never shipped. One plain line removes all three hesitations without touching layout.
- Where: Home page, directly under the site title and above the level list.
- Evidence: 58f UK: 'I wasn't sure if I needed to create an account', exact words requested: 'No account needed. Click any lesson to start.' · 27m DE: 'lack of a clear starting point', requested 'Click here to start your first lesson.' · 34f JP: did not understand 'Magyar Mese Klub', requested the gloss 'Hungarian Story Club'. · Recurring since 2026-12-13 (blocking) and 2026-12-14 (four of six learners).
- Done when: A first-time visitor sees, without scrolling on a 390px phone: the English gloss 'Hungarian Story Club', and one line reading approximately 'No account needed, just tap any lesson to start.' No new elements, text only.
- Effort S, risk low, whitelisted for automatic merge

### 2. Lesson page copy pass: explain 'STEP 1: PREP' in one plain sentence and state the next step after the audio
- Tracked as [#21](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/21)
- Why: Three learners hit the lesson page unsure what the step meant or what to do after listening. The step-label subtitle proposed on 12-12 and the 'listen then play' line from 12-14 appear not to have shipped (dry runs). This is the second recurring blocking item.
- Where: Lesson page: one sentence under the 'STEP 1: PREP' label, and one line after the word-audio section.
- Evidence: 34f JP: 'what STEP 1: PREP means', requested: 'This step prepares you for the lesson by teaching you new words.' · 58f UK: 'I wasn't sure how to proceed after hearing the words', requested: 'Start the games'. · 35m GH: 'the structure of the lesson page' confused him; wanted a short guide. · Recurring since 2026-12-14 (two learners hit it independently then; three tonight).
- Done when: Under the step label there is one plain-language sentence (e.g. 'Prep teaches you the new words before the story'), and after the audio section one line (e.g. 'You've heard the words, now start the games'). Copy only; no layout change.
- Effort S, risk low, whitelisted for automatic merge

### 3. Add a skip link to every page
- Tracked as [#29](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/29)
- Why: Both experts independently failed the site on this criterion against the DOM probes. Keyboard and screen-reader users must tab through the full navigation on every page before reaching content. It is a small, standard, backend-free fix and directly serves the trust/polish objective.
- Where: Top of every page template; link becomes visible on keyboard focus and jumps to the main content landmark.
- Evidence: Senior product designer: 'The DOM probes show no skip link on any page', verdict fail. · Front-end and accessibility lead: 'probe results indicate that there is no skip link present', verdict fail.
- Done when: Pressing Tab on any page reveals a 'Skip to main content' link as the first focusable element; activating it moves focus to the main heading. Verified on home, lesson, story, and review pages.
- Effort S, risk low, whitelisted for automatic merge

## Filed as GitHub issues

- [#21](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/21) seen again tonight, commented
- [#21](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/21) seen again tonight, commented
- [#29](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/29) [qa] Add a skip link to every page

## Blocking

- Home page gives no start instruction and no no-account reassurance; five of six learners hesitated on it tonight (14f UK, 27m DE, 58f UK, 72m BR, 35m GH). Recurring since 2026-12-13. (14f UK, 27m DE, 58f UK, 72m BR, 35m GH) 58f UK: 'I wasn't sure if I needed to create an account'; 27m DE: 'lack of a clear starting point'; 72m BR could not read the small text under the level titles. Earlier nights (12-13, 12-14) listed this as blocking and the proposed copy fixes appear not to have shipped (all prior runs marked dry).
- No skip link on any page, both experts fail this against the DOM probes. New tonight. (Senior product designer, Front-end and accessibility lead) Both experts: 'DOM probes show no skip link on any page' / 'probe results indicate that there is no skip link present'. Keyboard and screen-reader users cannot bypass navigation.
- Three emoji on the returning-visitor review page fail contrast at 1.97:1 (👠 🌙 🐕 at 30px). () Measured probe returning-review/r02 lists all three at 1.97:1, well below WCAG AA. No learner flagged it, so severity is likely minor, but it is a measured AA failure.

## Questions for Bence

- Text-resize to 200% is untested: the harness note says the check was skipped because the CSS is px-based. The 07-font200 probe came back clean, but that may not exercise real rem-based resizing. This needs a proper test before deciding on a px-to-rem conversion (proposed back on 12-11, still unresolved).
- One learner (72m BR, browser at 125% zoom) reported small play buttons and small text, but the measured probes found no small targets and both experts passed touch targets. Evidence is thin and contradicted, likely a zoom-related rendering issue; re-probe at 125% before changing anything.
- For the owner: 34f JP wanted the site name 'Magyar Mese Klub' translated. I propose an English gloss alongside it, not a rename, confirm you are happy with the gloss wording, since the name itself is teaching/brand content I will not change.
- For the owner: 58f UK asked for an introduction to the creators behind the site. That is new content, so I am not proposing it, but a one-line 'who made this' note may help trust if you wish to supply the text.

## Do not touch

- Touch targets: both experts pass them against the 44px guideline and all measured probes show zero smallTargets, do not enlarge anything further.
- Contrast everywhere except the three review-page emoji: all desktop, mobile, and story-page probes show zero lowContrast findings after the 12-11 and 12-14 fixes.
- No horizontal overflow and no missing alt text on any probed page, including at 200% font in the 07-font200 step.
- The mobile layout: the 390x844 learner completed the flow with no layout complaints.
- All Hungarian teaching content, untouched, as instructed.

## Evidence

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
- desktop-first-visit (desktop 1440x900, 13s, 0 console errors)
  - landed on the home page
  - picked the first lesson on the level map (#levels a[href*="lesson.html"])
  - pressed the first word play button · audio actually played
  - answered the first multiple choice question
  - scrolled to the bottom of the lesson
  - doubled the browser text size to 200 percent · text resize inconclusive: px-based CSS did not respond to a root font-size change
- story-page (desktop 1440x900, 10s, 0 console errors)
  - opened the first story (#stories a)
  - chose the 15 minute version (.tier-btn[data-tier="15"])
  - answered the first quiz question in the 10 minute panel (.tier-btn[data-tier="10"])
  - tapped three word tiles and pressed Check
- mobile-first-visit (phone 390x844 (touch, 2x), 12s, 0 console errors)
  - landed on the home page on a phone
  - scrolled down once
  - tapped the first lesson (#levels a[href*="lesson.html"])
  - tapped a play button on the phone
- returning-review (desktop 1440x900, seeded review, 7s, 0 console errors)
  - returned to the site with six words due for review
  - answered one review question · 3 low contrast

## Rotated standards audited tonight

- touch-targets (weight 2): Interactive touch targets meet the BBC mobile touch-target size guideline (minimum 44px for mobile).
- skip-link (weight 2): Each page has hierarchical h1–h6 headings and a 'Skip to content' link.
- text-resize (weight 2): Text survives a browser zoom to 200% with no loss of content or function. Only a real browser-zoom test can settle this; the root font-size probe cannot, so mark unclear when that test did not run.

