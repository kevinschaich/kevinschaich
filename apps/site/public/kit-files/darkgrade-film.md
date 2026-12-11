---
name: darkgrade-film
description: "Make a narrated, animated Darkgrade film (explainer, documentary, launch or strategy video) at the fidelity of the licensing documentary: researched and fact-checked script, ElevenLabs narration that clocks everything, a 3D world behind a strictly typeset information layer in Darkgrade's brand, real motion, a restrained score, sound effects placed by the picture, measured audio and design gates, native 4K. Ships a kit (engine, brand, motion, layout atoms, world core, audio and render tools) with no film-specific figures or backgrounds: every film designs its own. Use for /darkgrade-film, \"make a Darkgrade video\", \"an explainer like the licensing one\", \"turn this report into a film\", \"narrated animated video for Darkgrade\"."
---

# /darkgrade-film

Make a film that someone would watch to the end if they found it on YouTube, in Darkgrade's brand, and that a designer would not
call sloppy on a paused frame. The first film made this way took eight versions; `references/process.md` records what each one
got wrong. This skill exists so the next film starts where that one finished.

**Same fidelity, different film.** The kit fixes what must not vary: brand, type scale, grid, chrome, motion quality, the audio
chain, the gates. It deliberately contains no backgrounds and no figures. If the new film could be mistaken for the licensing
film with the words changed, it has failed: same worlds, same page compositions, same diagrams, same score are all failures.

**Work unattended and measure.** You cannot watch or hear the result. Every claim in the hand-off must come from a still you
looked at or a number a tool printed, and the hand-off says plainly what was not checked.

## 0. Before anything
1. Read `references/process.md` once. It is the reason for every rule below.
2. Copy `kit/` to a new project folder outside any repo and run `./setup.sh` there. It needs the Darkgrade repo (default
   `~/repositories/darkgrade`, read-only; never modify it), bun, ffmpeg, Google Chrome, and an ElevenLabs key
   (default `~/.convoy/elevenlabs.txt`).
3. Run the smoke test end to end (`./build.sh narrate`, `score`, `world`, `audit`, `sound`, `film`). It takes about two minutes
   and proves the machine can do every step. Then delete the starter content in `film/`; nothing from it ships.
4. Start a notes file in the project. Write down the brief in the person's words, and update it at every milestone. After any
   loss of context, read it first.

## 1. Script: research, then story, then beats
- Research with primary sources. For anything factual, run parallel researchers with a time limit and source tags
  (read / snippet / memory), then at least two independent adversarial fact-checkers on the finished script. Fix what they find.
- Tell a story: acts with turns, each scene ending on what it means, the conclusion last. Not thesis-then-evidence.
- Write `film/script.json` as scenes of **beats**. One beat = one or two spoken sentences = exactly one thing changing on
  screen. About 150 words per minute; a new beat roughly every 10 seconds; a full-frame chapter card between acts.
- Write for the ear (numbers as words, no letter-spelled acronyms, no rushed lists).
- Every fact that appears on screen gets a short citation for the bottom bar, and a full source in a written companion report.

## 2. Narration is the clock
`./build.sh narrate` voices each beat (ElevenLabs, voice Archer unless told otherwise), levels and joins them, and writes
`film/timeline.json`. Every animation, cue and sound is timed from its beat times; never type a time in seconds from memory.
Then check the read by machine: transcribe `film/narration.wav` and diff it against the script for mispronounced names.
Once picture work starts, the narration is frozen. If a line must change, re-run narrate and everything re-times itself.

## 3. Design the film before building it
Decide these on paper (in the notes file) first. They are what make this film its own:
- **The motif.** One visual metaphor for the subject that can run from the first frame to the last and change as the argument
  changes. The world sets are stages of it. (The licensing film's was a light in a void; do not reuse it.)
- **The sets.** One per act, written in `film/sets.ts` against `world/core.ts`. Each is a three.js scene whose `update(u)` is a
  pure function of film time and of the beats (`u.B`, `u.T(scene, beat)`), so something in the world happens *on* the line that
  mentions it. Black ground; light only in cream, gold and amber; red sparingly. Keep the subject clear of the text column
  (`shot(..., ox, oy)`).
- **The figures.** For each beat, the one thing on screen that carries it: a number, a diagram, a mock interface, a timeline, a
  comparison. Design them for this subject in `film/figures.js`. Use Darkgrade's own models (`world/brand.ts`: camera, laptop,
  studio kit) where the story is about the product; stage them differently each film.
- **The score arc.** One sentence per act on how it should feel, before writing any music prompt.
- Look at references before designing: darkgrade.com (screenshot it; the brand lives there), and one or two films whose craft
  you are matching. Write down the conventions you see. Compare against them again at the end.

## 4. Build pages on the layout system, not on coordinates
Rules the audit enforces on every page (`./build.sh audit` must exit 0):
- **Three sizes**: S 14 mono caps (labels), M 28 (body), L 88 (headlines and figures). XL 150 *replaces* L on a statement page.
  No fourth size, no exceptions for "big numbers".
- **Two weights**: 400 and 600.
- **One grid**: header (label + headline) over a 12-column body, 40 px gutters, inside the 1700×832 safe area.
- **Boxes**: 32 px padding on every side, hairline border, sized by the grid. Prefer hairlines and space to boxes.
- **Nothing overlaps and nothing leaves the safe area.**
Rules it cannot enforce:
- One idea per page. One dominant element. If a page needs a fourth size to work, it has two ideas: split it.
- The gold italic accent is for the one phrase per page that carries the point.
- Like things look alike: figures side by side share a size and a baseline; paired boxes share a height.
- Left edges land on column lines. Empty space is fine; a page does not need filling.
- Full-frame scenes (chapter cards, the ending) are composed by hand against the world: review them by eye.

`references/kit.md` lists the layout atoms and motion verbs. They are a vocabulary. Compose pages differently from one another
and from the last film.

## 5. Motion
The information layer must have the same fidelity as the world behind it; "a powerpoint with a video background" is the failure.
- Everything arrives with a verb that suits what it is (`m.headline`, `m.words`, `m.decode`, `m.type`, `m.count`, `m.draw`,
  `m.panel`) on the beat that mentions it, never all at once at the start of a page.
- Figures animate their own content: lines draw, values count, parts assemble, things travel. Use `tick` for continuous motion.
- Choose or write this film's scene transitions (`Motion.transition`) and set `Film.config({transitions})`.
- Do not zoom the camera between beats: the same text at two sizes reads as inconsistent type.
- Every verb reports a sound event. Custom figure motion should too (`snd('kind', t, x)`).

## 6. Score and sound
- **Score**: an underscore, not a trailer. Restrained, modern, one tempo, midrange left for the voice; energy from groove and
  development, not loudness. One cue per stretch of story in `film/score.json`, each prompt saying how that stretch feels and
  develops, all sharing one palette paragraph. Pick a genre that suits this film's subject; do not default to the last film's.
- **Effects**: light and tied to the picture. `tools/sfx_base.json` covers interface motion; add sounds specific to this
  film's figures and world in `score.json`. Weight follows visual size. No effect without something on screen causing it.
- Read the levels line the mix prints, not only the gates: music under speech should sit near -30 dBFS. A film under about 30 seconds
  needs `"align": "start"` and a short `"fi"` on its cue, or the mix plays the cue's dying tail (found on the first short clip).
- `./build.sh sound` exports the events, builds the mix and runs the gates. The voice is never processed. All gates must pass:
  intelligibility ≥ 0.98, voice over bed in the speech band median ≥ 14 dB and 5th percentile ≥ 5 dB, no vocals in any cue.
  When a gate fails, fix the moments it lists (`DUCK`, a cue's `gain`, one effect), not the whole mix.

## 7. Review rounds, then render
Repeat until a full round finds nothing:
1. `./build.sh audit` — 0 findings.
2. `./build.sh review` — a still at the middle and end of every beat on contact sheets. Look at **every** sheet. For each page
   ask: is there one idea; are there three sizes; does anything touch, crowd or sit on the 3D subject; is anything unreadable
   against the world; would this frame embarrass the brand if paused here?
3. Sequences: 12–16 consecutive frames through each kind of transition and a few headlines, to judge motion.
4. Group findings into patterns and fix them in the shared code, then re-shoot everything, not only the page you touched.
Then `./build.sh film` (1080p) or `./build.sh film 4k 500` (native 4K HEVC at about 500 MB). Pull stills from the encoded file
and look at them. Re-run `./build.sh sound` if any timing changed after the last mix.

## 8. Hand-off
Reread the whole conversation and list every requirement the person stated, in their words, with the evidence that it is met.
Then report: the file paths; what was checked and how (audit result, audio gate numbers, which stills); what was not checked
(by default: nobody has watched it in motion or listened to it); anything in the script that could not be verified.
Answer "would I ship this?" from that evidence.

## Failure modes this skill exists to prevent
- Applying a rule "everywhere" with exceptions, and not counting (v7: sizes).
- Patching the instance pointed at instead of the component that produced it.
- Calling something reviewed that was rendered but not looked at.
- Matching a reference by impression instead of by measurement.
- A score or sound design that competes with the voice.
- A beautiful background behind slides.
- Reusing the last film's worlds, figures or compositions because they are at hand.
