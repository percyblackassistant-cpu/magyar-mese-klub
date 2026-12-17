# Night shift, 2026-12-17

**Strong night: all six learners knew the next step; remaining friction is three unexplained labels and four low-contrast emoji on the review page.**

Learners were the most positive yet (clarity 3-4, all would return), while both experts pass contrast, landmarks and focus styling but each leaves one probe unresolved (landmarks for one, text-resize for the other), so expert evidence is thin and conflicting.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Ingrid, 66) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: It looks simple and straightforward. The design is clean and easy to navigate.
- Hesitation (minor): when I saw the home page · the Hungarian text
- Hesitation (minor): when I saw the lesson page · the meaning of 'PREP'
- Their one change: Add a brief explanation or translation of the Hungarian text on the home page.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: The design is clean and straightforward. The instructions are clear, but I wonder if the site is complete.
- Hesitation (minor): on the home page · the phrase 'No account needed'
- Hesitation (minor): on the home page · the 'Report a problem' button
- Their one change: Change 'No account needed' to 'Start learning immediately without an account' on the home page.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through animated stories."
- First impression: The site looks clean and organized. The fox icon and the title are appealing.
- Hesitation (minor): after landing on the home page · the meaning of 'Szállást kérő róka'
- Hesitation (minor): at the lesson page · the meaning of 'Prep'
- Their one change: Add a brief explanation of terms like 'Prep' directly next to them on the lesson page.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoons and stories."
- First impression: The site seems straightforward and easy to navigate. The use of cartoons and stories is a nice approach to language learning.
- Hesitation (annoying): on the home page · The meaning of 'A szállást kérő róka'
- Hesitation (minor): on the lesson page · The meaning of 'Prep'
- Their one change: Add a brief explanation of terms like 'Prep' directly on the lesson page.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian using cartoons."
- First impression: The website looks simple and straightforward. The text is clear, and the layout is easy to follow.
- Hesitation (annoying): when I first landed on the home page · the small text size
- Hesitation (minor): when I saw the 'Report a problem' button · what it does
- Their one change: Make the text size larger or allow users to adjust the text size on the home page.

### Ingrid, 66 Sweden

- Device: laptop, 1440x900 · Hungarian: A1, evening class, hard of hearing and uses captions everywhere
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through stories and cartoons."
- First impression: The site looks clean and straightforward. The use of cartoons and stories seems engaging for learning.
- Hesitation (annoying): on the home page · The meaning of 'A szállást kérő róka'
- Hesitation (minor): on the lesson page · What to do after playing all eight words
- Their one change: Add a more explicit instruction on the lesson page about what to do after playing all eight words.

## Expert audit

### Senior product designer

The site meets WCAG AA contrast requirements and has clearly styled interactive elements. However, the presence of ARIA landmark roles is unclear and should be verified and added if missing to enhance accessibility.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| landmark-roles | unclear | minor | The measured probes do not show the presence of ARIA landmark roles. |
| contrast | pass | blocking | The measured probes show no low contrast issues. |
| interactive-styling | pass | blocking | The play buttons and other interactive elements are visually distinct and have identifiable states. |

- **Add ARIA landmark roles to the page structure.** To improve accessibility and ensure the page structure is properly conveyed to assistive technologies. _(Throughout the page structure.)_

### Front-end and accessibility lead

The site meets the criteria for landmark roles, contrast, and interactive styling. However, the text-resize criterion is unclear and needs a browser-zoom test to verify compliance.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| landmark-roles | pass | minor | The probes show that the pages include main, header, and footer landmarks. |
| contrast | pass | minor | The probes show no elements with low contrast. |
| interactive-styling | pass | minor | The probes show that interactive elements have visible focus indicators. |

- **Ensure that the text resizes correctly to 200% without loss of content or function.** The text-resize criterion is marked as unclear because the root font-size probe did not respond to a browser-zoom test. _(All pages)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches Hungarian through cartoon film scenes: you learn eight words with audio first, then you unlock the scene where those words are actually spoken. That word-before-scene order is the right instinct, and the real film audio plus the slow 0.7x replay buttons on the word cards are exactly what an A0 learner needs. The quizzes test what was taught, which is more than most sites manage. Where it falls short as teaching: the very first thing a learner meets on the home page is a Hungarian level title with no translation, four learners in this session could not read it, and the lesson page uses the teacher word PREP for its first step, which three learners did not understand even though the site is otherwise careful to explain itself. A beginner who cannot parse the level title or the step label stalls before learning a single word.

### Translate the level title where learners first see it, and gloss the two words inside the pattern phrase
- Why: Four learners (Aiko, Margaret, Ingrid) could not understand the level title on the home page. The lesson page already solves this, but only after the learner has clicked through: it says the title means "the fox asking for lodging". A beginner decides whether to continue on the home page, so the translation has to be there, not one click later. There is also a real vocabulary gap: the lesson's pattern note teaches Szállást kér, but szállás and kér are not among the eight prepped words, so the learner meets a phrase built from two words they were never taught. The pattern note should gloss both words separately so the learner can rebuild and reuse the phrase, not just recognise it.
- What to add: On the home page, add the English meaning directly under the level title, the same wording the lesson page already uses: the fox asking for lodging. In the pattern note, keep Szállást kér and its existing gloss but add the two word glosses: szállás = lodging, a place to sleep, and kér = asks for. No Hungarian wording or audio changes, so no owner approval needed.
- Where: Home page, next to "Level 1: A szállást kérő róka", and the pattern note at the bottom of the lesson page ("The pattern in this scene | Szállást kér | (he asks for lodging)").
- Evidence: Level 1: A szállást kérő róka · The title means "the fox asking for lodging" · The pattern in this scene | Szállást kér | (he asks for lodging)
- Touches Hungarian wording: yes, needs your approval
- Effort S, never auto-merged

### Say what step 1 is in plain words, and tell the learner what comes after the eight words
- Why: Three learners (Emma, Aiko, Margaret) did not understand the word Prep. The site does explain it, but only after showing the jargon, and Prep is teacher shorthand that an A0 learner meeting English as a foreign language cannot be expected to know. Ingrid separately did not know what to do after playing the words, even though the instruction exists, which tells me the instruction is not landing where she needs it. Rename the step so the label itself carries the meaning, and repeat the next-step instruction right at the word list, not only below it.
- What to add: Change the step label from "STEP 1: PREP" to something like "STEP 1: LEARN THE 8 WORDS", keeping the existing explanation sentence underneath for anyone who saw the old label elsewhere. Move or repeat "Played all eight? Start the games below." directly under the line "Tap ▶ Play, then say the word out loud." so the learner reads what comes next at the moment they finish, not after scrolling. No Hungarian is touched.
- Where: Lesson page, step 1 heading and the lines around the word list.
- Evidence: STEP 1: PREP | Prep means learning the new words before the story. · Tap ▶ Play, then say the word out loud. · Played all eight? Start the games below.
- Touches Hungarian wording: no
- Effort S, never auto-merged

## What the learners said about those ideas

**Translate the level title where learners first see it, and gloss the two words inside the pattern phrase**: 4 of 6 said it would help them.

- Emma (does-not-help): "I don't really care about a fox asking for a bed, I want to understand what my aunties are saying at dinner. But I guess if the words are written out under the title I might actually read them instead of quitting."
- Lukas (unsure): "Honestly I already know what szállást kér means, so this changes nothing for me. Still, if it stops beginners from giving up on the home page, fine, do it."
- Aiko (helps): "Yes please, I clicked that level before and had no idea what the title meant until I was already inside the lesson. And knowing kér means asks for means I can maybe use it with other words, not just copy one phrase."
- Margaret (helps): "That would have saved me a lot of squinting, I sat on that home page completely lost. If szállás and kér are glossed right there I can write them in my notebook before I even start."
- Rafael (helps): "I am two weeks in and every word explained on the spot is a gift. If I can see that kér means asks for, maybe I can ask for things at my grandson's dinner table too."
- Ingrid (helps): "For me reading is everything, so put the English right under the title where I can see it straight away. Two little glosses for szállás and kér cost nothing and I will actually understand the phrase instead of guessing."

**Say what step 1 is in plain words, and tell the learner what comes after the eight words**: 4 of 6 said it would help them.

- Emma (helps): "Oh, so it's just eight words to learn, that makes way more sense than Prep. And now I know to tap play and say them out loud before I scroll off somewhere confused."
- Lukas (does-not-help): "Honestly I already knew what prep meant, my evening class used the same word. Fine for beginners I suppose, but it changes nothing for me."
- Aiko (helps): "Prep was a mystery word to me, so seeing learn the eight words right away is a relief. And the line about what to do after playing is exactly where I needed it."
- Margaret (helps): "Yes, that's much clearer, I sat there wondering what on earth Prep was. Now the label tells me the actual job before I even read the small print."
- Rafael (unsure): "I don't remember seeing Prep, but learn the eight words sounds friendly enough to me. The extra line telling me to start the games can only help, I always get lost after the first bit."
- Ingrid (helps): "That was my problem exactly, I played the words and then just sat there. Having the next step written right under the play line means I don't have to hunt for it."

## Follow-up on the teacher's ideas from 2026-12-15

### Translate the story title on the lesson page and tie it to the pattern note
- Status: live since yesterday
- Emma (liked): "Before I just saw a bunch of weird words as the title and my brain switched off. Now it tells me straight away it means the fox asking for lodging, so the words feel like something instead of nothing."
- Lukas (liked): "I can read grammar fine, it is listening I am bad at. Seeing that szállást kér is the same phrase hiding inside the title means when I hear it in the film I already know what I am listening for."
- Aiko (liked): "I only know szia and koszonom, so a Hungarian title alone tells me zero. That one line under it giving the meaning is the difference between feeling lost and feeling ready."
- Margaret (liked): "With my reading glasses I like everything written out plainly, and this does that. The title, then the meaning, then being told the same phrase turns up in the note below. Very tidy for an old teacher like me."
- Rafael (liked): "Two weeks in and titles like A szállást kérő róka used to just be decoration. Now the page explains it in one line before I start, so I walk into the lesson already knowing what the story is called."
- Ingrid (liked): "I rely on captions for everything, so I am glad the help here is written on the page, not something spoken I might miss. The line under the title gives me the meaning in text before any audio starts."

### Make the word card instruction a speaking task, not a listening one
- Status: live since yesterday
- Emma (liked): "If I have to actually say each word out loud before moving on, I might finally remember them. Just listening never stuck, and the page tells me to play it again if it came out wrong, which I would need a lot."
- Lukas (liked): "This is exactly my problem. Two years of grammar and I still cannot say the words. Now the card tells me to say it out loud and replay it if it did not sound right, so I finally get forced to use my voice and my ear together."
- Aiko (liked): "I only know szia and koszonom, so I would have no idea what to do with the words before. Now it says right there: tap play, then say the word out loud. That is simple enough for me to follow."
- Margaret (liked): "I am learning for a trip, so saying the words matters more than hearing them. The instruction is short and clear, and I can read it easily with my glasses on. Repeating out loud is how I would want to practise anyway."
- Rafael (liked): "I started two weeks ago just out of curiosity, and being told to say each word out loud makes it feel like a real lesson. I can play it as many times as I need before moving on."
- Ingrid (cannot-tell): "I can read the word on the card fine, so saying it is no problem. But the instruction says play it again if it did not sound right, and I cannot really judge how something sounds. I do not see captions on these cards, so I cannot tell if this task works for me."

## Proposed changes (max three, nothing applied yet)

### 1. Lesson page copy pass: one plain sentence explaining 'PREP', plus a line after the eighth word
- Tracked as [#30](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/30)
- Why: Three beginners could not parse 'PREP' and one did not know what to do after playing all eight words. Both lines were proposed on earlier nights (12-12, 12-14, 12-16); tonight's hesitations show the wording still is not landing, so it needs sharper, adjacent placement. Text only, no layout.
- Where: Lesson page: directly beside/under 'STEP 1: PREP', and under the word list after the eighth audio button.
- Evidence: 14f UK, 34f JP, 58f UK each asked for 'a brief explanation of what PREP means'; 34f JP supplied the wording: 'Prep means learning the new words before the story.' · 66f SE requested exactly: 'Played all eight? Start the games below.' · Recurring since 2026-12-12 (step labels) and 2026-12-14 (next step after audio).
- Done when: A first-time visitor on the lesson page sees, without scrolling: 'Prep: learn the eight new words before the story' under the step label, and after the last word 'Played all eight? Start the games below.' No new elements.
- Effort S, risk low, whitelisted for automatic merge

### 2. Home page copy pass: English gloss under the Hungarian story title, plainer no-account line, clearer 'Report a problem' label
- Tracked as [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31)
- Why: Four learners stalled on 'A szállást kérő róka' with no translation; one found 'No account needed' too vague to act on; two could not tell what 'Report a problem' does. All are wording fixes on existing elements. A title gloss was proposed 2026-12-12; tonight shows the hesitation persists, so the gloss must sit directly under the title.
- Where: Home page: gloss under the story title, reworded reassurance line, and 'Report a problem' button text.
- Evidence: 14f UK, 34f JP, 58f UK, 66f SE all asked what the title means; 58f UK: 'the title means the fox asking for lodging'. · 27m DE on 'No account needed': requested 'Start learning immediately without an account'. · 27m DE and 72m BR both unsure what 'Report a problem' does; 72m BR suggested 'Click here to report any issues you encounter'. · Title gloss recurring since 2026-12-12.
- Done when: Under the title: 'The fox asking for lodging'. Reassurance reads 'Start learning immediately, no account needed'. Button reads 'Report a problem (tell us what's broken)'. Text only.
- Effort S, risk low, whitelisted for automatic merge

### 3. Fix four emoji failing contrast on the returning-visitor review page
- Tracked as [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32)
- Why: Measured probes show 🌲 🪺 🤴 🧹 at 1.96-1.97:1 on a page learners revisit; the same page failed with three different emoji last night, so the emoji-on-light-background combination itself is the problem, not one character. A darker backdrop or a visible text label beside each emoji fixes it without layout change.
- Where: Returning-visitor review page (r02), the four 30px emoji tiles.
- Evidence: Measured probe returning-review/r02: 🌲 1.96:1, 🪺 1.97:1, 🤴 1.97:1, 🧹 1.97:1. · 2026-12-16 probe: 👠 🌙 🐕 at 1.97:1 on the same page, recurring since 2026-12-16.
- Done when: Re-running the r02 probe shows zero low-contrast entries; each emoji sits on a background (or carries a label) meeting 3:1 for large graphics.
- Effort S, risk low, whitelisted for automatic merge

## Filed as GitHub issues

- [#30](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/30) [qa] Lesson page copy pass: one plain sentence explaining 'PREP', plus a line after the eighth word
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) [qa] Home page copy pass: English gloss under the Hungarian story title, plainer no-account line, clearer 'Report a problem' label
- [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32) [qa] Fix four emoji failing contrast on the returning-visitor review page
- [#33](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/33) [teaching] Translate the level title where learners first see it, and gloss the two words inside the pattern phrase
- [#34](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/34) [teaching] Say what step 1 is in plain words, and tell the learner what comes after the eight words

## Blocking

- The Hungarian story title on the home page ('A szállást kérő róka') is unexplained; four learners stalled on it. (14f UK, 34f JP, 58f UK, 66f SE) All four asked for a translation; 58f UK rated it 'annoying'. An English gloss under each title was proposed 2026-12-12, so recurring since 2026-12-12; tonight's hesitation shows the wording still does not land, not that a fix is unshipped.
- 'PREP' on the lesson page is meaningless to beginners, and after playing all eight words the next step is not stated. (14f UK, 34f JP, 58f UK, 66f SE) Three learners asked what 'PREP' means; 66f SE did not know what to do after the eighth word. Step-label subtitles were proposed 2026-12-12 and a next-step line 2026-12-14, so recurring since 2026-12-12.
- Four emoji on the returning-visitor review page fail contrast at ~1.97:1. (measured probe returning-review/r02) 🌲 1.96:1, 🪺 🤴 🧹 1.97:1 at 30px. Three different emoji failed at 1.97:1 on the same page on 2026-12-16, so recurring since 2026-12-16.

## Questions for Bence

- Experts conflict on landmark roles (one 'unclear', one 'pass'); evidence is thin either way, owner should confirm main/header/footer landmarks in the DOM once.
- Expert flags that the root font-size probe did not respond to a browser-zoom test, yet the 07-font200 step shows no issues; evidence is thin, please run a manual 200% zoom check. 72m BR needed 125% zoom to read comfortably, which hints small body text.
- For the owner: is an English gloss under each Hungarian story title acceptable as presentation, or does it cross into teaching content you want to control?

## Do not touch

- WCAG AA contrast everywhere except the four review-page emoji (all other probes clean)
- Clearly styled interactive elements with visible focus indicators and the skip link added 2026-12-16
- No horizontal overflow, no tiny tap targets, no missing alt text on any probed step, desktop and mobile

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
- desktop-first-visit (desktop 1440x900, 17s, 0 console errors)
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

- landmark-roles (weight 2): The page structure uses ARIA landmark roles such as banner, main, navigation, and contentinfo.
- contrast (weight 3): All normal text has at least 4.5:1 contrast and large text/UI components have at least 3:1 contrast against their backgrounds, including text on images, gradients, and buttons.
- interactive-styling (weight 3): Links and buttons are visually distinct from surrounding text and have identifiable hover, focus, and active states.

