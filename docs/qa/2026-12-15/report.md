# Night shift, 2026-12-15

**No headline produced**

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Sofia, 22) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: It looks simple and straightforward. The fox icon is cute and makes it feel friendly.
- Hesitation (minor): when I saw the home page · the Hungarian text
- Their one change: Add more examples of Hungarian words with their English translations on the home page to give a better idea of what to expect.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian using cartoons."
- First impression: The design is clean and straightforward. The instructions are clear, but I wonder if there is more content than what is immediately visible.
- Hesitation (minor): after landing on the home page · the lack of immediate visual cues about the depth of content
- Their one change: Add a brief summary of what each level entails on the home page.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through cartoons."
- First impression: The site looks clean and simple. The fox logo is cute and inviting.
- Hesitation (annoying): after landing on the home page · I did not understand what 'A szállást kérő róka' means.
- Hesitation (minor): on the lesson page · I did not know what to do after hearing the word.
- Their one change: Add a brief description or translation for 'A szállást kérő róka' on the home page.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website to learn Hungarian using cartoons and stories."
- First impression: The site looks clean and straightforward. The fox icon is cute and makes it feel friendly.
- Hesitation (annoying): on the home page · the lack of clear instructions on how to start
- Hesitation (minor): on the lesson page · the meaning of the Hungarian words without immediate context
- Their one change: Add a brief welcome message or instructions on the home page to guide first-time users.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian with cartoons."
- First impression: The website looks simple and clean. The text is clear, and the layout is easy to follow.
- Hesitation (annoying): when I saw the home page · the small text under the level titles
- Hesitation (annoying): when I was on the lesson page · the small play buttons
- Their one change: Make the text and buttons larger for better visibility.

### Sofia, 22 Italy

- Device: phone, 390x844 · Hungarian: A2, exchange student in Szeged
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A website to learn Hungarian through stories and cartoons."
- First impression: It looks simple and straightforward. The design is clean and easy to navigate.
- Hesitation (minor): when I first landed on the home page · the layout and the amount of text
- Hesitation (annoying): when I tapped the play button · the button changed to 'Playing' but I wasn't sure if it was working
- Their one change: Add a brief introduction or highlight the main features on the home page to make it more welcoming.

## Expert audit

### Senior product designer

The site generally meets the criteria for clear page orientation cues. However, it fails to provide visible links to media alternatives, which is a significant issue for accessibility. Addressing this will improve the site's compliance with accessibility standards and enhance the user experience for all visitors.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| page-orientation | pass | minor | Each page has clear headings and hierarchical structure. The home page has headings for different levels and lessons, and the lesson pages have clear titles and step indicators. |
| media-alternatives | fail | annoying | The session transcript mentions a YouTube video but does not indicate any visible links to transcripts or audio-described versions. The screenshots do not show any such links either. |
| autoplay-controls | unclear | minor | The session transcript does not mention any autoplaying media, and the screenshots do not show any autoplaying elements. A test with autoplaying media would be needed to settle this. |

- **Add visible links to transcripts or audio-described versions for all video content.** To comply with the media-alternatives criterion and ensure accessibility for users who need alternatives to video content. _(On all pages that include video content.)_

### Front-end and accessibility lead

The site generally meets the criteria for clear page orientation cues, media alternatives, and autoplay controls. However, there are some issues with invisible focus indicators and missing labels on form fields that need to be addressed to improve accessibility.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| page-orientation | pass | minor | Each page has clear headings and hierarchical structure, as seen in the screenshots with headings like 'Level 1: A szállást kérő róka' and 'Lesson 1 · The guest at the gate'. |
| media-alternatives | pass | minor | The session transcript mentions that the tales are read by a synthetic Hungarian voice, implying that there are alternatives to the primary media content. |
| autoplay-controls | pass | minor | The session transcript indicates that there are play buttons for each word, suggesting that users can control the playback of audio content. |

- **Ensure that all interactive elements have visible focus indicators.** The probe data shows several instances of focusInvisible, which means some interactive elements may not have visible focus indicators. _(All pages with interactive elements.)_
- **Ensure that all form fields have visible descriptive labels.** The probe data shows instances of nameless, which means some form fields may not have visible labels. _(All pages with form fields.)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches Hungarian through cartoon film scenes: you prep eight words with audio, read one grammar pattern, then watch the scene those words appear in. The structure is right for beginners, prep before input, and the audio is real and works, the play button played a 3.2 second file of zsák. The pattern notes are the best part: the -t ending explained with szállást kér and kakast ad, and the plural -k on the story page, are exactly the two things a beginner meets first in Hungarian. But the lesson as shown never asks the learner to say anything. The instruction is only 'Tap ▶ Play on a card to hear the word', so after twelve seconds a learner has listened to one word and produced zero. And the story title, which is the first Hungarian anyone sees, is never translated, which is why Aiko was lost before she started.

### Translate the story title on the lesson page and tie it to the pattern note
- Why: Aiko said: "I did not understand what 'A szállást kérő róka' means." The title is the first Hungarian on the page and it is left untranslated, even though the lesson already teaches the pieces: the pattern note glosses 'Szállást kér' as '(he asks for lodging)'. The learner is handed a sentence she cannot read, sitting directly above a note that explains half of it. Connect them and the title becomes a free first reading exercise instead of a wall.
- What to add: One line under the title giving the meaning and pointing at the pattern: the title means 'the fox asking for lodging', and szállást kér, glossed in the pattern note below, is the same phrase inside it. Then the learner meets the -t pattern three times before the scene: in the title, in the note, in the film.
- Where: The lesson page, under the heading 'LEVEL 1: A SZÁLLÁST KÉRŐ RÓKA', above 'STEP 1: PREP'.
- Evidence: LEVEL 1: A SZÁLLÁST KÉRŐ RÓKA · Szállást kér | (he asks for lodging) · Aiko: I did not understand what 'A szállást kérő róka' means. (after landing on the home page)
- Touches Hungarian wording: no
- Effort S, never auto-merged

### Make the word card instruction a speaking task, not a listening one
- Why: Aiko said: "I did not know what to do after hearing the word." The current instruction, 'Tap ▶ Play on a card to hear the word', and the counter, 'Heard 1 of 8 words, listen to each one', both stop at listening. Eight words with no production is how learners plateau at greetings: they recognise zsák and cannot say it. The fix is the instruction text itself, which is teaching, not layout.
- What to add: Rewrite the instruction so the task after listening is saying the word: play the word, then say it out loud before moving to the next card, and play it a second time and repeat if it felt wrong. Change the counter wording from 'listen to each one' to match, for example 'say each one out loud'. A learner who finishes Step 1 can then pronounce all eight words, which she cannot do now.
- Where: The lesson page, the line 'Tap ▶ Play on a card to hear the word.' and the counter line 'Heard 1 of 8 words, listen to each one.'
- Evidence: Tap ▶ Play on a card to hear the word. · Heard 1 of 8 words, listen to each one. · Aiko: I did not know what to do after hearing the word. (on the lesson page)
- Touches Hungarian wording: no
- Effort S, never auto-merged

## What the learners said about those ideas

**Translate the story title on the lesson page and tie it to the pattern note**: 3 of 6 said it would help them.

- Emma (unsure): "I mostly skip the title anyway and just press play, but if it tells me what the fox is asking for that sounds like the kind of thing we say at my nan's dinners, so maybe I'd read it."
- Lukas (helps): "Honestly yes, I can decode the words but I never know if I've got the sense right, so seeing the title translated right there would settle my stomach before the scene starts."
- Aiko (helps): "That was exactly my problem, I stared at that title for ages and felt stupid. If it just told me it means the fox asking for lodging I could start the film already understanding something."
- Margaret (does-not-help): "I'm sure it's very clever, dear, but I need the useful phrases for ordering dinner and asking where the toilet is, not foxes. I'd scroll straight past it."
- Rafael (helps): "Good, because at my age I need everything spelled out twice anyway. If the title and the note say the same thing, maybe one of them will actually stick by dinnertime."
- Sofia (does-not-help): "I can already guess what szállást kér means from the note, so a translation line is just extra scrolling on my phone. Put that effort into subtitles instead."

**Make the word card instruction a speaking task, not a listening one**: 4 of 6 said it would help them.

- Emma (unsure): "Saying it out loud is a bit scary but I guess I'd actually learn the words instead of forgetting them like everything else from class. My mum would laugh at me if I said them wrong though."
- Lukas (helps): "Yes, please. My grammar is fine but my mouth has no idea what to do, so being forced to say each word is exactly what I need before Budapest. I'd probably use the second play a lot."
- Aiko (helps): "That was my exact problem, I heard the word and just sat there. If it tells me to say it, I will say it, even if I get it wrong the first time."
- Margaret (helps): "As a teacher I can tell you nobody learns a word just by hearing it once. Saying it out loud is how I'd actually remember it for the trip, so yes, change the wording."
- Rafael (helps): "Good, because I already say everything out loud anyway, my wife thinks I'm talking to the computer. At least now the screen agrees with me."
- Sofia (does-not-help): "I can't sit in the kitchen repeating words at my phone while my flatmates are right there, it would be so awkward. I mostly want to understand them, not talk, so I'd just skip that part."

## Follow-up on the teacher's ideas from 2026-12-14

### Make the -t pattern a task, not a paragraph
- Status: not shipped yet, no verdict possible

### Add a phrase-level listening check before the scene
- Status: not shipped yet, no verdict possible

## Proposed changes (max three, nothing applied yet)

## Filed as GitHub issues

- [#27](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/27) [teaching] Translate the story title on the lesson page and tie it to the pattern note
- [#28](https://github.com/percyblackassistant-cpu/magyar-mese-klub/issues/28) [teaching] Make the word card instruction a speaking task, not a listening one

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
- story-page (desktop 1440x900, 10s, 0 console errors)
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

- page-orientation (weight 2): Each page has clear headings and, where appropriate, breadcrumbs or other cues showing where the user is in the site.
- media-alternatives (weight 2): Audio and video content has visible links to transcripts or audio-described versions, and icons or graphical buttons include text labels.
- autoplay-controls (weight 2): Any carousel, slider, background sound, or auto-playing video has visible controls to pause, stop, or hide it.

