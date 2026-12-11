#!/usr/bin/env python3
"""Build the Magyar Mese Klub data files and audio clips.

Every clip is cut from the source film's own audio track: no TTS anywhere.
Word timings were located by matching the film's ASR transcript (YouTube
auto-captions / faster-whisper) and then checked by hand.
"""
import json, os, subprocess, sys, pathlib, difflib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = pathlib.Path("/home/bence/.hermes/cache/scratch/hu/src")
WT = pathlib.Path("/home/bence/.hermes/cache/scratch/hu")
OUT = ROOT / "assets" / "audio"
DATA = ROOT / "assets" / "data"

STORIES = [
    {
        "id": "vuk",
        "hu": "Vuk",
        "en": "Vuk (1981) — the little fox",
        "emoji": "🦊",
        "video": "K9tghJ1cwsg",
        "duration": "43 min",
        "audio": SRC / "vuk.m4a",
        "credit": "Dargay Attila, Pannónia Filmstúdió",
        "source": "Vuk (full film)",
        "videoNote": "The whole film, in Hungarian.",
        "watch": {"start": 0, "end": 120},
        "words": [
            ("róka", "fox", "🦊", 374.5, 1),
            ("erdő", "forest", "🌲", 210.4, 1),
            ("vadász", "hunter", "🏹", 391.9, 1),
            ("kutya", "dog", "🐕", 1421.1, 1),
            ("ember", "human, person", "🧍", 209.8, 1),
            ("víz", "water", "💧", 219.7, 1),
            ("szél", "wind", "🌬️", 1865.0, 1),
            ("éjszaka", "night", "🌙", 2566.0, 1),
            ("fészek", "nest", "🪺", 1661.1, 2),
            ("csend", "silence, quiet", "🤫", 2568.7, 2),
        ],
        "grammar": {
            "title": "The plural: -k",
            "body": "Hungarian makes a plural by adding -k to the noun, and the vowel before it often shifts to keep the word easy to say. The film says rókák (foxes) constantly, because Vuk grows up among them.\nYou do not need the plural when there is already a number: két róka, not két rókák.",
            "examples": [
                {"hu": "róka → rókák", "en": "fox → foxes"},
                {"hu": "kutya → kutyák", "en": "dog → dogs"},
                {"hu": "ember → emberek", "en": "person → people"},
            ],
        },
        "sentences": [
            {"hu": "Nem vagyok fáradt.", "en": "I am not tired.", "t": 764.6},
            {"hu": "Azóta itt vagyok.", "en": "Since then I have been here.", "t": 1666.9},
            {"hu": "Biztosan visszajössz értem.", "en": "You will surely come back for me.", "t": 1729.5},
        ],
        "tiles": [
            {"en": "The fox is in the forest.", "hu": ["A", "róka", "az", "erdőben", "van."]},
            {"en": "The hunter is coming.", "hu": ["Jön", "a", "vadász."]},
        ],
        "quiz": ["róka", "erdő", "kutya", "víz", "éjszaka"],
        "comprehension": [
            {"q": "Who is Vuk?", "options": ["A young fox", "A dog", "A hunter", "A crow"], "answer": 0},
            {"q": "Where does Vuk live?", "options": ["In the forest", "In a village house", "In a church", "By the sea"], "answer": 0},
            {"q": "Who is the danger in the story?", "options": ["The hunters", "The other foxes", "The wind", "The water"], "answer": 0},
            {"q": "What do the foxes keep talking about?", "options": ["Freedom", "Money", "Food only", "The weather"], "answer": 0},
        ],
    },
    {
        "id": "hamupipoke",
        "hu": "Hamupipőke",
        "en": "Cinderella — Hungarian folk tale",
        "emoji": "👠",
        "video": "8geiXHWcci4",
        "duration": "6 min",
        "audio": SRC / "hamu.m4a",
        "credit": "Magyar népmesék (Hungarian Folk Tales)",
        "source": "Hamupipőke",
        "videoNote": "A short tale, with clear Hungarian voices.",
        "watch": {"start": 0, "end": 90},
        "words": [
            ("lány", "girl, daughter", "👧", 30.76, 1),
            ("mostoha", "stepmother", "🧹", 92.40, 1),
            ("borsó", "pea", "🫛", 83.57, 1),
            ("galamb", "dove, pigeon", "🕊️", 104.42, 1),
            ("királyfi", "prince", "🤴", 148.12, 1),
            ("cipellő", "little shoe, slipper", "👠", 295.34, 1),
            ("szép", "beautiful", "✨", 283.88, 1),
            ("vasárnap", "Sunday", "📅", 76.29, 1),
            ("dió", "walnut", "🌰", 108.64, 2),
        ],
        "grammar": {
            "title": "The past tense: -t",
            "body": "Hungarian tells a story in the past by putting -t on the verb. The tale repeats three of them on the first page: volt (was), elment (went away), maradt (stayed).\nThe person is in the ending, so one word can be a whole sentence: elment = he or she went away.",
            "examples": [
                {"hu": "Volt egyszer egy szegény ember.", "en": "Once there was a poor man."},
                {"hu": "A mostoha elment a misére.", "en": "The stepmother went to mass."},
                {"hu": "Hamupipőke otthon maradt.", "en": "Cinderella stayed at home."},
            ],
        },
        "sentences": [
            {"hu": "Volt egyszer egy szegény ember.", "en": "Once there was a poor man.", "t": 27.2},
            {"hu": "A mostoha elment a misére.", "en": "The stepmother went to mass.", "t": 92.3},
            {"hu": "A királyfi rögtön utána ment.", "en": "The prince went after her at once.", "t": 165.1},
        ],
        "tiles": [
            {"en": "The stepmother went to mass.", "hu": ["A", "mostoha", "elment", "a", "misére."]},
            {"en": "Cinderella stayed at home.", "hu": ["Hamupipőke", "otthon", "maradt."]},
        ],
        "quiz": ["borsó", "galamb", "királyfi", "cipellő", "szép"],
        "comprehension": [
            {"q": "Who had a daughter at the start?", "options": ["A poor man", "The stepmother", "The prince", "The priest"], "answer": 0},
            {"q": "What did the stepmother make Cinderella pick out of the ashes?", "options": ["Peas", "Walnuts", "Wheat", "Coins"], "answer": 0},
            {"q": "Who helped her do it?", "options": ["Doves", "The prince", "A fox", "The neighbours"], "answer": 0},
            {"q": "What did she lose at the church?", "options": ["A slipper", "A ring", "A dress", "A walnut"], "answer": 0},
        ],
    },
]


def word_time(sid, hu, fallback):
    """Precise word start from the Whisper word-level pass, when available."""
    f = WT / f"{sid}.words.json"
    if not f.exists():
        return fallback
    best, bestr = None, 0.0
    for e in json.loads(f.read_text(encoding="utf-8")):
        w = e["w"].strip().strip('.,!?…"\'')
        r = difflib.SequenceMatcher(None, w.lower(), hu.lower()).ratio()
        if r > bestr:
            best, bestr = e, r
    if best and bestr >= 0.8:
        return max(0.0, best["s"] - 0.7)
    return fallback


def cut(src, start, out, dur=3.0):
    out.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        "ffmpeg", "-y", "-loglevel", "error",
        "-ss", f"{max(0, start):.2f}", "-t", f"{dur:.2f}",
        "-i", str(src), "-ac", "1", "-ar", "32000", "-b:a", "64k", str(out),
    ]
    subprocess.run(cmd, check=True)


def main():
    SUMMARY = []
    for s in STORIES:
        sid = s["id"]
        audio = s["audio"]
        if not audio.exists():
            print(f"!! missing audio for {sid}: {audio}", file=sys.stderr)
            continue
        words = []
        for hu, en, emoji, t, tier in s["words"]:
            clip = OUT / sid / f"{hu.replace(' ', '-')}.mp3"
            cut(audio, t, clip)
            words.append({
                "hu": hu, "en": en, "emoji": emoji, "tier": tier,
                "clip": str(clip.relative_to(ROOT)),
            })
        # sentence clips
        sentences = []
        for i, sn in enumerate(s.get("sentences", [])):
            clip = OUT / sid / f"sent-{i}.mp3"
            cut(audio, sn["t"], clip, dur=4.2)
            sentences.append({"hu": sn["hu"], "en": sn["en"], "clip": str(clip.relative_to(ROOT))})

        # audio quiz: 5 words, 4 options each
        by_word = {w["hu"]: w for w in words}
        quiz = []
        pool = [w for w in words if w["hu"] in s.get("quiz", [])]
        for target in pool:
            distractors = [w for w in words if w["hu"] != target["hu"]][:3]
            opts = [{"emoji": target["emoji"], "hu": target["hu"], "correct": True}]
            opts += [{"emoji": d["emoji"], "hu": d["hu"], "correct": False} for d in distractors]
            import random
            random.Random(target["hu"]).shuffle(opts)
            quiz.append({
                "clip": target["clip"],
                "correctHu": target["hu"],
                "explain": f"{target['hu']} — {target['en']}",
                "options": opts,
            })

        comp = [{
            "q": c["q"],
            "options": [{"label": o, "correct": i == c["answer"]} for i, o in enumerate(c["options"])],
            "explain": "",
        } for c in s.get("comprehension", [])]

        story = {
            "id": sid, "hu": s["hu"], "en": s["en"], "emoji": s["emoji"],
            "video": s["video"], "duration": s["duration"],
            "credit": s.get("credit", ""), "source": s.get("source", ""),
            "videoNote": s.get("videoNote", ""),
            "watch": s.get("watch", {"start": 0, "end": 120}),
            "words": words,
            "grammar": s.get("grammar"),
            "sentences": sentences,
            "tiles": s.get("tiles", []),
            "quiz": quiz,
            "comprehension": comp,
        }
        DATA.mkdir(parents=True, exist_ok=True)
        (DATA / f"{sid}.json").write_text(json.dumps(story, ensure_ascii=False, indent=1), encoding="utf-8")
        SUMMARY.append({
            "id": sid, "hu": s["hu"], "en": s["en"], "emoji": s["emoji"],
            "duration": s["duration"], "wordCount": len(words),
        })
        print(f"built {sid}: {len(words)} words, {len(sentences)} sentences, {len(quiz)} quiz items")

    (DATA / "stories.json").write_text(json.dumps(SUMMARY, ensure_ascii=False, indent=1), encoding="utf-8")
    print("wrote stories.json", len(SUMMARY))


if __name__ == "__main__":
    main()
