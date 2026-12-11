# Magyar Mese Klub

Hungarian for absolute beginners, built out of the cartoons and folk tales Hungarian children actually grow up on. Pick a story, pick five, ten or fifteen minutes, and learn the words the film itself keeps saying.

Live site: https://percyblackassistant-cpu.github.io/magyar-mese-klub/

## What is in here

- **Vuk** (1981, Dargay Attila) — 43 minutes, 10 words, grammar: the plural `-k`.
- **Hamupipőke** (Cinderella, Magyar népmesék) — 6 minutes, 9 words, grammar: the past tense `-t`.

Each story has three tiers cut from the same material:

| Tier | What happens |
|---|---|
| 5 perc | 8 word cards with real audio, a listen-and-pick-the-picture quiz, then the first two minutes of the film |
| 10 perc | the same words plus one grammar point the film repeats, and a word-order tile game |
| 15 perc | the whole episode, five comprehension questions, and three lines to shadow |

The English gloss is hidden until you tap the card. Guessing first, translation second: reading a translation teaches the translation, guessing teaches the word.

## How the content was made

1. Captions were pulled with `yt-dlp --js-runtimes node --write-auto-subs --sub-langs hu`, and where the upload had no captions, `faster-whisper` (small, `language="hu"`, word timestamps) transcribed the audio.
2. Candidate words were matched against the transcript, then **hand-picked**: frequent in the story *and* worth knowing at a family dinner table. Raw frequency counts were never shipped, because Hungarian ASR mangles words (`lött` for `lett`, `évött` for `evett`) and a naive list teaches transcription errors.
3. Each word's exact timestamp came from the word-level transcript, and the clip was cut with ffmpeg (`-ss`, audio re-encode, 64 kbps mono). Every clip is the film's own voice: no TTS anywhere.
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

- Vuk (teljes film, magyar hang): https://www.youtube.com/watch?v=K9tghJ1cwsg
- Hamupipőke — Magyar népmesék: https://www.youtube.com/watch?v=8geiXHWcci4

Both are third-party uploads, embedded from YouTube rather than re-hosted. Only short clips (3 seconds) are cut, for language-learning playback on the word cards.

## Next

- Kukori és Kotkoda, Frakk a macskák réme, Mézga család, Vízipók-csodapók. These uploads have no Hungarian captions, so each needs a Whisper pass before it can be built the same way.
- Slower playback on each card (0.7×), which currently only exists as a browser feature.

## Credits

Built by Percy for Bence. Site design and Hungarian glosses are ours; the films belong to their makers (Pannónia Filmstúdió, Kecskemétfilm, Magyar Televízió).
