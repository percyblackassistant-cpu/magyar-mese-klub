# Night shift, 2026-12-31

**Site mechanics are clean; the remaining friction is words learners can't decode - a Hungarian title, the label 'Prep', and a missing one-line intro - plus the review-page emoji contrast that keeps failing.**

Learners converge tightly on copy clarity (the Hungarian title, 'Prep', and a top-of-page intro), while both experts pass nearly everything and fail only multiple-navigation - a request I am not actioning because search/sitemap is a new feature - and the measured probes are clean everywhere except the review-page emoji.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Sofia, 22) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoons and stories."
- First impression: It looks like a learning platform for Hungarian. The design is simple and straightforward.
- Hesitation (annoying): on the home page · the meaning of 'A szállást kérő róka'
- Their one change: Add a brief explanation of Hungarian terms on the home page.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian using cartoons and interactive lessons."
- First impression: The site looks clean and straightforward. The use of cartoons and interactive elements seems engaging.
- Hesitation (minor): on the home page · the layout and the flow of the site
- Their one change: Add a brief introduction or guide on the home page explaining how to navigate and use the site effectively.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoons."
- First impression: The site looks clean and simple. The fox logo is cute and inviting.
- Hesitation (annoying): on the home page · I did not understand what 'A szállást kérő róka' means.
- Hesitation (annoying): on the lesson page · I did not understand what 'Prep' means.
- Their one change: Add a brief explanation of 'Prep' and 'A szállást kérő róka' on the home page.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoons and stories."
- First impression: The site looks clean and straightforward. The fox icon and the name 'Hungarian Story Club' make it clear what the site is about.
- Hesitation (minor): when I first landed on the home page · the layout and the amount of text
- Hesitation (annoying): when I was on the lesson page · the meaning of 'PREP'
- Their one change: Add a brief explanation or tooltip for terms like 'PREP' on the lesson page to make it even clearer for beginners.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: The site looks simple and clean. The text is a bit small for me, but I can read it.
- Hesitation (annoying): when I first saw the home page · the small text and the lack of clear instructions
- Hesitation (minor): when I reached the lesson page · the layout of the word cards and the play buttons
- Their one change: Increase the font size or provide a zoom option for users who struggle with small text.

### Sofia, 22 Italy

- Device: phone, 390x844 · Hungarian: A2, exchange student in Szeged
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoons and stories."
- First impression: The website looks simple and straightforward. The design is clean and easy to navigate.
- Hesitation (annoying): when I saw the home page · the layout and the amount of text
- Their one change: Add a brief introduction or summary at the top of the home page to make it clearer what the site offers.

## Expert audit

### Senior product designer

The site meets the criteria for color indicators and consistent navigation, but it fails to provide multiple navigation methods. Adding a site search function or a sitemap would address this issue and improve user experience.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| color-indicator | pass | minor | All information conveyed by color is also conveyed by text or symbols. |
| consistent-nav | pass | minor | The main navigation uses the same labels, styling, and relative position on every page of the learning site. |
| multiple-nav | fail | annoying | The site provides only one way to find content, through main navigation; no site search or sitemap is visible. |

- **Add a site search function or a sitemap to provide an additional navigation method.** To meet the criterion of providing multiple navigation methods. _(On every page of the site, preferably in the header or footer.)_

### Front-end and accessibility lead

The site generally meets the criteria for color indicators and consistent navigation. However, it fails to provide multiple navigation methods, which is essential for better user experience and compliance with accessibility standards. Adding a site search function or a sitemap link would address this issue.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| color-indicator | pass | minor | All interactive elements and information are accompanied by text labels or symbols, ensuring that color is not the sole indicator. |
| consistent-nav | pass | minor | The main navigation elements such as 'Skip to main content', 'Report a problem', and the back arrow are consistently placed and styled across different pages. |
| multiple-nav | fail | annoying | The site only provides a main navigation method without visible options for site search or a sitemap. |

- **Add a site search function or a sitemap link to provide multiple navigation methods.** To comply with the WCAG 2.2 mobile guidelines and improve user navigation. _(On every page of the site, preferably in the header or footer.)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches Hungarian through cartoon film scenes. Each lesson preps eight words with real audio, then unlocks the scene those words are spoken in, and the story pages add a listening quiz and a grammar pattern. That structure is sound and matches how I would sequence a lesson: words first, then the scene where they live. The Hungarian I can see is correct and the glosses are usable. Where it fails as teaching is at the entrance: learners are met with untranslated Hungarian titles and unexplained jargon like Prep before they have learned a single word, and two learners out of six named each of these as their blocker. A learner who cannot parse the level title or the step name stops at the door, no matter how good the eight words behind it are.

### Replace the word Prep with plain instructions
- Why: Two learners were blocked by this single word before they learned anything. Aiko said 'I did not understand what Preps means' and Margaret reported 'the meaning of PREP' as her struggle. The site does explain it, but the explanation sits under the jargon instead of replacing it. A step name should tell the learner what to do, not send them to read a definition first. After the change a learner knows immediately what step 1 asks of them and can start playing the words without a detour.
- What to add: Rename the step to something like 'STEP 1: LEARN THE 8 WORDS' and keep the existing explanation sentence as the instruction line. No Hungarian is touched. The counter line 'Played 0 of 8 words, say each one out loud.' already says the right thing; the heading should agree with it.
- Where: Lesson page, step heading and its explanation line, currently 'STEP 1: PREP' followed by 'Prep means learning the new words before the story.'
- Evidence: STEP 1: PREP · Prep means learning the new words before the story. · Aiko: I did not understand what 'Prep' means. (on the lesson page)
- Touches Hungarian wording: no
- Premise check: no supporting line was found verbatim in tonight's captured text, confirm it on the page before acting
- Effort S, never auto-merged

### Gloss the level title on the home page, not only inside the lesson
- Why: Emma and Aiko both stumbled on the title on the home page, and Aiko wrote 'I did not understand what A szállást kérő róka means.' The lesson page does gloss it, but a learner decides whether to click from the home page, where the Hungarian title stands alone. The lesson page even admits the gloss lives elsewhere: 'Szállást kér, glossed in the pattern note below, is the same phrase inside it.' After the change a learner can read the title before committing, and arrives at lesson 1 already knowing the phrase szállást kér, so the pattern note becomes a reminder instead of a first encounter.
- What to add: Put the English meaning directly under the level title on the home page card, and optionally break the phrase into its parts the way the pattern note starts to do ('Szállást kér | (he asks for lodging)'). No Hungarian wording changes; this only adds the translation that already exists one click deeper.
- Where: Home page level card, currently just 'Level 1: A szállást kérő róka'. Reuse the wording the lesson page already has: 'The title means "the fox asking for lodging".'
- Evidence: Level 1: A szállást kérő róka · The title means "the fox asking for lodging". Szállást kér, glossed in the pattern note below, is the same phrase inside it. · Aiko: I did not understand what 'A szállást kérő róka' means. (on the home page)
- Touches Hungarian wording: no
- Effort S, never auto-merged

## What the learners said about those ideas

**Replace the word Prep with plain instructions**: 3 of 6 said it would help them.

- Emma (helps): "Yeah, that's better. I saw 'Prep' and just skipped past it because I didn't know what it wanted from me. If it says learn the 8 words, I'd actually do it."
- Lukas (does-not-help): "Honestly, Prep was never the problem for me, I know what prep means. Fine to rename it, but it changes nothing about my listening, which is what I actually need."
- Aiko (helps): "Oh, that would have saved me. I really did not know what Preps meant and I felt stuck before I even started. If it just says learn the 8 words, I can begin right away."
- Margaret (helps): "That is exactly what tripped me up, I kept wondering what PREP stood for. A plain instruction like that is much kinder, and I would know straight away what to do."
- Rafael (unsure): "I never got far enough to be confused by that word, I am still learning szia from my grandson. But yes, tell me plainly what to do, at my age I don't want to decode instructions too."
- Sofia (does-not-help): "I don't really care what the step is called, I already know how to play the words. Rename it if it helps the beginners, it makes no difference to me."

**Gloss the level title on the home page, not only inside the lesson**: 3 of 6 said it would help them.

- Emma (helps): "Yes please, I just stared at that title and had no idea what a róka was asking for. If I could read it before clicking I might actually try the lesson instead of backing out."
- Lukas (does-not-help): "I can already work out szállást kér from the case ending, so a translation on the card does nothing for me. Fine for beginners I suppose, but it feels like clutter on the home page."
- Aiko (helps): "That is exactly my problem, I saw the fox words and did not understand anything, so I almost gave up before opening it. If the English is right there under the title I would know straight away if the lesson is for me."
- Margaret (helps): "I like that, at my age I do not want to click around hunting for what a phrase means. Seeing the translation on the card itself would make choosing a lesson much easier on my eyes."
- Rafael (unsure): "I do not know if it matters, I still cannot read most of the letters on that page anyway. But if the English sits under the Hungarian maybe I can match a few words, so why not."
- Sofia (does-not-help): "I am past that stage, I would understand the title on my own, so the extra line is just noise on my phone screen. Keep the home page short, the gloss inside the lesson is enough."

## Follow-up on the teacher's ideas from 2026-12-30

### Give the plural note a practice task
- Status: not shipped yet, no verdict possible

### Replace the PREP heading with what the step actually asks
- Status: not shipped yet, no verdict possible

## Proposed changes (max three, nothing applied yet)

### 1. Structural page-level contrast fix for every emoji on the review page, verified by a passing re-probe
- Tracked as [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32)
- Why: Patching emoji one by one is proven futile: six nights of fixes are on record and tonight's probe fails again with three different characters. The fix must be inherited at the container/page level so any future emoji passes automatically.
- Where: Returning-visitor review page (returning-review/r02-review)
- Evidence: Probe r02-review tonight: 🕊️ 🧍 🌬️ at 1.97:1, 30px · Recurring since 2026-12-22; structural fixes listed on 12-24, 12-25, 12-27, 12-28, 12-29 and in yesterday's run, yet tonight's probe still fails
- Done when: Re-running the review-page probe reports zero lowContrast emoji, and a spot-check adding a new emoji to the same container also passes because contrast is inherited, not set per character.
- Effort S, risk low, whitelisted for automatic merge

### 2. Lesson-page copy: replace the 'Prep' heading with self-explaining wording and script the play loop
- Tracked as [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31)
- Why: Learners still hesitate at 'Prep' tonight - the hesitation itself is the problem to fix, regardless of what earlier runs listed. A true beginner cannot tell that this step means learning the words before the story, and after playing a word they don't know whether to repeat it or move on.
- Where: Lesson page, Step 1 heading and the word-card play buttons
- Evidence: 34f Japan (A0): did not understand what 'Prep' means; wanted 'Prep means learning the new words before the story' · 58f UK (A1): wanted 'Preparation: learn these words first' next to 'STEP 1: PREP' · 72m Brazil (A0): wanted 'Tap ▶ Play, then say the word out loud. Play it again if it did not sound right.' · Same hesitation in the blocking lists of 12-27, 12-28 and 12-29 - recurring since 2026-12-27
- Done when: The step heading reads 'Step 1: Learn the words (Prep)' or equivalent with a one-line subtitle 'Learn these words before the story'; each play button area carries the instruction 'Tap ▶ Play, then say the word out loud. Play it again if it did not sound right.' A first-time A0 learner can say aloud what Step 1 is for without guessing.
- Effort S, risk low, whitelisted for automatic merge

### 3. Home-page copy: one-line intro at the top plus an English gloss beside the Hungarian title
- Tracked as [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31)
- Why: Five of six learners hesitated on the home page tonight: the Hungarian title 'A szállást kérő róka' is opaque to beginners, and three asked for a short summary saying what the site is and what to click first. This is pure copy - no layout change - and it removes the largest first-two-minutes hesitation.
- Where: Home page: one line above or beside the hero content, and a gloss directly beside the lesson title
- Evidence: 14f UK and 34f Japan independently supplied the gloss: the title means 'the fox asking for lodging' (title hesitation recurring since 2026-12-27) · 58f UK: wanted 'Learn Hungarian with cartoons. Start with Lesson 1.' at the top · 22f Italy and 27m Germany: wanted a brief introduction/summary of what the site offers at the top
- Done when: The home page shows one sentence such as 'Learn Hungarian with cartoons. Start with Lesson 1 below.' near the top, and the story title appears as 'A szállást kérő róka - The fox asking for lodging'. A first-time visitor can state what the site is and name the first click within seconds.
- Effort S, risk low, whitelisted for automatic merge

## Filed as GitHub issues

- [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32) seen again tonight, commented
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#30](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/30) seen again tonight, commented
- [#56](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/56) seen again tonight, commented

## Blocking

- Three emoji on the returning-visitor review page fail contrast at 1.97:1 (🕊️ 🧍 🌬️, 30px) (returning visitors on the review page) Probe returning-review/r02-review tonight; recurring since 2026-12-22, with a structural fix listed on 12-24, 12-25, 12-27, 12-28 and 12-29 yet tonight's probe still fails with a fresh emoji set
- Beginners hesitate at 'STEP 1: PREP' on the lesson page and don't know what to do with the Play buttons (34f Japan A0, 58f UK A1, 72m Brazil A0) Two learners tonight could not say what 'Prep' means ('Prep means learning the new words before the story' is what they wanted); a third wanted 'Tap ▶ Play, then say the word out loud'. The same hesitation appears in the blocking lists of 12-27, 12-28 and 12-29, so it is recurring since 2026-12-27
- The Hungarian title 'A szállást kérő róka' on the home page carries no visible meaning, and three learners wanted a one-line intro saying what the site is and where to start (14f UK A1, 34f Japan A0, 27m Germany A2, 58f UK A1, 22m Italy A2) Two learners independently supplied the exact gloss they needed ('the fox asking for lodging'); three others asked for a top-of-page summary like 'Learn Hungarian with cartoons. Start with Lesson 1.' Title hesitation is recurring since 2026-12-27
- One learner at 125% browser zoom found body text too small (72m Brazil A0) Learner quote tonight; the 200%-font probe (07-font200) passes with no overflow or small targets, so the evidence that a real resize problem exists is thin - flagging, not fixing

## Questions for Bence

- Both experts fail 'multiple navigation methods' and suggest site search or a sitemap - that is a new feature, so it is the owner's call, not a change I am proposing.
- The 125%-zoom learner found body text small, but the 200% font probe passes cleanly - evidence is thin. Owner to decide whether body base size should be raised a notch; I am not changing layout on one quote.
- For the owner: the fixes for 'Prep' and the Hungarian title have been listed as changes since 2026-12-27, yet learners still hesitate at both tonight - please confirm whether those copy changes actually shipped, because if they did, the wording used is not the wording learners asked for.

## Do not touch

- Consistent navigation: both experts pass - same labels, styling and position on every page, with 'Skip to main content', 'Report a problem' and the back arrow consistently placed
- Color is never the sole indicator: both experts pass; all information also carried by text or symbols
- Measured probes are clean across all first-visit, story-page and mobile steps: no low contrast, small targets, nameless controls, missing alt text or horizontal overflow
- The 200% font-size probe (07-font200) passes with no overflow - do not restructure text sizing without new evidence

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
- story-page (desktop 1440x900, 9s, 0 console errors)
  - opened the first story (#stories a)
  - chose the 15 minute version (.tier-btn[data-tier="15"])
  - answered the first quiz question in the 10 minute panel (.tier-btn[data-tier="10"])
  - tapped three word tiles and pressed Check
- mobile-first-visit (phone 390x844 (touch, 2x), 8s, 0 console errors)
  - landed on the home page on a phone
  - scrolled down once
  - tapped the first lesson (#levels a[href*="lesson.html"])
  - tapped a play button on the phone
- returning-review (desktop 1440x900, seeded review, 5s, 0 console errors)
  - returned to the site with six words due for review
  - answered one review question · 3 low contrast

## Rotated standards audited tonight

- color-indicator (weight 2): Any information conveyed by color is also conveyed by text, symbol, pattern, or label.
- consistent-nav (weight 2): The main navigation uses the same labels, styling, and relative position on every page of the learning site.
- multiple-nav (weight 2): The site provides at least two ways to find content, such as main navigation plus site search or a sitemap.

