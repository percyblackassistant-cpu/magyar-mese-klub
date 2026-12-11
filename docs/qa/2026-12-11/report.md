# Night shift, 2026-12-11

**No headline produced**

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Sofia, 22) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **yes** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through stories."
- First impression: It looks colorful and fun. The text is a bit small, but the pictures help.
- Hesitation (minor): when I first saw the home page · the Hungarian text
- Their one change: Make the text bigger on the home page.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through stories."
- First impression: The site looks clean and organized. The use of stories and real audio from films is a unique approach.
- Hesitation (annoying): after landing on the home page · the layout and the content
- Hesitation (minor): after starting the first lesson · the pattern in the scene section
- Their one change: Add a brief explanation of how the site works on the home page.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through animated stories."
- First impression: The site looks clean and organized. The fox icon is cute and makes me feel welcome.
- Hesitation (minor): on the home page · I did not know what 'A szállást kérő róka' means.
- Hesitation (minor): on the lesson page · I did not know what 'STEP 1: PREP' means.
- Their one change: Add a brief explanation in English for the Hungarian titles and steps, as I do not read Hungarian yet.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through stories."
- First impression: The site looks clean and organized. The use of stories and real voices from films is appealing.
- Hesitation (annoying): on the home page · The description of the levels and lessons
- Their one change: Add a brief summary of what each level and lesson entails on the home page.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **yes** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through stories."
- First impression: The site looks clean and organized. The text is a bit small, but the layout is clear.
- Hesitation (annoying): when I landed on the home page · the small text size
- Hesitation (minor): when I was on the lesson page · the play buttons were not very prominent
- Their one change: Make the text size larger or provide an option to increase text size on the website.

### Sofia, 22 Italy

- Device: phone, 390x844 · Hungarian: A2, exchange student in Szeged
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: false
- In their words: "A language learning app for Hungarian."
- First impression: It looks simple and straightforward. The design is clean and the text is easy to read.
- Hesitation (minor): when I saw the home page · the layout and the amount of text
- Their one change: Add a brief introduction or guide on the home page to explain how to use the app.

## Expert audit

### Senior product designer

The site has critical issues with contrast ratios and lacks ARIA landmark roles, which need immediate attention to meet accessibility standards. Addressing these issues will significantly improve the user experience for individuals relying on assistive technologies.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| text-resize | unclear | minor | inconclusive: px-based CSS |
| landmark-roles | fail | annoying | No ARIA landmark roles detected in the DOM probes. |
| contrast | fail | blocking | Multiple elements with contrast ratios below WCAG AA standards, such as '8 words (4.08:1, 13px)', 'Lesson 2 (2.6:1, 15px)', and 'coming (2.68:1, 13px)'. |

- **Add ARIA landmark roles to the page structure.** To improve accessibility and navigation for screen reader users. _(Throughout the HTML structure.)_
- **Increase contrast ratios for text and UI components.** To meet WCAG AA standards and ensure readability for all users. _(On elements such as '8 words', 'Lesson 2', and 'coming'.)_

### Front-end and accessibility lead

The site has a significant contrast issue that needs to be addressed to meet WCAG AA standards. The landmark roles are correctly implemented, but the text resize criterion could not be verified due to inconclusive testing. The contrast failures are the most pressing issue and should be prioritized to ensure accessibility for all users.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| text-resize | unclear | minor | The harness note 'inconclusive: px-based CSS' indicates that the text-resize question was not tested. |
| landmark-roles | pass | minor | The probe data shows the presence of main, header, and footer landmarks. |
| contrast | fail | blocking | The probe data shows several elements with contrast ratios below the required thresholds: 'Level 1: A szállást kérő róka (3.08:1, 13px)', 'Step 1: Prep (3.08:1, 13px)', 'Magyar Mese Klub · level map · Vuk story page (3.8 |

- **Increase the contrast of text elements to meet WCAG AA standards.** Several text elements have contrast ratios below the required thresholds, which can make them difficult to read for users with visual impairments. _(Throughout the site, particularly in headings and links.)_

## The teacher's corner

_Zsófia reviewed the same sessions as a teaching tool._

This site teaches Hungarian through film and folk tale excerpts: each lesson preps eight to ten words with real recorded audio, then unlocks the scene those words appear in, with speed control and Hungarian captions on the video. The progression idea is sound and the word choice for Lesson 1 (zsák, ház, ember, tolvaj, lop) clearly comes from the actual scene, which is more than most greeting-plateau courses manage. Where it falls short as teaching: everything the learner does is recognition. The one grammar point that is explained, the -t ending, is explained well but never practiced, so the learner can pick the right picture but cannot form szállást kér or kakast ad themselves. And the story titles, which are the payoff of the whole level, are left untranslated, so learners meet A szállást kérő róka on the home page with no way in, even though Lesson 1 teaches exactly the words inside it.

### Make the -t pattern something learners produce, not just read
- Why: The pattern box explains the accusative -t clearly, but nothing on the page asks the learner to use it. The quiz we saw is picture recognition of single words. A learner who finishes this lesson can recognize eight nouns but cannot attach -t to any of them, which is the one thing the lesson explicitly claims to teach. Lukas flagged this section directly: 'the pattern in the scene section (after starting the first lesson)'.
- What to add: Two or three short exercises that use only the forms already shown on screen: give the learner 'szállás' or 'kakas' plus a verb and ask them to choose or type the -t form, with 'szállást kér' and 'kakast ad' as the checked answers. Feedback should repeat the rule in the box so the exercise tests what was taught. After this change a learner can take a noun from the lesson and produce its -t form, which they cannot do now.
- Where: The lesson page, in the section introduced by 'The pattern in this scene', before the 'Start the games' link.
- Evidence: The thing you ask for, take, or lose takes -t: szállás becomes szállást kér, a rooster becomes kakast ad. You will hear both in this scene, and it is the same -t every time.
- Touches Hungarian wording: yes, needs your approval
- Effort M, never auto-merged

### Gloss the story title where it first appears
- Why: The title is the first Hungarian a visitor meets and it is currently untranslated. Aiko said: "I did not know what 'A szállást kérő róka' means." Emma struggled with 'the Hungarian text (when I first saw the home page)'. This is a missed connection, not just a missing translation: the lesson's pattern box already teaches szállást kér, so the title is readable with what Lesson 1 teaches, if only someone says so.
- What to add: An English gloss directly under the title in both places, for example 'the fox who asks for lodging', plus one line pointing out that szállást kér is the pattern taught in Lesson 1. No Hungarian wording changes, so no owner approval needed for the title itself. After this change a learner can understand the title before starting and can see the lesson's grammar point doing real work in it.
- Where: The home page, at 'Level 1: A szállást kérő róka', and the level header on the lesson page, 'LEVEL 1: A SZÁLLÁST KÉRŐ RÓKA'.
- Evidence: Level 1: A szállást kérő róka
- Touches Hungarian wording: no
- Effort S, never auto-merged

## What the learners said about those ideas

**Make the -t pattern something learners produce, not just read**: 3 of 6 said it would help them.

- Emma (unsure): "I guess typing szállást kér would help it stick, but honestly at family dinners nobody waits for me to build a sentence. Still, if it's quick on my phone I might do it."
- Lukas (helps): "Yes, this is exactly what I complained about. I can read the pattern box all day, but until I have to type kakast myself I never know if I really got it."
- Aiko (helps): "I only know szia and koszonom so far, but if the exercise only uses words already on the screen, that sounds doable. I want to hear the whole sentence too, not just type it."
- Margaret (helps): "As a retired teacher I know you only learn a rule by using it, so yes please. Just keep the type large, these small boxes are hard on my eyes with the glasses."
- Rafael (does-not-help): "Two weeks in and you want me to type endings? I just want to say something nice at dinner, not pass a test. I'll skip that part, thank you."
- Sofia (unsure): "My flatmates don't correct my grammar, they just laugh and translate, so producing -t on paper won't fix my ear. But it can't hurt, as long as it works on a small screen."

**Gloss the story title where it first appears**: 3 of 6 said it would help them.

- Emma (helps): "Oh good, because I stared at that title for ages and had no clue. If it says right there what it means, I can actually tell my mum I read a Hungarian story."
- Lukas (does-not-help): "I already know szállást kér from evening class, so a translation under the title does nothing for me. Fine for beginners I suppose, but it is not aimed at where I am."
- Aiko (helps): "Yes please, this is exactly my problem. If I know the title means the fox who asks for lodging before I start, I can watch for those words in the story instead of feeling lost from the first line."
- Margaret (helps): "That sounds sensible, dear. I like knowing the lesson's pattern shows up in a real title, it makes the grammar feel less like a list and more like something people actually say."
- Rafael (unsure): "A translated title is nice, but I am two weeks in and I still need to learn to say good evening first. I would rather the lessons give me dinner sentences than a fox story explained."
- Sofia (does-not-help): "Honestly I already get the title, szállást kér is everywhere here in Szeged. My flatmates would laugh if I needed the English written under it."

## Proposed changes (max three, nothing applied yet)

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
- mobile-first-visit (phone 390x844 (touch, 2x), 8s, 0 console errors)
  - landed on the home page on a phone · 10 low contrast, 1 small targets
  - scrolled down once · 10 low contrast, 1 small targets
  - tapped the first lesson (#levels a[href*="lesson.html"]) · 3 low contrast, 3 small targets
  - tapped a play button on the phone · 3 low contrast, 3 small targets
- returning-review (desktop 1440x900, seeded review, 4s, 0 console errors)
  - returned to the site with six words due for review · 10 low contrast, 4 small targets
  - answered one review question · 14 low contrast, 4 small targets

## Rotated standards audited tonight

- text-resize (weight 2): Text survives a browser zoom to 200% with no loss of content or function. Only a real browser-zoom test can settle this; the root font-size probe cannot, so mark unclear when that test did not run.
- landmark-roles (weight 2): The page structure uses ARIA landmark roles such as banner, main, navigation, and contentinfo.
- contrast (weight 3): All normal text has at least 4.5:1 contrast and large text/UI components have at least 3:1 contrast against their backgrounds, including text on images, gradients, and buttons.

