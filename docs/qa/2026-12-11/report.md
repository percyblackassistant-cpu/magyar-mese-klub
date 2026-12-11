# Night shift, 2026-12-11

**Contrast and tap-target fixes still have not shipped and recur for a second night at ranks 1-2; the one new change is clearer play-button feedback, which four of six learners stumbled on.**

The six learners are consistent (all 'partly' on next step, five of six would return) and this time both experts agree on every criterion, contrast fail (blocking), landmarks fail, text resize pass, so the human and audit evidence point the same way.

Reviewers: 6 learners (Emma, 14; Lukas, 27; Aiko, 34; Margaret, 58; Rafael, 72; Sofia, 22) plus 2 experts. Screenshots are from the live site. No code was changed: this is a report-only run.

## What the learners did

### Emma, 14 United Kingdom

- Device: phone, 390x844 · Hungarian: A1, one term at school, remembers almost nothing
- Understood the next step: **partly** · clarity 2/5 · trust 3/5 · would come back: false
- In their words: "A website for learning Hungarian through stories."
- First impression: It looks okay, but there's too much text and I don't understand most of it. The pictures are nice, though.
- Hesitation (annoying): first screen · Too much text and not enough pictures. I don't understand Hungarian, so it's hard to follow.
- Hesitation (minor): second screen · The play button changed to 'Playing' but I didn't hear anything. Did it work?
- Their one change: Add more pictures and less text, and make it clearer what to do next.

### Lukas, 27 Germany

- Device: laptop, 1440x900 · Hungarian: A2, two years of evening class, good grammar, no ear
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through stories."
- First impression: The design is clean and straightforward. The use of familiar icons and clear instructions makes it easy to understand.
- Hesitation (annoying): 02-lesson · The meaning of the Hungarian words and the purpose of the play buttons.
- Hesitation (minor): 03-play · The feedback after pressing the play button was not immediate or clear.
- Their one change: Add a brief explanation or tooltip for each interactive element to clarify its purpose.

### Aiko, 34 Japan

- Device: laptop, 1440x900 · Hungarian: true beginner, A0, knows szia and koszonom only
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through stories."
- First impression: The site looks clean and organized. The use of familiar emojis and simple language makes it inviting.
- Hesitation (minor): after landing on the home page · the meaning of the Hungarian text and the structure of the levels and lessons
- Hesitation (annoying): when starting a lesson · how the play buttons work and what to do next
- Their one change: Add more visual instructions or a tutorial for beginners to understand how to use the site effectively.

### Margaret, 58 United Kingdom

- Device: laptop, 1440x900 · Hungarian: A1, retired teacher, learns for a trip, wears reading glasses
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through stories."
- First impression: The site looks clean and organized. The use of stories to teach language is a good approach.
- Hesitation (annoying): when I first landed on the home page · I wasn't sure what the different levels and lessons entailed
- Their one change: Add more detailed instructions or a tutorial to help new users understand how to navigate and use the site effectively.

### Rafael, 72 Brazil

- Device: laptop, 1440x900, browser zoomed to 125 percent · Hungarian: true beginner, A0, started two weeks ago out of curiosity
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website to learn Hungarian through stories."
- First impression: The site looks clean and organized. I like the fox icon and the clear instructions.
- Hesitation (annoying): when I first landed on the home page · the small text and the many options
- Hesitation (annoying): when I tried to play the first word · the small play button and the lack of clear feedback
- Their one change: Make the text larger or allow users to zoom in easily.

### Sofia, 22 Italy

- Device: phone, 390x844 · Hungarian: A2, exchange student in Szeged
- Understood the next step: **partly** · clarity 3/5 · trust 4/5 · would come back: true
- In their words: "A website for learning Hungarian through stories."
- First impression: The site looks colorful and friendly. The text is small, but I can zoom in.
- Hesitation (annoying): when I first landed on the page · I didn't understand what 'Magyar Mese Klub' means.
- Hesitation (minor): when I saw the lessons · I wasn't sure if I should start with Level 1 or Level 2.
- Their one change: Add English translations for Hungarian terms on the home page.

## Expert audit

### Senior product designer

The site passes the text resize criterion but fails to meet the standards for landmark roles and contrast. Addressing these issues will significantly improve accessibility and usability.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| text-resize | pass | minor | The text resizes to 200% without loss of content or functionality, as shown in the desktop-first-visit/07-font200 step. |
| landmark-roles | fail | annoying | The DOM probes show that the page structure uses main, header, and footer landmarks, but it lacks navCount, which indicates missing navigation landmarks. |
| contrast | fail | blocking | Multiple elements have contrast ratios below the WCAG AA standards, such as 'Level 1: A szállást kérő róka (3.08:1, 13px)', 'Step 1: Prep (3.08:1, 13px)', and 'Magyar Mese Klub · level map · Vuk story page (3.82:1, 14px) |

- **Add navigation landmarks to the page structure.** To ensure the page is fully accessible and navigable for users relying on screen readers. _(In the HTML structure of the pages.)_
- **Increase the contrast of text elements to meet WCAG AA standards.** To ensure all text is readable and accessible to users with visual impairments. _(On all text elements identified with low contrast in the probes.)_

### Front-end and accessibility lead

The site generally handles text resizing well but fails to meet contrast standards and lacks ARIA landmark roles, which are essential for accessibility. Addressing these issues will significantly improve the user experience for individuals with visual impairments.

| criterion | verdict | severity | evidence |
|---|---|---|---|
| text-resize | pass | minor | The text resizes correctly to 200% without loss of content or functionality as seen in step 07-font200. |
| landmark-roles | fail | annoying | The semantics probe shows no ARIA landmark roles such as banner, main, navigation, or contentinfo in any step. |
| contrast | fail | blocking | Multiple elements have contrast ratios below the WCAG AA standard, such as 'Level 1: A szállást kérő róka' (3.08:1, 13px) and 'Lesson 2' (2.6:1, 15px) in step 01-home. |

- **Add ARIA landmark roles to the page structure.** To improve accessibility for screen reader users. _(All pages)_
- **Increase the contrast of text elements to meet WCAG AA standards.** To ensure readability for users with visual impairments. _(All pages, especially elements like 'Level 1: A szállást kérő róka' and 'Lesson 2')_

## Proposed changes (max three, nothing applied yet)

### 1. RAISED CONFIRMED (recurring, second night): raise all failing text to WCAG AA contrast
- Why: Lesson labels, the coming-soon note and breadcrumbs are the exact strings a visitor needs to orient and choose a next step; at 2.6-3.8:1 they are unreliable to read, which directly undermines trust and understandability.
- Where: Home page ('Lesson 2', 'coming', the 13px 4.08:1 strings), lesson/story pages ('Level 1: A szállást kérő róka', 'Step 1: Prep', 'Speed', footer and breadcrumb text at 3.82:1). Colour/token change only, no layout.
- Evidence: Measured probe: same failing strings on all 14 steps, desktop and mobile, two nights running · Senior product designer: contrast fail, blocking · Front-end and accessibility lead: contrast fail, blocking
- Done when: Re-run the contrast probe on 01-home, 02-lesson, s01-story and m01-home: no text below 4.5:1 (or 3:1 for large text); both expert criteria flip to pass.
- Effort S, risk low, whitelisted for automatic merge

### 2. RAISED CONFIRMED (recurring, second night): enlarge breadcrumb links, play buttons, speed buttons and 'Report a problem' to at least 44x44 px hit areas
- Why: Back-links and word-clip buttons are the primary actions inside a lesson; at 17px tall they cause missed taps exactly when the visitor must act, and 72m at 125% zoom found them too small outright.
- Where: '← level map', 'level map', 'Vuk story page', '← all stories', 'YouTube ↗', 'Play the clip for …' buttons, '0.5×/0.85×' speed buttons, 'Report a problem', padding/hit-area only, visual size of text unchanged.
- Evidence: Measured probe: same sub-44px targets on desktop-first-visit/02-07, story-page/s01-s04, mobile-first-visit/m01-m03, two nights running · 72m, Brazil, A0: 'the small play button' (annoying)
- Done when: Re-run the target-size probe on 02-lesson, s01-story and m03-open: no interactive element under 44x44 px.
- Effort S, risk low, whitelisted for automatic merge

### 3. NEW: make play-button states and purpose self-explanatory
- Why: Four of six learners could not tell whether pressing play worked, or what the buttons were for. The state change to 'Playing' is ambiguous, it looks like a label, not feedback. Copy and state only: rename buttons to say what they play, and make the pressed state confirm what happened and what to do next.
- Where: Word-clip buttons in lesson steps (e.g. 'Play the clip for ház' → keep label, but pressed state becomes 'Playing ház… press to hear again' and returns to the play label when done); clip buttons on the story page; no new features, no backend.
- Evidence: 14f, UK, A1: 'changed to Playing but I didn't hear anything. Did it work?' (minor) · 27m, Germany, A2: 'feedback after pressing the play button was not immediate or clear' (minor) and 'purpose of the play buttons' (annoying) · 34f, Japan, A0: 'how the play buttons work and what to do next' (annoying) · 72m, Brazil, A0: 'lack of clear feedback' (annoying)
- Done when: A first-time visitor, given one play button, can say before pressing what it will do, and after pressing can say whether it worked; spot-check with one new learner or a walkthrough of the states.
- Effort S, risk low, whitelisted for automatic merge

## Blocking

- RECURRING from last night (rank 1, still not fixed): key text fails WCAG AA contrast on every measured step, 'Lesson 2' at 2.6:1, 'coming' at 2.68:1, 'Level 1: A szállást kérő róka' and 'Step 1: Prep' at 3.08:1, footer/breadcrumb text at 3.82:1. A first-time visitor with weaker vision still cannot reliably read lesson labels, the coming-soon note, or the breadcrumb trail. (measured probe, all desktop, story and mobile steps, Senior product designer (contrast: fail, blocking), Front-end and accessibility lead (contrast: fail, blocking)) Tonight's probes list the identical low-contrast strings as last night on 01-home through 07-font200, s01-s04 and m01-m03; both experts independently marked contrast fail with blocking severity.
- RECURRING from last night (rank 2, still not fixed): core navigation and playback targets remain far below 44x44 px, '← level map' 81x17, 'level map' 63x17, 'Play the clip for ház' 72x38, 'Report a problem' 133-136x33-35 on mobile, speed buttons 56-65x37. On a phone, a first-time visitor struggles to hit the back link and word-clip buttons at the exact moments they must act. (measured probe, desktop-first-visit/02-07, story-page/s01-s04, mobile-first-visit/m01-m03, 72m, Brazil, A0, laptop at 125% zoom ('the small play button and the lack of clear feedback', annoying)) Tonight's probes show the same 17px-high breadcrumb links and sub-44px play buttons flagged last night; the fix has not shipped or has not been re-measured.
- A first-time visitor cannot tell whether pressing a play button worked. The button flips to 'Playing' but learners were unsure any audio played, and the buttons' purpose is not explained. (14f, United Kingdom, A1, phone ('The play button changed to Playing but I didn't hear anything. Did it work?', minor), 27m, Germany, A2, laptop ('feedback after pressing the play button was not immediate or clear', minor; also 'purpose of the play buttons', annoying), 34f, Japan, A0, laptop ('how the play buttons work and what to do next', annoying), 72m, Brazil, A0, laptop ('lack of clear feedback', annoying)) Four of six learners independently hesitated on the same control in the first two minutes of a lesson; this is the single most-repeated learner hesitation tonight.

## Questions for Bence

- For the owner: 22f (Italy, A2) did not understand the site name 'Magyar Mese Klub' and asked for English glosses of Hungarian terms on the home page. Adding an English tagline under the name is copy, not teaching content, but the name itself is brand, your call.
- For the owner: several learners (34f, 58f, 22f) hesitated over what the levels and lessons involve and whether to start at Level 1 or 2. A one-line 'start here' hint would fix it, but deciding what to tell them touches how the curriculum is framed, your call.
- For the owner: both experts fail the site on missing nav/ARIA landmark roles. It is a small markup fix, but it did not make the top three against learner-facing evidence this week; confirm you want it queued.

## Do not touch

- Text resize to 200% works without loss of content or function (both experts pass; step 07-font200)
- No horizontal overflow on any measured step, desktop or mobile
- Every image has alt text and every control has an accessible name (nameless and imgsNoAlt lists are empty)
- Learners consistently describe the site correctly as 'learning Hungarian through stories', the core concept lands

## Evidence

- desktop-first-visit (desktop 1440x900, 11s, 0 console errors)
  - landed on the home page · 10 low contrast, 4 small targets
  - picked the first lesson on the level map (#levels a[href*="lesson.html"]) · 3 low contrast, 3 small targets
  - pressed the first word play button · 3 low contrast, 3 small targets
  - answered the first multiple choice question · 3 low contrast, 3 small targets
  - scrolled to the bottom of the lesson · 3 low contrast, 3 small targets
  - doubled the browser text size to 200 percent · 3 low contrast, 3 small targets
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
