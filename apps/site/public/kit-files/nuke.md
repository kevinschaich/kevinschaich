---
name: nuke
description: "Stop patching and start the thing over from scratch: a codebase, a doc, a design, a pipeline, a plan. Writes a one-line-per-attempt post-mortem, a keep-list of what must survive and a may-break list, then does a clean rewrite on a fresh branch or copy with permission to break backwards compatibility: a minimal core designed from the goal, keep-list features rebuilt on top, in stages that each run end to end. For a fresh agent or another model instead, use /cold-read. Use for /nuke, /start-over, or when a refactor is growing instead of shrinking, the same fix has failed 2+ times, or the user says \"start fresh\", \"start over\", \"from scratch\", \"tear it out\", \"greenfield\", \"break backwards compatibility\", \"lean core\", \"centimeters instead of miles\", \"this is a mess\", \"burn it down\", \"we're going the wrong direction\", \"gut it and rebuild\"."
---

# nuke

When patching has stopped making progress, stop. Write down the lessons in a few lines, agree on what must survive, and rewrite on a fresh branch or copy so the old structure can't anchor the new one.

## Procedure

1. **Call the stall.** Say plainly that more patches won't get there. Name the signal: N failed tries, a refactor or revision that grew, shims or patches piling up, progress in centimeters instead of miles.
2. **Restate the goal and the gap** in one or two lines, with a number if possible (core vs feature line counts, "sign-in works end to end", a latency target, "the doc fits on two pages").
3. **Write the post-mortem.** Give one line per earlier attempt: what was tried and why it failed. Cover failures in both directions where they happened (cut features without permission, or so timid it cut a few percent) and turn each into a rule. Name approaches only. No logs or theories.
4. **Write the keep-list and the may-break list.**
   - **Keep:** features that must work at parity, screens that need 1:1 parity, and non-negotiables (security, where secrets live, stack, required APIs, files that must not change, required sections or formats).
   - **May break:** backwards compatibility, migrations, importers, the old storage, data or file format, old structure and assumptions, the current draft.
   - Add one line per rule on what it prevents, e.g. "don't touch plugins" means don't destroy the working integrations, but simplifying them is fine.
   - Anything not on the keep-list can be gutted by default. Get the user to confirm both lists before cutting.
5. **Reset the baseline.** Check out `main` (or the last good version) or fully revert the failed attempt, then confirm the environment works. Drop workarounds for problems that no longer exist.
6. **Branch and design the core.** Create a new long-lived branch (or a clean copy, for non-code work). Design the minimal core from the goal, not from the current structure, then plan how to rebuild the keep-list features on top of it.
7. **Rebuild in stages.** Each stage runs or reads end to end (e.g. stage 1: sign-in works; or a complete skeleton draft). Save or push each stage and check it against the keep-list and parity screens. Removing anything outside the agreed scope needs approval for that item.
8. **Report** after each stage: what's done, how the goal metric moved, and any keep-list items not yet at parity.

## Return first

```
Stall: <signal>
Goal: <one line, with number>
Post-mortem:
- <attempt>: <why it failed> -> rule: <rule>
Keep: <item> (prevents: <intent>)
May break: <items>
Plan: branch <name>; stage 1 <runs end to end when...>; stage 2 ...
```

Then wait for the user to confirm the lists, unless they already gave full autonomy.

## Done when

The goal metric moved the right way, every keep-list item works at parity, the non-negotiables hold and every stage runs end to end on the new branch or copy.

## Stop and ask when

A keep-list item would change behavior, a cut isn't clearly covered by the autonomy grant, or the new design would break a non-negotiable.

## Pitfalls

- Letting today's code decide the new core's shape. Rebuild features on top of it instead.
- Quietly cutting features to hit a size target, or being timid and cutting a few percent.
- Following a rule's wording instead of its intent.
- Retrying on a dirty baseline, or carrying old shims into the new branch.
- Leaving the keep-list out of subagent briefs.
- Stages that compile (or outline) but can't be run, read through or tested.
- Using this when the real problem is that this context is anchored. Then run /cold-read and give the problem to a fresh agent instead.
