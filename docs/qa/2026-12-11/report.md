# Night shift, 2026-12-11

**The site's story is clear and trusted, but two measured accessibility failures recur for a second night and first-time visitors still hesitate on the home page, fix contrast, hit areas, and add one 'start here' line.**

All six learners could say what the site is and mostly trusted it, while both experts independently flagged the same blocking contrast failure and a text-resize failure that no learner noticed, the experts see structural problems the happy-path testers glide past.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Sofia, 22) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: false
- In their words: "A website to learn Hungarian through stories."
- First impression: It looks like a language learning app. The design is clean and simple, but I don't understand much Hungarian.
- Hesitation (annoying): after landing on the home page · I wasn't sure what to do next because there are many options.
- Hesitation (minor): on the lesson page · I didn't know what the 'Play' buttons do exactly.
- Their one change: Add a brief introduction on the home page explaining how to start and what each section does.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A language learning website for Hungarian."
- First impression: The site looks clean and organized. The use of familiar stories and real voices from films is a good approach.
- Hesitation (minor): on the home page · the layout of the levels and lessons
- Hesitation (minor): on the lesson page · the purpose of the play buttons
- Their one change: Add a brief instruction under each play button explaining that clicking it will play the word's pronunciation.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through animated stories."
- First impression: The site looks clean and organized. The use of animated stories seems engaging for learning a new language.
- Hesitation (annoying): when I saw the home page · the meaning of the Hungarian text
- Hesitation (minor): when I was on the lesson page · the pronunciation of the Hungarian words
- Their one change: Add a brief English translation of the Hungarian text on the home page to help beginners understand the content better.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **yes** · clarity 4/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through stories."
- First impression: The site looks clean and organized. The use of stories and real voices from films is a unique approach.
- Hesitation (annoying): when I first landed on the home page · the layout and the number of options
- Their one change: Add a brief guide or tooltip on the home page suggesting where to start for beginners.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **yes** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through stories."
- First impression: The site looks clean and simple. The text is a bit small, but the layout is clear.
- Hesitation (annoying): when I saw the home page · the small text size
- Hesitation (minor): when I saw the lesson page · the play buttons
- Their one change: Make the text larger or allow users to adjust the text size on the website.

### Sofia, 22 Italy

- Device: phone, 390x844 · Hungarian: A2, exchange student in Szeged
- Understood the next step: **yes** · clarity 4/5 · trust 3/5 · would come back: true
- In their words: "A language learning app for Hungarian."
- First impression: It looks simple and straightforward. The design is clean and the text is easy to read.
- Hesitation (annoying): when I saw the home page · the layout and the amount of text
- Their one change: Add a brief introduction or a short description on the home page to explain what the app does and how to use it.

## Expert audit

### Senior product designer

The site has significant accessibility issues with text contrast and text resizing. Addressing these will greatly improve usability for all users, especially those with visual impairments.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| text-resize | fail | annoying | The text did not respond to a root font-size change, indicating that the CSS uses fixed units like px instead of relative units like rem or em. |
| landmark-roles | unclear | minor | The measured probes do not show ARIA landmark roles. A DOM inspection would settle this. |
| contrast | fail | blocking | Several elements have contrast ratios below the WCAG AA standards, such as 'Level 1: A szállást kérő róka' (3.08:1, 13px), 'Step 1: Prep' (3.08:1, 13px), and 'Magyar Mese Klub · level map · Vuk story page' (3.82:1, 14px) |

- **Increase the contrast ratio of text elements to meet WCAG AA standards.** Low contrast text is difficult to read, especially for users with visual impairments. _(All pages, particularly the lesson and home pages.)_
- **Ensure the CSS uses relative units (rem or em) for font sizes to allow text to resize properly.** Fixed units (px) prevent text from scaling, which is essential for accessibility. _(All pages, particularly the lesson and home pages.)_

### Front-end and accessibility lead

The site has significant contrast issues that need to be addressed to meet accessibility standards. Additionally, the text resize functionality does not work as expected, which could hinder usability for some users. Addressing these issues will improve the site's accessibility and usability.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| text-resize | fail | minor | The text does not resize properly when the browser text size is doubled to 200%. The layout remains largely unchanged, indicating that the CSS does not respond to root font-size changes. |
| landmark-roles | pass | minor | The page structure includes main, header, and footer landmarks, which are essential for accessibility. |
| contrast | fail | blocking | Several elements have insufficient contrast: '8 words' (4.08:1, 13px), 'Lesson 2' (2.6:1, 15px), 'coming' (2.68:1, 13px), 'Level 1: A szállást kérő róka' (3.08:1, 13px), 'Step 1: Prep' (3.08:1, 13px), 'Magyar Mese Klub · |

- **Increase the contrast of text elements to meet WCAG AA standards.** Low contrast text is difficult to read, especially for users with visual impairments. _(All pages, particularly the home page and lesson pages.)_
- **Ensure the text resizes properly when the browser text size is increased to 200%.** Users who require larger text sizes for readability should be able to use the site without issues. _(All pages.)_

## Proposed changes (max three, nothing applied yet)

### 1. RAISED CONFIRMED (recurring, second night): raise all failing text to WCAG AA contrast
- Why: Level labels, the coming-soon note and breadcrumbs are the strings a visitor reads to choose a next step; at 2.6, 4.08:1 they are unreliable, which directly undermines the owner's trust objective. Recurred unchanged since last night, so it stays rank 1.
- Where: Home page ('Lesson 2', 'coming', the 13px 4.08:1 strings), lesson/story pages ('Level 1: A szállást kérő róka', 'Step 1: Prep', 'Speed', footer/breadcrumb text at 3.82:1). Colour/token change only, no layout.
- Evidence: Measured probe: same failing strings on all 14 steps, two nights running · Senior product designer: contrast fail, blocking · Front-end and accessibility lead: contrast fail, blocking
- Done when: Re-run the contrast probe on 01-home, 02-lesson, s01-story and m01-home: no text below 4.5:1 (3:1 for large text); both expert contrast criteria flip to pass.
- Effort S, risk low, whitelisted for automatic merge

### 2. RAISED CONFIRMED (recurring, second night): enlarge breadcrumbs, play-clip buttons, speed buttons and 'Report a problem' to 44x44 px hit areas
- Why: Back-links and word-audio buttons are the primary in-lesson actions; at 17px tall they cause missed taps, and 72m at 125% zoom found them too small outright. Recurred unchanged, so it holds rank 2.
- Where: '← level map', 'level map', 'Vuk story page', '← all stories', 'YouTube ↗', 'Play the clip for …', '0.5×/0.85×', 'Report a problem'. Padding/hit-area only; visible text size unchanged.
- Evidence: Measured probe: same sub-44px targets on desktop-first-visit/02-07, story-page/s01-s04, mobile-first-visit/m01-m03, two nights running · 72m, Brazil, A0: small controls 'annoying' at 125% zoom
- Done when: Re-run the target-size probe on 02-lesson, s01-story and m03-open: no interactive element under 44x44 px.
- Effort S, risk low, whitelisted for automatic merge

### 3. NEW: one plain 'start here' line on the home page
- Why: Three of six learners hesitated at the very first screen, the moment the owner cares most about, because the level map offers many options with no recommended entry point. A single sentence removes that hesitation without touching layout, content or structure.
- Where: Home page, directly above or beside the level map. Copy only, e.g. 'New to Hungarian? Start with Level 1, Lesson 1.' No new sections, no tooltips, no redesign.
- Evidence: 14f, UK, A1: 'wasn't sure what to do next because there are many options'; wanted 'Start with Level 1 to begin learning' (annoying) · 58f, UK, A1: 'the layout and the number of options'; wanted 'Start with Level 1 for beginners' (annoying) · 22f, Italy, A2: 'the layout and the amount of text'; wanted 'a brief introduction… of what to expect' (annoying)
- Done when: A first-time visitor can point to the recommended first lesson within seconds of landing; on re-test, no learner reports home-page next-step hesitation, and 14f-type visitors move from home to a lesson without asking where to begin.
- Effort S, risk low, whitelisted for automatic merge

## Blocking

- Text below WCAG AA contrast on every page (e.g. 'Lesson 2' 2.6:1, 'Level 1: A szállást kérő róka' 3.08:1) (Senior product designer, Front-end and accessibility lead) Measured probe: identical failing strings on all 14 steps, desktop and mobile, second consecutive night; both experts verdict 'fail', severity 'blocking'. A first-time visitor cannot reliably read the level labels and breadcrumbs they need to orient.
- Primary actions too small to tap reliably: breadcrumbs 17px tall, play clips 72x38, 'Report a problem' 136x35 (72m, Brazil, A0 (zoomed to 125%, found controls too small), Front-end and accessibility lead) Measured probe: same sub-44px targets on desktop-first-visit/02-07, story-page/s01-s04 and mobile-first-visit/m01-m03, second consecutive night. A first-time visitor misses taps on the exact back-links and word-audio buttons a lesson depends on.
- Home page gives no obvious first step; three of six learners hesitated at the first screen (14f, UK, A1, 58f, UK, A1, 22f, Italy, A2) Three learners, all severity 'annoying', hesitated 'after landing on the home page' with 'many options' and asked for words like 'Start with Level 1 for beginners'. 14f understood the next step only 'partly'. A first-time visitor cannot tell where to begin in the first two minutes.

## Questions for Bence

- For the owner: 34f (Japan, A0) asked for an English translation of the Hungarian text on the home page, this touches teaching content, so it is your call, not a change I will make.
- For the owner: play-button purpose confused 3 of 6 learners tonight (14f, 27m, 72m) and 4 of 6 last night; a copy/state fix was proposed last night but not shipped. It is queued for the next available change slot unless you object.
- For the owner: both experts measured that text does not resize at 200% (fixed px units, confirmed by the 07-font200 probe). Converting to rem/em is a code refactor, not a redesign, confirm it is in scope for a future week, since it would also have helped 72m directly.

## Do not touch

- The one-line answer to 'what is this?', all six learners independently described it correctly as learning Hungarian through stories/cartoons
- Trust level: 3.8 average with no learner below 3; nothing on the site made anyone doubt it
- No horizontal overflow on any page, desktop or mobile
- Every image has alt text (zero imgsNoAlt across all probes)
- Landmark structure (main, header, footer) confirmed present by the front-end and accessibility lead
- The level-map concept itself, learners who got past the home page understood the next step without help

## Evidence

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
- returning-review (desktop 1440x900, seeded review, 5s, 0 console errors)
  - returned to the site with six words due for review · 10 low contrast, 4 small targets
  - answered one review question · 14 low contrast, 4 small targets

## Rotated standards audited tonight

- text-resize (weight 2): Text can be resized up to 200% without loss of content or functionality.
- landmark-roles (weight 2): The page structure uses ARIA landmark roles such as banner, main, navigation, and contentinfo.
- contrast (weight 3): All normal text has at least 4.5:1 contrast and large text/UI components have at least 3:1 contrast against their backgrounds, including text on images, gradients, and buttons.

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
