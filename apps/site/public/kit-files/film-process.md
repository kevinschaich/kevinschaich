# How the first film was made, and what each version taught

The first film made this way was a 12 min 50 s documentary on open-source licensing for Darkgrade (December 2026). It took eight
versions. Versions 1 to 7 each failed in a specific way that the person watching had to point out. This file records the process
for each element as it ended up in v8, and how it got there, so the next film starts at v8 and not at v1.

Source of the original film: `~/licensing-story/` on the author's Mac (`v8/` is the final picture source, `REPORT.md` the research).
Everything below was observed on that project. Numbers are from its logs.

## The eight versions in one table

| v | What was asked | What was built | Why it was not good enough |
|---|---|---|---|
| 1 | Research → narrated animated video, 10–15 min | Parallel research, fact-check, script, ElevenLabs voice, DOM slides rendered frame by frame | Worked as a documentary; looked like slides |
| 2 | "10x the visual fidelity", reference video attached | New look copied from the reference: grain, frame chrome, big type, fork graphs, mock UIs | Not Darkgrade's brand |
| 3 | Sound effects and music | ElevenLabs music (9 cues) + ~440 effects placed from animation events; voice untouched | This soundtrack was liked. Kept as the baseline |
| 4 | Match darkgrade.com, use its 3D elements | Site palette, fonts, header, timeline; the repo's camera/laptop/studio models drawn with the repo's own code | Faithful to the site, but a copy of it |
| 5 | "Turn it up to 11": Nolan visuals, Zimmer score | Full-frame 3D worlds per chapter, letterbox, new orchestral score and heavy sound design | Score "way too much for an explainer". Info layer "plays like a slideshow… a powerpoint with a video background". A terminal component overlapped its own first line |
| 6 | Synthwave like v3 with more variety; real motion | Synthwave cues on a beat grid; kinetic type, assembling panels, transitions, per-beat camera | "Visual polish is lost": 5–6 font sizes, black text shadows, low contrast, random layout |
| 7 | Dim the background, 2–3 sizes and 1–2 weights per slide | Sizes snapped to a six-step scale, shadows removed, dimmer added | Still sloppy: big numerals were exempted from the scale, nothing was re-laid out, box padding untouched. |
| 8 | Reread everything, fix it properly | Every page rebuilt on one layout system: 3 sizes, 2 weights, 12 columns, equal padding; an audit script that measures it | Accepted: "This is the one" |

The pattern: every rejected version had been checked against the agent's own idea of done, not against what the person said.
v7 is the clearest case. The request was "max 2-3 sizes … per slide"; the fix applied a scale but kept exceptions, and nobody
counted sizes per slide until v8's audit did. **Turn every stated requirement into a measurement before claiming it.**

## Element by element

### 1. Research and script
- **Process (v1, unchanged since).** Five research agents ran in parallel, one per group of cases, each with a hard 12-minute limit
  and an instruction to tag every claim as read-from-source, seen-in-a-search-snippet, or from memory. Two more agents then
  fact-checked the finished script adversarially, each given half of it and told to find what was wrong. They found real errors
  (a trademark settlement that had not removed a product name; a foundation's member list) that would otherwise have shipped.
- **Script shape.** A list of scenes; each scene a list of *beats*. A beat is one or two spoken sentences that correspond to exactly
  one thing changing on screen. The beat is the unit of everything downstream: voice clip, animation cue, citation, sound, review still.
- **Story first.** The film is told through cases in chronological acts, each ending on what it teaches, and only then the
  recommendation. A lecture structure (thesis, then evidence) was explicitly not wanted.
- **Numbers.** 1,925 words gave 12.8 minutes: about 150 words per minute including pauses. Twenty scenes, 74 beats, so a new
  visual idea roughly every 10 seconds.
- **Every on-screen fact carries a citation** (shown as "FIG. n" in the bottom bar from the beat where it appears), and anything
  not verified is said to be unverified in the written report.
- **Write for the ear.** Spell out what the voice should say ("two and a half billion dollars", not "$2.5B"); avoid lists of
  three names in a row that the voice will rush.

### 2. Narration
- **Tools.** ElevenLabs text-to-speech, voice "Archer" (`Fahco4VZzobUeiPqni1S`), model `eleven_multilingual_v2`, stability 0.5,
  similarity 0.75, style 0. Key in `~/.convoy/elevenlabs.txt`. Before the key was available, v1 used a local model (kokoro-onnx)
  to get timings; it was replaced, and the timeline regenerated, as soon as the real voice existed.
- **One clip per beat**, with the previous and next beat passed as context so the read stays continuous. Clips are cached by a
  hash of the text, so changing one line re-voices one line. Each clip is trimmed and levelled to the same RMS, then joined with
  fixed gaps: 0.55 s before a scene's first word, 0.38 s between beats, 0.75 s after a scene.
- **The narration is the clock.** Joining the clips writes `timeline.json` (start, end and beat times for every scene) and the
  captions. Picture, music and effects are all cued from that file. Nothing is ever timed by hand in seconds.
- **Check pronunciation by machine.** A speech-recognition pass (faster-whisper, `small.en`) over the narration is diffed against
  the script. It caught acronyms spelled out letter by letter in the script to help an earlier voice ("A G P L") that the real voice
  read badly; they were restored to normal spelling and three lines re-voiced.
- **Freeze it.** From v2 on, the narration file never changed. Every later version proved it by checksum or by a null test.
- **Loudness.** The voice is normalised once (−16 LUFS, true peak −1.5 dB) and never processed again.

### 3. Frames (the picture)
Three layers, composited in one HTML page:
1. **World**: a full-frame three.js scene behind everything, with bloom, a lens pass (chromatic aberration, anamorphic streak,
   vignette) and a moving camera. One "set" per act; sets change over time so the background follows the argument.
2. **Dimmer**: a flat black layer. Added in v7 after "low contrast everywhere". About 57% behind text, 30% on full-frame scenes.
3. **Information layer**: DOM and SVG animated with GSAP, inside a 2.39:1 letterbox whose bars carry the logo, chapter, timecode,
   citation and progress. The bars open to full frame for chapter cards and the ending.

What made it look professional, in the order it was learned:
- **v2: one idea per shot.** From the reference video: one dominant element (a huge number, one window, one diagram), tiny mono
  labels, nothing else.
- **v4: the brand comes from the product's own site,** by reading its stylesheet and screenshotting it, not by approximation.
  Near-black, cream, one gold accent with a lamp-like glow on italic headline words, red only for deletion and status, Public
  Sans and Fragment Mono, hairlines instead of filled boxes. The 3D camera, laptop and studio kit are loaded from the Darkgrade
  repo with the repo's own materials, read-only.
- **v5: the background has to be worth looking at,** but v5 also showed it cannot be the only thing that is. A rich world behind
  flat slides reads as "a powerpoint with a video background".
- **v6: motion is part of the information layer.** Headlines flip up by letter and catch a light; the gold phrase pulls into
  focus; body text arrives by word; labels decode; panels assemble; pages fly past or arrive from depth; scenes change with whip
  pans and pushes with real motion blur. A per-beat camera was tried in v6 and removed in v8: zooming between beats made the same
  text appear at different sizes, which read as inconsistent typography.
- **v8: the layout system is the polish.** Three sizes (14 mono caps, 28, 88; 150 replaces 88 on a statement page), two weights
  (400, 600), a 1700×832 safe area, twelve columns with 40 px gutters, 32 px padding on every side of every box, figures side by
  side under hairlines at one size on one baseline, lists as hairline rows. No element is placed by ad hoc coordinates except
  type on full-frame scenes and the insides of a figure.
- **Things removed along the way:** film-reference colours (orange/blue, cream "paper" scenes), giant outlined ghost letters,
  cream filled cards, black text shadows, brightness pulses on the background, the site's dust backdrop reused as-is.

Recurring defects to look for, because each one shipped at least once:
- A CSS class name used for two things (a terminal's title bar and the letterbox bars were both `.bar`; the bar's 138 px height
  covered the first line of every terminal).
- A 3D subject sitting under the text column (fix with a camera view offset, or dim, or put the text in a panel).
- A "from" animation that hides an element which a later, separate animation was meant to reveal.
- Dark text on a light card picking up a glow or shadow meant for light text.
- A headline that the fit-to-width helper shrank to a fourth size.

### 4. Review (how the picture is checked without watching it)
- **Contact sheets.** A still at the end of every beat (the page fully built) and one mid-beat, tiled 4×3, looked at one sheet at a
  time. Sequences of 12–16 consecutive frames through a transition or a headline to judge motion.
- **Look at every sheet before saying it was reviewed.** In this project images attached for viewing were sometimes removed
  from context before they were seen; the notes had to be corrected twice. Record "viewed" only after viewing.
- **The design audit** (`tools/audit.mjs`) seeks to the end of each beat, removes the camera transform, and measures every text
  element: sizes per page, weights, anything outside the safe area, any two text boxes that intersect. v8 finished at 68 pages,
  0 findings, 57 of them using exactly 88/28/14.
- **Side by side against the reference** (the site, the reference video, the previous version) at the same moment.
- **Check the encoded file too**, not only the frames: pull stills from the MP4.
- What was never verified: nobody watched a version in real time or listened to it. Every hand-off said so.

### 5. Rendering
- **Deterministic seek.** `seek(t)` sets every layer to time t. No wall clock, no `Math.random()` (a seeded hash instead), so
  frames can be rendered in any order by parallel workers and a single frame can be re-rendered after a fix.
- **Tools.** Playwright (`playwright-core`) driving the installed Google Chrome with the GPU on (`--use-angle=metal`). Software
  rendering managed about 0.3 s per frame with 3D; GPU Chrome about 55 ms. Eight to ten workers, each taking every Nth frame:
  23,112 frames at 1080p in about 2 minutes, at 4K in about 5.
- **4K is a native render**, device scale factor 2, not an upscale. Two things needed care: shader point sizes are in device
  pixels (multiply by the scale), and one-pixel hardware lines become half as wide, so they were made 1.7× brighter to keep the
  same glow. 1080p and 4K frames were compared for mean brightness; they matched within about 10%.
- **Encoding (ffmpeg).** Video and audio are encoded separately and then joined with stream copy; a single combined command
  hung three times. Always `-nostdin` and `</dev/null`. 1080p: H.264, CRF 18–20 with a little temporal grain
  (`noise=alls=5:allf=t`). 4K at a size target: HEVC (`libx265`, medium) at a bitrate computed from the target; 4.85 Mbit/s gave
  493 MB for 12:50. Software x265 ran at 37 fps on about half the cores; the hardware encoder is faster but holds less detail
  at that bitrate (not measured here).
- **Long jobs** run in the background with a log and are polled. A render or encode inside one blocking command hit the
  command time limit more than once.

### 6. Score
- **Tools.** ElevenLabs Music (`/v1/music`, `music_v1`, `force_instrumental`). Three requests at a time; more returns 429.
- **What was liked (v3, v6):** a modern, restrained underscore. v6's brief: synthwave at 108 BPM, analog bass arpeggio, warm
  pads, gated drums, "energy from groove and movement, not from loudness", midrange left free for the narrator.
- **What was rejected (v5):** a Zimmer/Blade Runner score with braams and war drums. "Way too much for a documentary/explainer."
  Cinematic picture does not need a cinematic score.
- **Structure.** One cue per stretch of story (15 cues for 20 scenes), each prompt describing what that stretch feels like and
  how it develops, all sharing one palette paragraph, tempo and key family so they belong together. The arc was written first:
  curious opening, drive, tightening, warmth for the cases that went well, unease, a different feel for each option, a major-key
  finale that ends on a chord with the last frame. This answered "not so monotonous".
- **Assembly.** Each cue is generated a little longer than its slot. Its beat grid is detected and its start is shifted so its
  beats land on the previous cue's beats, then crossfaded over about 2.5 s. A cue that starts on a chapter card starts with the
  card. The last cue is aligned to its own ending.
- **Processing.** A tilt EQ (less sub, more mids) because generated music came out with 74% of its energy below 150 Hz against
  55% in the reference; slow levelling only, so builds inside a cue survive.
- **Check for vocals.** Speech recognition over every cue; one early cue had a sung phrase and was regenerated.

### 7. Sound design
- **Tools.** ElevenLabs sound generation (`/v1/sound-generation`), 2–3 variants per kind so repeats are not identical.
  About 20 kinds: soft and fast whooshes, low impacts, typing, ticks, pops, a counter with a chime, paper, a line being drawn,
  risers, a boom, a sub drop, a final hit, plus sounds specific to the film (a camera shutter on the lens).
- **Effects are placed by the picture.** Every animation verb reports an event (kind, time, screen x). The mix maps kinds to
  sounds, pans them to where the element is, rotates variants, and rate-limits the small ones. v3 extracted these events from
  the animation timelines after the fact; from v6 the verbs emit them directly. Either way, when the picture is re-timed the
  sound follows with one command.
- **Weight follows size.** Big headlines get a whoosh and an impact; small ones a soft whoosh; body text an occasional tick.
  Chapter cards get a riser into a boom. v5's heavier language (braams, drums, organ) was removed with its score.
- **Bad takes happen.** Some generated variants are wrong (a "tick" that is a thud). Listen by measurement: length, peak position,
  spectral balance; list rejects in `score.json`.

### 8. The mix
- **The voice passes through untouched** at unity gain. The limiter acts only on music and effects, with the voice's own peaks
  as the ceiling, so `mix − bed` equals the voice to 1e-16. This was a hard requirement from v3 on ("keep the exact narration").
- **Ducking.** Music sits about 13 dB lower under speech than in pauses, with a further 4.5 dB dip between 700 Hz and 4.2 kHz
  while the voice is talking. Pauses shorter than 0.7 s count as speech so the music does not pump between words. Effects duck a
  little too.
- **Gates** (`tools/qa_audio.py`), because the agent cannot hear:
  - speech recognition of the mix matches the clean voice (v8: 98.9%, differences were spelling variants);
  - in the 300 Hz–4 kHz band, per half second of speech, voice over bed: median 17 dB, 5th percentile about 7 dB;
  - no speech found in any music cue;
  - integrated loudness about −13.3 LUFS, peak −0.2 dBFS.
- When a gate fails the tool lists the moments and the effects playing there; lower those, not everything.

### 9. Working practice
- **Context.** A long build produces far more tool output than fits. Notes went to a file on disk after every milestone
  (requirements quoted verbatim, decisions, what was viewed, what remains), and old outputs and viewed images were trimmed.
  After any trim, the notes file was read first.
- **Parallel agents** were used for research and fact-checking, where independence matters. Picture and sound were built by one
  agent, because consistency matters more there.
- **Reread the conversation** before a final hand-off and list every requirement with the evidence that it is met. v7 was
  handed over as "final" with a requirement unmet; the reread at v8 found three more that had been dropped.
- **Say what was not checked.** Every hand-off stated that the film had not been watched in motion or heard.
- **The source repo is read-only.** Models and materials are imported from it; nothing in it is modified.

## Libraries and tools, with what each is for

| Tool | Used for |
|---|---|
| GSAP 3 + SplitText, ScrambleText, DrawSVG | All information-layer animation on paused, seekable timelines |
| three.js (the site's copy) + EffectComposer, UnrealBloomPass, ShaderPass | The world: sets, bloom, lens pass |
| Darkgrade repo `apps/darkgrade.com` | Camera, laptop and studio models, their rigs and line-art materials; palette and fonts |
| bun | Bundles the TypeScript world (and the repo modules it imports) into one browser script |
| Playwright + Google Chrome (GPU) | Renders frames by calling `seek(t)` and screenshotting |
| ffmpeg / ffprobe | Encoding, joining, loudness measurement, contact sheets, stills from the encoded file |
| ElevenLabs | Narration (TTS), music, sound effects |
| Python: numpy, soundfile | Narration assembly, the mix, measurements |
| faster-whisper | Pronunciation check, intelligibility gate, vocals-in-music check |
| Fontsource (Public Sans variable, Fragment Mono) | The site's fonts, loaded locally |
