# Night shift, 2026-12-12

**Learners find the next step and trust the site, but invisible keyboard focus and unexplained labels still make it feel unfinished.**

All six learners completed the first lesson and scored clarity 3-4 and trust 3-4, while both expert auditors independently flagged one blocking accessibility failure (invisible keyboard focus) that no learner noticed, the gap is polish for keyboard users and plain-language framing, not comprehension of the core flow.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Kwame, 35) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A language learning app for Hungarian."
- First impression: It looks simple and straightforward. The fox icon is cute and makes it feel friendly.
- Hesitation (minor): when I saw the home page · the Hungarian text
- Their one change: Add a brief explanation of what each lesson involves on the home page.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through stories."
- First impression: The site looks clean and organized. The use of familiar stories is a good approach for language learning.
- Hesitation (annoying): when I saw the home page · the layout and the amount of text
- Hesitation (minor): when I was on the lesson page · the play buttons next to the words
- Their one change: Add a brief introduction or a short guide on the home page explaining how the site works and what to expect.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through stories."
- First impression: The site looks clean and organized. The fox icon and the title make it clear that it is about Hungarian stories.
- Hesitation (annoying): on the home page · the meaning of 'Level 1: A szállást kérő róka'
- Hesitation (minor): on the lesson page · the meaning of 'STEP 1: PREP'
- Their one change: Add a brief explanation or tooltip for terms like 'A szállást kérő róka' and 'STEP 1: PREP' on the home and lesson pages.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through stories."
- First impression: The site looks clean and organized. The use of stories and real voices from films is appealing.
- Hesitation (annoying): when I first landed on the home page · I was not sure what to do next.
- Their one change: Add a brief introduction or a short guide on the home page explaining how to use the site.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **yes** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through stories."
- First impression: The site looks clean and simple. The text is a bit small, but the layout is clear.
- Hesitation (annoying): after landing on the home page · the small text size
- Hesitation (minor): after clicking the first lesson · the play buttons for each word
- Their one change: Increase the text size for better readability.

### Kwame, 35 Ghana

- Device: laptop, 1366x768 · Hungarian: A1, self-study for a year
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through stories."
- First impression: The website looks clean and organized. The use of familiar icons and simple language makes it approachable.
- Hesitation (minor): after landing on the home page · the layout of the levels and lessons
- Their one change: Add a brief introduction on the home page explaining how the site works and what to expect.

## Expert audit

### Senior product designer

The site has clear interactive styling for buttons, but it fails to provide visible keyboard focus indicators, which is a critical accessibility issue. Addressing this will significantly improve the site's usability for keyboard users.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| interactive-styling | pass | minor | The play buttons are visually distinct with a green background and white text, and they change to '▶ Playing' when clicked, indicating an active state. |
| keyboard-focus | fail | blocking | The probe reports focusInvisible for several interactive elements, including 'Report a problem', '← level map', and 'Play the clip for zsák'. |
| form-labels | unclear | minor | No form fields were observed in the provided screenshots or session transcript. |

- **Add visible focus indicators for interactive elements.** To ensure keyboard navigability and accessibility. _(All interactive elements across the site.)_

### Front-end and accessibility lead

The site meets most interactive styling and form labeling criteria but fails to provide visible keyboard focus indicators, which is a critical accessibility issue. Addressing this will significantly improve the site's usability for keyboard users.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| interactive-styling | pass | minor | The play buttons have a distinct styling and change to 'Playing' when active, indicating interactive states. |
| keyboard-focus | fail | blocking | The probe for step 03-play shows invisible keyboard focus indicators for 'Report a problem', '← level map', and all play buttons. |
| form-labels | pass | minor | All form fields and interactive elements have visible and descriptive labels. |

- **Add visible keyboard focus indicators to all interactive elements.** To ensure keyboard navigability and accessibility for users who rely on keyboard navigation. _(All interactive elements across the site.)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches Hungarian through film and folk tale scenes: eight to ten words with real audio, then the scene itself, plus one grammar pattern per lesson. The word lists are good and the audio is real, which is rare. The weakness is that nothing makes the learner produce anything. The lesson shows a pattern, the object suffix -t, but the quiz only tests word meanings, so the learner finishes able to recognise eight nouns and not able to say one sentence with them.

### Make the -t pattern something the learner does, not just reads
- Why: The lesson explains the accusative -t well, but the only visible exercise is a picture quiz on word meanings. A learner can read the whole explanation and still never form szállást or kakast once. Recognition of single words is exactly where my students plateau.
- What to add: A three-item build exercise using only words already on the screen: the learner picks the right form to finish 'kakas ... ad' and 'szállás ... kér', choosing between kakas/kakast and szállás/szállást, with the audio of the scene line as the check. No new vocabulary needed.
- Where: Lesson 1, after the box headed 'The pattern in this scene', before 'Start the games'.
- Evidence: The thing you ask for, take, or lose takes -t: szállás becomes szállást kér, a rooster becomes kakast ad. You will hear both in this scene, and it is the same -t every time.
- Touches Hungarian wording: no
- Effort M, never auto-merged

### Gloss the story title in English on the home and lesson pages
- Why: Aiko could not work out what 'A szállást kérő róka' means, and it is the first Hungarian sentence on the site. It contains two words the lesson itself teaches, szállás and kér, so a one-line gloss turns a confusing title into a preview of the lesson.
- What to add: An English gloss line under the title, roughly 'the fox asking for a place to stay', plus a note that szállás and kér are both in Lesson 1. The Hungarian title itself stays untouched.
- Where: Under the heading 'Level 1: A szállást kérő róka' on the home page, and under the same heading on the lesson page.
- Evidence: Level 1: A szállást kérő róka | One tale, eight words a scene, then the whole seven minutes
- Touches Hungarian wording: no
- Effort S, never auto-merged

## What the learners said about those ideas

**Make the -t pattern something the learner does, not just reads**: 3 of 6 said it would help them.

- Emma (unsure): "I don't know what a kakas is yet, so picking between two words I've never heard feels like a quiz with no answer. But if the audio says it and I can copy it, I'd try, because I want to actually say things at dinner, not just read."
- Lukas (helps): "That's exactly my problem, I can explain the accusative on paper but I freeze when I have to produce szállást out loud. Two words I already know, three picks, and the audio to check myself, that would take a minute and it's the first thing here I'd actually use."
- Aiko (unsure): "I only know szia and köszönöm, so I don't even know what szállás means, and choosing between two strange words is just guessing. I'd rather have the word shown with a picture first, then maybe this would make sense."
- Margaret (helps): "I've read that explanation twice and honestly I still couldn't say szállást with confidence. If I click the right form and hear the line read out, that's the kind of small doing that sticks for me, and it's only two words so it won't tire my eyes."
- Rafael (does-not-help): "I'm two weeks in and zoomed in because I can barely read this screen as it is, and now a choose-the-word puzzle about roosters and lodging is not why I came. I want to learn a sentence I can say at my grandson's dinner, not pick between kakas and kakast."
- Kwame (helps): "A year of self-study and I still hesitate every time I need to put the -t on, I always second-guess myself. Making me actually choose it, with the scene audio to confirm, is the push I need because reading the rule alone has done nothing for me."

**Gloss the story title in English on the home and lesson pages**: 3 of 6 said it would help them.

- Emma (unsure): "Honestly I just skip past the title anyway, but I guess if it says fox asking for a place to stay I might actually read it before dinner at my nan's."
- Lukas (unsure): "I can already pick kér out of that title, so it does nothing for me, but it will not get in the way either."
- Aiko (helps): "Yes please, I stared at that title for ages and gave up. If it tells me it means the fox asking for a place to stay, and that szállás and kér are in Lesson 1, I would actually go straight into the lesson."
- Margaret (helps): "That sounds lovely, dear. A little English line under the title means I know what I am getting into before I start, and at my age I appreciate not guessing."
- Rafael (helps): "Good, because right now that title is just a wall of letters to me. If it tells me the words come from Lesson 1, I know exactly where to start."
- Kwame (does-not-help): "I already know kér and I could guess szállás from context, so the gloss is a bit redundant for me, but I suppose it helps the newer folks."

## Follow-up on the teacher's ideas from 2026-12-11

### Add a short production step after the pattern box so learners actually form the -t
- Status: not shipped yet, no verdict possible

### Use one consistent gloss for ember, and let the Vuk page say what the word means in that story
- Status: not shipped yet, no verdict possible

## Proposed changes (max three, nothing applied yet)

### 1. Add a visible keyboard focus indicator to every interactive element
- Tracked as [#10](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/10)
- Why: The only blocking finding from the audits. Keyboard users currently tab into an invisible state, which makes the site feel broken to anyone not using a mouse and undermines the trust goal. A single focus style is a states fix, not a layout change.
- Where: All interactive elements site-wide: play buttons, 'Report a problem', '← level map', 'level map', 'Vuk story page', 'YouTube ↗', speed buttons (0.5×, 0.85×), quiz answers.
- Evidence: Senior product designer: keyboard-focus verdict 'fail', severity blocking, probe reports focusInvisible on 'Report a problem', '← level map', 'Play the clip for zsák' · Front-end and accessibility lead: same verdict and severity, same probe elements, independently confirmed · Measured probe step 03-play shows the identical focusInvisible list
- Done when: Re-running the focus probe on home, lesson, story and quiz pages reports zero interactive elements with focusInvisible; the focus ring appears on every tab stop and does not shift layout.
- Effort S, risk low, whitelisted for automatic merge

### 2. Copy pass: one-line 'what to do' on the home page, English gloss under each Hungarian story title, and a plain-language subtitle for step labels
- Tracked as [#5](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/5)
- Why: Four of six learners hesitated in their first two minutes because nothing told them what to do, and two tripped on unexplained labels. This is the recurring copy fix from the last proposed run, it was never shipped, so it stays at the top of the copy work. Pure wording, no layout, no new content.
- Where: Home page: one line under the page title, e.g. 'Pick a lesson below and press play, each lesson is a short cartoon clip with words and a quiz.' Under each lesson card title, a one-line English gloss of the Hungarian title. Lesson page: expand 'STEP 1: PREP' to e.g. 'Step 1: Prep, get ready to listen'.
- Evidence: 58f UK: 'I was not sure what to do next' on landing; wanted 'Click on a lesson to start learning' (annoying) · 35m Ghana: confused by 'the layout of the levels and lessons'; wanted 'Click on any lesson to start learning' · 34f Japan A0: could not understand 'Level 1: A szállást kérő róka' or 'STEP 1: PREP' (annoying/minor) · 27m Germany: asked for 'a clear heading saying Start Learning Here or Pick a Lesson to Begin' (annoying) · Recurring since 2026-12-11: same copy-pass change was proposed in that night's list and the hesitations reappear unchanged in tonight's learners
- Done when: A first-time visitor can read, without clicking, what the site does, which card to click, what each Hungarian title means in English, and what each lesson step is for; no element moves position as a result of the added lines beyond normal text flow.
- Effort S, risk low, whitelisted for automatic merge

### 3. Enlarge undersized tap targets and small text via padding and font-size only (the week's one layout-touching change)
- Tracked as [#6](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/6)
- Why: One learner (72m, browsing at 125% zoom) called the text size 'annoying', and probes show several controls well below comfortable target size on mobile and at 200% zoom. This is the recurring sizing fix from 2026-12-11, still unshipped. It is the single layout-adjacent change allowed this week; everything else above is copy or states.
- Where: Play buttons ('Play the clip for zsák/ház/ember' at 72x38), back links ('← level map' 81x17, 'level map' 63x17, 'Vuk story page' 101x17, '← all stories' 79x17), 'Report a problem' (136x35), and the small research-citation links on the home page (16px tall). Increase padding, min-height and root-relative font size; no repositioning of blocks.
- Evidence: 72m Brazil: 'the small text size' was confusing, severity annoying, at 125% browser zoom · Measured probes: tinyMobile lists 'Report a problem' 136x35 and play buttons 72x38 on every lesson/story step; smallTargets lists back links at 17px height on all desktop steps · Probe step 07-font200 shows play buttons still only 72x38 at 200% zoom, confirming they do not scale with user font settings · Recurring since 2026-12-11: the rem/zoom-responsiveness change was proposed that night and the same undersized elements reappear in tonight's probes
- Done when: Re-running the target-size probe shows no interactive element under ~44x44px on mobile viewports and none under ~24px height on desktop; at 200% font zoom the play buttons scale proportionally; no horizontal overflow appears at any probe step.
- Effort M, risk medium, needs your approval

## Filed as GitHub issues

- [#10](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/10) [qa] Add a visible keyboard focus indicator to every interactive element
- [#5](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/5) seen again tonight, commented
- [#6](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/6) seen again tonight, commented
- [#11](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/11) [teaching] Make the -t pattern something the learner does, not just reads
- [#12](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/12) [teaching] Gloss the story title in English on the home and lesson pages

## Blocking

- Keyboard focus indicators are invisible on interactive elements (Report a problem, ← level map, play buttons) (Senior product designer, Front-end and accessibility lead) Both experts returned verdict 'fail', severity blocking, on the keyboard-focus criterion; the measured probe reports focusInvisible for 'Report a problem', '← level map', and 'Play the clip for zsák' at step 03-play. A first-time keyboard-only visitor cannot see where they are on the page, so tabbing through the lesson is disorienting and the site reads as unfinished.
- Home page gives no instruction on what to do, and Hungarian titles/step labels are unexplained (27m Germany A2, 34f Japan A0, 58f UK A1, 35m Ghana A1) Four of six learners hesitated on the home page in their first two minutes: two were 'not sure what to do next' (58f: 'annoying'; 35m confused by the levels/lessons layout), and 34f could not understand 'Level 1: A szállást kérő róka' or 'STEP 1: PREP'. All six still said they understood the next step, so this is friction at the exact moment the owner cares about, not a dead end.

## Questions for Bence

- For the owner: should Hungarian story titles like 'A szállást kérő róka' carry visible English glosses on the cards, or is meeting the Hungarian title unaided part of the teaching approach? I have proposed the gloss as copy, but if the bare title is intentional pedagogy, this becomes a teaching-content decision and I will drop change 2's gloss portion.
- The review page shows four emoji (🧍👧🦊🤫) at roughly 1.96:1 contrast. They appear decorative; confirm they carry no meaning before deciding whether they need a contrast fix.

## Do not touch

- Play button design and active state, green, distinct, and switching to '▶ Playing' when clicked; both experts passed this and learners used it without help
- Form/interactive labelling, the accessibility lead's form-labels criterion passed
- Zero horizontal overflow on every measured step, desktop and mobile
- All images have alt text and main text now passes contrast on every step except decorative emoji
- The core first-visit flow: all six learners, including two true beginners, understood the next step and finished a lesson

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
  - landed on the home page · 4 small targets
  - picked the first lesson on the level map (#levels a[href*="lesson.html"]) · 3 small targets
  - pressed the first word play button · 3 small targets, audio actually played
  - answered the first multiple choice question · 3 small targets
  - scrolled to the bottom of the lesson · 3 small targets
  - doubled the browser text size to 200 percent · 3 small targets, text resize inconclusive: px-based CSS did not respond to a root font-size change
- story-page (desktop 1440x900, 9s, 0 console errors)
  - opened the first story (#stories a) · 4 small targets
  - chose the 15 minute version (.tier-btn[data-tier="15"]) · 4 small targets
  - answered the first quiz question in the 10 minute panel (.tier-btn[data-tier="10"]) · 4 small targets
  - tapped three word tiles and pressed Check · 4 small targets
- mobile-first-visit (phone 390x844 (touch, 2x), 8s, 0 console errors)
  - landed on the home page on a phone · 1 small targets
  - scrolled down once · 1 small targets
  - tapped the first lesson (#levels a[href*="lesson.html"]) · 3 small targets
  - tapped a play button on the phone · 3 small targets
- returning-review (desktop 1440x900, seeded review, 6s, 0 console errors)
  - returned to the site with six words due for review · 4 small targets
  - answered one review question · 4 low contrast, 4 small targets

## Rotated standards audited tonight

- interactive-styling (weight 3): Links and buttons are visually distinct from surrounding text and have identifiable hover, focus, and active states.
- keyboard-focus (weight 3): Tabbing through the page shows a clear visible focus indicator on every interactive element.
- form-labels (weight 3): Each form field has a visible descriptive label adjacent to it, with checkbox and radio labels usually to the right.

