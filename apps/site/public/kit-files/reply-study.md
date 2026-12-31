# How many people see a reply on X? 1,012 replies, measured
By @kevinschaich. Read through the X API on 10 Dec 2026. Free to use; say where it came from.

## The four threads
| | post | views when read | author's followers | direct replies read |
|---|---|---|---|---|
| A | a Gemini Transcribe launch post | 155k | 438k | 229 |
| B | a second Gemini Transcribe launch post | 404k | 11.9M | 334 |
| C | a research paper on coding-agent cost | 77k | 6.3k | 138 (first hour missing) |
| D | a free-file giveaway post | 635k | 18.6k | 311 (first hour mostly missing) |

## 1. Timing (threads A + B, 563 replies; median views)
| written after | replies | median views | passed 1,000 views |
|---|---|---|---|
| 0–5 min | 62 | 83 | 8 |
| 5–15 min | 61 | 59 | 8 |
| 15–60 min | 161 | 12 | 10 |
| 1–4 h | 149 | 10 | 2 |
| over 4 h | 130 | 2 | 0 |
80% of the 563 never reached 100 views. The best one reached 6,334 (1.6% of the post's views).

## 2. The author answering
| thread | answered by the author | not answered |
|---|---|---|
| C | 37 replies, median 80 views | 101 replies, median 3 |
| D | 9 replies, median 17,986 views | 302 replies, median 20 |
| A, B | none answered | |
In thread C the author answered 71% of replies under 80 characters and 9% of those over 250.

## 3. Length (threads A + B)
Under 60 characters: median 21 views (239 replies). 60–200: 8 (250). Over 200: 2 (74).

## 4. Who replied
Size mattered less than timing. In thread A the most-seen reply came from an account with 116 followers, at minute 4.
Verified accounts: median 8–12 views; unverified 5–6 (threads A and B).

## Limits
- Views were read once, 5 to 46 hours after the posts, so late replies had less time to collect views.
- Four threads, three topics. Treat the ratios as rough.
- "Answered" means the post's author replied directly to that reply.
- replies.csv has one row per reply with no names, no text and no post ids: thread, minutes after the post, views, likes,
  length, replier's follower bucket, verified, media, answered.
