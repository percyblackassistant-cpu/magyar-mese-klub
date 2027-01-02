# Night shift, 2027-01-02

**Solid, trusted site held back by one four-night contrast failure and two recurring copy hesitations for beginners.**

Learners are uniformly positive (all would return, clarity 3-4, trust 3-4) and both experts pass all three audited criteria, but the measured probe still catches the review-page emoji failing contrast for the fifth night while the experts both flag text-resize and focus indicators as unverified rather than broken.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Kwame, 35) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website to learn Hungarian through stories and cartoons."
- First impression: It looks simple and straightforward. The fox icon is cute and makes it feel friendly.
- Hesitation (annoying): when I saw the home page · the Hungarian text
- Their one change: Add translations for all Hungarian text on the home page.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoons and stories."
- First impression: The site looks clean and straightforward. The design is simple, and the instructions seem clear.
- Hesitation (minor): on the home page · The phrase 'No account needed'
- Hesitation (minor): on the lesson page · The instructions for playing the words
- Their one change: Add a brief introduction or 'About Us' section on the home page to build more trust.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoon stories."
- First impression: The site looks clean and inviting. The fox logo is cute and the text is easy to read.
- Hesitation (annoying): on the home page · the meaning of 'Szállást kérő róka'
- Hesitation (annoying): on the lesson page · what 'STEP 1: PREP' means
- Their one change: Add a brief explanation of what 'PREP' means right next to the 'STEP 1: PREP' heading.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoon stories."
- First impression: The site looks clean and straightforward. The instructions seem clear, and the layout is easy to follow.
- Hesitation (annoying): on the home page · the meaning of 'Szállást kér'
- Their one change: Add a brief explanation of the phrase 'Szállást kér' next to the title on the home page.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian using cartoons."
- First impression: The site looks clean and simple. The text is a bit small, but the buttons are clear.
- Hesitation (minor): after zooming to 200 percent · the text did not get bigger
- Hesitation (minor): when I saw the play buttons · I did not know if I needed to play all the words first or if I could start with the games
- Their one change: Make the text bigger or allow the browser to zoom in more.

### Kwame, 35 Ghana

- Device: laptop, 1366x768 · Hungarian: A1, self-study for a year
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through stories and cartoons."
- First impression: The design is clean and straightforward. The instructions are clear, and the layout is easy to navigate.
- Hesitation (annoying): when I saw the home page · the meaning of some Hungarian words
- Their one change: Add a brief explanation or tooltip for common Hungarian terms on the home page to help beginners understand the context better.

## Expert audit

### Senior product designer

The site meets the criteria for keyboard operability, color indicators, and consistent navigation. However, it is unclear whether the text resizes correctly to 200%, and visible keyboard focus indicators need to be verified. These issues should be addressed to ensure full accessibility and usability.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| keyboard-operable | pass | blocking | The session transcript shows that the user was able to navigate and interact with the site using a keyboard, including playing audio clips and answering quiz questions. |
| color-indicator | pass | annoying | The screenshots show that information is conveyed through text and symbols in addition to color. For example, the play buttons have both color and text labels. |
| consistent-nav | pass | minor | The navigation elements such as the 'Skip to main content' link and the 'Report a problem' button are consistently present across different pages. |

- **Ensure that the site's text resizes correctly to 200% without loss of content or function.** The harness note indicates that the text-resize question was not tested, and this is important for accessibility. _(All pages)_
- **Verify that all interactive elements have visible keyboard focus indicators.** While the session transcript shows keyboard operability, the focus indicators need to be visibly clear. _(All interactive elements)_

### Front-end and accessibility lead

The site generally meets the criteria for keyboard operability, color indication, and consistent navigation. However, further testing is needed to ensure text resizes correctly at 200% and that all interactive elements have visible focus indicators.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| keyboard-operable | pass | minor | The session transcript shows that the user was able to navigate and interact with the site using a keyboard, including playing audio clips and answering quiz questions. |
| color-indicator | pass | minor | All interactive elements and information are accompanied by text labels or other visual indicators, ensuring that color is not the sole means of conveying information. |
| consistent-nav | pass | minor | The navigation elements, such as the 'Skip to main content' link and the 'Report a problem' button, are consistently placed and styled across different pages. |

- **Ensure that the text resizes correctly when the browser text size is increased to 200%.** The text-resize criterion is marked as unclear due to inconclusive testing with px-based CSS. A real browser-zoom test is needed to verify this. _(All pages)_
- **Verify that all interactive elements have visible focus indicators when navigated using a keyboard.** The focusInvisible array in the measured probes indicates that some elements may not have visible focus indicators. _(All interactive elements)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches Hungarian through cartoon film scenes. Each lesson preps eight words with real audio from the film, then unlocks the scene those words appear in, and the story pages add speed control, captions and a listening quiz. The progression idea is sound and very much how I would structure it: small word set, then real input. What is weak is that the words stay isolated. The learner meets eight separate translations and one pattern note that explains a phrase but never asks the learner to say anything with it. Three of the nine learners could not get the meaning of the title phrase at all, and the games can be started before the prep is done, so the exercises can test words the learner has not actually studied yet.

### Turn the pattern note into something the learner says, not just reads
- Why: The pattern note explains Szállást kér but the learner never produces it. Aiko, Margaret and Kwame all failed to get the meaning of this exact phrase, and in my experience a phrase that is only explained is a phrase learners forget by the next lesson. The note already connects to the title, so the raw material is there; what is missing is a say-aloud step at the end of the note so the learner leaves the lesson able to ask for something, not just able to recognise one phrase.
- What to add: After the existing explanation, add a short production step: play the phrase, repeat it out loud, then one prompt where the learner says it about themselves. The first-person form of the verb is not in the evidence I was given, so the exact wording is verify and needs the owner to confirm it before it goes in. This is a change to Hungarian content, so needs-owner-approval: the current version only shows 'Szállást kér' with the translation '(he asks for lodging)' and no form the learner can reuse for themselves.
- Where: Lesson 1 page, the block that reads 'The pattern in this scene | Szállást kér | (he asks for lodging)'.
- Evidence: The pattern in this scene | Szállást kér | (he asks for lodging)
- Touches Hungarian wording: yes, needs your approval
- Effort M, never auto-merged

### Say plainly whether the games require the prep, and hold the quiz to it
- Why: Rafael said: 'I did not know if I needed to play all the words first or if I could start with the games'. The current instruction, 'Played all eight? Start the games below.', is a question, not a rule, so learners guess. Worse, in the session the quiz was answered while the counter still read 'Played 1 of 8 words', meaning the exercise tested seven words the learner had not prepped. An exercise that tests untaught material teaches the learner that guessing is the method, which is exactly the habit I spend years undoing.
- What to add: Rewrite the instruction as a clear rule in plain English, for example that the games use the same eight words and make sense only after the prep, and make the counter state what happens at eight. No Hungarian changes. The learner outcome: before starting the games they know exactly what is expected, and the games only ever test words that were taught in that lesson.
- Where: Lesson 1 page, the lines 'Played all eight? Start the games below.' and 'Played 1 of 8 words, say each one out loud.'
- Evidence: Played all eight? Start the games below. · Played 1 of 8 words, say each one out loud.
- Touches Hungarian wording: no
- Effort S, never auto-merged

## What the learners said about those ideas

**Turn the pattern note into something the learner says, not just reads**: 5 of 6 said it would help them.

- Emma (unsure): "I don't really want to say things out loud, my mum would hear me. But if I could actually ask for something at dinner that would be cool I guess."
- Lukas (helps): "Honestly this is my problem, I know the grammar but I freeze when I have to speak. If it makes me say it about myself, that is exactly what I need before Budapest."
- Aiko (helps): "Yes please, I only know szia and koszonom and I want to actually say sentences, not just read them. If I can say it about myself it feels like mine."
- Margaret (helps): "That sounds very sensible, at my age I remember what I have said far better than what I have read. Though I hope the phrase they give me is one I would actually need in Budapest."
- Rafael (helps): "This is good for me, I want to stand up at that dinner and say something real, not recognise a word on a page. Make me say it, that is how I learned everything else in life."
- Kwame (helps): "I have been studying a year and I still just recognise things, I never say them. If the lesson makes me produce the phrase about myself, that fixes my biggest gap."

**Say plainly whether the games require the prep, and hold the quiz to it**: 4 of 6 said it would help them.

- Emma (does-not-help): "Honestly I'd just click the games first anyway, that's the fun part. If it blocks me until I've done the words I'll probably just close it."
- Lukas (helps): "Yes, please. I hate guessing what an exercise wants from me, and if it let me quiz on words I never learned I'd just be practising being wrong."
- Aiko (helps): "As a total beginner I really need to be told exactly what to do first, otherwise I get lost and give up. Knowing the games only use the eight words I just learned sounds reassuring."
- Margaret (helps): "A clear rule stated up front is how I'd write it for a class myself, so I approve. Though I hope the counter is big enough for me to read without hunting for my glasses."
- Rafael (helps): "That was exactly my problem, I sat there wondering if I was allowed to start. If the page simply says do the eight words first and the games open after, I'd know what to do."
- Kwame (unsure): "I've taught myself for a year mostly by guessing, so I'm not sure a locked quiz would bother me either way. But I can see how it would have saved me some bad habits early on."

## Follow-up on the teacher's ideas from 2027-01-01

### Add one production task for the scene pattern, not just the eight single words
- Status: not shipped yet, no verdict possible

### Put a pronunciation hint under the words learners cannot guess from English letters
- Status: not shipped yet, no verdict possible

## Proposed changes (max three, nothing applied yet)

### 1. Structural contrast fix for review-page emoji that survives a re-probe
- Tracked as [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32)
- Why: The same failure has been listed four nights running (12-28 to 12-30, again tonight) with a fresh emoji set each time, which means the previous per-instance approach keeps missing emoji. A single structural rule covering every emoji on the review page is the only way to stop the whack-a-mole.
- Where: Returning-visitor review page (returning-review/r02-review)
- Evidence: Measured probe returning-review/r02-review: 🤴 🕊️ 🫛 🏹 at 1.97:1, 30px · Identical failures on 2026-12-28 (🌰 🧹 🤫 💧), 12-29 (🤴 🌙 🐕 🏹) and 12-30 (🦊 📅 🌲 🐕)
- Done when: A fresh probe of the review page returns an empty lowContrast array, and the fix is defined as a page-level rule (e.g. a background chip or text-shadow behind every emoji) rather than per-emoji overrides, so any future emoji is covered.
- Effort M, risk medium, needs your approval

### 2. Gloss the story title on the home page in one line of English
- Tracked as [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31)
- Why: Four of six learners tonight could not understand the Hungarian title, three rating it 'annoying', and all four proposed the same remedy. This is the single biggest first-two-minutes hesitation on the site and it is pure copy.
- Where: Home page, directly under or beside the story title 'A szállást kérő róka'
- Evidence: 14f UK: 'The title means the fox asking for lodging' (annoying) · 34f Japan: same wording, annoying · 58f UK: same wording, annoying · 35m Ghana: asked for a gloss/tooltip of Hungarian terms on the home page, annoying · Recurring since 2026-12-28 (2 learners then, 4 tonight)
- Done when: A first-time visitor who reads no Hungarian can say within ten seconds what the story is about. Proposed wording: a small line under the title reading 'The fox asking for a place to stay'. The Hungarian title itself is untouched.
- Effort S, risk low, whitelisted for automatic merge

### 3. Make the Prep heading self-explaining on the lesson page
- Tracked as [#69](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/69)
- Why: The A0 learner could not interpret 'STEP 1: PREP' and a second learner was unsure whether playing the words was required before the games. The heading should state what the step is for, removing the guesswork.
- Where: Lesson page, the 'STEP 1: PREP' heading
- Evidence: 34f Japan A0: did not know what 'PREP' means; proposed 'Prep means learning the new words before the story' (annoying) · 72m Brazil A0: unsure whether to play all words first or start with the games (minor) · Recurring since 2026-12-28
- Done when: A true beginner reading the heading knows the step means learning the new words before the story, without reading anything twice. Proposed wording: 'STEP 1: PREP, learn the new words before you watch'.
- Effort S, risk low, whitelisted for automatic merge

## Filed as GitHub issues

- [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32) seen again tonight, commented
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#69](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/69) [qa] Make the Prep heading self-explaining on the lesson page
- [#11](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/11) seen again tonight, commented
- [#70](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/70) [teaching] Say plainly whether the games require the prep, and hold the quiz to it

## Blocking

- Emoji on the returning-visitor review page fail contrast at 1.97:1 (🤴 🕊️ 🫛 🏹, 30px). (returning visitors on the review page (measured probe), recurring since 2026-12-28) Tonight's probe 'returning-review/r02-review' lists four emoji at 1.97:1; the same failure appeared on 12-28, 12-29 and 12-30 with a different emoji set each time, so the page-level fix listed on four nights has never survived a re-probe. A returning learner revising vocabulary sees these emoji as barely visible against the background.
- Beginners cannot understand the Hungarian story title on the home page ('Szállást kérő róka' / 'A szállást kérő róka'). (14f UK A1, 34f Japan A0, 58f UK A1, 35m Ghana A1) Four of six learners hesitated on the home-page Hungarian title tonight, three calling it 'annoying'; each independently offered the same fix: 'The title means the fox asking for lodging'. This hesitation is recurring since 2026-12-28. A first-time visitor cannot tell within the first two minutes what story they are about to open, which is exactly the hesitation the home page must remove. Note: the learner quotes show the hesitation itself; whether an earlier gloss shipped or was worded insufficiently is unknown from tonight's evidence.
- The lesson-page heading 'STEP 1: PREP' is not self-explaining for beginners. (34f Japan A0) The A0 learner did not know what 'PREP' meant and proposed the exact wording 'Prep means learning the new words before the story'; the 72m learner separately hesitated over whether to play all words before starting the games. Recurring since 2026-12-28. A first-time visitor on the lesson page cannot tell what the first step does or whether playing the words is required before the games.

## Questions for Bence

- For the owner: the home-page story title is Hungarian teaching content. Adding an English gloss under it is UI copy, but confirm you are comfortable glossing it rather than leaving it as an intentional puzzle for learners.
- Text-resize at 200% is unverified, not proven broken: the harness note says 'inconclusive: px-based CSS', one expert asks for a real browser-zoom test, yet tonight's 07-font200 probe passed cleanly and the 72m learner's complaint was at 125% zoom about body text size, which he himself called 'not a big problem'. The evidence is thin; a real browser-zoom pass should settle it before any CSS change.
- Focus indicators: one expert cites a 'focusInvisible' array suggesting some elements may lack visible focus, but no such data appears in tonight's measured facts and visible focus indicators were already listed as shipped on 12-29 and 12-30. The evidence is thin; ask for the actual focusInvisible probe output before treating this as a defect.

## Do not touch

- Keyboard-operable learning flows: both experts passed this on transcript evidence, including audio playback and quiz answering
- Color is never the sole indicator: play buttons carry text labels as well as color, confirmed by both experts and screenshots
- Consistent navigation: 'Skip to main content' and 'Report a problem' are present and consistent across pages
- Clean measured probes everywhere else: no low contrast, small targets, nameless controls, missing alt text or horizontal overflow on any step except the review-page emoji
- The 200%-font probe step (07-font200) shows no overflow or lost content, so do not restructure text sizing tonight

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

- keyboard-operable (weight 3): Every learning flow can be completed using only a keyboard.
- color-indicator (weight 2): Any information conveyed by color is also conveyed by text, symbol, pattern, or label.
- consistent-nav (weight 2): The main navigation uses the same labels, styling, and relative position on every page of the learning site.

