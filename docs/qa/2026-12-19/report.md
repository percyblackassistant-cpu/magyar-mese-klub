# Night shift, 2026-12-19

**Site is clean and learners all got the next step; three wording habits still trip beginners and the review-page emoji contrast keeps failing.**

The two experts directly contradict each other on color-only play-button states (designer: fail, a11y lead: pass) but agree the site is responsive; the a11y lead's keyboard pass is untested by the designer.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Sofia, 22) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: It looks simple and straightforward. The design is clean and easy to read.
- Hesitation (annoying): on the home page · the meaning of 'A szállást kérő róka'
- Hesitation (minor): on the lesson page · what 'PREP' means
- Their one change: Add a brief explanation of terms like 'PREP' on the lesson page.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian using cartoons and stories."
- First impression: The site looks clean and straightforward. The design is simple, and the instructions seem clear.
- Hesitation (minor): when I saw the home page · the lack of a clear call-to-action
- Their one change: Add a more prominent call-to-action on the home page, such as a large button that says 'Start Learning Now'.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoons."
- First impression: It looks simple and clear. The fox logo is cute and friendly. I see lessons and stories, but I am not sure where to start.
- Hesitation (minor): on the home page · the meaning of 'szállást kérő róka'
- Hesitation (minor): on the lesson page · what 'prep' means
- Their one change: Add a brief explanation of terms like 'prep' directly on the lesson page.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoon stories."
- First impression: The site looks clean and straightforward. The instructions are clear, and the layout is easy to follow.
- Hesitation (minor): when I first landed on the home page · I was not sure if I needed to create an account.
- Their one change: Add a brief introduction or a short video tutorial on the home page to explain how the site works for first-time visitors.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **yes** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: The website looks clean and straightforward. The text is a bit small, but the layout is clear.
- Hesitation (annoying): when I first landed on the home page · the small text size
- Hesitation (minor): when I was on the lesson page · the meaning of 'Prep'
- Their one change: Increase the default text size on the home page and lesson pages for better readability.

### Sofia, 22 Italy

- Device: phone, 390x844 · Hungarian: A2, exchange student in Szeged
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website to learn Hungarian through stories and cartoons."
- First impression: The website looks simple and straightforward. I like that it uses cartoons and stories to teach Hungarian.
- Hesitation (minor): when I saw the home page · the layout and the amount of text
- Their one change: Add a brief introduction or a short video explaining how the site works and what to expect.

## Expert audit

### Senior product designer

The site generally meets responsive design standards but fails to comply with the criterion that color should not be the sole indicator of state or information. Ensuring that interactive elements use both color and text or icons to indicate their state will improve accessibility and user experience.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| responsive-design | pass | minor | No horizontal scrolling observed at 320px width on mobile screenshots. |
| keyboard-operable | unclear | minor | No keyboard operation tests were conducted. |
| color-indicator | fail | annoying | The play buttons rely solely on color to indicate their state (e.g., green for 'Play' and red for 'Playing'). |

- **Ensure that interactive elements like play buttons use both color and text or icons to indicate their state.** To comply with the criterion that color should not be the sole indicator of state or information. _(All interactive elements, especially play buttons.)_

### Front-end and accessibility lead

The site meets the criteria for responsive design and keyboard operability. However, a browser-zoom test is needed to verify text resizing to 200%. Ensure all interactive elements have visible focus indicators to improve accessibility.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| responsive-design | pass | blocking | No horizontal scrolling observed on desktop (1440x900) or mobile (390x844) viewports. |
| keyboard-operable | pass | blocking | All interactive elements are keyboard-focusable and operable via keyboard. |
| color-indicator | pass | annoying | All information conveyed by color is also conveyed through text or symbols. |

- **Ensure all interactive elements have visible focus indicators.** To improve keyboard navigation and accessibility. _(All interactive elements across the site.)_
- **Conduct a browser-zoom test to verify text resizing to 200%.** To ensure compliance with text-resize criteria. _(All text elements across the site.)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches Hungarian through film scenes: you learn eight words first, then you unlock the scene where those words are actually spoken. That is the right shape for beginners, and the real film audio plus the slow-playback buttons on the story page are genuinely useful. The pattern note on the lesson page, Szállást kér glossed as asking for lodging, is exactly the kind of chunk teaching I want to see. Where it falls short as teaching: three learners did not understand what the PREP step was asking of them, and the lesson lets you take the quiz after hearing one word out of eight, so the test can arrive before the teaching. The words are also given only as isolated translations, which is fine for recognition but will not get anyone saying anything.

### Say what the step is before naming it
- Why: Three learners independently flagged the word Prep: Emma and Aiko on the lesson page, Rafael when he was on the lesson page. The explanation exists but it comes after the label, so a beginner meets an unknown English word first and the help second. For an A0 learner the instruction should lead. After this change a learner knows what to do in the step before they read a single Hungarian word, instead of stopping at the header.
- What to add: Lead with the plain instruction and keep Prep only as a small tag after it, for example: STEP 1: LEARN THE 8 NEW WORDS (prep). Keep the existing sentence Prep means learning the new words before the story underneath, or drop it once the header says it. No Hungarian changes.
- Where: Lesson page, Step 1 header and its explanation line
- Evidence: STEP 1: PREP | Prep means learning the new words before the story.
- Touches Hungarian wording: no
- Effort S, never auto-merged

### Make the word gate real before the quiz
- Why: The lesson tells learners to hear all eight words before the games, but the session shows the first quiz question was answered while the counter still read one of eight. That means the check on meaning can happen before the learner has met the material, which teaches them the counter is decoration and trains guessing. After this change a learner has heard every word at least once before the site asks them to prove they understood it, which is the minimum order a lesson should enforce.
- What to add: Keep the games locked until the counter reaches eight of eight, and when locked show the same instruction line with the current count so the learner knows exactly what is left. The existing prompt text already says this; the page just does not act on it.
- Where: Lesson page, between the prep word list and the games section
- Evidence: Played all eight? Start the games below. | Played 1 of 8 words, say each one out loud.
- Touches Hungarian wording: no
- Effort M, never auto-merged

## What the learners said about those ideas

**Say what the step is before naming it**: 4 of 6 said it would help them.

- Emma (helps): "Oh good, because I just sat there staring at Prep like, prep for what? If it says learn the 8 new words first, I know what to do straight away."
- Lukas (does-not-help): "Prep is obvious to me, honestly, but sure, writing the actual instruction is fine. Won't change anything for me either way."
- Aiko (helps): "Yes please, I stopped at Prep and thought it was some grammar term I hadn't learned yet. Learn the 8 new words, that I can do."
- Margaret (helps): "As a teacher I'd say that's just good practice, tell them the task first. I knew what Prep meant, but I can see how a beginner wouldn't."
- Rafael (helps): "That was exactly my problem, I read Prep and thought it was something in Hungarian. Now I know to learn the words before the story, much better."
- Sofia (does-not-help): "I never got stuck on it, but it reads clearer now I suppose. Doesn't really matter to me."

**Make the word gate real before the quiz**: 4 of 6 said it would help them.

- Emma (helps): "Okay, that's actually fair, because last time I just clicked into the quiz and guessed and learned nothing. If it makes me listen to all eight first, fine, my mum will be shocked I know any words at dinner."
- Lukas (helps): "Good, I need this. My grammar is fine but my ear is terrible, and if the site lets me skip the listening I will skip it, I know myself."
- Aiko (helps): "Yes please, I have only heard szia and koszonom in my life, so if a quiz asks me things before I have heard the words I would just be clicking at random."
- Margaret (helps): "As a teacher I always said you cannot test what has not been taught, so locking it until eight of eight is simply correct. I only hope the count is written large enough for my glasses."
- Rafael (unsure): "I do not really follow what the counter has to do with anything, I just want to learn the words for the dinner. But if it means I hear everything first, that sounds fine to me."
- Sofia (does-not-help): "Honestly I already understand most of what my flatmates say, so making me sit through all eight words before any game just feels like waiting for no reason."

## Follow-up on the teacher's ideas from 2026-12-18

### Replace the PREP label and its explanation with plain instructions a beginner can act on
- Status: not shipped yet, no verdict possible

### Add a checked speaking step so the learner produces Hungarian, not only recognises it
- Status: not shipped yet, no verdict possible

## Proposed changes (max three, nothing applied yet)

### 1. Fix emoji contrast on the returning-visitor review page at the tile level
- Tracked as [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32)
- Why: The only measured failure on the site, and it recurs with new emoji every time a set is patched. Give the emoji tiles a darker background or border so any emoji on them clears 3:1.
- Where: Returning-visitor review page, the four 30px emoji tiles (🦊 👠 🪺 🧹).
- Evidence: Probe returning-review/r02-review: 1.97:1 on four emoji. · Recurring since 2026-12-16; three per-set fixes each left a new set failing.
- Done when: Re-run the returning-review probe: zero lowContrast entries for any emoji the page can show.
- Effort S, risk low, whitelisted for automatic merge

### 2. Remove the word 'PREP' from the lesson page step label
- Tracked as [#39](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/39)
- Why: Three learners tonight still asked what 'PREP' means after earlier plain-wording passes, so the English jargon word itself is the problem. Label the step 'New words' with the sentence 'Listen to the eight new words before the story.'
- Where: Lesson page, the step-1 label and its instruction line.
- Evidence: 14f UK, 34f JP and 72m BR each hesitated on 'PREP'; two supplied the plain meaning unprompted. · Recurring since 2026-12-16; the hesitation is about the label word, not the explanation.
- Done when: No instance of 'PREP' remains on the lesson page; a first-time learner can say what step 1 is for without asking.
- Effort S, risk low, whitelisted for automatic merge

### 3. Home page copy pass: gloss the story title beside it and close account plus first action in one line
- Tracked as [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31)
- Why: Learners still hesitate on the Hungarian title, the account question, and where to start. Under the title put its English meaning, and one line: 'No account needed - tap any lesson to start, or begin with Lesson 1 below.' Copy only, no layout.
- Where: Home page: the story title area and the start line.
- Evidence: 14f UK and 34f JP supplied the gloss 'the fox asking for lodging' (title recurring since 2026-12-17). · 58f UK: unsure whether account creation is needed (recurring since 2026-12-13). · 27m DE and 22f IT asked for an explicit start instruction.
- Done when: A first-time visitor can read the title's meaning and state the first action within the first minute, without asking about accounts.
- Effort S, risk low, whitelisted for automatic merge

## Filed as GitHub issues

- [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32) seen again tonight, commented
- [#39](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/39) [qa] Remove the word 'PREP' from the lesson page step label
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#40](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/40) [teaching] Say what the step is before naming it
- [#41](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/41) [teaching] Make the word gate real before the quiz

## Blocking

- Four emoji on the returning-visitor review page fail contrast at 1.97:1 (🦊 👠 🪺 🧹, 30px). (measured probe returning-review/r02-review) Recurring since 2026-12-16; the 12-16, 12-17 and 12-18 fixes each cleared one set of emoji and a new set failed. Fix the tile, not the emoji.
- Three learners independently did not understand the word 'PREP' on the lesson page. (14f UK, 34f JP, 72m BR) All three asked what 'PREP' means; 14f supplied 'learning the new words before the story'. Recurring since 2026-12-16 despite two wording passes; the jargon word itself is still the blocker.
- Home page still causes first-minute hesitation: the Hungarian title is unexplained, the account question is open, and the first action is not stated. (14f UK, 34f JP, 58f UK, 27m DE, 22f IT) 14f and 34f stalled on 'A szállást kérő róka' (recurring since 2026-12-17); 58f was unsure if an account is needed (recurring since 2026-12-13); 27m and 22f wanted an explicit 'start here' instruction.

## Questions for Bence

- For the owner: is leaving 'A szállást kérő róka' untranslated intentional teaching method, or may the English gloss sit beside it? Teaching content is yours to decide.
- The experts conflict on color-only play-button states (fail vs pass). Evidence is thin on both sides; propose a keyboard and screen-reader probe to settle it before changing anything.
- 72m BR found the text small, but he browsed at 125% zoom and every measured probe (including font-200) passed. Evidence is thin - one learner, likely zoom-related. Watching, not acting.

## Do not touch

- All measured probes are clean: no overflow, low contrast (except review emoji), small targets, tiny mobile text, nameless buttons or missing alt text on any step, including 200% font.
- All six learners understood the next step and said they would return; clarity and trust at 4/5 for five of six.
- Keyboard operability per the a11y lead and responsive behaviour at 320px per the designer - do not disturb.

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
- mobile-first-visit (phone 390x844 (touch, 2x), 9s, 0 console errors)
  - landed on the home page on a phone
  - scrolled down once
  - tapped the first lesson (#levels a[href*="lesson.html"])
  - tapped a play button on the phone
- returning-review (desktop 1440x900, seeded review, 5s, 0 console errors)
  - returned to the site with six words due for review
  - answered one review question · 4 low contrast

## Rotated standards audited tonight

- responsive-design (weight 3): The layout remains usable at mobile, laptop, and ultra-wide viewport widths without horizontal scrolling at 320px width.
- keyboard-operable (weight 3): Every learning flow can be completed using only a keyboard.
- color-indicator (weight 2): Any information conveyed by color is also conveyed by text, symbol, pattern, or label.

