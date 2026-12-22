# Night shift, 2026-12-22

**Trust is holding and every learner found the next step, but three stubborn issues remain: the review-page emoji contrast keeps regressing, text resize is still unverified, and the home page still doesn't answer 'account?' and 'what first?' in one breath.**

The two experts agree on skip-link and headings (pass) but contradict each other on landmark roles (one fail, one pass, with probe evidence supporting the pass), and both leave text-resize untested while tonight's learners supply the missing human evidence.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Deniz, 41) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: It looks simple and straightforward. The design is clean and easy to navigate.
- Hesitation (annoying): when I first landed on the home page · the title and description were a bit long and I wasn't sure if I needed an account
- Their one change: Shorten the title and description on the home page to make it more concise.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoon stories."
- First impression: The site looks clean and straightforward. The design is simple, and the instructions seem clear.
- Hesitation (annoying): when I saw the home page · the lack of a clear call-to-action
- Hesitation (minor): when I landed on the lesson page · the layout of the words and play buttons
- Their one change: Add a prominent 'Start your first lesson now' button on the home page.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoon stories."
- First impression: The website looks clean and organized. The instructions are clear and easy to understand.
- Hesitation (annoying): after clicking the play button · the lack of immediate feedback on whether I pronounced the word correctly
- Their one change: Add a feedback mechanism for pronunciation practice on the lesson page.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoon stories."
- First impression: The site looks clean and straightforward. The instructions are clear, and it seems easy to start learning.
- Hesitation (minor): on the home page · the meaning of 'A szállást kérő róka'
- Hesitation (minor): on the lesson page · how to pronounce the words
- Their one change: Add a brief explanation of the title 'A szállást kérő róka' on the home page.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **yes** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through stories and cartoons."
- First impression: The website looks clean and straightforward. The text is a bit small, but the layout is simple and easy to follow.
- Hesitation (annoying): when I first landed on the home page · the small text and the many words I did not understand
- Hesitation (annoying): when I tried to enlarge the text · the text did not get bigger when I zoomed in
- Their one change: Make the text larger or ensure it scales properly when zooming in.

### Deniz, 41 Turkey

- Device: tablet, 820x1180 · Hungarian: B1, strong grammar, weak listening
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A language learning website for Hungarian using cartoons and stories."
- First impression: The site looks clean and straightforward. The use of cartoons and stories seems engaging for learning a new language.
- Hesitation (minor): when I saw the home page · the lack of clear instructions on how to start
- Their one change: Add a brief instruction under the title on the home page explaining how to start.

## Expert audit

### Senior product designer

The site has a functional skip link and proper headings, but it lacks ARIA landmark roles. The text-resize criterion could not be verified due to px-based CSS. Adding ARIA landmark roles will improve accessibility and compliance with modern web standards.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| skip-link | pass | minor | The session transcript shows 'Skip to main content' link in multiple steps. |
| text-resize | unclear | minor | The harness note indicates that the text-resize question was not tested due to px-based CSS. |
| landmark-roles | fail | annoying | The measured probes show that the page structure uses main, header, and footer landmarks but does not explicitly mention ARIA landmark roles such as banner, navigation, and contentinfo. |

- **Add ARIA landmark roles to the page structure.** To ensure the page is fully accessible and meets modern web standards. _(In the HTML structure of the pages.)_

### Front-end and accessibility lead

The site meets the criteria for skip links and landmark roles, but the text-resize criterion is unclear due to the absence of a browser-zoom test. Ensuring text resizes properly to 200% will help meet accessibility standards.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| skip-link | pass | minor | The session transcript shows 'Skip to main content' link in multiple steps and the measured probes confirm the presence of skipLink in all steps. |
| text-resize | unclear | minor | The harness note 'inconclusive: px-based CSS' indicates that the text-resize question was not tested. A browser-zoom test is needed to settle this. |
| landmark-roles | pass | minor | The measured probes show the presence of main, header, footer, and mainCount in all steps, indicating the use of ARIA landmark roles. |

- **Ensure that the text resizes properly to 200% using a browser-zoom test.** To comply with the WCAG 2.2 criterion for text resizing. _(All pages)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches Hungarian through cartoon film scenes: you learn eight words first, then you get to watch the scene those words actually appear in, with real film audio, speed control and Hungarian captions. That word-then-scene structure is exactly right for beginners, and the listening quiz ('Which picture did you hear?') tests what was actually taught. The Vuk story page even adds a grammar note ('The plural: -k') for the longer versions, which is a sensible tiered progression. Two teaching weaknesses stand out. First, pronunciation: the only instruction is to play the audio and repeat, with no hint about stress or how Hungarian letters sound, so learners who cannot hear a model well are stuck. Second, the grammar pattern is buried at the bottom of a long page and the lesson claims the title contains the pattern phrase, but the title form (kérő) is not the same word as the pattern form (kér), and nothing on the page explains the difference. A beginner cannot make that connection alone.

### Explain how the pattern phrase appears inside the title
- Why: The lesson header promises a connection that the page never delivers: it says 'Szállást kér ... is the same phrase inside it', but the title is 'A szállást kérő róka', which contains kérő, not kér. A beginner sees two different word shapes and cannot bridge them, which is exactly what Margaret reported: 'the meaning of 'A szállást kérő róka' (on the home page)'. The pattern note at the bottom starts to explain ('Szállást kér | (he asks for lodging)') but never mentions the -ő form sitting in the title. Add one or two sentences to the pattern note: after '(he asks for lodging)', state that kérő means 'asking, the one who asks', so 'A szállást kérő róka' reads word by word as 'the lodging asking fox'. The Hungarian wording stays exactly as it is; this only adds explanation, so no owner approval is needed.
- What to add: A short line under the existing gloss: kérő is kér plus -ő, the doer of the action, so the title means literally 'the fox asking for lodging'. Then ask the learner to read the title aloud once before starting Step 1.
- Where: Lesson 1 pattern note, 'The pattern in this scene' block at the bottom of the lesson page
- Evidence: The title means "the fox asking for lodging". Szállást kér, glossed in the pattern note below, is the same phrase inside it. · The pattern in this scene | Szállást kér | (he asks for lodging)
- Touches Hungarian wording: yes, needs your approval
- Effort S, never auto-merged

### Add pronunciation guidance to the prep step, starting with first-syllable stress
- Why: The prep step's only support is 'Tap ▶ Play, then say the word out loud. Play it again if it did not sound right.' That assumes the learner can already judge what 'right' sounds like, and Margaret said plainly that she struggled with 'how to pronounce the words (on the lesson page)'. Hungarian stress is completely regular, always on the first syllable, which is one sentence of teaching that instantly improves every word a learner says on this site. Add that rule above the word list, and mark the stressed syllable in each word's display, for example showing zsák, KAkas, tolvaj with the stressed part in bold. After this change a learner can say all eight words with correct stress even when away from the audio, which they cannot do now.
- What to add: One line: 'Hungarian words always stress the first syllable.' Then bold the first syllable in each of the eight words on the cards. If the audio for a word is longer than the word itself, add a one-line hint of what else the recording contains so learners know what they are listening to.
- Where: Lesson 1, STEP 1: PREP, above and inside the eight word cards
- Evidence: Tap ▶ Play, then say the word out loud. Play it again if it did not sound right. · Margaret: how to pronounce the words (on the lesson page)
- Touches Hungarian wording: no
- Effort M, never auto-merged

## What the learners said about those ideas

**Explain how the pattern phrase appears inside the title**: 4 of 6 said it would help them.

- Emma (helps): "Oh good, because I saw kér in the lesson and then the title had kérő and I thought I'd copied it wrong. If someone just tells me it's the asking fox, I can say that at my nan's next dinner."
- Lukas (helps): "Honestly I got stuck on exactly that, two years of evening class and I still stared at kérő wondering where the kér went. One line explaining the -ő would have saved me ten minutes of doubt."
- Aiko (helps): "Yes please, I only know szia and köszönöm, so seeing kérő when the lesson said kér made me feel lost before the cartoon even started. If it says it means the one who asks, I can read the title out loud and feel like I understood something."
- Margaret (helps): "That was my exact question, so yes, this fixes it for me. I'd happily read the title aloud once if I knew word by word what I was saying."
- Rafael (unsure): "I'm two weeks in and honestly the fox part is enough for me, I just want to say something nice at my grandson's dinner. But I suppose if it's only a line or two, it won't scare me off, my screen is already zoomed in anyway."
- Deniz (does-not-help): "I read Hungarian news every day, kérő as the doer form is obvious to me, I'd skip that line entirely. What I actually need is more listening practice, not another gloss under the title."

**Add pronunciation guidance to the prep step, starting with first-syllable stress**: 5 of 6 said it would help them.

- Emma (helps): "Okay, first syllable, got it. Honestly anything that stops me sounding completely wrong at my aunt's table is worth it."
- Lukas (helps): "That is exactly my problem, I read the words fine but say them wrong. If the stressed part is marked I can practice on the train without the audio."
- Aiko (helps): "I had no idea there was even a rule, nobody told me. If it is always the first part that is easy to remember, please add it."
- Margaret (helps): "Yes please, that was precisely my difficulty, I could see the words but not know how to say them. One simple rule I can actually manage."
- Rafael (helps): "Good, because I have been guessing and my grandson laughs at me. If I can say the words right even without pressing play, that helps an old man a lot."
- Deniz (does-not-help): "I already know the stress rule, that is beginner stuff. The hint about what the recording contains might be mildly useful, the rest does nothing for me."

## Follow-up on the teacher's ideas from 2026-12-21

### Replace 'Prep' with plain wording that says what the learner will do
- Status: not shipped yet, no verdict possible

### Prompt the spoken repetition at each word, not in a distant instruction line
- Status: not shipped yet, no verdict possible

## Proposed changes (max three, nothing applied yet)

### 1. Fix the review-page emoji contrast at the page level, not per tile
- Tracked as [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32)
- Why: Emoji at 1.96:1 are unreadable for low-vision users and make the trust-building review page look unfinished. Four consecutive tile-level fixes have each missed new emoji, so the fix must stop depending on which emoji appear.
- Where: Returning-visitor review page: darken the tile background or add a high-contrast text label behind every emoji tile, so any future emoji passes by construction
- Evidence: Measured probe returning-review/r02: 👧 🫛 🏹 🧍 at 1.96-1.97:1, 30px · Recurring since 2026-12-16; tile-level fixes on 12-17, 12-18, 12-19 and 12-21 each left different emoji failing
- Done when: Probe on returning-review shows zero lowContrast entries, and the fix is structural (page/tile level) so swapping emoji cannot regress it.
- Effort S, risk low, whitelisted for automatic merge

### 2. Verify and finish the text-resize fix with a real 200% probe
- Tracked as [#48](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/48)
- Why: An older learner tried to enlarge text and could not, which blocked comfortable reading on the first screen. The px-to-relative-units change shipped yesterday but tonight's evidence suggests it is incomplete or unverified, and the automated check was skipped.
- Where: Global CSS audit: confirm every font size across home, lesson, story and review pages uses relative units; then run the 200% browser text-resize probe that was previously skipped
- Evidence: 72m BR: 'the text did not get bigger when I zoomed in', severity annoying · Front-end lead: text-resize 'unclear: px-based CSS', browser-zoom test needed · Recurring since 2026-12-21; evidence is thin and conflicting (fix shipped 12-21 but learner still blocked and harness note still says px-based)
- Done when: A completed 200% text-resize probe (not skipped) on home, lesson, story and review pages shows no overflowX and no clipped or unchanged text; 72m's zoom scenario reproduced manually at 125% and 200%.
- Effort M, risk medium, needs your approval

### 3. Home page copy: cut the intro to one line that closes the account question and names the first action
- Tracked as [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31)
- Why: Three of six learners hesitated in the first minute on the home page: unsure about accounts, unsure what to do first, and put off by a long title-plus-description block. This is copy and spacing only, no layout change.
- Where: Home page intro block: shorten the description and end with one plain line, e.g. 'No account needed. Tap any lesson to start.'
- Evidence: 14f UK: 'wasn't sure if I needed an account'; exact words that would have helped: 'No account needed. Tap any lesson to start.' · 27m DE: 'lack of a clear call-to-action' · 41m TR: 'no clear instructions on how to start'; wanted 'Tap any lesson to start learning' · Recurring since 2026-12-17; earlier copy passes shipped but the hesitation is still reported by three learners tonight
- Done when: A first-time visitor can quote, within 30 seconds of landing, whether an account is needed and what to tap first; the intro block is one short sentence plus the action line, verified by the next learner round.
- Effort S, risk low, whitelisted for automatic merge

## Filed as GitHub issues

- [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32) seen again tonight, commented
- [#48](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/48) [qa] Verify and finish the text-resize fix with a real 200% probe
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#33](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/33) seen again tonight, commented
- [#43](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/43) seen again tonight, commented

## Blocking

- Four emoji on the returning-visitor review page fail contrast at ~1.96-1.97:1 (👧 🫛 🏹 🧍, 30px) (low-vision and returning visitors) Measured probe returning-review/r02 shows four lowContrast entries; recurring since 2026-12-16 with different emoji failing each night despite four tile-level fix attempts (12-17, 12-18, 12-19, 12-21).
- Browser text resize does not work for at least one learner, and the automated 200% check is inconclusive (72m Brazil (zoomed to 125%, text did not grow)) 72m BR: 'the text did not get bigger when I zoomed in', severity annoying; front-end lead: text-resize 'unclear, px-based CSS untested'. Evidence is thin and conflicting: a px-to-relative-units change shipped 2026-12-21, yet tonight's learner still could not enlarge text and the harness note still says px-based. Recurring since 2026-12-21.
- First-minute home page hesitation: learners are unsure whether an account is needed and what the first action is, and find the title/description too long (14f UK, 27m DE, 41m TR) 14f: 'wasn't sure if I needed an account', wanted 'No account needed. Tap any lesson to start.'; 27m: 'lack of a clear call-to-action'; 41m: 'no clear instructions on how to start'. Recurring since 2026-12-17 across three shipped copy passes, so the hesitation itself persists on the live page.

## Questions for Bence

- For the owner: 34f Japan asked for feedback on whether her pronunciation was correct. That is a new feature (possibly backend), so it is not proposed; does the owner want pronunciation checking on the roadmap, or should the lesson copy stay with 'Play it again if it did not sound right'?
- For the owner: 58f UK still hesitated on the Hungarian title 'A szállást kérő róka' even though an English gloss shipped on 12-17/12-19. Is the gloss prominent enough, or does the owner consider the title itself teaching content that must stay unexplained on the home page?
- Why did the 12-21 px-to-relative-units change not resolve 72m's zoom problem, and why does the harness still report px-based CSS? The discrepancy needs settling before trusting the text-resize acceptance test.

## Do not touch

- Skip link and headings: both experts pass, transcript and probes confirm 'Skip to main content' present in all steps
- Landmark structure: probes show main, header and footer present in all steps; the one expert 'fail' is contradicted by the other's pass, so leave untouched
- All six learners understood the next step on first visit (understood_next_step: yes across the board)
- Clean measured probes elsewhere: no low contrast, small targets, missing alt text or horizontal overflow on home, lesson, play, quiz, story or mobile steps
- Lesson flow after the 12-21 copy pass: play and quiz steps produced no new hesitations about what to do next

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

- skip-link (weight 2): Each page has hierarchical h1–h6 headings and a 'Skip to content' link.
- text-resize (weight 2): Text survives a browser zoom to 200% with no loss of content or function. Only a real browser-zoom test can settle this; the root font-size probe cannot, so mark unclear when that test did not run.
- landmark-roles (weight 2): The page structure uses ARIA landmark roles such as banner, main, navigation, and contentinfo.

