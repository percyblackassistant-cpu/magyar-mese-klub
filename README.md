# Magyar Mese Klub

Hungarian for absolute beginners, built out of the cartoons and folk tales Hungarian children actually grow up on. Pick a story, pick five, ten or fifteen minutes, and learn the words the film itself keeps saying.

Live site: https://percyblackassistant-cpu.github.io/magyar-mese-klub/

## What is in here

- **Vuk** (1981, Dargay Attila) — ten-minute official film excerpt, 10 words, grammar: the plural `-k`.
- **Hamupipőke** (Cinderella, Magyar népmesék) — 6 minutes, 9 words, grammar: the past tense `-t`.

Each story has three tiers cut from the same material:

| Tier | What happens |
|---|---|
| 5 min | 8 word cards with real audio, a listen-and-pick-the-picture quiz, then the first two minutes of the film |
| 10 min | the same words plus one grammar point the film repeats, and a word-order tile game |
| 15 min | the whole episode, five comprehension questions, and three lines to shadow |

The English gloss sits under every Hungarian word from the start; the guessing happens in the quizzes, where the meaning is not shown until you answer.

## How the practice is set up

The design follows what the research on learning a second language from video actually supports:

- **Audiovisual input, watched closely.** A meta-analysis of audiovisual input in second-language acquisition finds reliable gains, with vocabulary the strongest area. The useful variable is depth of contact with the same short scene, which is why every page has *Start at the lesson clip* and *Loop this part* rather than a playlist. ([meta-analysis, SSLA](https://doi.org/10.1017/S0272263126101612))
- **Hungarian captions optional, English never on the video.** Captioned video has a solid effect on listening and vocabulary ([meta-analysis, System](https://doi.org/10.1016/j.system.2013.07.013)), but translation captions split attention between sound and meaning. The English lives on the cards, off the screen while the film plays.
- **Retrieval before explanation.** The quiz comes first; the answer is shown after the guess. Every answer updates a small spaced schedule in `localStorage`: recalled words return after a day, then longer, missed ones within ten minutes ([spaced practice meta-analysis, Language Learning](https://onlinelibrary.wiley.com/doi/10.1111/lang.12479)). The homepage *Review* block is that queue, mixing words from every story.
- **Slow playback without slowed-down speech.** Word clips are cut from the film at real speed; a separate 0.7× button replays them slower. The video itself can run at 0.5× or 0.85× while you find your feet.
- **Shadowing.** The 15-minute session ends on three film lines to repeat out loud, the cheapest pronunciation work available ([Foote & McDonough 2017](https://cal-lab.ca/uploads/1/3/5/8/135818832/foote___mcdonough_2017.pdf)).
- **Small word loads.** Eight new words per two-minute scene keeps the rest of the scene comprehensible instead of turning viewing into decoding.

## How the content was made

1. Captions were pulled with `yt-dlp --js-runtimes node --write-auto-subs --sub-langs hu`, and where the upload had no captions, `faster-whisper` (small, `language="hu"`, word timestamps) transcribed the audio.
2. Candidate words were matched against the transcript, then **hand-picked**: frequent in the story *and* worth knowing at a family dinner table. Raw frequency counts were never shipped, because Hungarian ASR mangles words (`lött` for `lett`, `évött` for `evett`) and a naive list teaches transcription errors.
3. Each word's exact timestamp came from the word-level transcript, and the clip was cut with ffmpeg (`-ss`, audio re-encode, 64 kbps mono). Every film-lesson clip is the film's own voice: no TTS anywhere in the lessons. (The tale library is a separate content type whose audio is read by a synthetic Hungarian voice and was produced outside this repo.)
4. Every clip was re-transcribed as a check that the target word is actually audible in it. Two placements were wrong on the first pass and were moved.

## Running it locally

```bash
python3 -m http.server 8765   # then open http://127.0.0.1:8765
```

No build step, no framework, no backend. `assets/data/*.json` is the database.

To regenerate the data and clips (needs the source audio files listed in `scripts/build.py`):

```bash
python3 scripts/build.py
```

## Sources

- Vuk (1981), official ten-minute excerpt (Nemzeti Filmintezet): https://www.youtube.com/watch?v=MjbywdXm1WU
- Full film (streaming, subscription): https://filmio.hu
- Hamupipőke — Magyar népmesék: https://www.youtube.com/watch?v=8geiXHWcci4

The films are embedded from YouTube, not re-hosted: the Vuk footage is the National Film Institute's official excerpt, and the full film streams on Filmio. Only short clips (3 seconds) are cut, for language-learning playback on the word cards. Lesson 1 uses clips cut from the film print; the older story page for Vuk still uses the Hungaroton audio dramatization, and says so.

## Next

- Kukori és Kotkoda, Frakk a macskák réme, Mézga család, Vízipók-csodapók. These uploads have no Hungarian captions, so each needs a Whisper pass before it can be built the same way.
- A second pass on the SRS: showing what is due on each story card, and exporting the review queue.

## Credits

Built by Percy for Bence. Site design and Hungarian glosses are ours; the films belong to their makers (Pannónia Filmstúdió, Kecskemétfilm, Magyar Televízió).
