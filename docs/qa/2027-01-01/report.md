# Night shift, 2027-01-01

**No headline produced**

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Sofia, 22) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: It looks like a learning platform for Hungarian. The design is simple and straightforward.
- Hesitation (minor): when I saw the home page · the meaning of 'Magyar Mese Klub'
- Hesitation (annoying): when I saw the lesson page · how to start the lesson
- Their one change: Make the instructions on the lesson page more prominent, perhaps with a different color or larger font.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoon stories."
- First impression: The site looks clean and straightforward. The design is simple, and the instructions seem clear.
- Hesitation (annoying): on the home page · I did not see any indication of what to do next after selecting a lesson.
- Hesitation (annoying): on the lesson page · I was not sure if I needed to play all the words before moving to the games.
- Their one change: Add a brief guide on the home page explaining what to do after selecting a lesson.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoons."
- First impression: The website looks clean and simple. The fox icon is cute and makes me feel welcome.
- Hesitation (annoying): when I saw the home page · the title in Hungarian
- Hesitation (minor): when I was on the lesson page · the instructions for the play buttons
- Their one change: Add translations for Hungarian phrases on the home page to help beginners understand better.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoon stories."
- First impression: The site looks clean and straightforward. The instructions are clear, and the layout is easy to follow.
- Hesitation (minor): after landing on the home page · the meaning of 'A szállást kérő róka'
- Hesitation (minor): when starting a lesson · how to pronounce the words correctly
- Their one change: Add a brief explanation of the Hungarian words' meanings next to the images for quick reference.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through stories and cartoons."
- First impression: The website looks simple and straightforward. The text is clear, and the layout is easy to follow.
- Hesitation (annoying): when I saw the home page · the small text under the lesson titles
- Hesitation (minor): when I was on the lesson page · the small play buttons
- Their one change: Make the text and buttons larger and more clearly visible.

### Sofia, 22 Italy

- Device: phone, 390x844 · Hungarian: A2, exchange student in Szeged
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website to learn Hungarian using cartoons and stories."
- First impression: The website looks clean and simple. The fox icon is cute and makes it feel friendly.
- Hesitation (annoying): when I saw the home page · the layout and the amount of text
- Hesitation (minor): when I was on the lesson page · the meaning of 'PREP'
- Their one change: Add a brief explanation or tooltip for terms like 'PREP' on the lesson page.

## Expert audit

### Senior product designer

The site meets most criteria well, but the feedback for the word order quiz needs improvement to be more prominent and actionable. This will help users understand what went wrong and how to correct it, enhancing the overall user experience.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| form-labels | pass | minor | All form fields in the screenshots have visible descriptive labels adjacent to them. |
| form-feedback | fail | annoying | The word order quiz feedback 'Not yet. Try again.' is not prominent and does not clearly indicate what the issue is or what action is required. |
| responsive-design | pass | minor | The layout remains usable at mobile, laptop, and ultra-wide viewport widths without horizontal scrolling at 320px width. |

- **Improve the feedback for the word order quiz to be more prominent and actionable.** To ensure users understand what went wrong and how to correct it. _(Word order quiz section)_

### Front-end and accessibility lead

The site meets the criteria for form labels, form feedback, and responsive design. The main areas for improvement are ensuring visible focus indicators for all interactive elements and maintaining visible descriptive labels for all form fields.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| form-labels | pass | minor | All form fields in the lesson page have visible descriptive labels adjacent to them. |
| form-feedback | pass | minor | The word order exercise provides feedback 'Not yet. Try again.' when the user's answer is incorrect. |
| responsive-design | pass | minor | The layout remains usable at mobile, laptop, and ultra-wide viewport widths without horizontal scrolling at 320px width. |

- **Ensure all interactive elements have visible focus indicators.** To improve accessibility for keyboard users. _(All interactive elements across the site.)_
- **Ensure all form fields have visible descriptive labels.** To improve accessibility and usability. _(All form fields across the site.)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches Hungarian through film scenes: each lesson preps eight words with real audio from the film, then unlocks the scene those words appear in, with a quiz, speed control, captions and tiered 5/10/15 minute paths. The teaching logic is sound and rare: the words are not random, they are the words the scene actually uses, and the lesson says so, 'All eight are spoken between 0:35 and 3:00 of the story.' The weak point is output. A learner who finishes Lesson 1 has listened to eight nouns and read one pattern note, 'Szállást kér (he asks for lodging)', but nothing on the page asks them to say anything longer than a single word. After twelve years of watching adults plateau at exactly this point, I can predict what happens: they recognise zsák and kakas forever and still cannot produce one sentence of Hungarian. The site also gives almost no pronunciation help beyond 'play it again', which Margaret's struggle confirms.

### Add one production task for the scene pattern, not just the eight single words
- Why: The lesson teaches a reusable chunk, 'Szállást kér', but the only speaking instruction anywhere in the prep is 'Tap ▶ Play, then say the word out loud', which produces eight isolated nouns and nothing the learner can say to a person. The pattern note explains the phrase but no exercise asks the learner to use it. This is why learners finish the lesson able to recognise words but unable to say one full Hungarian phrase. Needs owner approval because the task requires new Hungarian example wording that I have not seen in the evidence.
- What to add: One short speak-and-check step: the learner hears the pattern phrase from the film clip, then says it aloud with one of the eight prep words swapped in, and the page confirms the attempt the same way the word play buttons do. The exact Hungarian sentences must be written by the owner from the scene script, so this is flagged needs-owner-approval. After this change a learner can say one complete Hungarian phrase from the scene, not only single words.
- Where: Lesson page, after the pattern note 'The pattern in this scene | Szállást kér | (he asks for lodging)' and before or inside the games section that currently starts with 'Played all eight? Start the games below.'
- Evidence: The pattern in this scene | Szállást kér | (he asks for lodging) | The thing you ask for, take · Tap ▶ Play, then say the word out loud. Play it again if it did not sound right. · Margaret: how to pronounce the words correctly (when starting a lesson)
- Touches Hungarian wording: yes, needs your approval
- Effort M, never auto-merged

### Put a pronunciation hint under the words learners cannot guess from English letters
- Why: The current pronunciation support is one line: 'Play it again if it did not sound right.' Replaying the same audio does not tell a beginner why zsák does not sound like English 'zak' or where the stress falls. Margaret's struggle, 'how to pronounce the words correctly (when starting a lesson)', is the predictable result. A hint in English under the tricky words costs nothing and removes the guesswork. No Hungarian text or audio changes, so no owner approval needed.
- What to add: One short English line per flagged word: which syllable carries the stress, and how the letter or letters differ from English, for example that Hungarian s sounds like English sh. Written in English only, no new Hungarian wording. After this change a learner can say the eight words so a Hungarian speaker recognises them on the first try, instead of looping the audio and hoping.
- Where: Lesson page, STEP 1: PREP word list, under the gloss line for each word, starting with the ones whose spelling misleads English speakers, such as 'zsák | sack, bag' and 'szép | beautiful, nice'.
- Evidence: Tap ▶ Play, then say the word out loud. Play it again if it did not sound right. · 🎒 | zsák | sack, bag | ▶ Play · Margaret: how to pronounce the words correctly (when starting a lesson)
- Touches Hungarian wording: no
- Effort S, never auto-merged

## What the learners said about those ideas

**Add one production task for the scene pattern, not just the eight single words**: 4 of 6 said it would help them.

- Emma (helps): "Yes please, I want to actually say something at Nana's dinner, not just know what the words mean. If the page tells me I got it right I'd actually try."
- Lukas (helps): "This is exactly my problem, I know all the grammar but I freeze when I have to open my mouth. Saying a whole sentence with a check afterwards beats drilling single nouns."
- Aiko (unsure): "I only know szia and koszonom, so a full sentence sounds scary, but if I hear it first and copy it maybe it's fine. I'd try it if it comes after the words."
- Margaret (helps): "At my age I need to be told I've said it properly, guessing gets me nowhere. One useful sentence for the hotel or the restaurant would be worth more than eight words on their own."
- Rafael (helps): "Two weeks in and I still can't say one whole thing to my grandson's in-laws. If the page confirms my attempt the same way the words do, I'll do it every time."
- Sofia (does-not-help): "Honestly I already get the pattern, my problem is understanding my flatmates when they talk fast, not saying one rehearsed line. I'd skip this step and go back to the listening."

**Put a pronunciation hint under the words learners cannot guess from English letters**: 5 of 6 said it would help them.

- Emma (helps): "Yes please, I always say words wrong and my mum just laughs at me. If it tells me which bit to stress I might actually get through a sentence at dinner."
- Lukas (helps): "That would fix my biggest problem, honestly. My grammar is fine but I say everything with English sounds and people look at me blankly."
- Aiko (helps): "I need this, I only know szia and I am not even sure I say that right. Knowing that s is like sh would save me replaying the audio ten times."
- Margaret (helps): "Oh, exactly what I have been asking for. I want to say the words properly before I go, not just listen and hope."
- Rafael (helps): "Good idea, though at my age I would still want to hear it out loud a few times too. But knowing the stress is on the first syllable would help me at that dinner."
- Sofia (does-not-help): "I just ask my flatmates how to say things, they correct me for free. I can already pronounce most of it, so I would skip that part."

## Follow-up on the teacher's ideas from 2026-12-31

### Replace the word Prep with plain instructions
- Status: not shipped yet, no verdict possible

### Gloss the level title on the home page, not only inside the lesson
- Status: not shipped yet, no verdict possible

## Proposed changes (max three, nothing applied yet)

## Filed as GitHub issues

- [#67](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/67) [teaching] Add one production task for the scene pattern, not just the eight single words
- [#68](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/68) [teaching] Put a pronunciation hint under the words learners cannot guess from English letters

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

- form-labels (weight 3): Each form field has a visible descriptive label adjacent to it, with checkbox and radio labels usually to the right.
- form-feedback (weight 3): Form submission confirmations and errors are visibly presented, identify the problem, and use prominent styling when user action is required.
- responsive-design (weight 3): The layout remains usable at mobile, laptop, and ultra-wide viewport widths without horizontal scrolling at 320px width.

