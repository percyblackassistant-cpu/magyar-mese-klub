# Night shift, 2026-12-25

**Trust is high and probes are clean except the review-page emoji, but three copy hesitations recur for a fifth night: Prep, the account/progress question, and Hungarian labels.**

The two experts contradict each other on navigation consistency (fail vs pass) and keyboard operability (pass vs unclear), so neither finding is actionable; learners agree with each other and with four nights of history.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Ingrid, 66) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website to learn Hungarian through stories and cartoons."
- First impression: It looks simple and straightforward. The fox icon is cute and makes it feel friendly.
- Hesitation (minor): when I saw the home page · the title and description
- Their one change: Add a brief explanation of what 'Magyar Mese Klub' means on the home page.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian using cartoons and stories."
- First impression: The website looks clean and straightforward. The design is simple, and the instructions seem clear.
- Hesitation (annoying): on the home page · the phrase 'No account needed'
- Hesitation (minor): on the lesson page · the instruction 'Tap ▶ Play, then say the word out loud.'
- Their one change: Add a short example or demonstration on the lesson page showing how to use the play button and say the word out loud.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoon stories."
- First impression: The website looks clean and organized. The instructions are clear and easy to understand.
- Hesitation (minor): when I saw the home page · the meaning of 'Mese Klub'
- Their one change: Add a brief explanation of 'Mese Klub' as 'Story Club' next to the title on the home page.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoon stories."
- First impression: The site looks clean and straightforward. The fox logo is cute and inviting.
- Hesitation (minor): on the home page · the meaning of 'A szállást kérő róka'
- Hesitation (minor): on the lesson page · what 'Prep' means
- Their one change: Add a brief explanation of what 'Prep' means right next to the 'STEP 1: PREP' heading.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through stories and cartoons."
- First impression: The website looks clean and simple. The text is a bit small for my comfort, but I can read it.
- Hesitation (annoying): when I landed on the home page · the small text size
- Hesitation (minor): when I was on the lesson page · the meaning of 'PREP'
- Their one change: Make the text size adjustable or default to a larger size for better readability.

### Ingrid, 66 Sweden

- Device: laptop, 1440x900 · Hungarian: A1, evening class, hard of hearing and uses captions everywhere
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoon stories."
- First impression: The site looks clean and simple. I like that it uses cartoons and stories to teach Hungarian.
- Hesitation (annoying): on the home page · I was not sure if I needed to create an account.
- Hesitation (minor): on the lesson page · I did not understand what 'PREP' meant.
- Their one change: Add a brief explanation of what 'PREP' means on the lesson page.

## Expert audit

### Senior product designer

The site meets several key accessibility and usability criteria, such as being keyboard-operable and not relying solely on color for indication. However, there are issues with consistent navigation across pages that need to be addressed to improve user experience. Additionally, a browser-zoom test is required to verify text resizing behavior for full accessibility compliance.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| keyboard-operable | pass | minor | The session transcript shows that the user was able to navigate and interact with the site using a keyboard, indicating that the learning flows are keyboard-operable. |
| color-indicator | pass | minor | The screenshots and session transcript do not show any instances where color is the sole indicator of information or action. Text labels and symbols are used alongside colors. |
| consistent-nav | fail | annoying | The navigation elements such as the 'Report a problem' button and the 'Skip to main content' link are consistently present across pages. However, the relative position and styling of these elements are not consistent. Fo |

- **Ensure consistent positioning and styling of navigation elements across all pages.** Consistency in navigation helps users to easily find and use navigation elements, improving the overall user experience. _(All pages with navigation elements.)_
- **Conduct a browser-zoom test to verify text resizing behavior.** Ensuring that text resizes properly to 200% without loss of content or function is crucial for accessibility. _(All pages with text content.)_

### Front-end and accessibility lead

The site generally meets the reviewed accessibility criteria, with a few areas needing attention. Ensuring keyboard operability and verifying text resizing functionality are the top priorities for improvement.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| keyboard-operable | unclear | minor | No keyboard navigation was observed in the session transcript. |
| color-indicator | pass | minor | All interactive elements and information are accompanied by text labels or other visual indicators. |
| consistent-nav | pass | minor | The navigation elements such as 'Skip to main content', 'Report a problem', and the back arrow are consistently placed and styled across different pages. |

- **Ensure keyboard navigation is fully functional and test it thoroughly.** To comply with WCAG guidelines and ensure accessibility for keyboard users. _(All interactive pages)_
- **Conduct a browser-zoom test to verify text resizing functionality.** To ensure the site meets the WCAG 2.0 success criterion for text resizing to 200%. _(All pages)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches Hungarian through film scenes: you learn eight words with real audio, pass a small check, then watch the scene those words actually appear in. That prep-then-scene order is the right shape for beginners, and the Vuk story page with speed buttons, captions and a listening quiz is genuinely good teaching. The weakness is that the site keeps talking about itself in English words beginners do not have. Three learners independently failed on the word Prep, and the level title sits on the home page with no meaning attached, so the first thing a learner meets is a Hungarian phrase they cannot read.

### Replace the Prep label with a plain instruction
- Why: Three learners, Rafael, Ingrid and Margaret, all reported not understanding Prep. The site does explain it, but the explanation is abstract: Prep means learning the new words before the story. A beginner at A0 should not have to decode a meta-word to start the task. Rewrite the step heading as the task itself, for example Step 1: Learn the eight new words, listen and repeat. After this change a learner can start lesson one without knowing any teaching vocabulary.
- What to add: Change the heading text from Prep to a direct instruction, and keep the counter line Played 0 of 8 words as the progress signal.
- Where: Lesson page, Step 1 heading and its explanation line
- Evidence: STEP 1: PREP | Prep means learning the new words before the story.
- Touches Hungarian wording: no
- Effort S, never auto-merged

### Gloss the level title on the home page
- Why: Margaret could not make sense of A szállást kérő róka on the home page, and Emma struggled with the title and description there. The lesson page already contains the meaning, The title means "the fox asking for lodging", but the learner meets the Hungarian title first, untranslated, on the home page. Put the plain meaning next to the title on the home card, using the same wording the lesson already uses. After this change a learner can read the level title before committing to the lesson, and the phrase szállást kér stops being noise.
- What to add: One short English line under the title on the card. This adds a translation only, it does not change any Hungarian wording, so no owner approval is needed.
- Where: Home page, level map card for Level 1
- Evidence: Level 1: A szállást kérő róka
- Touches Hungarian wording: yes, needs your approval
- Effort S, never auto-merged

## What the learners said about those ideas

**Replace the Prep label with a plain instruction**: 5 of 6 said it would help them.

- Emma (helps): "Yeah, Prep meant nothing to me, I'd just tap around until something happened. Learn the eight new words, that I can actually do on my phone before dinner."
- Lukas (does-not-help): "I already know what prep work means in a course, this is not my problem. My problem is that I read fine and understand nothing when people speak."
- Aiko (helps): "Prep told me nothing, I only know szia and koszonom so far. Step 1: learn the eight new words sounds like something I can just start doing."
- Margaret (helps): "I honestly sat there wondering if Prep was some app term I was too old for. Now it just says what to do, which suits me fine."
- Rafael (helps): "I stared at Prep for a good minute and gave up, thought it was something to download. Learn the eight new words, listen and repeat, that I can follow at my age."
- Ingrid (helps): "Prep was a mystery word to me, and I already struggle enough with captions and hearing. A plain instruction is much kinder, I know straight away what to do."

**Gloss the level title on the home page**: 4 of 6 said it would help them.

- Emma (helps): "Yes please, I stared at that fox thing on my phone and had no idea what I was clicking on. If it says what it means right there I might actually pick it."
- Lukas (does-not-help): "Honestly I can already read szállást kérő róka fine, that is A2 vocabulary. A translation under the title is nice for beginners but it does nothing for me."
- Aiko (helps): "I only know szia and koszonom, so on the home page that title was just shapes to me. A little English line would tell me what I am about to learn before I click."
- Margaret (helps): "That is exactly what I needed, I gave up on the home page because the title meant nothing to me. If the meaning sits under it I would have gone straight in."
- Rafael (unsure): "I cannot read Hungarian yet so an English line does help me see what the lesson is, but my real problem is everything else on the page is still Hungarian. It is a start, I suppose."
- Ingrid (helps): "Good, because I rely on written English for everything and that title gave me nothing to go on. Seeing the meaning before I commit would make the choice much easier."

## Follow-up on the teacher's ideas from 2026-12-24

### Add first-syllable stress and vowel length notes to the prep step
- Status: not shipped yet, no verdict possible

### Add a say-it-back production step between prep and the games
- Status: not shipped yet, no verdict possible

## Proposed changes (max three, nothing applied yet)

### 1. Structural contrast fix for every emoji on the review page
- Tracked as [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32)
- Why: Five fixes each missed different emoji; the fix must make any emoji pass by construction, not per character.
- Where: Returning-visitor review page: place every emoji on a fixed high-contrast labelled tile (dark background or outlined chip) so rotation cannot regress contrast.
- Evidence: Probe returning-review/r02 tonight: 🦊 🌬️ 🌙 🐕 at 1.97:1, 30px · Recurring since 2026-12-16
- Done when: Probe on returning-review shows zero lowContrast entries, and swapping emoji cannot regress it.
- Effort S, risk low, whitelisted for automatic merge

### 2. Copy: make the Prep heading self-explaining
- Tracked as [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31)
- Why: Three beginners tonight stopped at 'STEP 1: PREP' not knowing what the step does; the label must state its purpose in the same line.
- Where: Lesson page heading: 'STEP 1: PREP, meet the new words before the story'. No layout change, text only.
- Evidence: 58f: 'Prep means learning the new words before the story'; 72m and 66f asked the same · Recurring since 2026-12-21
- Done when: A first-time A0 visitor can say what Step 1 is for before tapping anything.
- Effort S, risk low, whitelisted for automatic merge

### 3. Copy: answer the account and progress question in one line
- Tracked as [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31)
- Why: 'No account needed' raises a follow-up question it should already answer: is progress saved, and what do I do first?
- Where: Home page intro line: 'No account needed. Your progress is saved in this browser, tap Lesson 1 to start.' Text only.
- Evidence: 27m: wanted to know if progress saves without an account; 66f was unsure if an account was required and supplied working wording · Recurring since 2026-12-22
- Done when: A first-time visitor can say whether they need an account and whether progress persists, within the first minute.
- Effort S, risk low, whitelisted for automatic merge

## Filed as GitHub issues

- [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32) seen again tonight, commented
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#56](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/56) [teaching] Gloss the level title on the home page

## Blocking

- Four emoji on the returning-visitor review page fail contrast at 1.97:1 (🦊 🌬️ 🌙 🐕, 30px); per-character fixes keep missing new emoji. (measured probe) Probe returning-review/r02 tonight; recurring since 2026-12-16, five consecutive page-level fix attempts each left different emoji failing.
- Beginners do not understand what 'PREP' means on the lesson page and hesitate before the first step. (58f UK A1, 72m Brazil A0, 66f Sweden A1) Three of six learners tonight asked for a plain explanation next to the 'STEP 1: PREP' heading; recurring since 2026-12-21 across three copy passes.
- 'No account needed' leaves learners unsure whether their progress is saved and what to do first. (27m Germany A2, 66f Sweden A1) 27m: 'helpful to know if I could save my progress without an account'; 66f supplied the wording that would have helped; recurring since 2026-12-22.
- One older learner at 125% browser zoom found body text too small; evidence is thin because the 200% probe only checks overflow, not whether text actually resizes. (72m Brazil A0) 72m rated small text 'annoying'; probe 07-font200 shows no overflow tonight, but that does not prove font-size scaling; open since 2026-12-21, still unverified.

## Questions for Bence

- For the owner: the home-page Hungarian gloss change proposed earlier today (site name and story title subtitled in English), two learners tonight still hesitated on 'Magyar Mese Klub'; please confirm the intended wording, since teaching-content phrasing is yours.
- For the owner: 27m asked for a worked example of the play-and-repeat instruction; adding a demonstration may edge into content, so this is a question, not a change.
- Evidence is thin on text resizing: the 200% probe checks overflow only. Ask dev to verify computed font-size actually scales before treating 72m's complaint as fixed or unfixed.
- Experts disagree on navigation consistency and keyboard operability; a neutral re-test is needed before acting on either.

## Do not touch

- All learners would return and five of six understood the next step unaided
- Measured probes are clean everywhere except the review-page emoji: no overflow, small targets, missing alt text, or nameless elements on any step
- Keyboard operability and color-not-sole-indicator both passed for at least one expert
- Visible focus indicators and pressed states shipped 2026-12-23 and drew no complaints tonight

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

- keyboard-operable (weight 3): Every learning flow can be completed using only a keyboard.
- color-indicator (weight 2): Any information conveyed by color is also conveyed by text, symbol, pattern, or label.
- consistent-nav (weight 2): The main navigation uses the same labels, styling, and relative position on every page of the learning site.

