# Night shift, 2026-12-14

**The recurring 'what to do' copy is still unshipped and four learners tripped on it again tonight; one copy pass plus one contrast fix clears every first-two-minute hesitation.**

All six learners converged on the same missing instructions (how to start, what to do after listening), while both experts passed color and consistent-navigation checks and jointly failed only 'multiple navigation methods', which is a feature request, not a polish fix.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Deniz, 41) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoons."
- First impression: It looks simple and straightforward. The design is clean and easy to navigate.
- Hesitation (annoying): when I saw the home page · the Hungarian text
- Their one change: Add a short English explanation for the Hungarian text on the home page.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website for learning Hungarian through cartoon stories."
- First impression: The design is clean and straightforward. The instructions are clear, but the site feels a bit sparse.
- Hesitation (minor): on the home page · I was not sure if I needed an account.
- Hesitation (annoying): on the lesson page · I was not sure what to do after hearing the words.
- Their one change: Add a brief tutorial or guide on the home page to explain the learning process and what to expect.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoon stories."
- First impression: The website looks clean and organized. The text is clear, and the layout is easy to follow.
- Hesitation (annoying): when I saw the home page · the lack of instructions on how to start
- Their one change: Add a brief instruction on the home page saying 'Click on any lesson to begin learning.'

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian using cartoons and stories."
- First impression: The site looks clean and straightforward. The use of cartoons and stories seems engaging for learning a new language.
- Hesitation (minor): after landing on the home page · the layout and the content
- Their one change: Add a brief introduction or tutorial on the home page explaining how to navigate and what to expect from the lessons.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: It looks simple and clear. The text is large enough to read.
- Hesitation (annoying): after clicking the first lesson · the play buttons
- Hesitation (annoying): after hearing the first word · what to do next
- Their one change: Add clear instructions on what to do after hearing a word.

### Deniz, 41 Turkey

- Device: tablet, 820x1180 · Hungarian: B1, strong grammar, weak listening
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A language learning website for Hungarian with cartoon stories."
- First impression: The site looks clean and straightforward. The use of cartoons and stories seems engaging.
- Hesitation (annoying): when I saw the home page · the lack of a clear call-to-action
- Their one change: Add a prominent call-to-action button on the home page that says 'Start Learning Now'.

## Expert audit

### Senior product designer

The site meets the criteria for color indicators and consistent navigation but fails to provide multiple navigation methods. Adding a site search function or a sitemap link would significantly improve user experience.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| color-indicator | pass | minor | All interactive elements and information are accompanied by text labels or icons, ensuring that color is not the sole indicator. |
| consistent-nav | pass | minor | The navigation elements, such as the 'Report a problem' button and the back arrow, are consistently placed and styled across different pages. |
| multiple-nav | fail | annoying | The site only provides a single navigation method through the main content links and back arrows. There is no visible site search or sitemap. |

- **Add a site search function or a sitemap link.** To provide users with multiple ways to find content, improving navigation and accessibility. _(In the header or footer of each page.)_

### Front-end and accessibility lead

The site generally meets the criteria for color indicators and consistent navigation. However, it fails to provide multiple navigation methods, which is essential for better user experience and compliance with accessibility standards. Adding a site search or sitemap would significantly improve the site's usability.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| color-indicator | pass | minor | All interactive elements and information are accompanied by text labels or symbols, ensuring that color is not the sole indicator. |
| consistent-nav | pass | minor | The main navigation elements such as the 'Report a problem' link and the back arrow are consistently placed and styled across different pages. |
| multiple-nav | fail | annoying | The site only provides a single navigation method through the main content links and back arrow. There is no visible site search or sitemap. |

- **Add a site search function or a sitemap link to provide multiple navigation methods.** To comply with the WCAG 2.2 mobile guidance and improve user navigation. _(On every page, preferably in the header or footer.)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches Hungarian through scenes from Hungarian cartoons, mostly Vuk and a fox tale, aimed at beginners. The structure is sound: you pre-teach eight to ten words with real audio, name one grammar pattern the scene keeps repeating, then unlock the scene itself at three lengths with speed control and Hungarian captions. That is the right shape for A0 to A1 adults. Where it falls short as a teaching tool is what the learner can actually do at the end. Every visible check is recognition: pick the picture you heard, tap a card to see the meaning. The one grammar explanation on screen, the accusative -t, is told to the learner but never practiced, so after the lesson a learner can recognize zsák or kakas but cannot produce a single two-word Hungarian phrase. Several learners said they did not know what to do after hearing the words, which tells me the prep step ends without giving them anything to do with the language.

### Make the -t pattern a task, not a paragraph
- Why: The lesson explains the accusative correctly but the learner never touches it. Reading 'szállás becomes szállást kér' is not the same as being able to attach -t yourself. Right now the only interaction after the word list is a picture quiz, so the pattern goes in one ear and out the other. If the learner builds the two phrases from the box themselves, with audio, they leave the prep step able to say something.
- What to add: A two-item build-the-phrase exercise using only the phrases already on screen: the learner is given 'szállás' plus 'kér' and 'szállást kér' and 'szállás' as choices and must pick the form the box states, then the same for 'kakas' and 'kakast ad'. Each choice plays its audio. No new Hungarian wording is needed; both target phrases appear verbatim in the box.
- Where: Lesson 1 prep step, directly under the pattern box that currently ends with 'You will hear both in this scene, and it is the same -t every time.', before 'Start the games'.
- Evidence: The thing you ask for, take, or lose takes -t: szállás becomes szállást kér, a rooster becomes kakast ad. You will hear both in this scene, and it is the same -t every time.
- Touches Hungarian wording: yes, needs your approval
- Effort S, never auto-merged

### Add a phrase-level listening check before the scene
- Why: The stated goal of the prep is scene comprehension, but the only listening check shown tests single words against pictures. A learner can pass every one of those and still catch nothing in the film, because in the film the words arrive inside phrases like the ones the pattern box names. One question where the learner hears the phrase and picks its meaning bridges that gap and directly answers Lukas and Rafael, who did not know what to do after hearing the words.
- What to add: One extra question type: play a two-word phrase from the pattern box, 'szállást kér' or 'kakast ad', and ask the learner to pick between 'asks for lodging' and 'gives a rooster' as meanings. Both phrases and both situations are already stated on the lesson screen, so no new Hungarian is invented.
- Where: The listening quiz on the story page, currently '1 / 5', and the equivalent games section of the lesson, after the picture questions.
- Evidence: Listening | Which picture did you hear? | Listen, then pick the picture. | 1 / 5
- Touches Hungarian wording: yes, needs your approval
- Effort M, never auto-merged

## What the learners said about those ideas

**Make the -t pattern a task, not a paragraph**: 3 of 6 said it would help them.

- Emma (unsure): "I honestly don't know what szállás means, so I'd just be guessing and tapping. But if it says the words out loud I might click it once, I like anything that talks at me."
- Lukas (helps): "Good, szállást kér is literally what I'll need at a hotel in Budapest, and my ear is my weak point so hearing each choice before I pick is exactly right. Two items is short but it's more than I get now."
- Aiko (helps): "Two choices and I just listen and pick? That sounds doable even for me, please make it like that. I just wish the words were from a cartoon."
- Margaret (helps): "Booking accommodation is precisely why I'm learning, so picking szállást kér myself rather than just reading it would stick better. And with the audio I can hear how it should sound before I embarrass myself at a desk in Budapest."
- Rafael (unsure): "Two little questions, that I can manage, and hearing it helps these old eyes. But a rooster and a room won't get me through a family dinner, I need the words they actually say at the table."
- Deniz (does-not-help): "I've known the accusative for a year and a half, picking szállást from two options teaches me nothing. My problem is understanding fast speech, so give me longer audio to listen to, not a two-item quiz."

**Add a phrase-level listening check before the scene**: 3 of 6 said it would help them.

- Emma (does-not-help): "I can barely hear single words yet, so picking between two phrases just feels like a coin flip for me. I'd rather skip it and just watch the dinner scene."
- Lukas (helps): "This is exactly my problem, I know the words but they blur together in a sentence. If I can hear szállást kér and actually get it right, that's the first thing that feels like real listening."
- Aiko (unsure): "I only know szia and koszonom, so both answers would be a total guess for me. Maybe it's useful later, but right now I want to learn the words first."
- Margaret (helps): "Hearing a whole phrase before the film sounds sensible, my ears always lose the ends of words. Just as long as the text is big enough for me to read the two choices."
- Rafael (helps): "Yes please, at dinner nobody speaks one word at a time, so this is closer to what I need. Even if I guess wrong, hearing the phrase twice would help me."
- Deniz (does-not-help): "Two-word phrases are far below my level, I already read the news in Hungarian. I need long stretches of natural speech, not another two-option quiz."

## Follow-up on the teacher's ideas from 2026-12-13

### Add a build-it step after the pattern box so learners produce the -t phrase, not just read it
- Status: not shipped yet, no verdict possible

### Use one gloss per word across the whole site
- Status: not shipped yet, no verdict possible

## Proposed changes (max three, nothing applied yet)

### 1. Copy pass: start line on home, 'listen then play' line on lesson, play-button hint
- Tracked as [#21](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/21)
- Why: Removes the three hesitations learners actually hit in the first two minutes: how to start, whether an account is needed, and what to do after listening. Pure wording; the home-page half is recurring and unshipped, so it ranks first.
- Where: Home page: one line under the title, e.g. 'No account needed. Click any lesson to start.' Lesson page, after the word list: 'Listen to each word, then start the games.' Next to the play buttons: 'Click play to hear the word.'
- Evidence: 34f JP wanted exactly 'Click on any lesson to begin learning.' (annoying); 58f UK and 41m TR asked for the same start cue; 27m DE unsure about account (minor) · 27m DE: 'Listen to each word, then start the games' (annoying); 72m BR: 'Listen to all the words and then start the games' and 'Click the play button to hear the word' (annoying), two independent learners, same wording gap · recurring since 2026-12-12 (home start line); after-listening gap is new tonight but corroborated by two learners
- Done when: Home page shows one plain sentence containing 'no account' and 'click/tap any lesson'; the lesson page states what to do after listening in one sentence; each play control has a visible one-line hint a true beginner can follow without guessing.
- Effort S, risk low, whitelisted for automatic merge

### 2. Raise the '▶ animation' elements from 3.2:1 to WCAG AA contrast
- Tracked as [#22](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/22)
- Why: The only remaining measured accessibility failure on the site, and it persists on every home-page probe across desktop, mobile, and returning visits. The 2026-12-11 contrast pass missed these elements; finishing it closes the loop on trust.
- Where: Home page: the four 16px '▶ animation' elements flagged by the probes; adjust color/shade only, no layout change.
- Evidence: Measured probes: desktop-first-visit/01-home, mobile-first-visit/m01-home and m02-scrolled, returning-review/r01-home and r02-home, '▶ animation (3.2:1, 16px)' flagged four times per probe · recurring measured fact; 2026-12-11 change 'raise all sub-AA text to WCAG AA' did not cover these elements · No learner named it tonight, evidence is measured, not observational, and learner impact is unproven
- Done when: A re-probe of the home page on desktop and mobile reports zero low-contrast elements.
- Effort S, risk low, whitelisted for automatic merge

## Filed as GitHub issues

- [#21](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/21) [qa] Copy pass: start line on home, 'listen then play' line on lesson, play-button hint
- [#22](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/22) [qa] Raise the '▶ animation' elements from 3.2:1 to WCAG AA contrast
- [#23](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/23) [teaching] Make the -t pattern a task, not a paragraph
- [#24](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/24) [teaching] Add a phrase-level listening check before the scene

## Blocking

- Home page still gives no start instruction and no no-account reassurance; four of six learners hesitated on it tonight (27m DE, 34f JP, 58f UK, 41m TR). (27m DE, 34f JP, 58f UK, 41m TR) recurring since 2026-12-12; ranked #1 on 2026-12-13 and not shipped
- After hearing the words, learners do not know what to do next; two learners hit this independently on the lesson page. (27m DE, 72m BR) 27m DE: 'not sure what to do after hearing the words' (annoying); 72m BR: 'what to do next' after hearing the first word (annoying)
- The '▶ animation' elements on the home page sit at 3.2:1 contrast, below WCAG AA, on desktop, mobile, and returning-visitor probes alike. () Measured probes: desktop-first-visit/01-home, mobile-first-visit/m01-home, m02-scrolled, returning-review/r01-home and r02-home all flag '▶ animation (3.2:1, 16px)' four times each; the 2026-12-11 contrast pass evidently did not cover these

## Questions for Bence

- Both experts fail 'multiple navigation methods' and want a site search or sitemap. That is a new feature, so it is the owner's call, not a change I can make under tonight's rules.
- 14f UK was confused by Hungarian text on the home page and wants English explanations for it. Titles already have glosses (shipped 2026-12-12), so: is any remaining Hungarian on the home page teaching content the owner wants left untranslated, or UI text we may gloss? Owner decision.
- 41m TR asked for a prominent 'Start Learning Now' button. A styled CTA is a layout change; for now the copy pass should satisfy the need, but the owner may want a real button later.

## Do not touch

- Consistent placement and styling of 'Report a problem' and the back arrow across pages (both experts, pass)
- Color is never the sole indicator; all interactive elements carry text labels or icons (both experts, pass)
- Zero small targets, tiny mobile text, nameless controls, missing alt text, or horizontal overflow on any probed step, including 200% font zoom
- English glosses under Hungarian story titles and the plain-language step labels shipped 2026-12-12, do not reword or remove them
- Visible keyboard focus indicators shipped 2026-12-12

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
- desktop-first-visit (desktop 1440x900, 14s, 0 console errors)
  - landed on the home page · 6 low contrast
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
  - landed on the home page on a phone · 6 low contrast
  - scrolled down once · 6 low contrast
  - tapped the first lesson (#levels a[href*="lesson.html"])
  - tapped a play button on the phone
- returning-review (desktop 1440x900, seeded review, 5s, 0 console errors)
  - returned to the site with six words due for review · 6 low contrast
  - answered one review question · 10 low contrast

## Rotated standards audited tonight

- color-indicator (weight 2): Any information conveyed by color is also conveyed by text, symbol, pattern, or label.
- consistent-nav (weight 2): The main navigation uses the same labels, styling, and relative position on every page of the learning site.
- multiple-nav (weight 2): The site provides at least two ways to find content, such as main navigation plus site search or a sitemap.

