# Night shift, 2026-12-21

**Solid baseline; the real debt is the review-page emoji contrast, unresizable text, and jargon ('Prep', Hungarian name) that copy passes keep missing.**

Learners were uniformly positive (clarity 3-4, trust 3-4, all would return) while both experts passed most criteria; the only expert doubt is text-resize, which matches two learners' complaints tonight.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Ingrid, 66) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoons."
- First impression: It looks like a language learning site with cartoons. The design is simple and clear.
- Hesitation (annoying): when I saw the home page · the Hungarian text
- Their one change: Add a brief explanation in English on the home page to clarify what the site is about.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website to learn Hungarian through stories and cartoons."
- First impression: The site looks clean and straightforward. The design is simple, and the instructions seem clear.
- Hesitation (minor): on the home page · the meaning of the Hungarian text
- Hesitation (minor): on the lesson page · the purpose of the play buttons
- Their one change: Add English translations next to the Hungarian text on the home page to make it more accessible.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: The website looks clean and simple. The fox logo is cute and inviting.
- Hesitation (annoying): on the home page · I did not understand what 'Prep' means.
- Hesitation (minor): on the lesson page · I did not understand the meaning of the Hungarian words.
- Their one change: Add a brief explanation of terms like 'Prep' on the home page.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoon stories."
- First impression: The site looks clean and straightforward. The instructions are clear, and it seems easy to start learning.
- Hesitation (annoying): when trying to increase the text size · the text did not respond to the browser's text size adjustment
- Their one change: Make the text size adjustable for better accessibility.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: The site looks clean and simple. The text is a bit small, but the layout is clear.
- Hesitation (annoying): first screen · the small text
- Hesitation (minor): lesson screen · what to do after clicking the play button
- Their one change: Make the text larger or add an option to increase text size.

### Ingrid, 66 Sweden

- Device: laptop, 1440x900 · Hungarian: A1, evening class, hard of hearing and uses captions everywhere
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through stories and cartoons."
- First impression: The website looks clean and straightforward. The fox icon is cute and makes it feel friendly.
- Hesitation (minor): when I saw the home page · the meaning of 'Magyar Mese Klub'
- Hesitation (minor): when I started the lesson · the meaning of 'PREP'
- Their one change: Add a brief explanation of terms like 'PREP' directly next to them on the lesson page.

## Expert audit

### Senior product designer

The site generally meets the criteria for media alternatives and touch targets. However, the presence of autoplay controls is unclear and should be verified. Ensuring visible controls for autoplaying media and verifying the availability of transcripts or audio-described versions for media content will help meet the standards.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| media-alternatives | pass | minor | The session transcript mentions that the tales are read by a synthetic Hungarian voice, implying that audio alternatives are available. |
| autoplay-controls | unclear | minor | No evidence of autoplaying media in the provided screenshots or session transcript. |
| touch-targets | pass | minor | The play buttons and other interactive elements appear to be sufficiently large for touch interaction. |

- **Ensure that any autoplaying media has visible controls for pausing, stopping, or hiding it.** To comply with the autoplay-controls criterion and provide a better user experience. _(On any pages with autoplaying media.)_
- **Verify that all media content has visible links to transcripts or audio-described versions.** To comply with the media-alternatives criterion and ensure accessibility. _(On all pages with media content.)_

### Front-end and accessibility lead

The site generally meets the criteria for media alternatives, autoplay controls, and touch targets. However, the text-resize criterion is unclear due to the use of px-based CSS, which needs to be addressed to ensure full accessibility compliance.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| media-alternatives | pass | minor | The session transcript mentions that the tales are read by a synthetic Hungarian voice, implying that the audio content is accessible. |
| autoplay-controls | pass | minor | The session transcript shows that the play buttons change to '▶ Playing' when activated, indicating visible controls for audio playback. |
| touch-targets | pass | minor | The session transcript and screenshots show that the play buttons and other interactive elements are large enough to be easily tapped on a mobile device. |
| text-resize | unclear | minor | The harness note indicates that the text-resize question was not tested due to px-based CSS. |

- **Ensure that the text resizes correctly to 200% for better accessibility.** To comply with accessibility standards and ensure that users with visual impairments can easily read the content. _(All pages with text content.)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches Hungarian through cartoon film scenes. The method is sound: each lesson preps eight words with real audio, then unlocks the scene where those words are actually spoken, and the story page adds a listening quiz ('Which picture did you hear?') that genuinely tests what was taught. The progression from isolated word to scene is the right shape for beginners. Where it falls short as teaching: the instructions use teacher jargon that beginners do not have ('Prep'), the home page shows Hungarian with no gloss, and the one thing that would get learners speaking, saying the word out loud, is instructed in a single line far from the buttons but never prompted or supported at the word itself. After a lesson a learner can recognise eight words by ear and match them to pictures, but nothing in the flow makes them produce a single one.

### Replace 'Prep' with plain wording that says what the learner will do
- Why: Two learners independently failed on this one word. Aiko said 'I did not understand what 'Prep' means.' and Ingrid reported 'the meaning of 'PREP''. The site does explain it, but explaining jargon with a sentence is weaker than not using jargon. Beginners at A0 read step labels first and body text rarely. If the step header itself says the action, the learner knows what they are about to do before scrolling.
- What to add: Change the header to 'STEP 1: LEARN THE 8 WORDS' and the line under it to something like 'Listen to each word and say it out loud before you watch the story.' Same content, no jargon. This is English UI wording only, no Hungarian changes, so no owner approval needed.
- Where: Lesson page, step header and the sentence under it: 'STEP 1: PREP' followed by 'Prep means learning the new words before the story.'
- Evidence: STEP 1: PREP | Prep means learning the new words before the story. · Aiko: I did not understand what 'Prep' means. (on the home page)
- Touches Hungarian wording: no
- Effort S, never auto-merged

### Prompt the spoken repetition at each word, not in a distant instruction line
- Why: The site tells learners to speak but gives them nothing at the point of speaking. The instruction 'Tap ▶ Play, then say the word out loud. Play it again if it did not sound right.' sits below the whole word list, and two learners still got lost: Lukas reported 'the purpose of the play buttons (on the lesson page)' and Rafael reported 'what to do after clicking the play button (lesson screen)'. Right now a learner can play all eight words, tap through the picture quiz, and finish the lesson having never said a word. If each card shows a short 'your turn' prompt with the word the moment the audio ends, saying it becomes part of the flow instead of an optional line they may never read. The Hungarian wording stays exactly as it is on screen today, so no owner approval is needed.
- What to add: When a clip ends, show on that card: 'Your turn, say it: zsák' (using that word's own Hungarian form, copied from the card, plus its existing audio available for a second listen). Keep the existing line below the list as a reminder. After the change a learner can produce all eight words aloud with the model right in front of them, which they cannot reliably do now.
- Where: Lesson page, Step 1 word cards, at the moment each audio clip finishes (the play button already switches to '▶ Playing', so the state change exists to hook into).
- Evidence: Tap ▶ Play, then say the word out loud. Play it again if it did not sound right. · Rafael: what to do after clicking the play button (lesson screen)
- Touches Hungarian wording: yes, needs your approval
- Effort M, never auto-merged

## What the learners said about those ideas

**Replace 'Prep' with plain wording that says what the learner will do**: 4 of 6 said it would help them.

- Emma (unsure): "I never read those little headers anyway, I just tap the big button. But yeah, 'learn the 8 words' sounds easier than whatever prep was supposed to mean."
- Lukas (does-not-help): "Prep was never a problem for me, I know that word fine. It's my listening that's broken, not the menu."
- Aiko (helps): "Yes, please. When I saw 'Prep' I froze and closed the page, so if the header just says listen and say the words out loud, I would know exactly what to do."
- Margaret (helps): "That would have saved me a moment of head scratching, I confess I had to guess what prep meant. Plain wording is what I tell my old students too."
- Rafael (helps): "At my age English abbreviations trip me up, so a header that tells me to listen and speak first is a kindness. I would know what I was getting into before scrolling down."
- Ingrid (helps): "Thank you, that word meant nothing to me and I read every line twice. If the step itself says what to do, I do not have to hunt for an explanation."

**Prompt the spoken repetition at each word, not in a distant instruction line**: 5 of 6 said it would help them.

- Emma (helps): "Honestly I just tap through without saying anything, so if the phone tells me 'your turn, say zsák' right there I probably would actually say it. At family dinners I need to open my mouth, not just recognise words."
- Lukas (helps): "Yes please, I was the one who got lost. My grammar is fine but my ear is terrible, so having the word and the play button right at the moment I'm supposed to speak would stop me freezing up."
- Aiko (helps): "I only know szia and koszonom, so I really don't know what I'm meant to do after the sound plays. If the card says say it now, I would say it, even badly."
- Margaret (helps): "That sounds sensible, dear. I do read the instructions at the bottom, but having 'your turn' pop up on the card itself would save me scrolling up and down on my laptop."
- Rafael (helps): "I clicked play and then just sat there wondering what comes next, so this fixes exactly my problem. At my age I need things spelled out on the screen, and I want to say something proper at that dinner."
- Ingrid (unsure): "A written prompt is fine for me since I rely on captions anyway, but I'd want to be sure the audio can replay easily so I can check what I'm copying. Still, better than a line at the bottom I might miss."

## Follow-up on the teacher's ideas from 2026-12-20

### Add a short pronunciation note to the prep step: stress and syllable breaks
- Status: not shipped yet, no verdict possible

### Gloss the level titles on the home page
- Status: not shipped yet, no verdict possible

## Proposed changes (max three, nothing applied yet)

### 1. Fix the four failing emoji on the returning-visitor review page
- Tracked as [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32)
- Why: Emoji at 1.96:1 are unreadable for low-vision users and make a trust page look unfinished; the whack-a-mole pattern shows tile-level fixes keep missing tiles.
- Where: Returning-visitor review page, the four emoji tiles 💧 👧 📅 🤴
- Evidence: Measured probe returning-review/r02: four emoji at 1.96-1.97:1, 30px · Recurring since 2026-12-16 with different emoji failing each night
- Done when: Probe on returning-review shows zero lowContrast entries; fix at page level (e.g. darken tile background or add text label) so new emoji cannot regress.
- Effort S, risk low, whitelisted for automatic merge

### 2. Switch text sizing from px to relative units so browser text resize works
- Tracked as [#45](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/45)
- Why: Two learners tried to enlarge text and could not; one partly missed the next step because the first screen was too small. This blocks older and low-vision visitors.
- Where: Global CSS: replace px font sizes with rem/percent so 200% browser text resize works on all pages
- Evidence: 58f UK: text did not respond to browser text-size adjustment, severity annoying · 72m BR: 'the small text' on first screen, severity annoying · Front-end lead: text-resize 'unclear', px-based CSS untested
- Done when: A real 200% text-resize probe (not skipped) shows no overflowX and no clipped text on home, lesson and story pages.
- Effort M, risk medium, needs your approval

### 3. Copy pass: gloss 'Prep' and the site name inline, and state the action after play
- Tracked as [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31)
- Why: Learners hesitate on jargon and Hungarian text in the first two minutes; earlier page-level glosses did not remove the hesitation, so the plain-words explanation must sit directly beside the term.
- Where: Lesson page: one plain sentence beside the prep step, e.g. 'Prep: learn the new words before the story', and after the play button, e.g. 'Listen, then say the word out loud.' Home page: 'Magyar Mese Klub - Hungarian Story Club' immediately beside the name.
- Evidence: 34f JP and 66f SE: did not understand 'Prep' · 27m DE and 72m BR: unsure what to do after clicking play · 66f SE: wanted 'Hungarian Story Club' beside the name; 14f UK and 27m DE hesitated on home-page Hungarian · Recurring since 2026-12-17 (Prep) and 2026-12-18 (site name)
- Done when: A true beginner can say what 'Prep' means and what to do after pressing play without prompting; the English gloss is visible beside the Hungarian name on the home page without scrolling.
- Effort S, risk low, whitelisted for automatic merge

## Filed as GitHub issues

- [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32) seen again tonight, commented
- [#45](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/45) [qa] Switch text sizing from px to relative units so browser text resize works
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#46](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/46) [teaching] Replace 'Prep' with plain wording that says what the learner will do
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented

## Blocking

- Four emoji on the returning-visitor review page fail contrast at ~1.96-1.97:1 (💧 👧 📅 🤴, 30px). (measured probe returning-review/r02) Measured fact tonight; recurring since 2026-12-16 with a different set of emoji failing each night, so tile-level fixes keep missing new tiles.
- Text does not respond to browser text-size adjustment; page text is too small for some older learners. (58f UK, 72m BR, front-end and accessibility lead) Both learners tried to enlarge text and failed (72m partly missed the next step on the small first screen); expert marks text-resize 'unclear' because px-based CSS was never tested. Evidence is thin: the 07-font200 probe ran clean but the harness note says the check was not actually performed.
- Beginners still do not understand 'Prep' on the lesson page, and after playing a word they are unsure what to do next. (34f JP, 66f SE, 27m DE, 72m BR) Two learners independently asked what 'Prep' means; two others hesitated about what to do after pressing play. Recurring since 2026-12-17 despite earlier copy passes; the hesitation itself persists, so the wording needs to sit directly beside the term and the button.
- Hungarian text on the home page, including the site name 'Magyar Mese Klub', reads as unexplained to first-time visitors. (14f UK, 27m DE, 66f SE) Three learners hesitated on the home page Hungarian; 66f wanted 'Hungarian Story Club' beside the name. Recurring since 2026-12-18; earlier glosses have not removed the hesitation, so the gloss must sit immediately next to the Hungarian, not elsewhere on the page.

## Questions for Bence

- For the owner: the home page leads with Hungarian text ('Magyar Mese Klub', story title). Is keeping Hungarian-first branding a deliberate teaching choice, or may English glosses sit beside it permanently?
- The senior designer's autoplay-controls verdict is 'unclear' with no observed autoplay in the evidence - thin evidence; confirm whether any media autoplays before treating it as a gap.
- The 07-font200 probe passed but the harness note says the text-resize check was skipped due to px CSS - the probe result should not be trusted until change 2 lands and it is re-run for real.

## Do not touch

- Clean measured probes everywhere else: no low contrast, small targets, tiny-mobile, nameless links, missing alt text or horizontal overflow on any other step
- Large, well-labelled play buttons with visible playing state - both experts pass touch-targets and autoplay-controls
- Every learner understood what the site is and nearly all understood the next step; all six would return
- Skip link and prior home/lesson copy passes - do not rework them, only tighten the inline glosses above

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

- media-alternatives (weight 2): Audio and video content has visible links to transcripts or audio-described versions, and icons or graphical buttons include text labels.
- autoplay-controls (weight 2): Any carousel, slider, background sound, or auto-playing video has visible controls to pause, stop, or hide it.
- touch-targets (weight 2): Interactive touch targets meet the BBC mobile touch-target size guideline (minimum 44px for mobile).

