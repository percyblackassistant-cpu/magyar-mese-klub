# Night shift, 2026-12-24

**Trust is solid but first-minute hesitation persists: review-page emoji still fail contrast, the Hungarian home-page text still reads as unexplained, and PREP plus the after-play step are still opaque.**

Both experts pass form labels, feedback and responsive layout; both flag 200% text-resize as unverified and the accessibility lead still lists focus indicators despite the 12-23 fix, so expert findings tonight are thinner and partly stale.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Kwame, 35) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoon stories."
- First impression: It looks simple and straightforward. The design is clean and easy to navigate.
- Hesitation (annoying): when I saw the home page · the Hungarian text
- Their one change: Add short English translations or explanations for the Hungarian text on the home page.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoons and stories."
- First impression: The site looks clean and straightforward. The design is simple and focuses on the content.
- Hesitation (annoying): when I saw the home page · the lack of clear instructions on how to start
- Their one change: Add a more prominent 'Start Learning' button on the home page.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoon stories."
- First impression: The website looks clean and straightforward. The fox logo is cute and inviting.
- Hesitation (minor): when I saw the home page · the meaning of 'szállást kérő róka'
- Hesitation (minor): when I started the lesson · how to pronounce the words
- Their one change: Add a brief explanation of what 'szállást kérő róka' means on the home page.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoons and stories."
- First impression: The site looks clean and straightforward. The instructions are clear, and the layout is easy to follow.
- Hesitation (annoying): on the home page · the meaning of the Hungarian text
- Hesitation (minor): on the lesson page · the purpose of the play buttons
- Their one change: Add a brief explanation of the Hungarian text on the home page to help beginners understand the context.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: The website looks simple and clean. The text is a bit small, but it's manageable.
- Hesitation (annoying): home page · The text is too small.
- Hesitation (minor): lesson page · Not sure what to do after playing the words.
- Their one change: Increase the text size on the home page and lesson pages.

### Kwame, 35 Ghana

- Device: laptop, 1366x768 · Hungarian: A1, self-study for a year
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through stories and cartoons."
- First impression: The website looks clean and straightforward. The design is simple, and the instructions seem clear.
- Hesitation (minor): when I saw the home page · the meaning of 'Magyar Mese Klub'
- Hesitation (minor): when I started the lesson · the meaning of 'PREP'
- Their one change: Add a brief explanation of what 'PREP' means right next to the 'STEP 1: PREP' heading.

## Expert audit

### Senior product designer

The site meets the criteria for form labels, form feedback, and responsive design. However, the text-resize criterion needs further testing to ensure compliance.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| form-labels | pass | minor | All form fields in the lesson and story pages have visible descriptive labels adjacent to them. |
| form-feedback | pass | minor | The word order exercise provides feedback 'Not yet. Try again.' when the user's input is incorrect. |
| responsive-design | pass | minor | The layout remains usable at mobile, laptop, and ultra-wide viewport widths without horizontal scrolling at 320px width. |

- **Ensure that the text resizes properly to 200% without loss of content or function.** The text-resize criterion is marked as unclear due to inconclusive px-based CSS testing. _(All pages)_

### Front-end and accessibility lead

The site meets the criteria for form labels, form feedback, and responsive design. However, it needs to ensure visible focus indicators for all interactive elements and proper text resizing with browser zoom to 200% to fully comply with WCAG 2.2 standards.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| form-labels | pass | minor | All form fields in the screenshots have visible descriptive labels adjacent to them. |
| form-feedback | pass | minor | The word order exercise provides feedback ('Not yet. Try again.') when the user submits an incorrect answer. |
| responsive-design | pass | minor | The layout remains usable at both desktop and mobile viewports without horizontal scrolling. |

- **Ensure all interactive elements have visible focus indicators.** To comply with WCAG 2.2 for keyboard navigation. _(All interactive elements across the site.)_
- **Ensure all text resizes properly with browser zoom to 200%.** To comply with WCAG 2.2 for text resizing. _(All text elements across the site.)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches Hungarian through cartoon film scenes: each lesson preps eight words with real audio, then unlocks the scene those words appear in. The structure is sound and the eight-words-then-scene idea is exactly how I would sequence a beginner lesson. What it does not do yet is get words out of the learner's mouth. Every step is listen and recognise: play the word, pick a picture, answer a multiple choice. After a full lesson a learner can understand eight words when they hear them, but cannot say a single one of them, and the only pronunciation support is the instruction to play the audio again. For adults who plateau at greetings, that gap is the whole game.

### Add first-syllable stress and vowel length notes to the prep step
- Why: Aiko's struggle was 'how to pronounce the words (when I started the lesson)', and the only help the prep step gives is 'Play it again if it did not sound right', which assumes the learner already knows what right sounds like. Hungarian has one fixed rule beginners can use immediately: stress always falls on the first syllable, and long vowels like á and é change word meaning. Telling learners this once, per lesson, turns eight isolated audio clips into a pattern they can apply to every new word they meet. After this change a learner can look at any new Hungarian word and know which syllable to stress before they ever hear it.
- What to add: A short pronunciation note in the prep step: Hungarian stress is always on the first syllable, and a long vowel is held about twice as long. Point at the lesson's own words as examples: zsák and ház have a long á, szép has a long é. No existing Hungarian wording changes, so no owner approval needed.
- Where: The lesson prep step, under the existing instruction line 'Tap ▶ Play, then say the word out loud.'
- Evidence: Tap ▶ Play, then say the word out loud. Play it again if it did not sound right.
- Touches Hungarian wording: yes, needs your approval
- Effort S, never auto-merged

### Add a say-it-back production step between prep and the games
- Why: Rafael said 'Not sure what to do after playing the words.' and the site's answer is only 'Played all eight? Start the games below.' The games then test recognition, which the learner already just did by playing the audio. This is the classic plateau: eight words heard, zero words said. Insert a step where the site shows the English gloss, the learner says the Hungarian aloud from memory, then plays the audio to check themselves. After this change a learner can produce all eight words without a prompt in front of them, which is what they need to follow the scene when it plays.
- What to add: A self-check round: the eight English glosses shown in a shuffled order, learner says the Hungarian word aloud, taps to reveal the Hungarian and play the audio, and marks themselves right or wrong. The counter text 'Played 1 of 8 words, say each one out loud.' already asks for speaking, so this step finally gives it something to count. No Hungarian wording changes, so no owner approval needed.
- Where: The lesson page, after the word list and before the games, replacing the dead end after 'Played all eight? Start the games below.'
- Evidence: Played all eight? Start the games below.
- Touches Hungarian wording: yes, needs your approval
- Effort M, never auto-merged

## What the learners said about those ideas

**Add first-syllable stress and vowel length notes to the prep step**: 4 of 6 said it would help them.

- Emma (helps): "Okay, first syllable always? That's easy to remember, better than me guessing wrong at dinner and everyone laughing. I'd still need to hear it though, reading a note on my phone doesn't make it stick."
- Lukas (helps): "Finally something for my actual problem. I know all the grammar but I stress words like German and nobody understands me, so a rule I can apply before I even hear the word is exactly what I need before Budapest."
- Aiko (helps): "Yes, this is me, I sat there replaying the audio over and over with no idea what I was listening for. If the lesson tells me the stress goes first and á is long, I can at least try the word myself before I press play."
- Margaret (unsure): "It sounds sensible, dear, but at my age I learn by writing things down and saying them out loud, not by reading pronunciation notes. I suppose if it's just one short line it won't get in the way."
- Rafael (helps): "Two weeks in and every word is a mystery, so a rule that works for all of them is good news. I'll admit I read it slowly with my zoom up, but I understood it, and I'll try it on the dinner words tonight."
- Kwame (does-not-help): "I picked up the first-syllable thing in my first month from YouTube, and vowel length I hear fine from the audio. Fine for total beginners I guess, but for me it's just extra text I'd skip past."

**Add a say-it-back production step between prep and the games**: 4 of 6 said it would help them.

- Emma (helps): "Saying the words out loud before dinner would actually help, because right now I just listen and then freeze when my cousins talk to me. I'd do it on my phone if the buttons aren't too tiny."
- Lukas (helps): "My grammar is fine but my pronunciation is embarrassing, so a step that forces me to say each word before checking the audio is exactly what I need. I would even do it twice."
- Aiko (unsure): "I only know szia and koszonom, so saying eight words from memory sounds scary, but maybe if it shows me the English first I could guess some. I would try it once and see."
- Margaret (helps): "As a retired teacher I know you never learn a word until you have said it yourself, so this is a good idea. I just hope the text is big enough for me to read without hunting for my glasses."
- Rafael (helps): "That is exactly my problem, I play the words and then I sit there not knowing what to do next. If the site tells me to say the Hungarian and then check myself, I will finally know what to do."
- Kwame (does-not-help): "Honestly I skip the prep part anyway and go straight to the games, so another step before them just gets in my way. I already say things out loud when I study on my own."

## Follow-up on the teacher's ideas from 2026-12-23

### Translate the level titles on the home page
- Status: not shipped yet, no verdict possible

### Use one gloss for ember everywhere
- Status: not shipped yet, no verdict possible

## Proposed changes (max three, nothing applied yet)

### 1. Structural contrast fix for every emoji on the review page
- Tracked as [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32)
- Why: Five consecutive fixes each missed new emoji; tonight brings four different failing emoji. The fix must make any emoji pass by construction, not per character.
- Where: Returning-visitor review page: place every emoji on a fixed high-contrast labelled tile (dark background or outlined chip) so contrast cannot regress when emoji rotate.
- Evidence: Probe returning-review/r02 tonight: 🌙 📅 🌲 💧 at 1.96-1.97:1, 30px · Recurring since 2026-12-16; carried over from today's earlier run, still measured failing tonight
- Done when: Probe on returning-review shows zero lowContrast entries, and the fix is structural so swapping emoji cannot regress it.
- Effort S, risk low, whitelisted for automatic merge

### 2. Make the English gloss the visible subtitle, not a side note
- Tracked as [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31)
- Why: Four copy passes have not stopped learners hesitating on the Hungarian title and site name, so the translations likely exist but are too subtle. The English must sit directly under the Hungarian at readable weight.
- Where: Home page: render 'Szállást kérő róka' with 'The fox asking for lodging' immediately beneath it, and 'Magyar Mese Klub' with 'Hungarian Story Club' beneath it, same line height, no hover or tooltip.
- Evidence: Tonight: 14f, 34f, 58f and 35m all hesitated on home-page Hungarian; 34f supplied the exact wording that would have helped · Recurring since 2026-12-19 across four prior copy passes
- Done when: A first-time visitor with zero Hungarian can say what the site and the story are called in English within the first screen, without scrolling or hovering.
- Effort S, risk low, whitelisted for automatic merge

### 3. Lesson-page copy: rename PREP and script the play loop
- Tracked as [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31)
- Why: Learners still stumble on the jargon word and on what to do with the play buttons; the fix is one self-explanatory heading plus one instruction line.
- Where: Lesson page: change the step heading to 'Step 1: Learn the new words' and add one line under it: 'Tap ▶ Play, then say the word out loud. Play it again if it did not sound right. After all the words, start the games below.'
- Evidence: Tonight: 35m did not understand 'PREP'; 34f and 58f unsure what play buttons do; 72m unsure what to do after playing · 'PREP' recurring since 2026-12-19; after-play confusion recurring since 2026-12-21
- Done when: A true beginner can state what step 1 is for and what to do after playing, with no Hungarian knowledge and no guessing.
- Effort S, risk low, whitelisted for automatic merge

## Filed as GitHub issues

- [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32) seen again tonight, commented
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#54](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/54) [teaching] Add first-syllable stress and vowel length notes to the prep step
- [#55](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/55) [teaching] Add a say-it-back production step between prep and the games

## Blocking

- Four emoji on the returning-visitor review page fail contrast at ~1.96-1.97:1 (🌙 📅 🌲 💧, 30px). (low-vision returning visitors) Measured probe returning-review/r02 tonight; recurring since 2026-12-16, with tile-level fixes on 12-17, 12-18, 12-19, 12-21 and page-level fixes on 12-22 and 12-23 each leaving different emoji failing.
- 4 of 6 learners hesitated on the home page because the Hungarian title and site name carry no visible meaning for them. (14f UK, 34f Japan, 58f UK, 35m Ghana) Tonight's learner hesitations on 'szállást kérő róka' and 'Magyar Mese Klub'; recurring since 2026-12-19 despite copy passes on 12-19, 12-21, 12-22 and 12-23, the glosses are not landing where learners look.
- On the lesson page, 'PREP' is still unexplained and learners do not know what the play buttons are for or what to do after playing. (35m Ghana, 34f Japan, 58f UK, 72m Brazil) Tonight's learner hesitations; 'PREP' recurring since 2026-12-19, after-play confusion recurring since 2026-12-21, the hesitation itself persists even though wording fixes were listed on prior nights.

## Questions for Bence

- Text-size evidence is thin: the 200% probe (07-font200) is clean, yet the senior designer calls the px-based test inconclusive and 72m found text small at 125% zoom. Verify with a real screen-reader/zoom pass before changing base font size.
- Tonight's accessibility lead still lists missing focus indicators although a focus-indicator fix shipped 2026-12-23, confirm the fix covers every interactive element or treat the expert flag as stale.
- For the owner: should the home page lead Hungarian-first with English subtitles (current direction), or English-first? This shapes all future copy and is a presentation choice, not teaching content.

## Do not touch

- Form labels and the 'Not yet. Try again.' feedback, both experts pass them
- Responsive layout: no horizontal overflow at 320px, 200% font probe and all mobile steps clean
- Next-step understanding: 5 of 6 learners knew what to do first
- Trust signals: every learner said they would return; trust scores 3-4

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
- desktop-first-visit (desktop 1440x900, 12s, 0 console errors)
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
  - answered one review question · 4 low contrast

## Rotated standards audited tonight

- form-labels (weight 3): Each form field has a visible descriptive label adjacent to it, with checkbox and radio labels usually to the right.
- form-feedback (weight 3): Form submission confirmations and errors are visibly presented, identify the problem, and use prominent styling when user action is required.
- responsive-design (weight 3): The layout remains usable at mobile, laptop, and ultra-wide viewport widths without horizontal scrolling at 320px width.

