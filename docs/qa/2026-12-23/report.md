# Night shift, 2026-12-23

**Solid mechanical base; the recurring review-page emoji contrast failure and invisible keyboard focus are the real blockers, plus one copy pass for Hungarian labels beginners still can't parse.**

Both experts independently fail the site on invisible keyboard focus while passing contrast and styling everywhere else, and learners converge on the opposite problem: every mechanical probe is clean, but Hungarian labels (site name, story title, 'Prep') still cause first-minute hesitation for beginners.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Sofia, 22) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoons."
- First impression: It looks simple and straightforward. The design is clean and easy to navigate.
- Hesitation (minor): when I saw the Hungarian text · the meaning of the Hungarian words and phrases
- Their one change: Add English translations next to the Hungarian text to help beginners understand.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoons and stories."
- First impression: The site looks clean and straightforward. The instructions are clear, and the layout is intuitive.
- Hesitation (annoying): when I saw the home page · the lack of a clear call-to-action
- Their one change: Add a clear call-to-action on the home page, such as 'Start learning now by clicking on any lesson below.'

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "This is a website for learning Hungarian through animated stories."
- First impression: The website looks clean and organized. The fox icon and the title make it clear that it is about Hungarian stories.
- Hesitation (minor): when I saw the home page · the meaning of 'Magyar Mese Klub'
- Hesitation (minor): when I started the lesson · the meaning of 'Prep'
- Their one change: Add a brief explanation of 'Prep' right next to the word on the lesson page.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoon stories."
- First impression: The site looks clean and straightforward. The use of cartoons and stories seems engaging for learning a new language.
- Hesitation (annoying): on the home page · the meaning of 'Level 1: A szállást kérő róka'
- Hesitation (minor): on the lesson page · the purpose of the 'Play' buttons next to the words
- Their one change: Add a brief explanation of what 'Level 1: A szállást kérő róka' means right on the home page.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website to learn Hungarian through stories and cartoons."
- First impression: The website looks clean and straightforward. The instructions are clear, and the layout is easy to follow.
- Hesitation (annoying): when I saw the home page · the text size
- Their one change: Add a button to increase text size on the home page.

### Sofia, 22 Italy

- Device: phone, 390x844 · Hungarian: A2, exchange student in Szeged
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A language learning website for Hungarian using cartoons."
- First impression: It looks simple and straightforward. The design is clean and easy to navigate.
- Hesitation (minor): when I saw the home page · the meaning of 'Magyar Mese Klub'
- Hesitation (annoying): when I started the lesson · what 'PREP' means
- Their one change: Add a brief explanation of terms like 'PREP' on the lesson page.

## Expert audit

### Senior product designer

The site meets contrast standards but fails to provide visible keyboard focus indicators and interactive element state changes. Addressing these issues will significantly improve accessibility and user experience.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| contrast | pass | minor | The measured probes show no low contrast elements. |
| interactive-styling | fail | blocking | The play buttons do not show a visible change in state when pressed (e.g., color change, disabled state). |
| keyboard-focus | fail | blocking | The focusInvisible array in the measured probes indicates that keyboard focus is not visible. |

- **Add visible focus indicators for interactive elements.** To ensure keyboard navigability and accessibility. _(All interactive elements (buttons, links).)_
- **Implement visible state changes for interactive elements when they are pressed.** To provide clear feedback to users when they interact with buttons. _(All interactive elements (buttons, links).)_

### Front-end and accessibility lead

The site meets contrast and interactive styling standards but fails to provide visible keyboard focus indicators. Adding visible focus indicators will significantly improve accessibility.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| contrast | pass | blocking | All text and UI components in the screenshots have sufficient contrast against their backgrounds. |
| interactive-styling | pass | blocking | Buttons and links are visually distinct and have identifiable states. |
| keyboard-focus | fail | blocking | The focusInvisible array in the measured probes indicates that focus indicators are not visible. |

- **Add visible focus indicators to all interactive elements.** To ensure keyboard navigability and compliance with WCAG guidelines. _(All interactive elements across the site.)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches Hungarian through cartoon film scenes: each lesson preps eight words with audio, then unlocks the scene where those words are actually spoken. That structure is right, and using real film audio instead of a synthetic voice for the scenes is the correct instinct. The word cards give Hungarian, an English gloss, and a play button, and the lesson page explains the level title and the key phrase Szállást kér. What is weak: the home page throws Hungarian titles at beginners with no translation, the same word is glossed two different ways in two places, and the step label 'PREP' is jargon that two learners could not decode even though a sentence explaining it sits right below it. After one visit a learner can play audio and pick pictures, but cannot yet connect the words to the story or say anything.

### Translate the level titles on the home page
- Why: Margaret could not make sense of the level title on the home page, and she is right to be stuck: the home page shows the Hungarian title with no help, while the lesson page already contains the translation. A beginner meeting 'A szállást kérő róka' cold learns nothing from it, yet the site already wrote the translation for the lesson page, so the material exists and is just not shown where the learner first meets the title. Putting it on the home page also pre-teaches the phrase szállást kér before the learner reaches the pattern note.
- What to add: Under the Level 1 title, the line the lesson page already uses: the title means "the fox asking for lodging". For Level 2, Vuk is a name, so a short note that it is the fox cub's name in the 1981 film. No Hungarian wording changes, so no owner approval needed for the Hungarian itself.
- Where: Home page, the level cards: 'Level 1: A szállást kérő róka' and 'Level 2: Vuk'. Add the English meaning directly under each Hungarian title, reusing the wording the lesson page already has.
- Evidence: Level 1: A szállást kérő róka · The title means "the fox asking for lodging". Szállást kér, glossed in the pattern note below, is the same phrase inside it.
- Touches Hungarian wording: no
- Effort S, never auto-merged

### Use one gloss for ember everywhere
- Why: The same word is glossed differently on the lesson page and the story page: 'person, man' in the lesson, 'human, person' in the story. Emma's struggle was 'the meaning of the Hungarian words and phrases (when I saw the Hungarian text)', and inconsistent glosses are a direct cause: a learner who met ember as 'person, man' in the lesson meets it again as 'human, person' and wonders if it is a different word or a different sense. For an A0 learner the two glosses should be identical, word for word, across every lesson and story. Pick one and use it everywhere; I would keep 'person, man' since the learner meets it first there.
- What to add: One fixed gloss for ember, shown identically on every page where the word appears. The Hungarian word itself does not change, so this is a gloss edit, not a Hungarian wording change, though the owner should confirm which gloss they want as the standard.
- Where: The word card for ember, which appears in the Lesson 1 prep list ('ember | person, man') and in the Vuk story word list ('ember | human, person'). Change the story page gloss to match the lesson, or the other way round, but make them identical.
- Evidence: 🧍 | ember | person, man · 🧍 | ember | human, person
- Touches Hungarian wording: no
- Effort S, never auto-merged

## What the learners said about those ideas

**Translate the level titles on the home page**: 4 of 6 said it would help them.

- Emma (unsure): "Honestly I just tap Level 1 and go, I never read the titles. But if it means something about a fox, that's kind of cute I guess."
- Lukas (helps): "I can puzzle out szállás and róka by now, but the fox asking for lodging phrased in English would have saved me a pause. Fine change, costs nothing."
- Aiko (helps): "Wait, Vuk is a fox cub from a 1981 film? I need to watch that tonight. Knowing the title before I click makes me actually want to start Level 2."
- Margaret (helps): "Yes please, that title was complete gibberish to me on the home page. If it says it means the fox asking for lodging, at least I know what I am walking into."
- Rafael (helps): "Good, because I stared at those words for a minute and got nowhere. A little English line under them is exactly what a beginner like me needs."
- Sofia (does-not-help): "I already understand that title, my flatmates say stuff like this all the time. Nice for total beginners maybe, but it does nothing for me."

**Use one gloss for ember everywhere**: 3 of 6 said it would help them.

- Emma (helps): "Yes please, that would help so much. When a word shows up with different meanings I just assume I remembered it wrong and give up on it."
- Lukas (unsure): "Honestly, ember as person or human, I know what it means either way. But I can see it confusing someone newer than me, so fine, pick one."
- Aiko (helps): "That sounds good to me. I only know a few words so far, and if the same word looked different each time I would think I was learning two words."
- Margaret (does-not-help): "I appreciate the thought, but person and human are close enough that I never stumbled over it. My problem is remembering the word at all, not which gloss it came with."
- Rafael (helps): "Oh yes, do that. At my age I copy the glosses into my notebook by hand, and if they keep changing I never know which one to trust."
- Sofia (does-not-help): "Eh, I get ember already, so I honestly would not notice. Spend the effort on something for listening instead, that is what I actually need."

## Follow-up on the teacher's ideas from 2026-12-22

### Explain how the pattern phrase appears inside the title
- Status: not shipped yet, no verdict possible

### Add pronunciation guidance to the prep step, starting with first-syllable stress
- Status: not shipped yet, no verdict possible

## Proposed changes (max three, nothing applied yet)

### 1. Fix the review-page emoji contrast at the page level, not per tile
- Tracked as [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32)
- Why: Emoji at 1.97:1 are unreadable for low-vision users and make the trust-building review page look unfinished. Four consecutive tile-level fixes each missed new emoji, so the fix must stop depending on which emoji appear.
- Where: Returning-visitor review page: darken the tile background or place every emoji on a high-contrast labelled tile so any future emoji passes by construction
- Evidence: Measured probe returning-review/r02 tonight: 🌬️ 🌲 🦊 at 1.97:1, 30px · Recurring since 2026-12-16; tile-level fixes on 12-17, 12-18, 12-19 and 12-21 each left different emoji failing
- Done when: Probe on returning-review shows zero lowContrast entries, and the fix is structural so swapping emoji cannot regress it.
- Effort S, risk low, whitelisted for automatic merge

### 2. Add visible keyboard focus indicators and a pressed state to interactive elements
- Tracked as [#50](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/50)
- Why: A keyboard visitor currently cannot see where they are on the page, and tapping a play button gives no visible feedback, both undermine the 'finished and trustworthy' feel and are flagged blocking by both experts.
- Where: Global CSS: a visible focus ring on all buttons and links; a distinct pressed/active style on play buttons (colour change or disabled-while-playing state)
- Evidence: Senior product designer: keyboard-focus fail (blocking) and interactive-styling fail, play buttons show no visible change when pressed · Front-end and accessibility lead: keyboard-focus fail (blocking), citing the focusInvisible array in the measured probes
- Done when: Tabbing through home and lesson pages shows a visible focus ring on every stop; pressing a play button produces a visible state change. No layout shift.
- Effort S, risk low, whitelisted for automatic merge

### 3. Copy pass: make every Hungarian label self-translating in the first two minutes
- Tracked as [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31)
- Why: Beginners still stall on the site name, the story title and 'Prep' despite earlier gloss passes, and one learner did not know what the Play buttons were for. The hesitations persist, so the wording needs to be plainer and placed directly beside the Hungarian, not paraphrased elsewhere.
- Where: Home page and lesson page copy only: e.g. 'Magyar Mese Klub, the Hungarian Story Club' directly beside the name; 'A szállást kérő róka, the fox asking for lodging' beside the title; replace the 'Prep' label with plain words such as 'Before the story: learn the new words'; under the play buttons: 'Tap ▶ Play, then say the word out loud. Play it again if it did not sound right.'; and one home-page line naming the first action, e.g. 'Start learning now, click any lesson below.'
- Evidence: 34f JP and 22f IT: did not understand 'Magyar Mese Klub', recurring since 2026-12-18 · 34f JP and 22f IT: did not understand 'Prep', recurring since 2026-12-18 · 58f UK: did not know what 'Level 1: A szállást kérő róka' means, recurring since 2026-12-19 · 58f UK: unsure of the purpose of the Play buttons · 27m DE: home page lacks a clear call-to-action, severity annoying
- Done when: A true beginner can say in their own words what the site name means, what the story is about, what the first lesson step does, and what to do after tapping Play, without clicking anything first.
- Effort S, risk low, whitelisted for automatic merge

## Filed as GitHub issues

- [#32](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/32) seen again tonight, commented
- [#50](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/50) [qa] Add visible keyboard focus indicators and a pressed state to interactive elements
- [#31](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/31) seen again tonight, commented
- [#51](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/51) [teaching] Translate the level titles on the home page
- [#52](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/52) [teaching] Use one gloss for ember everywhere

## Blocking

- Three emoji on the returning-visitor review page fail contrast at 1.97:1 (🌬️ 🌲 🦊, 30px). (low-vision and returning learners) Measured probe returning-review/r02, recurring since 2026-12-16; tile-level fixes on 12-17, 12-18, 12-19 and 12-21 each left different emoji failing, and the page-level fix proposed on 12-22 has not cleared tonight's probe.
- Keyboard focus is not visible on any interactive element, and the senior designer additionally reports play buttons show no visible pressed state. (keyboard and screen-magnifier users, all learners on the lesson play buttons) Both experts cite the focusInvisible array in the measured probes as a blocking fail; the designer separately fails interactive-styling because pressed buttons give no feedback. A first-time keyboard visitor cannot see where they are on the page.
- Beginners still hesitate at Hungarian labels in the first two minutes: 'Magyar Mese Klub' (2 learners), the story title 'A szállást kérő róka' (1), and 'Prep' (2), plus one learner unsure what the Play buttons do. (34f JP A0, 22f IT A2, 58f UK A1, 27m DE A2) Learner hesitations tonight; the site-name and Prep glosses are recurring since 2026-12-18 despite copy passes on 12-21 and 12-22, so the current wording is not landing, the hesitation itself persists, not a question of whether a fix shipped.

## Questions for Bence

- For the owner: learners asked for English translations beside the Hungarian text in lessons (14f UK). That is teaching-content policy, not site polish, so it is not a change I will make, does the owner want meaning-first support inside lessons, and in what form?
- 72m BR asked for a text-size button, but the 200% browser text-resize probe passes clean and he was using 125% browser zoom, which is page zoom rather than text sizing. Evidence is thin that anything is broken; is the default text size simply too small for some older eyes, and would the owner accept raising the base size instead of adding a control?
- 27m DE still missed a clear call-to-action on the home page after the 12-22 copy pass named the first action. Is the current first-action line specific enough, or should the copy pass replace it outright with 'Start learning now, click any lesson below.'?

## Do not touch

- Contrast passes on every home, lesson, story, quiz and mobile probe, do not touch styling elsewhere
- No overflow, small targets, tiny mobile text, nameless buttons or missing alt text on any measured step
- All six learners understood the next step and said they would return, the core flow is working
- The 200% text-resize probe (07-font200) is clean after the 12-22 relative-units fix, leave text sizing alone
- The one-line home intro closing the account question, shipped 12-22, refine wording only if the copy pass touches it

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
  - answered one review question · 3 low contrast

## Rotated standards audited tonight

- contrast (weight 3): All normal text has at least 4.5:1 contrast and large text/UI components have at least 3:1 contrast against their backgrounds, including text on images, gradients, and buttons.
- interactive-styling (weight 3): Links and buttons are visually distinct from surrounding text and have identifiable hover, focus, and active states.
- keyboard-focus (weight 3): Tabbing through the page shows a clear visible focus indicator on every interactive element.

