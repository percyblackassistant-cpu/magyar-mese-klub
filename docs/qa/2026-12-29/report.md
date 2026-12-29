# Night shift, 2026-12-29

**Learners are happy but the site has two hard blockers: the review-page emoji contrast fix still is not landing after four nights, and keyboard focus is invisible everywhere.**

All six learners rated clarity 4 and trust 3-4 and would return, yet both experts and the probes found a blocking keyboard-focus failure that mouse-and-touch users never encounter, the humans most at risk are the ones not in the test.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Ingrid, 66) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoons and stories."
- First impression: It looks simple and straightforward. The design is clean and easy to navigate.
- Hesitation (minor): when I saw the home page · the meaning of some Hungarian words and phrases
- Their one change: Add brief explanations or translations of Hungarian words and phrases on the home page.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian using cartoons and stories."
- First impression: The site looks clean and straightforward. The instructions are clear, and the design is user-friendly.
- Hesitation (annoying): when I saw the home page · the lack of a clear call-to-action button
- Their one change: Add a more prominent call-to-action button on the home page, such as 'Tap here to start your first lesson'.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoons."
- First impression: The website looks clean and straightforward. The instructions are clear, and the layout is easy to follow.
- Hesitation (minor): on the home page · I was not sure what 'Level 1: A szállást kérő róka' meant.
- Hesitation (minor): on the lesson page · I was not sure if I needed to play all the words in order.
- Their one change: Add a brief explanation or translation next to the level title on the home page.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian using cartoons."
- First impression: The site looks clean and straightforward. The instructions seem clear, but the text is quite small.
- Hesitation (annoying): when I landed on the home page · the small text size
- Hesitation (minor): when I was on the lesson page · the lack of progress indicators
- Their one change: Increase the default text size on the home page and lesson pages for better readability.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: The website looks clean and simple. The text is large and easy to read.
- Hesitation (minor): when I saw the home page · the title and description
- Hesitation (annoying): when I reached the lesson page · the layout of the words and play buttons
- Their one change: Add a brief explanation on the home page about what to expect in the lessons.

### Ingrid, 66 Sweden

- Device: laptop, 1440x900 · Hungarian: A1, evening class, hard of hearing and uses captions everywhere
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: The site seems simple and straightforward. The use of cartoons and stories is appealing.
- Hesitation (minor): when I saw the home page · the meaning of 'Magyar Mese Klub'
- Hesitation (minor): when I started the lesson · the meaning of 'Prep'
- Their one change: Add a brief explanation of terms like 'Prep' directly next to them on the lesson page.

## Expert audit

### Senior product designer

The site has clear interactive styling and well-labeled form fields, but it fails to provide visible keyboard focus indicators, which is a critical accessibility issue that needs immediate attention. Addressing this will significantly improve the site's usability for keyboard users.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| interactive-styling | pass | minor | Play buttons change to 'Playing' when clicked, indicating interactive state. |
| keyboard-focus | fail | blocking | The probe reports invisible focus indicators on Skip to main content, Report a problem, ← level map, and Play buttons. |
| form-labels | pass | minor | All form fields, such as play buttons and input fields, have visible descriptive labels adjacent to them. |

- **Add visible focus indicators to all interactive elements.** To ensure keyboard navigability and accessibility. _(All interactive elements across the site.)_

### Front-end and accessibility lead

The site generally meets interactive styling and form labeling criteria, but it fails to provide visible keyboard focus indicators, which is a critical issue for accessibility. Addressing this will significantly improve the site's usability for keyboard users.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| interactive-styling | pass | minor | The play buttons change to 'Playing' when clicked, indicating interactive states. |
| keyboard-focus | fail | blocking | The probe lists 'focusInvisible' for several elements, including 'Skip to main content', 'Report a problem', and play buttons. |
| form-labels | pass | minor | All form fields, such as play buttons and input fields, have visible and descriptive labels. |

- **Add visible focus indicators to interactive elements.** To ensure keyboard navigability and compliance with WCAG guidelines. _(All interactive elements across the site.)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches Hungarian through cartoon film scenes: each lesson preps eight words with audio, then unlocks the scene those words appear in, and the story pages add a picture-based listening task, speed control, and tiered 5/10/15 minute versions. That structure is genuinely good for beginners, and the listening task ('Which picture did you hear?') tests the right thing, namely hearing Hungarian and connecting it to meaning. The weakness is on the production side. After the whole lesson the learner has said eight isolated words out loud and nothing else. The lesson even contains a ready-made chunk, 'Szállást kér', but it sits in a passive note to read, not a task to say. A learner finishing Lesson 1 can recognise zsák and kakas on a card but cannot produce a single phrase of Hungarian, which is exactly where my adult learners plateau. Two smaller things: the same word ember is glossed differently on the lesson page and the story page, which shakes a beginner's trust in the glosses, and the prep gate does not actually hold, since the quiz was answered while the counter still read 1 of 8.

### Turn the pattern note into a say-it-aloud step
- Why: The lesson already teaches a real, reusable phrase, but only as something to read. The prep words each get a play button and the instruction 'Tap ▶ Play, then say the word out loud', while the pattern gets no production task at all. Beginners need one chunk they can actually say after a lesson, and 'Szállást kér' is sitting right there unused. After this change a learner can finish Lesson 1 having said a whole Hungarian phrase out loud, not just eight loose words, and can reuse it because the note explains what it means.
- What to add: Give the pattern phrase the same treatment as the vocab cards: a play button using the existing audio from the story, and the same out-loud instruction the words get. Then require it in the existing counter flow, for example 'Played 1 of 8 words' becomes 9 items, or add a second line 'Said the pattern out loud?'. No new Hungarian wording is needed, the phrase is already on the page.
- Where: Lesson page, the section headed 'The pattern in this scene', directly under the line 'Szállást kér | (he asks for lodging)'.
- Evidence: The pattern in this scene | Szállást kér | (he asks for lodging) · Tap ▶ Play, then say the word out loud. Play it again if it did not sound right.
- Touches Hungarian wording: no
- Effort S, never auto-merged

### Use one gloss per word across the site
- Why: The same word ember is taught with two different English meanings in two places: 'person, man' in the Level 1 lesson and 'human, person' on the Vuk story page. A beginner is building a sound-to-meaning link word by word, and meeting a second, different gloss for a word they just learned makes them doubt the first one. This matches what Emma struggled with, 'the meaning of some Hungarian words'. After this change the learner meets the same gloss every time ember appears, so the link they built in Lesson 1 holds on the story page.
- What to add: Pick one gloss per word and use it everywhere, or show the extra meaning in a consistent way, for example always 'person, man' with the second sense added in the same order on every page. The Hungarian words themselves do not change, only the English glosses need to match.
- Where: Word cards on the lesson page and the story page, wherever a gloss appears next to a Hungarian word.
- Evidence: 🧍 | ember | person, man | ▶ Play · 🧍 | ember | human, person | ▶ Play | 0.7×
- Touches Hungarian wording: no
- Effort S, never auto-merged

## What the learners said about those ideas

**Turn the pattern note into a say-it-aloud step**: 2 of 6 said it would help them.

- Emma (does-not-help): "That's a hotel phrase, right? Nobody at my nan's dinner table is asking for a room, I need words for passing the food and saying thank you."
- Lukas (helps): "Finally, because my grammar is fine but I freeze when I have to open my mouth. If the counter makes me say it, I'll actually do it, and I'll need exactly this phrase when I land in Budapest."
- Aiko (does-not-help): "Saying one phrase out loud sounds nice, but why a phrase about asking for a room? I want to catch the words I hear in the cartoons, like greetings and silly little expressions."
- Margaret (helps): "That is exactly the sort of thing I'll need at a pension near Balaton, and having it as a spoken line rather than eight separate words suits me. At my age I want chunks I can rehearse, not loose vocabulary."
- Rafael (unsure): "I like that I would finish the lesson having said something real, that feels like an achievement. But a room? I want to raise a glass at my grandson's table, so teach me a dinner phrase the same way and I'm happy."
- Ingrid (unsure): "The play button won't do much for me, I catch very little from audio even with my hearing aids. But if the phrase stays written on the page while I say it, that I can work with."

**Use one gloss per word across the site**: 4 of 6 said it would help them.

- Emma (helps): "Yes please, I got so confused when ember meant one thing in the lesson and something else in the story, I thought I'd learned it wrong."
- Lukas (does-not-help): "Honestly, by now I know ember is person or man or human, pick whichever, it doesn't bother me either way."
- Aiko (helps): "That sounds good, when I only know a few words I want each one to mean exactly the same thing every time I see it."
- Margaret (helps): "That would suit me fine, at my age I write the word and the meaning in my notebook, and I'd rather not cross out my notes halfway through."
- Rafael (helps): "Good idea, I only started two weeks ago and if the same word shows up with a different meaning I assume it's a different word entirely."
- Ingrid (unsure): "I read everything with captions anyway so I mostly follow the flow, but I suppose keeping the same meaning everywhere can't hurt."

## Follow-up on the teacher's ideas from 2026-12-28

### Finish and expand the pattern note so learners can decode the title themselves
- Status: not shipped yet, no verdict possible

### Make the prep-to-games order explicit and actually enforce it
- Status: not shipped yet, no verdict possible

## Proposed changes (max three, nothing applied yet)

### 1. Structural page-level contrast fix for every emoji on the review page, and verify it actually lands
- Tracked as [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32)
- Why: The same failure has recurred across seven nights with different emoji each time, and a structural fix has been listed on four separate nights without tonight's probe passing. Patching characters is proven futile; the fix must be set at container/page level and confirmed by re-running the probe, not just listed.
- Where: Returning-visitor review page (returning-review/r02-review)
- Evidence: Probe r02-review tonight: 🤴 🌙 🐕 🏹 at 1.96-1.97:1, 30px · Recurring since 2026-12-22 with a new emoji set every night; structural fix listed 12-24, 12-25, 12-27, 12-28 yet probe still fails
- Done when: A re-run of the review-page probe reports zero lowContrast emoji, and a spot-check adding a new emoji to the container also passes, because contrast is inherited at page/container level.
- Effort S, risk low, whitelisted for automatic merge

### 2. Add a visible focus indicator to every interactive element
- Tracked as [#62](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/62)
- Why: Two independent experts fail this as blocking and the probe confirms it: a keyboard-only visitor tabs through Skip to main content, Report a problem, ← level map and Play buttons with no visible indication of where they are, so they cannot confidently start or recover.
- Where: All interactive elements site-wide, starting with the four named elements
- Evidence: Senior product designer: keyboard-focus fail, blocking, probe 'focusInvisible' on Skip to main content, Report a problem, ← level map, Play buttons · Front-end/accessibility lead: same fail, same elements, WCAG non-compliance
- Done when: Tabbing through the home and lesson pages shows a clearly visible focus ring on every interactive element, and a re-run of the focus probe reports no focusInvisible entries.
- Effort S, risk low, whitelisted for automatic merge

### 3. Lesson-page copy: replace 'Prep' with a self-explaining heading and script the play buttons
- Tracked as [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31)
- Why: Three of six learners hesitated at the first lesson step tonight: they did not know what 'Prep' means, what the play buttons do, or whether the words must be played in order. This is exactly the first-two-minutes hesitation the owner wants removed.
- Where: Lesson page: the Prep heading and the line introducing the word list
- Evidence: 66f: did not know what 'Prep' means; wanted 'Prep means learning the new words before the story' · 34f: unsure if words must be played in order; wanted 'Play the words in any order' · 72m: wanted 'Click the play button to hear the word pronounced' · Recurring since 2026-12-24
- Done when: A first-time true beginner can say, unprompted, what the first step is for, what the play buttons do, and that order does not matter, without leaving the lesson page.
- Effort S, risk low, whitelisted for automatic merge

## Filed as GitHub issues

- [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32) seen again tonight, commented
- [#62](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/62) [qa] Add a visible focus indicator to every interactive element
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#63](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/63) [teaching] Turn the pattern note into a say-it-aloud step
- [#18](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/18) seen again tonight, commented

## Blocking

- Four emoji on the returning-visitor review page fail contrast at 1.96-1.97:1 (🤴 🌙 🐕 🏹, 30px). (returning visitors on the review page) Probe returning-review/r02-review, tonight. A structural page-level fix has been listed as a change on 2026-12-24, 12-25, 12-27 and 12-28, yet tonight's probe still fails with a new emoji set, recurring since 2026-12-22. Either the fix is not shipping or it is not truly structural; per-character patching demonstrably cannot work.
- Keyboard focus indicators are invisible on Skip to main content, Report a problem, ← level map and the Play buttons. (keyboard-only visitors, screen-reader users) Both the senior product designer and the front-end/accessibility lead fail the keyboard-focus criterion as blocking, citing probe output 'focusInvisible' on the same elements. A keyboard-only first-time visitor cannot see where they are on the page.
- Beginners hesitate on the lesson page: 'Prep' is unexplained and the play buttons' purpose and order are unclear. (34f Japan A0, 72m Brazil A0, 66f Sweden A1) 34f was not sure whether the words must be played in order; 72m wanted 'Click the play button to hear the word pronounced'; 66f did not know what 'Prep' means. Recurring since 2026-12-24. The hesitation itself is what recurs; the copy fix must make the heading and button purpose self-explaining.
- Hungarian text on the home page ('Magyar Mese Klub', 'A szállást kérő róka') carries no visible meaning for beginners. (14f UK A1, 34f Japan A0, 66f Sweden A1) Three of six learners hesitated on the home page wanting a translation next to the Hungarian name and title; 66f suggested 'Hungarian Story Club'. Recurring since 2026-12-23 and already proposed in today's earlier run, so it is not re-ranked as new, but it remains unresolved in learner evidence.

## Questions for Bence

- For the owner: is showing an English gloss next to Hungarian titles on the home page ('Magyar Mese Klub, Hungarian Story Club') acceptable, or should the Hungarian-first presentation be preserved? This is a presentation/copy question, not a change to teaching content.
- The 125%-zoom small-text complaint (58f, and 72m's zoomed browser) recurs since 2026-12-25 but evidence is thin: only one or two learners, and the 200% probe checks overflow only, not whether text actually resizes. Worth a probe that verifies real text scaling before spending a change on it.
- The structural emoji contrast fix has been listed on four nights without the probe passing, is the change actually being deployed, and if so, why does the probe still fail?

## Do not touch

- Play buttons change to 'Playing' when clicked, both experts passed interactive styling
- All form fields and controls have visible descriptive labels, both experts passed form-labels
- Every measured probe step is clean: no low contrast, small targets, tiny mobile text, nameless fields, missing alt text or horizontal overflow on first visit, story page and mobile paths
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

- interactive-styling (weight 3): Links and buttons are visually distinct from surrounding text and have identifiable hover, focus, and active states.
- keyboard-focus (weight 3): Tabbing through the page shows a clear visible focus indicator on every interactive element.
- form-labels (weight 3): Each form field has a visible descriptive label adjacent to it, with checkbox and radio labels usually to the right.

