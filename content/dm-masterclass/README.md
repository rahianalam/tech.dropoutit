# Professional Digital Marketing Masterclass

| Lesson | Video | Subtitles | Credits |
| --- | --- | --- | --- |
| 1.1 What is Digital Marketing? (18:00, 1080p) | [dm-masterclass-lesson-1-1.mp4](lesson-1-1/dm-masterclass-lesson-1-1.mp4) | [lesson-1-1.srt](lesson-1-1/lesson-1-1.srt) (also burned in) | [CREDITS.md](lesson-1-1/CREDITS.md) |

The video is in git only so the first lesson has a public link. GitHub refuses files over 100 MB and every video stays in the history, so upload later lessons through the admin panel (server storage) instead.

**In the app:** Home shows the lesson as a free lesson (`app/lib/features/course/masterclass.dart`).
**On the server:** `docker compose exec api node dist/seed/masterclass.js` publishes the course under the admin's profile.

## How the video is made (`studio/`)

1. `script.py` holds the narration. `{}` marks the moment a visual appears.
2. `tts.py` speaks it (Kokoro, British male voice), `asr.py` transcribes it back to catch mispronounced words.
3. `timeline.py` fits every scene to its planned length and writes the subtitles. `music.py` writes the background music.
4. `film/build.py` builds `film.html` (graphics in `shots.js`, presenter in `instructor.js`), `film/render.cjs <first frame> <last frame> <out.mp4>` films it.

The scripts expect the Kokoro model files in `studio/tts/`, the Lucide icons in `studio/icons/` and the photos in `studio/photos/`. These are downloads and are not in git.
