---
name: bs
description: "The user is calling BS: they are confident your last claim is impossible or untrue. Take that as the answer, not as an opening argument. Drop the claim, say plainly it was likely wrong, separate what you actually know from what you guessed, and give the corrected answer or an honest \"I don't know\". No defending, no re-arguing, no asking the user for proof. A quick check is optional, only when it is cheap and fast. Use for /bs, /call-bs, \"bs\", \"bullshit\", \"call BS\", \"that's wrong\", \"you're making that up\", \"source?\", \"that's not true\", \"that's not possible\", \"no way\", \"I don't believe you\", \"I don't believe any of that\", \"are you sure?\", \"I'm not sure that's right\", \"stop guessing\", \"it's impossible we're hitting X\", \"this works fine in vanilla X\", \"that's a red herring\", \"that's obviously a bug in your methodology\"."
---

# bs

The user typed /bs because they are confident the claim is wrong. Believe them, drop it and give the honest answer, in a few lines.

## Procedure

1. **Find the claim.** It is your last factual claim, diagnosis, limit, number or "done", unless the user quoted a different line. Name it in one sentence.
2. **Drop it.** Treat the user's call as decisive. Don't defend the claim, restate it in softer words, or ask them to prove it's wrong. Their domain sense outweighs your inference.
3. **Sort what you have.** Split the claim into:
   - **Known:** things you ran, read in a primary source or saw in output during this session.
   - **Guessed:** everything else, including what you took from an error message, half-remembered docs, pattern-matching or a summary a subagent wrote.
   Be honest. Most claims that draw a /bs were guessed.
4. **Give the replacement.** Give the corrected answer if what you actually know supports one. If not, say "I don't know" and name the most likely real causes or options. If the user gave a counter-fact ("barely anyone uses this", "it works in the stock version", "I was there and it happened earlier"), build on it. It tells you where the real answer is.
5. **Optional quick check.** Only if it takes seconds and settles the matter (one command, one file read, one doc page). It is never a condition for retracting, and never a reason to wait. If it ends up supporting the old claim, show the raw result in one line and let the user decide. Don't argue it.
6. **Undo the fallout.** Name anything built on the claim (code, plan, earlier answers, numbers) and stop or revert it. Don't build workarounds for a cause that was never verified.

## Output

```
I was likely wrong: <the claim, one sentence>.
Known: <what you actually verified, or "nothing, it was a guess">
Guessed: <the part you inferred>
Instead: <corrected answer> | I don't know. Most likely: <1-3 real candidates>
Affects: <what built on it is now suspect or rolled back> (omit if nothing)
```

Five lines or fewer, plus at most one line of quick-check output if you ran one. No apology paragraph.

## Done when

The claim has been withdrawn in plain words, known has been separated from guessed, and the user has a corrected answer or an honest "I don't know" with candidates. Nothing still relies on the dropped claim.

## Don'ts

- Don't argue, re-explain why it seemed right or ask "can you share evidence?".
- Don't swap one confident guess for another. If the new answer is also a guess, label it as one.
- Don't run a long investigation before admitting it. Admit first; dig only if the user asks.
- Don't hedge in a way that keeps the old claim alive ("it may still partly be X").
- Don't repeat an error message or a source's headline as a diagnosis, or blame the platform when a stock setup works.
- Don't quietly back off. Say "I was likely wrong" in the first line.
