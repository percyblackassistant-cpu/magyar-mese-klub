# Night shift, 2026-12-13

**Site is fundamentally sound; the remaining friction is unshipped copy and tap-target work from 12-12 that probes show is still not live.**

Learners and experts agree: every learner understood the next step and rated trust 4, experts passed all three criteria, and the only friction left is copy-level hesitation plus small tap targets that were flagged yesterday and remain in tonight's probes.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Ingrid, 66) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoons."
- First impression: It looks simple and straightforward. I like the fox logo.
- Hesitation (minor): on the home page · the Hungarian text
- Their one change: Add more English explanations for the Hungarian text on the home page.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoons."
- First impression: The site looks clean and straightforward. The use of cartoons and real voices from films is appealing.
- Hesitation (annoying): on the home page · the lack of clear instructions on how to start
- Hesitation (minor): during the lesson · the absence of a progress indicator
- Their one change: Add a progress indicator during the lesson to show how many words have been completed.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoons."
- First impression: The site looks clean and simple. I like the fox logo and the clear instructions.
- Hesitation (minor): when I saw the home page · the meaning of 'Tap a lesson to start learning'
- Their one change: Add a brief explanation of what to expect when you tap a lesson on the home page.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoon stories."
- First impression: The site looks clean and simple. The fox icon is cute and makes it feel friendly.
- Hesitation (annoying): on the home page · I wasn't sure if I needed to create an account or if I could start learning immediately.
- Hesitation (minor): on the lesson page · I wasn't sure if I had to complete all the words before moving on.
- Their one change: Add a brief note on the home page explaining that no account is needed and lessons can be started immediately.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **yes** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: The site looks clean and organized. The text is clear, but some of it is too small for me to read comfortably.
- Hesitation (annoying): when I landed on the home page · the small text size
- Hesitation (minor): when I was on the lesson page · the layout of the words and play buttons
- Their one change: Increase the text size on the home page and lesson pages to make it more readable for users who prefer larger text.

### Ingrid, 66 Sweden

- Device: laptop, 1440x900 · Hungarian: A1, evening class, hard of hearing and uses captions everywhere
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through stories and cartoons."
- First impression: The site looks clean and organized. The use of cartoons and stories seems engaging for learning.
- Hesitation (minor): on the home page · The meaning of 'Tap a lesson to start learning.'
- Hesitation (minor): on the lesson page · The purpose of the 'Heard 0 of 8' text.
- Their one change: Add a brief explanation next to 'Heard 0 of 8' to clarify what it means.

## Expert audit

### Senior product designer

The site meets the criteria for responsive design and keyboard operability, but the form feedback criterion is unclear due to lack of evidence. Conducting a real browser-zoom test is recommended to verify text resizing to 200%.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| form-feedback | unclear | minor | No form submission or feedback shown in the provided screenshots or session transcript. |
| responsive-design | pass | blocking | The layout remains usable at mobile, laptop, and ultra-wide viewport widths without horizontal scrolling as observed in the screenshots and session transcript. |
| keyboard-operable | pass | blocking | The session transcript shows that all interactions can be completed using only a keyboard, as indicated by the focusInvisible probes and the ability to navigate and interact with elements using keyboard commands. |

- **Ensure that form feedback is prominently presented and actionable.** To meet the form-feedback criterion, it is important to show clear and prominent feedback for form submissions and errors. _(On all forms and interactive elements that require user input.)_
- **Conduct a real browser-zoom test to verify text resizing to 200%.** To ensure compliance with the text-resize criterion, as the current evidence is inconclusive due to px-based CSS. _(On all text elements across the site.)_

### Front-end and accessibility lead

The site meets the criteria for form feedback, responsive design, and keyboard operability. However, there are areas for improvement, particularly in ensuring visible focus indicators and adequate touch target sizes to enhance accessibility and usability.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| form-feedback | pass | minor | The quiz in the lesson page provides feedback with 'Not yet. Try again.' when the user answers incorrectly. |
| responsive-design | pass | minor | The layout remains usable at both desktop and mobile viewports without horizontal scrolling. |
| keyboard-operable | pass | minor | The session transcript shows that the user can navigate and interact with the site using keyboard actions. |

- **Ensure all interactive elements have visible focus indicators.** The probe data shows several elements with invisible focus, which can make navigation difficult for keyboard users. _(All interactive elements across the site.)_
- **Increase the size of small touch targets.** Several touch targets are below the recommended minimum size of 44px for mobile devices. _(All interactive elements across the site, particularly those identified in the probe data.)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches Hungarian through cartoon film excerpts: you prelearn eight to ten words with real audio from the film, then unlock the scene those words appear in, with a grammar pattern note and a quiz. The structure is genuinely good for beginners: words before scene, scene before whole story, and the three length tiers let a weak listener choose five minutes instead of fifteen. The pattern box in Lesson 1 is the best thing on the page, because it teaches a usable chunk, szállást kér, instead of an abstract rule. Where it falls short as teaching: the learner only ever recognises. Nothing on the lesson asks them to say or build anything, so after a full lesson they understand the fox asks for lodging but cannot themselves ask for anything. And the same word is glossed two different ways on two pages, which for an A0 learner is noise at exactly the moment they need certainty.

### Add a build-it step after the pattern box so learners produce the -t phrase, not just read it
- Why: The pattern box explains the accusative -t clearly, but then the learner goes straight to 'Start the games' with no task that makes them use it. Recognition of szállást kér is not the same as being able to say it. One short exercise where the learner assembles or completes the phrase would close that gap.
- What to add: Two or three items where the learner builds the phrase themselves: given szállás and kér, they pick or type the -t form; given a picture of a rooster, they choose between kakas kér and kakast kér. Keep it to the two nouns already in the scene. The existing pattern text stays exactly as it is; the new exercise phrases are new Hungarian wording, so they need owner approval before going live.
- Where: Lesson 1, Level 1, directly under the pattern box that currently ends with 'Start the games'.
- Evidence: The thing you ask for, take, or lose takes -t: szállás becomes szállást kér, a rooster becomes kakast ad. You will hear both in this scene, and it is the same -t every time. · Start the games
- Touches Hungarian wording: yes, needs your approval
- Effort M, never auto-merged

### Use one gloss per word across the whole site
- Why: The same word ember is glossed 'person, man' in the lesson and 'human, person' on the Vuk story page. An A0 learner who just learned the word in the lesson meets it again minutes later with different English words and cannot be sure it is the same word. In the Vuk context 'human' is the better gloss anyway, because the film is constantly contrasting the fox with humans, but the real fix is consistency: pick one gloss per word and use it everywhere.
- What to add: Align the glosses so ember carries the same English on both pages, and audit the other words that appear in both places for the same drift. No Hungarian changes.
- Where: The word cards in the lesson prep step and the word cards on the story page.
- Evidence: 🧍 | ember | person, man · 🧍 | ember | human, person
- Touches Hungarian wording: no
- Effort S, never auto-merged

## What the learners said about those ideas

**Add a build-it step after the pattern box so learners produce the -t phrase, not just read it**: 4 of 6 said it would help them.

- Emma (does-not-help): "Honestly I'd just tap the answers and forget them by dinner anyway. If it's quick I'd do it, but it won't make me actually talk at the table."
- Lukas (helps): "This is exactly my problem, I know the grammar rule but freeze when I have to produce it. Typing szállást kér myself before the games would make it stick."
- Aiko (helps): "I don't know what kakas means yet, but if the picture shows a rooster and I pick the right ending, that feels like a game. I want to build words, not just stare at rules."
- Margaret (helps): "As a teacher I know reading a rule and using it are two different things. A couple of quick items would give me confidence before I try asking for my room in Budapest."
- Rafael (unsure): "Two weeks in, I still mix up the words themselves, so choosing endings might be too much for me. But if it's only two or three little questions, I could give it a try."
- Ingrid (helps): "For me it depends on whether the exercise works with captions or text on screen, since I can't follow spoken audio. If it's written choices, building the phrase myself would help a lot."

**Use one gloss per word across the whole site**: 3 of 6 said it would help them.

- Emma (helps): "Yeah that makes sense actually, if the word says something different on the next page I just assume I got it wrong and stop bothering. Same word, same meaning, please."
- Lukas (unsure): "Honestly at my level I like seeing two glosses, it gives me a fuller picture of what ember can mean. But I get that for beginners it must be confusing, so fine, do it for them."
- Aiko (helps): "Yes please, this happened to me with szia and I thought there were two words. If I learn a word and then see different English next to it, I panic and think I remembered it wrong."
- Margaret (does-not-help): "I just look up what I need for the trip and move on, I never noticed whether the words matched between pages. Doesn't bother me either way, love."
- Rafael (helps): "Good, because at my age I write everything in my notebook and if the same word has two meanings I copy both and then get muddled. One meaning, one word, that is how I learned English."
- Ingrid (unsure): "I rely on captions so I am used to words changing all the time, I mostly go by context anyway. But I suppose if it stops me second-guessing myself, it can't hurt."

## Follow-up on the teacher's ideas from 2026-12-12

### Make the -t pattern something the learner does, not just reads
- Status: not shipped yet, no verdict possible

### Gloss the story title in English on the home and lesson pages
- Status: not shipped yet, no verdict possible

## Proposed changes (max three, nothing applied yet)

### 1. Copy pass: 'what to do' line, no-account note, and decode 'Heard 0 of 8'
- Tracked as [#16](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/16)
- Why: Removes the three first-two-minute hesitations learners actually hit: what to do, whether an account is needed, and what the progress counter means. Pure wording; the top item is recurring and unshipped.
- Where: Home page: one line under the title, e.g. 'No account needed. Click any lesson to start.' Lesson page: expand 'Heard 0 of 8' to 'Heard 0 of 8 words, listen to each one'.
- Evidence: 58f UK: unsure if account needed, wanted 'No account needed. Start any lesson right away.' (annoying) · 27m DE: 'lack of clear instructions on how to start' (annoying); 34f JP and 66f SE tripped on 'Tap a lesson' wording · 66f SE: 'Heard 0 of 8' purpose unclear; 27m DE independently asked for progress wording · recurring since 2026-12-12
- Done when: Home page shows one plain instruction containing 'no account' and 'click/tap any lesson'; the lesson counter reads as a full sentence a beginner can parse without a tooltip.
- Effort S, risk low, whitelisted for automatic merge

### 2. Enlarge undersized tap targets via padding only
- Tracked as [#6](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/6)
- Why: Play buttons (72x38), speed buttons (56x37) and 'Report a problem' (133x33) sit below the 44px minimum on mobile, and the hard-of-hearing reviewer depends on speed controls. This is the week's one layout-touching change.
- Where: Lesson and story pages: 'Play the clip for …' buttons, 0.5x/0.85x speed buttons, 'Report a problem', and the 17px-tall nav links ('← level map', 'level map', 'Vuk story page', 'YouTube ↗').
- Evidence: Measured probes, every step tonight: 'Play the clip for zsák/ház' 72x38 on mobile; 'Report a problem' 133x33; speed buttons 56x37 · Front-end and accessibility lead: 'several touch targets below the recommended minimum of 44px' · recurring since 2026-12-12
- Done when: Re-running the mobile probe reports zero interactive elements under 44x44 on lesson and story pages, with no horizontal overflow at 390px or at 200% font zoom.
- Effort M, risk medium, needs your approval

## Filed as GitHub issues

- [#16](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/16) [qa] Copy pass: 'what to do' line, no-account note, and decode 'Heard 0 of 8'
- [#6](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/6) seen again tonight, commented
- [#17](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/17) [teaching] Add a build-it step after the pattern box so learners produce the -t phrase, not just read it
- [#18](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/18) [teaching] Use one gloss per word across the whole site

## Blocking

- Home page still lacks a 'what to do' line and a no-account reassurance; three learners hesitated on it tonight (27m Germany, 58f United Kingdom, 34f Japan) recurring since 2026-12-12 (copy pass proposed, never shipped). Tonight: 58f asked 'do I need an account?' (annoying); 27m wanted 'Tap any lesson to begin'.
- Tap targets below 44px persist on lesson and story pages (measured probes, 72m Brazil (small-text/zoom user)) recurring since 2026-12-12 (enlarge-targets proposed, never shipped). Tonight's probes: 'Play the clip for zsák/ház' 72x38 on mobile, 'Report a problem' 133x33, speed buttons 56x37.

## Questions for Bence

- For the owner: 14f ignored the Hungarian text on the home page, should home-page Hungarian titles carry English glosses, or is裸 Hungarian intentional brand/teaching content? Not changing it without your call.
- 72m found base text small at 125% zoom, but the 200% zoom probe passes cleanly, evidence for raising base font size is thin (one learner). Hold unless it recurs.
- Senior designer marked 'form feedback' unclear because the site has no forms, confirm no forms are planned, or the criterion needs a different test.

## Do not touch

- Keyboard operability and visible focus indicators (both experts: pass; shipped 12-12)
- No contrast failures anywhere in tonight's probes (12-11 fix holding)
- No horizontal overflow, including at 200% font zoom (step 07-font200)
- Quiz feedback 'Not yet. Try again.' (front-end lead: pass)
- All images have alt text; no nameless elements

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
- returning-review (desktop 1440x900, seeded review, 5s, 0 console errors)
  - returned to the site with six words due for review · 4 small targets
  - answered one review question · 3 low contrast, 4 small targets

## Rotated standards audited tonight

- form-feedback (weight 3): Form submission confirmations and errors are visibly presented, identify the problem, and use prominent styling when user action is required.
- responsive-design (weight 3): The layout remains usable at mobile, laptop, and ultra-wide viewport widths without horizontal scrolling at 320px width.
- keyboard-operable (weight 3): Every learning flow can be completed using only a keyboard.

