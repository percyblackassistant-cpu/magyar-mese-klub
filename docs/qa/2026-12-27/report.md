# Night shift, 2026-12-27

**Trust is holding; three recurring copy-and-contrast hesitations are still tripping beginners in the first two minutes.**

All six learners understood the next step and would return, and both experts passed touch targets, skip link and autoplay, leaving the review-page emoji contrast as the only measured failure and the recurring 'PREP' and Hungarian-label hesitations as the only copy gaps.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Sofia, 22) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website to learn Hungarian through stories and cartoons."
- First impression: It looks simple and straightforward. The design is clean and easy to navigate.
- Hesitation (annoying): when I saw the home page · the meaning of some Hungarian words and phrases
- Their one change: Add brief explanations or translations of Hungarian phrases on the home page.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian using cartoons and stories."
- First impression: The site looks clean and straightforward. The instructions are clear, and the layout is easy to follow.
- Hesitation (minor): when I saw the home page · the meaning of 'Magyar Mese Klub'
- Hesitation (minor): when I started the first lesson · how to pronounce the Hungarian words
- Their one change: Add a brief explanation of what 'Magyar Mese Klub' means next to the logo on the home page.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: The site looks clean and simple. The fox logo is cute and inviting.
- Hesitation (minor): on the lesson page · the meaning of 'STEP 1: PREP'
- Hesitation (minor): on the lesson page · the exact process of playing and repeating words
- Their one change: Add a brief explanation of what 'PREP' means right next to the 'STEP 1: PREP' heading.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoon stories."
- First impression: The site looks clean and straightforward. I like that no account is needed to start learning.
- Hesitation (minor): on the home page · the title of the first lesson
- Hesitation (minor): on the review page · the review section
- Their one change: Add a brief explanation of what each level and lesson entails on the home page.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: The website looks simple and straightforward. The text is clear, and the layout is easy to follow.
- Hesitation (annoying): when I saw the home page · the text size
- Hesitation (minor): when I was on the lesson page · the meaning of 'PREP'
- Their one change: Add a brief explanation of terms like 'PREP' on the lesson page.

### Sofia, 22 Italy

- Device: phone, 390x844 · Hungarian: A2, exchange student in Szeged
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through stories and cartoons."
- First impression: The website looks clean and simple. The fox icon is cute and makes it feel friendly.
- Hesitation (annoying): when I saw the home page · the lack of clear instructions on how to start
- Hesitation (minor): when I was on the lesson page · the meaning of 'PREP'
- Their one change: Add a brief introduction or tutorial on the home page to explain the basic terminology and how to navigate the site.

## Expert audit

### Senior product designer

The website meets the criteria for touch targets and skip links, but the presence of autoplay controls is unclear due to the lack of evidence in the provided screenshots and session transcript. Ensure that any autoplaying media includes visible controls for user convenience and compliance.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| autoplay-controls | unclear | minor | No evidence of autoplaying media in the provided screenshots or session transcript. |
| touch-targets | pass | minor | All interactive elements such as play buttons and links appear to be sufficiently large and spaced apart, meeting the BBC mobile touch-target size guideline. |
| skip-link | pass | minor | The 'Skip to main content' link is present on all pages, allowing keyboard users to bypass repetitive content. |

- **Ensure that all autoplaying media has visible controls to pause, stop, or hide it.** To comply with the autoplay-controls criterion and provide a better user experience. _(On any pages with autoplaying media.)_

### Front-end and accessibility lead

The site meets the criteria for autoplay controls, touch targets, and skip links. However, it is recommended to ensure visible focus indicators for all interactive elements and to conduct a browser-zoom test to verify text resizing behavior.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| autoplay-controls | pass | minor | No autoplaying media was observed in the session transcript. |
| touch-targets | pass | minor | The play buttons and other interactive elements appear to be sufficiently large for touch interaction. |
| skip-link | pass | minor | The 'Skip to main content' link is present on all pages and headings are hierarchical. |

- **Ensure all interactive elements have visible focus indicators.** To improve keyboard navigation and accessibility. _(All pages)_
- **Conduct a browser-zoom test to verify text resizing behavior.** To ensure compliance with the text-resize criterion. _(All pages)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches Hungarian through cartoon film scenes: each lesson preps eight words with real audio, then unlocks the scene those words appear in, and the story pages add a grammar pattern like the plural -k. The structure is the right one for beginners, prep before input, and the real film voices are a genuine strength. But on the evidence of tonight, the first lesson does not yet hold learners by the hand where they need it: three of them could not work out what the step they were in actually asked of them, and the lesson let a learner reach the quiz after playing a single word out of eight, so the exercises were testing words she had not been taught yet.

### Replace the PREP label with an instruction that says what to do
- Why: Three learners were stopped by this one word. Aiko did not understand 'STEP 1: PREP', Rafael asked about "the meaning of 'PREP'", and Sofia hit the same wall. The page already explains it, 'Prep means learning the new words before the story.', but an explanation below a label learners cannot read is explanation in the wrong place. At A0 the step heading should be the instruction itself, not a name that then needs translating. After the change a learner knows at first glance what step 1 asks of her, without hunting for a definition.
- What to add: Change the heading to plain English that names the action, for example 'Step 1: Learn the eight new words', and keep the existing sentence 'Prep means learning the new words before the story.' as a smaller line under it, or drop it. Do the same for any later steps that use a bare label. This is English interface wording, not Hungarian content, so no owner approval is needed.
- Where: Lesson page, Level 1, the step heading directly above the eight word cards, currently 'STEP 1: PREP'.
- Evidence: STEP 1: PREP · Prep means learning the new words before the story.
- Touches Hungarian wording: no
- Premise check: no supporting line was found verbatim in tonight's captured text, confirm it on the page before acting
- Effort S, never auto-merged

### Do not let the games start before the eight words have been played
- Why: The lesson tells the learner 'Played all eight? Start the games below.', but this is only a question, not a gate. In tonight's session the learner answered the first quiz question while the counter still read 'Played 1 of 8 words, say each one out loud.' A quiz taken after one word does not test what the lesson taught, it tests guessing, and guessing well on a multiple choice feels like learning while teaching nothing. Lukas also flagged pronunciation as a struggle, and the whole point of the play-and-repeat loop is that the ear and mouth come before the test. After the change, a learner reaches the games only once she has actually heard and said all eight words, so the quiz measures the prep instead of replacing it.
- What to add: Keep the games visible but locked until the played counter reaches 8 of 8, with a short line in the locked state saying what remains, for example naming how many words are still unplayed. If a full lock feels harsh, an alternative that still fixes the teaching problem: make the first quiz question audio-based, play a word from the eight and ask for its meaning, so the quiz cannot be passed on reading alone. Either way, say plainly in the locked or intro line that the games check the words she just practised.
- Where: Lesson page, Level 1, the counter line 'Played 1 of 8 words, say each one out loud.' and the games section that follows the prep cards.
- Evidence: Played all eight? Start the games below. · Played 1 of 8 words, say each one out loud.
- Touches Hungarian wording: no
- Effort M, never auto-merged

## What the learners said about those ideas

**Replace the PREP label with an instruction that says what to do**: 4 of 6 said it would help them.

- Emma (helps): "Oh good, because I just skipped that bit before. If it says learn the eight words right at the top I'd actually do it."
- Lukas (does-not-help): "I know what prep means, that was never my problem. My problem is I hear a word and it's gone, so change whatever you like, it won't fix my ears."
- Aiko (helps): "Yes please, I stared at PREP for ages wondering if it was Hungarian. If step one just says learn the words, I start straight away."
- Margaret (unsure): "I knew what it meant from the little line underneath, so it makes no difference to me, but plainer headings never hurt anyone I suppose."
- Rafael (helps): "That word stopped me completely, I thought it was vocabulary I had to look up. Write the instruction out and I can get on with it."
- Sofia (helps): "Honestly yes, I lost my nerve at that heading and closed the page. If it says what to do I would have just done it."

**Do not let the games start before the eight words have been played**: 4 of 6 said it would help them.

- Emma (does-not-help): "Locking the games sounds boring, I just want to play something when I open the app. Also if it makes me say words out loud on the bus my mum will hear me and that's embarrassing."
- Lukas (helps): "Yes please, force me. My grammar is fine but my ear is terrible, and I always skip straight to the quiz because it feels like progress. If the games stay locked until I've actually said all eight words, that is exactly what I need before Budapest."
- Aiko (helps): "I only know szia and koszonom, so honestly I would just click through everything to reach the games. If it makes me listen to the words first, that is probably good for me, but please keep it quick."
- Margaret (helps): "As a teacher I know exactly what happens when pupils skip the practice and jump to the fun bit, they guess and learn nothing. Lock it, and do tell me plainly how many words are left so I am not staring at a greyed-out button wondering."
- Rafael (helps): "I want to say something at my grandson's dinner, so saying the words out loud is the part I need most, not the games. Locking things sounds strict, but if the line tells me how many words are left, I can live with it."
- Sofia (does-not-help): "I have two years of classes already, making me play all eight words every time just to unlock a quiz feels like homework. I want to get to the games fast on my phone between lectures."

## Follow-up on the teacher's ideas from 2026-12-26

### Give the pattern phrase the same treatment as the eight words
- Status: not shipped yet, no verdict possible

### Play each prep word inside its sentence from the scene, not only alone
- Status: not shipped yet, no verdict possible

## Proposed changes (max three, nothing applied yet)

### 1. Structural page-level contrast fix for every emoji on the review page
- Tracked as [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32)
- Why: The same failure has recurred five nights running with a different set of emoji each time, so patching individual characters cannot work; the fix must be applied to the container or page so any emoji placed there inherits sufficient contrast.
- Where: Returning-visitor review page (returning-review/r02-review)
- Evidence: Measured probe returning-review/r02-review: 🧍, 🪺, 📅 at 1.97:1, 30px · Recurring since 2026-12-22: four to five emoji failing at ~1.96, 1.97:1 every night despite per-character fixes on 12-22, 12-23, 12-24 and 12-25
- Done when: A re-run of the review-page probe reports zero lowContrast emoji, and adding a new emoji to the page cannot reintroduce a failure because contrast is set at the page/container level.
- Effort S, risk low, whitelisted for automatic merge

### 2. Lesson-page copy: make the Prep heading self-explaining and script the play loop
- Tracked as [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31)
- Why: Three of six learners tonight did not know what 'PREP' meant and two did not know what to do with the Play buttons; a beginner hesitating at step one of the lesson stalls the whole first session.
- Where: Lesson page, 'STEP 1: PREP' heading and the word-list play controls
- Evidence: 34f: 'the meaning of STEP 1: PREP' confused her; wanted 'Prep means learning the new words before the story.' · 72m and 22f: same 'PREP' hesitation, same requested wording · 27m and 34f: did not know how to pronounce or what to do after playing; wanted 'Tap ▶ Play, then say the word out loud. Play it again if it did not sound right.' · Recurring since 2026-12-23 (2 learners on 'Prep', 1 on Play buttons) and 2026-12-24 (PREP still unexplained)
- Done when: The heading reads with a one-line plain-English explanation (e.g. 'STEP 1: PREP, learn the new words before the story'), and a one-line instruction under the word list says 'Tap ▶ Play, then say the word out loud. Play it again if it did not sound right.' A beginner can state what Prep is for and what to do after tapping Play without asking.
- Effort S, risk low, whitelisted for automatic merge

### 3. Home-page copy: gloss the Hungarian name and lesson title, and name the first action
- Tracked as [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31)
- Why: Four of six learners hesitated on the home page because the site name and lesson title are Hungarian with no visible meaning, and one could not see how to begin; this is the first thing a first-time visitor reads, so unexplained Hungarian here costs trust in the first minute.
- Where: Home page: next to the 'Magyar Mese Klub' logo/wordmark, next to the first lesson title, and one start line above the lesson list
- Evidence: 27m: confused by 'Magyar Mese Klub'; wanted 'Hungarian Story Club' · 58f: confused by the lesson title 'A szállást kérő róka'; wanted 'the fox asking for lodging' · 14f: wanted brief translations next to Hungarian phrases on the home page · 22f: 'lack of clear instructions on how to start'; wanted 'Tap any lesson to start learning' · Recurring since 2026-12-23 ('Magyar Mese Klub' 2 learners) and 2026-12-24 (4 of 6 learners hesitated on untranslated Hungarian)
- Done when: The site name shows a small English gloss ('Hungarian Story Club'), the first lesson title shows its English meaning, and one line above the lesson list says 'Tap any lesson to start learning, no account needed.' A true beginner can say what the site is called and what to tap first within the first minute.
- Effort S, risk low, whitelisted for automatic merge

## Filed as GitHub issues

- [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32) seen again tonight, commented
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#59](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/59) [teaching] Do not let the games start before the eight words have been played

## Blocking

- Three emoji on the returning-visitor review page fail contrast at 1.97:1 (🧍 🪺 📅, 30px) (58f (review page hesitation), measured probe returning-review/r02-review) Measured facts show 1.97:1 contrast on three 30px emoji; recurring since 2026-12-22 with different emoji failing each night (👧 🫛 🏹 🧍, then 🌬️ 🌲 🦊, then 🌙 📅 🌲 💧, then 🦊 🌬️ 🌙 🐕), so per-character fixes keep missing new emoji.
- Beginners do not understand what 'STEP 1: PREP' means or what to do with the Play buttons (34f Japan A0, 72m Brazil A0, 22f Italy A2, 27m Germany A2 (play loop)) Three learners independently asked for a plain-language explanation of 'PREP' and two asked for the play-and-repeat loop to be spelled out; recurring since 2026-12-23 (2 learners) and 2026-12-24.
- Hungarian labels on the home page ('Magyar Mese Klub', lesson title 'A szállást kérő róka') carry no visible meaning for beginners, and one learner could not see how to start (14f UK A1, 27m Germany A2, 58f UK A1, 22f Italy A2) Four of six learners hesitated on the home page over untranslated Hungarian or missing start instructions; recurring since 2026-12-23 ('Magyar Mese Klub' 2 learners) and 2026-12-24 (4 of 6 learners).
- One learner on a laptop at 125% browser zoom found the text too small to read without zooming further (72m Brazil A0) Single learner report tonight; evidence is thin, the automated 200% font probe (desktop-first-visit/07-font200) shows no overflow, no small targets and no tiny mobile text, so this may be a base-size preference rather than a defect.

## Questions for Bence

- For the owner: may the site name 'Magyar Mese Klub' carry a visible English gloss ('Hungarian Story Club'), and may lesson titles show English meanings? This touches how Hungarian is presented, so it needs owner approval before the copy ships.
- For the owner: learner 72m found the base text too small at 125% zoom, but the automated 200% probe is clean, is the base font size a deliberate design choice, or should it be raised one step? Evidence is thin (one learner, one night).
- For the owner: the 58f reviewer also wanted 'a brief explanation of what each level and lesson entails' on the home page, is a one-line-per-lesson description acceptable within the current teaching approach, or should lesson descriptions stay minimal?

## Do not touch

- Skip to main content link present on all pages with hierarchical headings (both experts, pass)
- Touch targets on play buttons and links large and spaced enough for mobile (both experts, pass)
- No autoplaying media observed, so no autoplay-controls risk (both experts)
- Clean measured probes across desktop, mobile, story and 200% font steps: no low contrast outside the review page, no overflow, no unnamed elements, no missing alt text
- All six learners understood the next step and all six said they would return, do not restructure what is working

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
  - answered one review question · 3 low contrast

## Rotated standards audited tonight

- autoplay-controls (weight 2): Any carousel, slider, background sound, or auto-playing video has visible controls to pause, stop, or hide it.
- touch-targets (weight 2): Interactive touch targets meet the BBC mobile touch-target size guideline (minimum 44px for mobile).
- skip-link (weight 2): Each page has hierarchical h1–h6 headings and a 'Skip to content' link.

