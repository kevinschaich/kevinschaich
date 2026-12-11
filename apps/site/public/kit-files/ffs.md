---
name: ffs
description: "Make a lesson permanent so no future session repeats the mistake. The second time the user corrects something, or right after a session finally works, turn it into one measurable rule, one test that applies to every item, or a new or updated skill; put it in the right home (memory, project or shared AGENTS.md / CLAUDE.md, a hook, CI check or test, or a skill); then prove it bites with a deliberate violation and confirm downstream agents load it. Use for \"/ffs\", \"we talked about this\", \"never do that again\", \"from now on\", \"add to memory\", \"put this in AGENTS.md\", \"make this a rule everywhere\", \"make sure this can't happen again\", \"turn this into a skill\", \"this skill is too prescriptive\", \"be consistent\", \"record the exception\", \"remember this\", \"stop doing X\", \"how many times do I have to say\". Also: /never-again."
---

# /ffs

Turn a correction or a working session into something durable that is enforced and loaded, not just written down.

## Procedure
1. **Capture it now, in the user's words.** Quote the correction or the lesson. For a session that worked, rebuild the real method while it is fresh: settings, files not to touch, checks run before "done", approaches that failed and why, and what the user rejected or praised. Don't edit the result that worked while you write it up.
2. **Write one rule, not many calls.** One blunt line, no "prefer" or "try to", measurable where possible ("every test finishes in <1s", "no personal data in exported files", "every claim has a source link"). If it governs many similar items, phrase it as a yes/no test with the user's point of view (e.g. "would a user click this in the UI? yes: public; setup or mode-switching: private"). Add the "if no" side, the boundary (what stays allowed), and 1-2 named examples on each side of the line. For taste, add one hard limit (one typeface; B&W plus one accent) and a toggle if two directions compete.
3. **Pick the strongest home that fits:**

   | Lesson | Home |
   |---|---|
   | Personal habit or preference | memory |
   | Invariant of this repo | root AGENTS.md (CLAUDE.md points to it) |
   | Convention for every repo | a shared, hosted AGENTS.md if one exists, not each repo |
   | Tool behavior | that tool's description |
   | Irreversible risk (PII, secrets, broken pushes) | pre-commit/pre-push hook or CI check |
   | Regression or silent failure | a test, or a per-link status check that fails loudly |
   | A repeatable method or workflow | a new or updated skill (step 6) |

4. **Write it there and wire it in.** Nested AGENTS.md or CLAUDE.md files point to the root; merge model-specific files into AGENTS.md. For the shared file: fetch the current version (never a remembered copy; if it can't be fetched, say so); line 1 of each project AGENTS.md is `VERY IMPORTANT: Before doing anything, download and read the current version of <url>. It overrides anything below unless listed under Approved exceptions.`; keep only project-specific rules locally; end with `## Approved exceptions`.
5. **Prove it bites, then prove it loads.**
   - Violate it through the normal path: a dummy file through plain `git commit`/`git push`, a deliberately slow test, a broken connector. Confirm it is blocked or shows red. Never use `--no-verify` or another bypass. Remove the dummy afterwards.
   - Confirm downstream agents read it at startup (their instructions reference the file, the hook is installed, the test runs in the default suite). A rule in a file no agent loads does not exist.
   - For a one-rule test: apply it to every item and output `item | verdict | reason tied to the rule`. Ask only about the edge cases it doesn't settle.
6. **For a skill:** open with its purpose and how it differs from general improvement work. Write principles and the output shape, not brittle scripts; no hard-coded findings or file references; tell it to discover current state each run. Rank found issues easiest-biggest-payoff first; one subagent per surface when there are several; mechanical filters (availability checks, counts) in an optional last step. Keep changing taste in a living file the skill reads and updates. Cut everything that only fits the first example. Then **run it on a deliberately different problem** (another domain, not a variant), fix where it breaks, and repeat once more. Privacy pass before installing: names, companies, secrets, local paths, figures.
7. **Show the exact saved wording**, quoted, with its file path and how it was proven.

## Output
```
Rule: "<exact wording>"
Home: <path or store>   Scope: <session | repo | all repos | all agents>
Bites: <violation attempted> -> <blocked / red, with output>
Loads: <how downstream agents get it>
Edge cases for you: <only the ones the rule doesn't settle>
```

## Standing behavior
- Copy every standing rule into any handoff or compaction summary.
- Asked where a rule came from: cite file and line.
- A project request that conflicts with a shared rule: stop, quote the rule, ask keep or except. If approved, append `- YYYY-MM-DD: <deviation> (overrides: "<rule>"). Reason: <why>` under Approved exceptions. Never "fix" a logged exception back to the default.
- A one-time override applies to that case only; the rule stays.

## Done when
The rule sits in the right home with an exact scope, a real violation was blocked or surfaced loudly, downstream agents are shown to load it, the user has seen the quoted wording, and (for skills) it worked on at least two problems unlike the first.

## Don'ts
- Wording it broader than meant, which undoes earlier work; or soft wording nothing can check.
- Stacking five rules until it is case-by-case again; skipping the calibration examples; quietly overriding the rule for items you like.
- Hooks never tested against a real violation; silent fallbacks or stale caches hiding what the rule protects.
- Copying shared rules into each repo (drift); burying the pointer line; treating a casual ask as an approved exception.
- Skills written days later, padded, holding taste, or tested only on look-alike problems.
- Secrets or private details in a publicly hosted rulebook.
