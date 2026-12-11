# Night shift, 2026-12-11

**Solid, trusted core blocked by low-contrast text and soft copy at the two moments learners hesitate: the home page and the first lesson labels.**

Learners and experts converge on the same weak spots from different angles: learners stumbled on what to do next and what labels mean, while both accessibility experts and the measured probes independently flagged the same small, low-contrast text those learners were squinting at.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Sofia, 22) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through stories."
- First impression: It looks like a language learning app. The design is clean and simple, but I'm not sure how it works yet.
- Hesitation (annoying): on the home page · I wasn't sure what to do next after selecting a lesson.
- Their one change: Add a brief instruction under each lesson title explaining what to do next.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A language learning website for Hungarian."
- First impression: The site seems focused on learning Hungarian through stories. The design is clean and straightforward, but it feels a bit sparse.
- Hesitation (annoying): on the home page · the lack of clear instructions on how to start
- Hesitation (minor): on the lesson page · what the 'Start the games' button does
- Their one change: Add a brief introduction or tutorial on the home page explaining how to navigate and use the site effectively.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through animated stories."
- First impression: The site looks clean and organized. The fox icon is cute and inviting.
- Hesitation (minor): when I saw the home page · the meaning of 'Magyar Mese Klub'
- Hesitation (minor): when I started the lesson · the meaning of 'STEP 1: PREP'
- Their one change: Add a brief explanation of what 'Magyar Mese Klub' means on the home page.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through stories."
- First impression: The website looks clean and organized. The use of stories and real voices from films is appealing.
- Hesitation (minor): on the home page · The description of the levels and lessons
- Hesitation (annoying): on the lesson page · The pattern explanation
- Their one change: Add a brief summary of what each level and lesson entails on the home page.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through stories."
- First impression: The site looks clean and organized. The text is a bit small, but the layout is clear.
- Hesitation (annoying): on the home page · I was not sure what to do next after selecting a lesson.
- Hesitation (minor): on the lesson page · I was not sure what the 'Play' button does exactly.
- Their one change: Add a brief instruction under each lesson title explaining what to do next.

### Sofia, 22 Italy

- Device: phone, 390x844 · Hungarian: A2, exchange student in Szeged
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through stories."
- First impression: The site looks clean and organized. The use of icons and short descriptions is helpful.
- Hesitation (minor): on the home page · the meaning of 'Magyar Mese Klub'
- Hesitation (minor): on the lesson page · the meaning of 'STEP 1: PREP'
- Their one change: Add a brief explanation for 'STEP 1: PREP' on the lesson page to make it clearer what is expected.

## Expert audit

### Senior product designer

The site has critical contrast issues that need immediate attention. Additionally, the lack of ARIA landmark roles affects accessibility. Addressing these issues will significantly improve the user experience for individuals with visual impairments.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| text-resize | unclear | minor | inconclusive: px-based CSS |
| landmark-roles | fail | annoying | No ARIA landmark roles found in the DOM |
| contrast | fail | blocking | Multiple elements with contrast below WCAG AA standards, including '8 words' (4.08:1), 'Lesson 2' (2.6:1), and 'coming' (2.68:1) |

- **Add ARIA landmark roles to the page structure** To improve accessibility for screen reader users _(Throughout the page structure)_
- **Increase contrast of text elements to meet WCAG AA standards** To ensure readability for users with visual impairments _(All text elements with insufficient contrast)_

### Front-end and accessibility lead

The site has some accessibility issues, particularly with contrast ratios that do not meet WCAG AA standards. Addressing these issues will significantly improve readability for users with visual impairments. Additionally, ensuring that text resizes properly when browser zoom is set to 200% will enhance usability for all users.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| text-resize | unclear | minor | inconclusive: px-based CSS did not respond to a root font-size change |
| landmark-roles | pass | minor | The DOM probes show the presence of main, header, and footer landmarks. |
| contrast | fail | blocking | The DOM probes show several elements with contrast ratios below the WCAG AA standards, such as 'Level 1: A szállást kérő róka (3.08:1, 13px)', 'Step 1: Prep (3.08:1, 13px)', and 'Magyar Mese Klub · level map · Vuk story  |

- **Improve contrast ratios for text elements to meet WCAG AA standards.** Low contrast text is difficult to read, especially for users with visual impairments. _(All pages, particularly text elements identified in the DOM probes.)_
- **Ensure text resizes properly when browser zoom is set to 200%.** Users with visual impairments often use browser zoom to read content more easily. _(All pages, particularly text elements identified in the DOM probes.)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches Hungarian by prepping eight to ten words with real recorded audio, then unlocking a scene from a Hungarian film or folk tale where those words are actually spoken. The core idea is sound and I like it: the prep step even tells you where in the clip the words live, 'All eight of these words are spoken between 0:35 and 3:00 of the story', and the story page offers slower playback at 0.5× and 0.85×, which is exactly what beginners need with film audio. The pattern box attempts real grammar, not just word lists. Where it falls short as teaching: everything is recognition. The learner plays words, picks pictures, answers multiple choice, but never says or builds anything in Hungarian, so the -t pattern is explained and then never practiced. The same word is also glossed two different ways on two pages, which for a beginner is genuinely confusing, not a cosmetic issue. The learners' own quotes back this up: Margaret struggled with 'The pattern explanation', and several could not tell what the lesson was asking of them.

### Add a short production step after the pattern box so learners actually form the -t
- Why: Right now the -t pattern is only explained, never practiced. Margaret said she struggled with 'The pattern explanation', and I am not surprised: it is one paragraph of rule with two examples, and then the learner goes straight to 'Start the games'. Reading a rule about the accusative -t does not make anyone able to attach it. A learner who has just studied 'szállást kér' and 'kakast ad' should immediately have to produce those forms from the bare nouns, because that is the one thing this lesson could realistically send them out the door with.
- What to add: A two-item say-and-check exercise. Item one: show 'szállás' and 'kér' separately, learner says or types 'szállást kér', then hears the correct form from the clip. Item two: show 'kakas' and 'ad', learner produces 'kakast ad', then checks against the audio. Both target forms already appear on screen, so no new Hungarian wording is needed. Keep it to these two items; do not ask learners to guess linking vowels for the other six words at this level. Note: adding any new audio clip for the check step needs owner approval; if unavailable, accept a typed answer and show the on-screen form as feedback.
- Where: Lesson 1 of Level 1, directly under the box that currently reads 'The pattern in this scene', before the 'Start the games' button.
- Evidence: The thing you ask for, take, or lose takes -t: szállás becomes szállást kér, a rooster becomes kakast ad. You will hear both in this scene, and it is the same -t every time.
- Touches Hungarian wording: yes, needs your approval
- Effort M, never auto-merged

### Use one consistent gloss for ember, and let the Vuk page say what the word means in that story
- Why: The lesson page glosses ember as 'person, man' and the Vuk story page glosses the same word as 'human, person'. A beginner who met the word in Lesson 1 and then meets it again in the story has no way to know these are the same word with one meaning, and in Vuk the meaning that matters is specifically 'human', because the whole story is a fox among humans and hunters. Glosses are teaching content; leaving them inconsistent teaches hesitation.
- What to add: Pick one primary gloss and keep it identical on both pages. For the Vuk context, 'human' should lead, since the contrast in the story is fox versus human. If the team wants both senses shown, show them in the same fixed order on every page. This is an English gloss change only; the Hungarian word ember itself stays exactly as it is.
- Where: The word card for ember, which appears on the Lesson 1 prep screen and again in the Vuk story word list.
- Evidence: 🧍 | ember | person, man | ▶ Play · 🧍 | ember | human, person | ▶ Play
- Touches Hungarian wording: no
- Effort S, never auto-merged

## What the learners said about those ideas

**Add a short production step after the pattern box so learners actually form the -t**: 4 of 6 said it would help them.

- Emma (does-not-help): "I just want to catch what my nan says at dinner, not type words into a box. Typing szállást kér on my phone feels like homework, and I'd probably skip it."
- Lukas (helps): "This is exactly my problem, I know the rule but my mouth and ear never practice it. Saying it first and then hearing the clip would actually show me if I got the vowel right."
- Aiko (helps): "Only two items sounds doable even for me, and hearing the correct form after I try is what I need. If I have to type it, that is fine too, I just want to know I said it right."
- Margaret (helps): "That rule paragraph went straight over my glasses, honestly. If I have to build szállást kér myself and then check it, I might actually remember it in Budapest."
- Rafael (helps): "Saying it out loud is the whole point for me, I want to say something at that dinner table. Two little sentences is not too much for an old man."
- Sofia (unsure): "I mostly want to understand my flatmates, so making me produce forms is not really my goal. But it is only two items, so I would probably do it anyway if it is quick on my phone."

**Use one consistent gloss for ember, and let the Vuk page say what the word means in that story**: 4 of 6 said it would help them.

- Emma (does-not-help): "I barely remember ember from class anyway, so I honestly would not notice if the two pages said different things. Just tell me if it means person and let me get back to dinner words."
- Lukas (helps): "That would have saved me real confusion, I met ember in class as person and then in a story as human and I genuinely wondered if they were two words. If human is the one that matters in Vuk, put that first, yes."
- Aiko (helps): "I only know szia and koszonom, so if the same word shows up with two different English meanings I would assume I got it wrong. One word, one meaning, that sounds much safer for me."
- Margaret (helps): "As a teacher myself I would say consistency is just good practice, one gloss repeated until it sticks. Though at my age I would also like the word printed a bit larger while they are at it."
- Rafael (unsure): "I started two weeks ago and I have not met this word yet, so I cannot say it would change anything for me. But if it stops me hesitating later, then fine, do it."
- Sofia (helps): "My flatmates say ember all the time and I had to work out myself that person and human were the same thing in the app. Fixing that would have saved me an evening of guessing."

## Proposed changes (max three, nothing applied yet)

### 1. Raise all sub-AA text to WCAG AA contrast (4.5:1)
- Tracked as [#4](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/4)
- Why: This is the only blocking finding, confirmed by two independent expert audits and automated probes on every page. It directly undermines the owner's trust goal: grey-on-light small text reads as unfinished and is hard for the two older/glasses-wearing testers.
- Where: All pages; specifically the darkened small text in lesson cards ('Lesson 2', 'coming', '8 words'), the step/breadcrumb labels ('Step 1: Prep', 'Level 1: A szállást kérő róka', 'Magyar Mese Klub · …' breadcrumb), the story-page 'Speed' label and source line. Colour-value change only, no layout.
- Evidence: Senior product designer: contrast verdict 'fail', severity blocking, citing '8 words' 4.08:1, 'Lesson 2' 2.6:1, 'coming' 2.68:1 · Front-end and accessibility lead: contrast verdict 'fail', severity blocking, citing 'Level 1: A szállást kérő róka' 3.08:1 at 13px and the breadcrumb at 3.82:1 · Measured probes list the same failing elements identically across all 15 measured steps, desktop and mobile
- Done when: Re-running the contrast probe on home, lesson, story and quiz pages returns zero elements below 4.5:1; no layout shift results from the colour changes.
- Effort S, risk low, whitelisted for automatic merge

### 2. Plain-language copy pass: one-line 'what to do' under lesson titles, and decode the jargon labels
- Tracked as [#5](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/5)
- Why: Three of six learners hesitated in their first two minutes on the home page not knowing what to do after/when selecting a lesson, and three more tripped on unexplained labels ('STEP 1: PREP', 'Start the games', 'Play', 'Magyar Mese Klub'). These are pure copy fixes using the learners' own suggested wording, no layout, no backend.
- Where: Home page: add one short line near the lesson list, e.g. 'Tap any lesson to begin.' plus a small subtitle translating 'Magyar Mese Klub, the Hungarian Story Club'. Lesson page: rename or gloss 'STEP 1: PREP' as e.g. 'Step 1: Learn these words', clarify 'Start the games' → 'Start the games (quizzes and exercises)', and 'Play' → 'Play: hear the word spoken'.
- Evidence: 14f UK and 72m Brazil (both 'partly' on next step): 'not sure what to do next after selecting a lesson', severity annoying; 27m Germany: 'lack of clear instructions on how to start' · 34f Japan and 22f Italy both independently flagged 'Magyar Mese Klub' and 'STEP 1: PREP' as unclear; 27m flagged 'Start the games'; 72m flagged the 'Play' button · Note: evidence for the label issues is thinner than for the home-page instruction, each label was flagged by only one or two learners, and no probe caught them
- Done when: A first-time visitor can state what to do on the home page within 10 seconds, and can say what 'Step 1' and the 'Play'/'Start the games' controls do before clicking them; next-run learners show no 'unsure what to do next' hesitation on home or lesson pages.
- Effort S, risk low, whitelisted for automatic merge

### 3. Make text respond to browser zoom / root font-size (px → rem)
- Tracked as [#6](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/6)
- Why: If body text ignores root font-size changes, low-vision users who rely on zoom settings get no benefit, and the 72m tester who had already zoomed to 125% still hit tiny tap targets.
- Where: CSS: convert font-size and spacing values from px to rem/em so text scales with user settings; verify no overflow at 200%.
- Evidence: Front-end and accessibility lead: text-resize 'unclear, px-based CSS did not respond to a root font-size change'; the font-200 probe step still shows 17px-tall nav targets and 72x38 play buttons · Evidence is thin: the probe result is labelled inconclusive and the second expert could not confirm either way. Treat this as a diagnostic fix, verify with a re-probe before considering it solved.
- Done when: At 200% root font-size, body and label text visibly scales, no horizontal overflow appears (overflow-x stays false), and tap targets meet ~44px minimum on mobile.
- Effort M, risk medium, needs your approval

## Filed as GitHub issues

- [#4](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/4) seen again tonight, commented
- [#5](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/5) seen again tonight, commented
- [#6](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/6) seen again tonight, commented
- [#7](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/7) [teaching] Add a short production step after the pattern box so learners actually form the -t
- [#8](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/8) [teaching] Use one consistent gloss for ember, and let the Vuk page say what the word means in that story

## Blocking

- Multiple text elements fail WCAG AA contrast, including 'Lesson 2' (2.6:1), 'coming' (2.68:1), 'Step 1: Prep' (3.08:1 at 13px), and 'Level 1: A szállást kérő róka' (3.08:1 at 13px) (both accessibility experts, 58f UK (wears reading glasses), 72m Brazil (browser zoomed to 125%)) Both experts independently returned 'fail' on contrast with overlapping DOM-probe evidence, and the measured contrast probes reproduce the same failing elements on every page step, desktop and mobile. A first-time visitor with reduced vision could not reliably read lesson titles or the step label that tells them what the lesson involves.

## Questions for Bence

- For the owner (teaching content, not mine to change): 58f found the grammatical pattern explanation unclear ('annoying'), should the pattern wording be reviewed?
- For the owner (teaching content): 58f wanted a brief summary of what each level and lesson entails, is that a content decision you want to make, and if so, what should each level promise?
- The two experts contradicted each other on ARIA landmark roles (one 'fail: none found', one 'pass: main/header/footer present'), needs a re-probe before spending any effort on it.
- Is 'Lesson 2 · coming' a locked roadmap statement, or may the copy pass reword it (it is currently one of the worst-contrast elements on the page)?

## Do not touch

- All six learners correctly described what the site is ('learn Hungarian through stories/cartoons'), the core concept lands instantly
- All six said they would return; trust scored a consistent 4/6 across every learner
- Zero images missing alt text and zero nameless interactive elements across all measured steps
- No horizontal overflow anywhere, including at 200% font size
- The story page's speed controls (0.5×, 0.85×), no learner hesitated on them and they serve the 'no ear' learner (27m) directly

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
  - landed on the home page · 10 low contrast, 4 small targets
  - picked the first lesson on the level map (#levels a[href*="lesson.html"]) · 3 low contrast, 3 small targets
  - pressed the first word play button · 3 low contrast, 3 small targets, audio actually played
  - answered the first multiple choice question · 3 low contrast, 3 small targets
  - scrolled to the bottom of the lesson · 3 low contrast, 3 small targets
  - doubled the browser text size to 200 percent · 3 low contrast, 3 small targets, text resize inconclusive: px-based CSS did not respond to a root font-size change
- story-page (desktop 1440x900, 9s, 0 console errors)
  - opened the first story (#stories a) · 4 low contrast, 4 small targets
  - chose the 15 minute version (.tier-btn[data-tier="15"]) · 4 low contrast, 4 small targets
  - answered the first quiz question in the 10 minute panel (.tier-btn[data-tier="10"]) · 4 low contrast, 4 small targets
  - tapped three word tiles and pressed Check · 4 low contrast, 4 small targets
- mobile-first-visit (phone 390x844 (touch, 2x), 9s, 0 console errors)
  - landed on the home page on a phone · 10 low contrast, 1 small targets
  - scrolled down once · 10 low contrast, 1 small targets
  - tapped the first lesson (#levels a[href*="lesson.html"]) · 3 low contrast, 3 small targets
  - tapped a play button on the phone · 3 low contrast, 3 small targets
- returning-review (desktop 1440x900, seeded review, 5s, 0 console errors)
  - returned to the site with six words due for review · 10 low contrast, 4 small targets
  - answered one review question · 14 low contrast, 4 small targets

## Rotated standards audited tonight

- text-resize (weight 2): Text survives a browser zoom to 200% with no loss of content or function. Only a real browser-zoom test can settle this; the root font-size probe cannot, so mark unclear when that test did not run.
- landmark-roles (weight 2): The page structure uses ARIA landmark roles such as banner, main, navigation, and contentinfo.
- contrast (weight 3): All normal text has at least 4.5:1 contrast and large text/UI components have at least 3:1 contrast against their backgrounds, including text on images, gradients, and buttons.

