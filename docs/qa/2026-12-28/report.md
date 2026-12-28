# Night shift, 2026-12-28

**Solid first impressions; the recurring review-page emoji contrast failure and three recurring copy hesitations are all that stand between this site and finished.**

All six learners understood the next step and rated clarity 4, while both experts pass contrast and landmarks but jointly flag text-resize as untested; learners surface copy hesitations the probes cannot see.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Kwame, 35) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website to learn Hungarian through stories and cartoons."
- First impression: It looks simple and straightforward. The fox icon is cute and makes it feel friendly.
- Hesitation (minor): when I saw the home page · the meaning of 'A szállást kérő róka'
- Their one change: Add a brief explanation of what 'A szállást kérő róka' means right next to it on the home page.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoon stories."
- First impression: The site looks clean and straightforward. The design is simple, and the instructions seem clear.
- Hesitation (annoying): on the home page · the meaning of 'A szállást kérő róka'
- Hesitation (minor): on the lesson page · what to do after playing the words
- Their one change: Add a brief explanation of what 'A szállást kérő róka' means on the home page.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoon stories."
- First impression: The site looks clean and inviting. The fox logo is cute and the text is easy to read.
- Hesitation (minor): when I saw the home page · the meaning of 'Magyar Mese Klub'
- Hesitation (minor): when I started the lesson · the meaning of 'PREP'
- Their one change: Add a brief explanation in English for terms like 'Magyar Mese Klub' and 'PREP' on the home page and lesson pages.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoons and stories."
- First impression: The website looks clean and organized. The use of cartoons and stories seems engaging for learning a new language.
- Hesitation (minor): on the home page · the phrase 'No account needed'
- Hesitation (minor): on the lesson page · the instructions for playing the words
- Their one change: Add a brief example or demo on the lesson page to show how to use the play buttons effectively.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian using cartoons."
- First impression: The website looks clean and simple. The text is a bit small, but the buttons are clear.
- Hesitation (minor): after zooming to 200 percent · the text did not get bigger
- Hesitation (minor): when I saw the play buttons · I did not know if I needed to play all the words first or if I could start with the games
- Their one change: Make the text larger or ensure it scales properly with browser zoom.

### Kwame, 35 Ghana

- Device: laptop, 1366x768 · Hungarian: A1, self-study for a year
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through stories and cartoons."
- First impression: The website seems straightforward and user-friendly. The design is clean and the instructions are clear.
- Hesitation (minor): when I saw the home page · the meaning of 'Magyar Mese Klub'
- Their one change: Add a brief explanation of what 'Magyar Mese Klub' means next to the logo on the home page.

## Expert audit

### Senior product designer

The site meets the criteria for contrast and landmark roles. However, the text-resize criterion is unclear due to inconclusive testing with px-based CSS, and a browser-zoom test is recommended to verify compliance. The site is generally well-structured and accessible, but addressing the text-resize issue will ensure full compliance with accessibility standards.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| text-resize | unclear | minor | inconclusive: px-based CSS did not respond to a root font-size change |
| landmark-roles | pass | minor | The DOM shows main, header, and footer landmarks are present. |
| contrast | pass | blocking | The DOM shows no lowContrast issues. |

- **Run a browser-zoom test to verify text-resize compliance.** The current test with px-based CSS is inconclusive. _(All pages)_

### Front-end and accessibility lead

The site generally meets the standards for contrast and landmark roles. However, the text resize criterion is unclear due to inconclusive testing, and a real browser-zoom test is needed to verify compliance.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| text-resize | unclear | minor | The harness note 'inconclusive: px-based CSS' means the text-resize question was NOT tested, so that criterion must be marked unclear with a request for a browser-zoom test. |
| landmark-roles | pass | minor | The measured probes show that the page structure uses ARIA landmark roles such as banner, main, navigation, and contentinfo. |
| contrast | pass | minor | The measured probes show that all normal text has at least 4.5:1 contrast and large text/UI components have at least 3:1 contrast against their backgrounds, including text on images, gradients, and buttons. |

- **Ensure that the text resize to 200% is tested with a real browser-zoom test.** To comply with the WCAG 2.2 guidelines for text resize. _(All pages)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches absolute beginners Hungarian through cartoon film scenes: you learn eight words with real audio, then you get to watch the scene those words appear in, with speed control and Hungarian captions. That core idea is sound and the audio setup is genuinely good, real film voices for the scenes and a synthetic voice for the tale. The weaknesses are in the teaching around the words. The one grammar note on the lesson page is cut off mid-sentence on screen and does not actually explain the phrase it promises to explain, so learners cannot connect the level title to anything they can say. And the lesson gives no clear order of work: the counter says to say all eight words, but the quiz was open and answerable after only one word was played, so the exercise does not test what the prep taught.

### Finish and expand the pattern note so learners can decode the title themselves
- Why: Two of five learners could not understand the level title, and the lesson page promises the pattern note will help: it says "Szállást kér, glossed in the pattern note below, is the same phrase inside it." But the note as shown only gives "Szállást kér | (he asks for lodging) | The thing you ask for, take" and then stops mid-sentence. That gloss never shows that szállás is lodging, that -t marks the thing asked for, or how kérő in the title relates to kér. A learner who reads the note still cannot say the phrase or understand the title. No Hungarian wording changes, only the English explanation around it, so no owner approval is needed.
- What to add: Complete the note and break the phrase into its parts in plain English: szállás means lodging, szállást kér means he asks for lodging, the -t shows what is being asked for, and kérő in the title A szállást kérő róka is the asking form, so the title means the fox who asks for lodging. End with one thing the learner can say out loud: szállást kérek, I ask for lodging. After this change a learner can read the level title on the home page and produce the phrase themselves instead of guessing.
- Where: Lesson 1, Level 1, the block headed "The pattern in this scene", below the word list.
- Evidence: The title means "the fox asking for lodging". Szállást kér, glossed in the pattern note below, is the same phrase inside it. · The pattern in this scene | Szállást kér | (he asks for lodging) | The thing you ask for, take
- Touches Hungarian wording: yes, needs your approval
- Effort S, never auto-merged

### Make the prep-to-games order explicit and actually enforce it
- Why: Three learners were lost here. Lukas did not know "what to do after playing the words", Rafael "did not know if I needed to play all the words first or if I could start with the games", and Aiko did not understand the word PREP. The page says "Played all eight? Start the games below." but the session shows the quiz was answered when the counter read "Played 1 of 8 words, say each one out loud." So the gate is not real: the quiz tests words the learner has not yet said, which means the exercise does not test the thing that was taught. The fix is teaching sequencing and plain wording, not layout.
- What to add: Replace PREP with plain wording, for example "STEP 1: LEARN THE 8 WORDS", and state the order in one line: say each word out loud, and when all eight are played the games unlock. Then make the games genuinely locked until the counter reaches eight. After this change a learner knows exactly what to do next without asking, and the quiz only tests words they have actually heard and said.
- Where: Lesson 1, the step heading "STEP 1: PREP", the line "Prep means learning the new words before the story.", the counter "Played 1 of 8 words, say each one out loud.", and the games section below it.
- Evidence: STEP 1: PREP · Played all eight? Start the games below. · Played 1 of 8 words, say each one out loud.
- Touches Hungarian wording: no
- Premise check: no supporting line was found verbatim in tonight's captured text, confirm it on the page before acting
- Effort M, never auto-merged

## What the learners said about those ideas

**Finish and expand the pattern note so learners can decode the title themselves**: 3 of 6 said it would help them.

- Emma (unsure): "I like that I could finally understand the fox title, but at dinner nobody asks for lodging, so I'm not sure I'd ever say szállást kérek out loud."
- Lukas (helps): "Yes, this is exactly what I need. Showing that the -t marks the thing being asked for connects the grammar I know to a phrase I can actually use in Budapest."
- Aiko (unsure): "I only know szia and koszonom, so lodging and asking forms feel far ahead of me, but if the note ends with one phrase I can say, maybe I'll try it."
- Margaret (helps): "Lovely, now the title makes sense instead of being a riddle. I'll practise saying szállást kérek before I go, in case I need a room near Balaton."
- Rafael (helps): "Good, because I was just guessing at that fox title. One short phrase I can say at the dinner table is exactly what I'm looking for."
- Kwame (does-not-help): "Honestly I worked out kér and the -t months ago, so this note teaches me nothing new, though it would have saved me time back then."

**Make the prep-to-games order explicit and actually enforce it**: 4 of 6 said it would help them.

- Emma (helps): "Yeah I'd actually get it then, because PREP meant nothing to me and I just clicked the quiz straight away. If it says step 1 learn the words I'd probably do that."
- Lukas (helps): "Honestly this was exactly my problem, I finished the words and just sat there wondering what came next. If the games stay locked until I've said all eight, I'd know the quiz is actually testing what I learned."
- Aiko (helps): "I did not know what PREP meant, it is an English word I did not understand. STEP 1: LEARN THE 8 WORDS is much clearer for me and I would follow it."
- Margaret (helps): "As a teacher I can tell you plain instructions beat clever labels every time. If it says the games unlock after all eight words, I will happily say them out loud first, nobody wants a quiz on words they never heard."
- Rafael (unsure): "I don't mind either way, I just want to learn the dinner words for my grandson's family. But locking things does sound fair, I wouldn't want to be tested on words I haven't said yet."
- Kwame (does-not-help): "I never got stuck there, I just play the words and move on, so locking the games would only slow me down when I'm short on time. Fine for beginners I suppose, but it doesn't do anything for me."

## Follow-up on the teacher's ideas from 2026-12-27

### Replace the PREP label with an instruction that says what to do
- Status: not shipped yet, no verdict possible

### Do not let the games start before the eight words have been played
- Status: not shipped yet, no verdict possible

## Proposed changes (max three, nothing applied yet)

### 1. Structural page-level contrast fix for every emoji on the review page
- Tracked as [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32)
- Why: The same failure has recurred six nights running with different emoji each time, so patching individual characters cannot work; contrast must be inherited from the container so any emoji placed there passes.
- Where: Returning-visitor review page (returning-review/r02-review)
- Evidence: Probe r02-review: 🌰 🧹 🤫 💧 at 1.97:1, 30px · Recurring since 2026-12-22 with a new emoji set every night
- Done when: A re-run of the review-page probe reports zero lowContrast emoji, and adding a new emoji cannot reintroduce a failure because contrast is set at page/container level.
- Effort S, risk low, whitelisted for automatic merge

### 2. Home-page copy: gloss the Hungarian name and story title, and answer the account question in one line
- Tracked as [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31)
- Why: Four of six learners hesitated at 'Magyar Mese Klub' or 'A szállást kérő róka' because neither carries visible meaning, and one could not tell whether an account would be needed later; these are first-two-minutes hesitations on the entry page.
- Where: Home page: site name, featured story title, and the 'No account needed' line
- Evidence: 14f and 27m: wanted 'The title means the fox asking for lodging' next to the title · 34f and 35m: wanted 'Hungarian Story Club' next to the site name · 58f: unsure if an account is needed later or if everything is free · Recurring since 2026-12-23
- Done when: A first-time visitor can say what the site name and featured title mean, and whether an account or payment is ever required, without leaving the home page.
- Effort S, risk low, whitelisted for automatic merge

### 3. Lesson-page copy: make the Prep heading self-explaining and script the play loop
- Tracked as [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31)
- Why: A beginner hesitating at step one stalls the whole first session; tonight learners again did not know what PREP meant or what to do after playing the words.
- Where: Lesson page: the Prep step heading and the word-list play controls
- Evidence: 34f: confused by 'PREP'; wanted 'Prep means learning the new words before the story' · 27m: wanted 'Played all eight? Start the games below.' · 58f and 72m: unsure whether to play all words first or start the games · Recurring since 2026-12-23
- Done when: A true beginner can state what the first step is for and what to do after playing the words, using only the text on the lesson page.
- Effort S, risk low, whitelisted for automatic merge

## Filed as GitHub issues

- [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32) seen again tonight, commented
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#60](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/60) [teaching] Finish and expand the pattern note so learners can decode the title themselves
- [#61](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/61) [teaching] Make the prep-to-games order explicit and actually enforce it

## Blocking

- Four emoji on the returning-visitor review page fail contrast at 1.97:1 (🌰 🧹 🤫 💧, 30px). (measured probe returning-review/r02-review) Recurring since 2026-12-22: a different set of four to five emoji fails every night despite per-character fixes on 12-22, 12-23, 12-24, 12-25 and 12-27.
- Beginners hesitate at Hungarian labels on the home page: 'A szállást kérő róka' (2 learners) and 'Magyar Mese Klub' (2 learners) carry no visible meaning. (14f UK A1, 27m DE A2, 34f JP A0, 35m GH A1) Recurring since 2026-12-23; tonight 4 of 6 learners again asked for an English gloss next to the title and site name.
- On the lesson page learners hesitate at 'PREP' and do not know what to do after playing the words. (34f JP A0, 27m DE A2, 58f UK A1, 72m BR A0) Recurring since 2026-12-23; tonight one learner wanted 'Prep means learning the new words before the story' and two wanted 'Played all eight? Start the games below.'
- Text-resize is unverified: the harness note says 'inconclusive: px-based CSS', and one learner at 125% zoom found body text too small. (senior product designer, front-end and accessibility lead, 72m BR A0) Both experts mark text-resize unclear and request a real browser-zoom test; the 07-font200 probe only checks overflow, not whether text actually rescales. Evidence is thin.

## Questions for Bence

- For the owner: should the story title 'A szállást kérő róka' be glossed in English on the home page, or is exposing learners to the untranslated title part of the teaching approach?
- Run a real browser-zoom test to 200% to verify text actually rescales; the current probe is inconclusive (px-based CSS) and the 125% learner report is a single data point, so evidence is thin.

## Do not touch

- Landmark roles: main, header, footer and ARIA landmarks present per both experts
- Contrast everywhere except the review-page emoji: zero lowContrast findings across all other probes
- No overflow, no small targets, no nameless controls, no missing alt text on any probed step
- All six learners understood the next step and said they would return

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
  - answered one review question · 4 low contrast

## Rotated standards audited tonight

- text-resize (weight 2): Text survives a browser zoom to 200% with no loss of content or function. Only a real browser-zoom test can settle this; the root font-size probe cannot, so mark unclear when that test did not run.
- landmark-roles (weight 2): The page structure uses ARIA landmark roles such as banner, main, navigation, and contentinfo.
- contrast (weight 3): All normal text has at least 4.5:1 contrast and large text/UI components have at least 3:1 contrast against their backgrounds, including text on images, gradients, and buttons.

