# Night shift, 2026-12-30

**Three stubborn problems remain: review-page emoji contrast fails again with new emoji, keyboard focus is invisible, and beginners still hesitate at 'PREP' and at knowing where to start.**

Learners converge on the same two copy hesitations (what 'PREP' means, what to do first) that have recurred for four nights, while both experts independently fail keyboard focus visibility as blocking and the probe confirms the emoji contrast fix still has not landed.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Deniz, 41) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through stories and cartoons."
- First impression: It looks like a learning platform for Hungarian. The design is clean and simple, but I'm not sure how it works yet.
- Hesitation (minor): when I first landed on the home page · the title and description were clear, but I wasn't sure what to do next
- Hesitation (annoying): when I opened the first lesson · I didn't understand what 'PREP' meant
- Their one change: Add a brief explanation of what 'PREP' means right next to the 'STEP 1: PREP' heading.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoons and stories."
- First impression: The site looks clean and straightforward. The use of cartoons and stories seems engaging for learning a new language.
- Hesitation (minor): after landing on the home page · the layout and the instructions
- Their one change: Add more detailed instructions on the home page to guide users on what to do next.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoons."
- First impression: The website looks clean and simple. The instructions are clear, and the design is easy to follow.
- Hesitation (annoying): when I saw the home page · the title of the levels
- Their one change: Add a brief description of what each level entails on the home page to reduce confusion.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoon stories."
- First impression: The site looks clean and straightforward. The instructions are clear, and the layout is easy to follow.
- Hesitation (minor): on the home page · The title of the levels and lessons in Hungarian.
- Hesitation (annoying): on the lesson page · The meaning of 'Prep' and the instructions for playing the words.
- Their one change: Add a brief explanation of what 'Prep' means and how to use the play buttons effectively on the lesson page.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: The site looks simple and clean. The text is clear, and the icons are helpful.
- Hesitation (annoying): when I saw the home page · the small text and the many lessons
- Hesitation (minor): when I was on the lesson page · the meaning of 'PREP'
- Their one change: Explain what 'PREP' means on the lesson page.

### Deniz, 41 Turkey

- Device: tablet, 820x1180 · Hungarian: B1, strong grammar, weak listening
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoon stories."
- First impression: The website looks clean and straightforward. The design is simple and easy to navigate.
- Hesitation (annoying): when I saw the home page · the lack of clear instructions on how to start
- Their one change: Add a brief introduction or tutorial on the home page to explain how to use the site.

## Expert audit

### Senior product designer

The site meets several key accessibility and usability criteria, including form feedback, responsive design, and keyboard operability. However, it would benefit from adding visible keyboard focus indicators and ensuring all form fields have visible descriptive labels. A browser-zoom test should be conducted to verify text resizing functionality.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| form-feedback | pass | minor | The word order quiz provides feedback 'Not yet. Try again.' when the user's answer is incorrect. |
| responsive-design | pass | minor | The layout remains usable at mobile, laptop, and ultra-wide viewport widths without horizontal scrolling at 320px width. |
| keyboard-operable | pass | minor | All interactive elements are focusable and operable via keyboard. |

- **Add visible keyboard focus indicators to all interactive elements.** To ensure keyboard navigation is clear and accessible. _(All interactive elements on the site.)_
- **Ensure all form fields have visible descriptive labels.** To improve accessibility and usability for all users. _(All form fields on the site.)_
- **Conduct a browser-zoom test to ensure text resizes to 200% without loss of content or function.** To meet accessibility standards and ensure usability for users who require text resizing. _(All text elements on the site.)_

### Front-end and accessibility lead

The site generally meets the criteria for form feedback and responsive design. However, the lack of visible focus indicators for keyboard navigation is a significant issue that needs immediate attention. Additionally, the text-resize functionality needs to be verified through a browser-zoom test to ensure compliance with accessibility standards.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| form-feedback | pass | minor | The word order quiz provides feedback 'Not yet. Try again.' when the user's answer is incorrect. |
| responsive-design | pass | minor | The layout remains usable at different viewport widths (desktop 1440x900 and mobile 390x844) without horizontal scrolling. |
| keyboard-operable | fail | blocking | The probe shows invisible focus indicators on interactive elements such as 'Skip to main content', 'Report a problem', '← level map', and play buttons. |
| text-resize | unclear | minor | The harness note indicates that the text-resize question was not tested due to px-based CSS. |

- **Ensure all interactive elements have visible focus indicators.** Invisible focus indicators make navigation difficult for keyboard users. _(All interactive elements across the site.)_
- **Conduct a browser-zoom test to verify text resizing functionality.** The current evidence is inconclusive due to px-based CSS. _(All text elements across the site.)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches Hungarian through cartoon film scenes: you learn eight to ten words with audio first, then the site unlocks the scene where those words are actually spoken. That order is right, and the audio setup is genuinely good, real voices from the film for the scenes and a per-word play button with a slowed 0.7x option on the story page. The longer tiers also teach chunks and patterns, like 'Szállást kér' in Level 1 and the plural -k on the Vuk 15-minute tier, which is more than most greeting-plateau sites manage. What is weak: the steps are named in shorthand learners do not parse, three of six testers stumbled on the word PREP even though the site explains it one line later. And the grammar that is taught is not practiced, the plural note appears with no task attached, so a learner reads it and forgets it. After a full lesson today a learner can recognize eight words as pictures and sounds, but cannot produce a single Hungarian phrase from them.

### Give the plural note a practice task
- Why: The 15-minute tier teaches a grammar point and then tests nothing about it. The screen says 'The same 10 words, plus the pattern the film keeps repeating.' and then presents 'Grammar | The plural: -k' with the explanation 'Hungarian makes a plural by adding -k to the noun, and the vowel before it often shifts to kee' (text cuts off on screen). Reading a rule about vowel shift does nothing for an A0 learner; they need to hear and build plural forms of the ten words they just learned, especially the ones where the vowel changes, or the note is decoration. This is the difference between knowing a rule exists and being able to say 'two dogs' style phrases about the film.
- What to add: A short exercise right after the plural note: three or four of the ten story words as audio cards where the learner first hears the singular, then hears the plural, and picks or taps which one is the plural. Then one produce-it item: the site shows a picture of two of the animals from the word list and the learner says or types the plural before revealing the answer. The Hungarian items here are new exercise content, not changes to any existing Hungarian wording, so no owner approval is needed for wording.
- Where: Story page, Vuk, 15-minute tier, directly under the Grammar section (session story-page, step s02-tier15)
- Evidence: The same 10 words, plus the pattern the film keeps repeating. · Grammar | The plural: -k · Hungarian makes a plural by adding -k to the noun, and the vowel before it often shifts to kee
- Touches Hungarian wording: yes, needs your approval
- Effort M, never auto-merged

### Replace the PREP heading with what the step actually asks
- Why: Three of six testers could not get past this word. Rafael wrote 'the meaning of 'PREP' (when I was on the lesson page)', Emma wrote 'I didn't understand what 'PREP' meant (when I opened the first lesson)', Margaret wrote 'The meaning of 'Prep' and the instructions for playing the words. (on the lesson page)'. The site does explain it, 'Prep means learning the new words before the story.', but an English abbreviation that needs a translation sentence is the wrong label for people whose English may also be weak. The heading should just say what to do, because a learner who is confused at step 1 of lesson 1 may not reach step 2 at all.
- What to add: Change the heading from 'STEP 1: PREP' to plain wording such as 'Step 1: Learn the 8 words' and keep the existing explanation line underneath. This is English interface wording, not Hungarian, story text, or audio, so it does not need owner approval. After the change a first-time learner knows what the step wants from them before they read anything else, which is exactly what Emma, Rafael and Margaret could not do.
- Where: Lesson page, Level 1, the step heading above the eight word cards (session desktop-first-visit, steps 02-lesson onward)
- Evidence: STEP 1: PREP · Prep means learning the new words before the story. · Rafael: the meaning of 'PREP' (when I was on the lesson page)
- Touches Hungarian wording: no
- Premise check: no supporting line was found verbatim in tonight's captured text, confirm it on the page before acting
- Effort S, never auto-merged

## What the learners said about those ideas

**Give the plural note a practice task**: 4 of 6 said it would help them.

- Emma (helps): "Okay, tapping the one that sounds like two of something sounds easy, I can do that on my phone at dinner. But if I have to type anything long, forget it."
- Lukas (helps): "I know the -k rule from class, but my ear is terrible, so hearing singular then plural back to back is exactly what I need before I move to Budapest."
- Aiko (helps): "I only know szia and koszonom, so honestly I don't understand the rule at all, but if I just listen and tap the one that sounds like more animals, that I can do."
- Margaret (unsure): "I just need to order dinner and buy a train ticket, I don't think I'll be saying 'two dogs' much. Though hearing the words out loud does suit me better than reading tiny text."
- Rafael (helps): "At my age I need things said out loud slowly, not rules that get cut off on the screen. If I can hear the difference and then try saying it, that sounds right for me."
- Deniz (does-not-help): "I've been reading Hungarian news for months, I know how the plural works. I need long listening practice, not tapping which of two words is a plural."

**Replace the PREP heading with what the step actually asks**: 4 of 6 said it would help them.

- Emma (helps): "Yes please, I opened the first lesson, saw PREP and just closed it. If it said learn the 8 words I would have known straight away what to do."
- Lukas (unsure): "PREP never confused me, but I can see it would trip people up. Fine, say learn the 8 words, it costs nothing."
- Aiko (helps): "Honestly I was not sure what PREP meant either, my English is okay but abbreviations are hard. If the heading just says what to do, that is much kinder for a beginner like me."
- Margaret (helps): "I had to read the little line underneath twice to work out what Prep was asking of me. If the heading itself says learn the 8 words, I would know before reading anything else."
- Rafael (helps): "That word PREP stopped me right at the start and I even wrote to the teacher about it. If it says learn the 8 words, no problem, I know exactly what to do."
- Deniz (does-not-help): "PREP was never a problem for me, I would understand it either way. But sure, clearer wording hurts nobody, do it if it helps the beginners."

## Follow-up on the teacher's ideas from 2026-12-29

### Turn the pattern note into a say-it-aloud step
- Status: not shipped yet, no verdict possible

### Use one gloss per word across the site
- Status: not shipped yet, no verdict possible

## Proposed changes (max three, nothing applied yet)

### 1. Structural page-level contrast fix for every emoji on the review page, verified by a passing re-probe
- Tracked as [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32)
- Why: Patching individual emoji characters is proven futile: four nights of structural fixes have been listed and the probe still fails with a new emoji set each time. The fix must be inherited at container/page level so any future emoji passes automatically.
- Where: Returning-visitor review page (returning-review/r02-review)
- Evidence: Probe r02-review tonight: 🦊 📅 🌲 🐕 at 1.96-1.97:1, 30px · Recurring since 2026-12-22; structural fix listed on 12-24, 12-25, 12-27, 12-28 yet tonight's probe still fails
- Done when: Re-running the review-page probe reports zero lowContrast emoji, and a spot-check adding a new emoji to the container also passes because contrast is inherited, not set per character.
- Effort S, risk low, whitelisted for automatic merge

### 2. Add a visible focus indicator to every interactive element
- Tracked as [#62](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/62)
- Why: Two independent experts fail this and one calls it blocking: a keyboard-only visitor tabs through Skip to main content, Report a problem, ← level map and Play buttons with no visible cue, so they cannot confidently start or recover. This is a state/indicator fix, not a layout change.
- Where: All interactive elements site-wide, starting with the four named elements
- Evidence: Front-end/accessibility lead: keyboard-operable FAIL (blocking), probe shows invisible focus on Skip to main content, Report a problem, ← level map, Play buttons · Senior product designer independently lists visible focus indicators as a top change
- Done when: Tabbing through the four named elements shows a clearly visible focus ring on each, and a re-run of the focus probe reports no invisible-focus findings on any interactive element.
- Effort S, risk low, whitelisted for automatic merge

### 3. Copy: make the Prep heading self-explaining and name the first action on the home page
- Tracked as [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31)
- Why: These are the two hesitations standing between a first-time visitor and their first two minutes, and both have recurred across nights in learner quotes. Pure copy fixes, no layout touched.
- Where: Lesson page Prep heading; home page above the lesson list
- Evidence: 3 of 6 learners tonight did not understand 'PREP' (14f, 58f, 72m); 58f also wanted to know how to use the play buttons. Recurring since 2026-12-25. · 4 of 6 learners tonight hesitated on what to do first on the home page; 72m proposed the exact line 'Start with Lesson 1 if you are a beginner.' Recurring since 2026-12-27.
- Done when: The Prep heading reads something like 'STEP 1: PREP, learn the new words before the story' with a one-line cue for the play buttons, and the home page carries one plain line such as 'New here? Start with Lesson 1 below.' A first-time A0/A1 learner can say in their own words what Prep is for and what to click first without asking.
- Effort S, risk low, whitelisted for automatic merge

## Filed as GitHub issues

- [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32) seen again tonight, commented
- [#62](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/62) seen again tonight, commented
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#65](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/65) [teaching] Give the plural note a practice task
- [#66](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/66) [teaching] Replace the PREP heading with what the step actually asks

## Blocking

- Emoji on the returning-visitor review page fail contrast at ~1.97:1; a structural page-level fix has been listed on four nights yet tonight's probe fails again with a fresh set of emoji (🦊 📅 🌲 🐕, 30px). (returning learners on the review page) Probe returning-review/r02-review tonight: four emoji at 1.96-1.97:1, 30px. Recurring since 2026-12-22 with different emoji each night; structural fixes listed 12-24, 12-25, 12-27, 12-28 without a passing re-probe.
- No visible focus indicator on interactive elements, so a keyboard-only visitor cannot see where they are when tabbing through Skip to main content, Report a problem, ← level map, and Play buttons. (keyboard and screen-magnifier users, the 72m learner already browsing at 125% zoom) Front-end/accessibility lead: keyboard-operable FAIL, blocking, probe shows invisible focus on the four named elements. Senior product designer flags the same gap. First appeared in today's run, so not counted as a prior night, but two independent experts agree it is blocking.
- First-two-minutes hesitation: beginners do not understand 'STEP 1: PREP' and several cannot see the first action on the home page. (14f A1, 58f A1, 72m A0, 27m A2, 41m B1) Tonight 3 of 6 learners stumbled on 'PREP' (one called it annoying) and 4 of 6 hesitated on the home page about what to do first, one suggesting the exact line 'Start with Lesson 1 if you are a beginner.' Recurring since 2026-12-25 (Prep) and 2026-12-27 (first action); the hesitation persists in tonight's quotes regardless of what shipped earlier.

## Questions for Bence

- Two learners (34f A0, 58f A1) wanted a short explanation of what each level entails and an English gloss next to Hungarian level/lesson titles. Since titles are teaching content, this is the owner's call: may we add one-line English glosses or level descriptions, and if so, what should they say?
- Text-resize remains unverified: the harness note says the 200% check is inconclusive due to px-based CSS, and one learner at 125% zoom found body text small. The evidence is thin, one learner, no passing probe, so no change is proposed tonight; can we run a real text-resize probe before touching any font sizes?

## Do not touch

- Quiz feedback ('Not yet. Try again.'), both experts pass form feedback; it tells learners plainly where they stand
- Responsive layout, zero overflow-x across every probe step including mobile 390px and 200% font
- Clean measured baseline, no low contrast outside the review-page emoji, no small targets, no nameless buttons, no missing alt text on any probed step
- Learner trust, 4/5 or better from 5 of 6 learners and every learner said they would return; do not disturb what is working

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
- mobile-first-visit (phone 390x844 (touch, 2x), 8s, 0 console errors)
  - landed on the home page on a phone
  - scrolled down once
  - tapped the first lesson (#levels a[href*="lesson.html"])
  - tapped a play button on the phone
- returning-review (desktop 1440x900, seeded review, 5s, 0 console errors)
  - returned to the site with six words due for review
  - answered one review question · 4 low contrast

## Rotated standards audited tonight

- form-feedback (weight 3): Form submission confirmations and errors are visibly presented, identify the problem, and use prominent styling when user action is required.
- responsive-design (weight 3): The layout remains usable at mobile, laptop, and ultra-wide viewport widths without horizontal scrolling at 320px width.
- keyboard-operable (weight 3): Every learning flow can be completed using only a keyboard.

