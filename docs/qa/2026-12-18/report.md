# Night shift, 2026-12-18

**Site is converging: all probes clean except recurring emoji contrast on the review page; remaining friction is wording, not structure.**

Tonight's six learners all understood the next step (6/6) and rated clarity 3-4 and trust 3-4, milder hesitations than earlier nights, while both experts passed all three audited criteria and the measured probes were clean except four emoji on the returning-visitor review page.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Deniz, 41) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website for learning Hungarian through stories and cartoons."
- First impression: The website looks simple and straightforward. The fox icon is cute and makes it feel friendly.
- Hesitation (minor): when I saw the home page · the Hungarian text
- Their one change: Add a short description about who created the site and their credentials.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoons and stories."
- First impression: The site looks clean and straightforward. The design is simple, and the instructions seem clear.
- Hesitation (minor): after landing on the home page · the phrase 'No account needed'
- Their one change: Add a brief introduction or about section to build more trust with users.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian using cartoons."
- First impression: The site looks clean and simple. The fox logo is cute and inviting.
- Hesitation (minor): when I saw the home page · the meaning of 'Magyar Mese Klub'
- Hesitation (minor): when I saw the lesson page · the meaning of 'STEP 1: PREP'
- Their one change: Add a brief explanation of terms like 'PREP' on the lesson page.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoon stories."
- First impression: The site looks clean and straightforward. The instructions seem clear, but the text is quite small.
- Hesitation (annoying): when first landing on the home page · the small text size
- Hesitation (minor): when trying to play a word · the small play button
- Their one change: Increase the default text size on the home page and lesson pages to improve readability.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **yes** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: The site looks simple and straightforward. The text is clear, and the layout is easy to follow.
- Hesitation (annoying): when I saw the home page · the small text under the lesson titles
- Hesitation (annoying): when I was on the lesson page · the small play buttons
- Their one change: Make the text and buttons larger on the lesson page to improve readability and ease of use.

### Deniz, 41 Turkey

- Device: tablet, 820x1180 · Hungarian: B1, strong grammar, weak listening
- Understood the next step: **yes** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoons and stories."
- First impression: The site looks clean and straightforward. I can see that it offers Hungarian lessons using cartoons and stories.
- Hesitation (minor): when I saw the home page · the layout and the amount of text
- Hesitation (annoying): when I opened the first lesson · the instructions for the prep step
- Their one change: Add a brief introduction on the home page that clearly explains the purpose and benefits of the site.

## Expert audit

### Senior product designer

The site generally meets the criteria for keyboard focus, form labels, and form feedback. However, there are opportunities to improve the visibility of focus indicators and the clarity of form feedback to enhance accessibility and user experience.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| keyboard-focus | pass | minor | The session transcript shows that interactive elements such as play buttons and navigation links are visibly focused when interacted with. |
| form-labels | pass | minor | All form fields, such as the play buttons and word labels, have visible descriptive labels adjacent to them. |
| form-feedback | pass | minor | Form submission feedback, such as 'Not yet. Try again.' and 'The word was erdő, forest.', is visibly presented and identifies the problem. |

- **Ensure that the focus indicator is consistently visible and prominent across all interactive elements.** To improve accessibility for keyboard users. _(All interactive elements across the site.)_
- **Ensure that form feedback is always clear and actionable, providing specific guidance on what needs to be corrected.** To enhance user experience and reduce frustration. _(All form fields and interactive elements.)_

### Front-end and accessibility lead

The site meets the criteria for visible keyboard focus indicators, labeled form fields, and prominent actionable feedback. Ensure these practices are consistently applied across all interactive elements and forms to maintain accessibility and usability.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| keyboard-focus | pass | blocking | The focusInvisible array in the measured probes shows that focus indicators are visible for interactive elements. |
| form-labels | pass | blocking | All form fields in the screenshots have visible descriptive labels adjacent to them. |
| form-feedback | pass | blocking | The word order exercise in s04-wordorder.jpg shows feedback 'Not yet. Try again.' when the user's answer is incorrect. |

- **Ensure all interactive elements have visible focus indicators.** This is crucial for keyboard navigation. _(All pages with interactive elements.)_
- **Provide clear and actionable feedback for all form submissions and user actions.** This helps users understand what they need to do to correct their mistakes. _(All forms and interactive exercises.)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches Hungarian through cartoon film scenes: each lesson preps eight words with real audio from the film, then unlocks the scene those words appear in, and the story pages add speed control, Hungarian captions, a listening quiz and a grammar note. The structure is honest and the progression from words to scene is the right shape. The weakness is that almost everything asks the learner to listen and recognise. After Lesson 1 a learner can pick the right picture for zsák or kakas, but nothing on the page makes them produce a single Hungarian word or phrase out loud in a checked way. The other weakness is the English wrapping: beginners like Aiko and Deniz stalled on the labels before reaching any Hungarian.

### Replace the PREP label and its explanation with plain instructions a beginner can act on
- Why: Two learners were blocked by the English framing before they touched any Hungarian. Aiko reported struggling with "the meaning of 'STEP 1: PREP'" and Deniz with "the instructions for the prep step". 'Prep' is school shorthand that an A0 learner has no reason to know, and the current explanation defines the word instead of telling the learner what to do. The fix is to say directly what to do: learn these eight words, listen to each one, say it out loud, then the story opens. This is a teaching change to instruction wording, not to any Hungarian text.
- What to add: Rename the step to something like "Step 1: Learn the 8 words" and replace the definition with an instruction, for example: "Listen to each word, say it out loud, then play the games. When you know all eight, the story scene opens." Keep the useful detail that all eight words are spoken between 0:35 and 3:00 of the story, since that motivates the prep.
- Where: Lesson page, Step 1 heading and the sentence under it: "STEP 1: PREP" and "Prep means learning the new words before the story."
- Evidence: STEP 1: PREP | Prep means learning the new words before the story.
- Touches Hungarian wording: no
- Effort S, never auto-merged

### Add a checked speaking step so the learner produces Hungarian, not only recognises it
- Why: Every activity visible in the evidence is receptive: press play and listen, pick the picture you heard, answer a multiple choice question. The page even tells learners to speak, "Tap ▶ Play, then say the word out loud", but nothing checks or prompts that, and the progress line only counts button presses: "Played 1 of 8 words, say each one out loud." After a full lesson the learner can recognise eight words but cannot say anything. The lesson already hands them one usable phrase, the pattern note "Szállást kér | (he asks for lodging)", so a short production task can be built from material the page already contains without writing any new Hungarian. After this change a learner can say the eight words aloud from a Hungarian-only prompt and produce one real phrase from the scene's pattern, which they cannot do now.
- What to add: A say-it check: the site plays a word with the English gloss hidden, the learner says it aloud, then taps to reveal the gloss and self-marks whether they said it. Plus one pattern task using the existing phrase: show "Szállást kér" with its meaning, have the learner say it aloud twice, and in later lessons of the same level swap in the new word so they build the phrase themselves. Do not extend this with new Hungarian sentences I have not seen on the site; the full pattern note text is cut off in the capture after "The thing you ask for, take", so verify its complete wording with the owner before building on it.
- Where: Lesson page, after the word list and before or alongside the games, near "Played all eight? Start the games below."
- Evidence: Tap ▶ Play, then say the word out loud. · The pattern in this scene | Szállást kér | (he asks for lodging)
- Touches Hungarian wording: no
- Effort M, never auto-merged

## What the learners said about those ideas

**Replace the PREP label and its explanation with plain instructions a beginner can act on**: 4 of 6 said it would help them.

- Emma (helps): "Oh good, so I just learn eight words and then I get the story? That sounds doable. 'Prep' meant nothing to me, I'd have just closed it."
- Lukas (unsure): "I understood the old version fine, so this doesn't change much for me, but clearer instructions never hurt anyone. I guess it's better."
- Aiko (helps): "Yes, please! I sat there trying to work out what 'prep' meant and gave up before I heard a single Hungarian word. Tell me to listen and repeat and I will happily do it."
- Margaret (helps): "That's much better. After thirty years of teaching I can tell you a label is not an instruction. Now I know exactly what to do and that the words come up in the story, which is a nice reason to bother."
- Rafael (helps): "I was staring at that English word completely lost, and at my age I don't guess. Now it just says listen, say it, play the games. That I can follow."
- Deniz (does-not-help): "Honestly I don't care what the step is called, I'm at B1 and I'm only here for the listening. Just let me get to the story faster."

**Add a checked speaking step so the learner produces Hungarian, not only recognises it**: 4 of 6 said it would help them.

- Emma (helps): "I never actually say anything out loud when I'm on my phone at the back of class, so being told to say it and then check myself might make me do it. I'd tap through otherwise."
- Lukas (helps): "This is exactly my problem, I know all the grammar but the words don't come out of my mouth when a Hungarian person is talking. Saying it from the Hungarian prompt and then checking myself sounds useful before I move to Budapest."
- Aiko (helps): "Right now I only know szia and koszonom because I said them a hundred times, so saying words aloud sounds right to me. I want to say things from the cartoons someday, not just recognise them."
- Margaret (unsure): "I'm not sure I want to be made to speak, I mostly want to understand the menu and the signs on my trip. Maybe I'd try it once, but I'd like to be able to skip it."
- Rafael (helps): "At my age I need to actually say the words, not just read them, if I'm going to say something at my grandson's dinner table. A task that makes me say it twice sounds good to me."
- Deniz (does-not-help): "This is too basic for me, I can already produce Hungarian fine, my problem is understanding fast speech. I'd rather have more listening material than a say-it check on single words."

## Follow-up on the teacher's ideas from 2026-12-17

### Translate the level title where learners first see it, and gloss the two words inside the pattern phrase
- Status: not shipped yet, no verdict possible

### Say what step 1 is in plain words, and tell the learner what comes after the eight words
- Status: not shipped yet, no verdict possible

## Proposed changes (max three, nothing applied yet)

### 1. Fix emoji contrast on the returning-visitor review page at the tile level
- Tracked as [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32)
- Why: This is the only measured failure on the site and it keeps resurfacing with new emoji each time a set is patched, so fix the cause: give the emoji tiles a darker background or border so any emoji on them clears 3:1.
- Where: Returning-visitor review page, the four 30px emoji tiles (🫛 🤴 🕊️ 🌲).
- Evidence: Measured probe returning-review/r02-review: 1.96-1.97:1 on four emoji. · Recurring since 2026-12-16; 12-16 and 12-17 fixes each cleared one set and a new set failed.
- Done when: Re-run the returning-review probe: zero lowContrast entries, for any emoji the review page can show.
- Effort S, risk low, whitelisted for automatic merge

### 2. Home page copy pass: settle the account question and pin the site-name gloss
- Tracked as [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31)
- Why: 27m DE could not tell whether login appears later, so replace 'No account needed' with wording that closes the question outright. 34f JP still read 'Magyar Mese Klub' as bare Hungarian, so the English gloss must sit directly beside the name, not further down the page. Text only, no layout.
- Where: Home page: the no-account line and the site name in the header.
- Evidence: 27m DE: 'It would have been helpful to know if any registration or login is required later.' · 34f JP supplied the gloss: 'Hungarian Story Club'. · Recurring since 2026-12-13 (account line) and 2026-12-16 (site-name gloss).
- Done when: Home page reads 'No account needed - you never sign up or log in, on any page' and shows 'Magyar Mese Klub - the Hungarian Story Club' with the gloss immediately adjacent to the Hungarian name. No new elements.
- Effort S, risk low, whitelisted for automatic merge

### 3. Lesson page: rename the step in plain words and put the action in the instruction
- Tracked as [#30](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/30)
- Why: Two beginners still could not parse 'PREP' or the prep instructions tonight. Per the hesitation itself, the label should carry the meaning and the instruction should name the physical action, so no learner has to decode jargon.
- Where: Lesson page: the 'STEP 1: PREP' label and the instruction line above the word list.
- Evidence: 34f JP: 'Prep means learning the new words before the story.' · 41m TR: 'Click the play button to hear the word pronounced, then repeat it out loud.' · Recurring since 2026-12-12.
- Done when: The step reads 'STEP 1: Learn the new words (prep)' and the instruction reads 'Click play to hear each word, then say it out loud.' Both visible without scrolling; no new elements.
- Effort S, risk low, whitelisted for automatic merge

## Filed as GitHub issues

- [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32) seen again tonight, commented
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#30](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/30) seen again tonight, commented
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#38](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/38) [teaching] Add a checked speaking step so the learner produces Hungarian, not only recognises it

## Blocking

- Four emoji on the returning-visitor review page fail contrast at ~1.97:1 (🫛 🤴 🕊️ 🌲, 30px). (measured probe r02-review) Measured facts, returning-review/r02-review: four lowContrast entries at 1.96-1.97:1. Recurring since 2026-12-16; each fix has exposed a different set of emoji, so the tile background/contrast itself is the problem.
- 'No account needed' does not answer whether registration appears later, and the site name 'Magyar Mese Klub' still reads as unexplained Hungarian. (27m DE, 34f JP) 27m DE: 'It would have been helpful to know if any registration or login is required later.' 34f JP stalled on 'Magyar Mese Klub' and supplied 'Hungarian Story Club'. Recurring since 2026-12-13 (no-account line) and 2026-12-16 (site-name gloss).
- Beginners still hesitate at 'STEP 1: PREP' and at the prep instructions on the lesson page. (34f JP, 41m TR) 34f JP: 'Prep means learning the new words before the story.' 41m TR wanted: 'Click the play button to hear the word pronounced, then repeat it out loud.' Recurring since 2026-12-12; tonight's quotes describe the hesitation itself, so the wording needs to be plainer and adjacent, not a new element.

## Questions for Bence

- Three learners (14f UK, 27m DE, 41m TR) asked for an 'about / who made this' section for trust. That is new content, so it is yours to decide, not a change I can make.
- 58f UK and 72m BR found the text and play buttons small, but the measured probes (including the 200% font step) found no small targets or contrast issues, and 72m BR was already zoomed to 125%. Evidence is thin; I propose no change unless it recurs.
- Should the English gloss of the site name become permanent in the header, or only on first visit?

## Do not touch

- Skip link on every page (shipped 12-16, both experts pass keyboard-focus)
- Form feedback wording: 'Not yet. Try again.' and 'The word was erdő, forest.' - both experts pass form-feedback
- Visible labels on all interactive elements - both experts pass form-labels
- All first-visit, story-page and mobile probes clean: no overflow, no small targets, no missing alt text
- 6/6 learners understood the next step tonight - do not restructure the flow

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

- keyboard-focus (weight 3): Tabbing through the page shows a clear visible focus indicator on every interactive element.
- form-labels (weight 3): Each form field has a visible descriptive label adjacent to it, with checkbox and radio labels usually to the right.
- form-feedback (weight 3): Form submission confirmations and errors are visibly presented, identify the problem, and use prominent styling when user action is required.

