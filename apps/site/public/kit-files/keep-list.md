# The keep list

Seven open model files worth the disk space, picked from 39 local models I ran through one tool-use test and 26 speech models I ran through one voice test. Everything here is Apache-2.0 or MIT.

| Tier | Job | Model | Maker | File size | Memory used | Measured | Runs on | Why it is here |
|---|---|---|---|---|---|---|---|---|
| small | tools | Spark-X2.6 1.7B (Q4_K_M) | XHToken | 1.8 GB | 3.9 GB | 25 of 33 turns right, score 76, 0.3 s typical wait | llama.cpp | smallest model that still gets most turns right |
| small | tools | Spark-X2.6 4B (Q4_K_M) | XHToken | 3.5 GB | 8.2 GB | 30 of 33 turns right, score 89, 0.5 s typical wait | llama.cpp | best under 10 GB of memory |
| small | speech | Cohere Transcribe 2 Nano | Cohere | 0.3 GB | 0.6 GB | 29 wrong words of 2752 (1.1%), 31 ms typical wait | CrispASR (llama.cpp reads a different file of the same model since 11 Dec) | speech to text: top score of the Apache/MIT models |
| mid | tools | Qwen3.5 9B (Q4_K_M) | Qwen | 5.7 GB | 10.0 GB | 31 of 33 turns right, score 89, 0.7 s typical wait | llama.cpp | same score as the 4B with one more turn right |
| mid | tools | gpt-oss 20B (MXFP4) | OpenAI | 12.1 GB | 14.3 GB | 33 of 33 turns right, score 88, 1.0 s typical wait | llama.cpp | every turn right; slower to answer |
| big | tools | Qwen3.6 35B-A3B (UD-Q3_K_XL) | Qwen | 16.8 GB | 20.9 GB | 33 of 33 turns right, score 94, 0.6 s typical wait | llama.cpp | top score of all 39 local models; every turn right |
| big | speech | Whisper large-v3 turbo | OpenAI | 1.6 GB | 2.0 GB | 31 wrong words of 2752 (1.1%), 114 ms typical wait | whisper.cpp, CrispASR | speech to text: the one every tool already supports |

Totals: small 5.6 GB, small + mid 23.4 GB, all seven 41.9 GB.

## Get them

```
sh fetch.sh small        # 5.6 GB
sh fetch.sh mid          # small + mid, 23.4 GB
sh fetch.sh all          # 41.9 GB
sh fetch.sh all /Volumes/backup/models   # somewhere else
```

The script needs only curl and shasum (both ship with macOS and most Linux). It resumes a broken download, checks every file against the SHA-256 of the exact file I tested, and stops if one differs. Run it again any time to re-verify what you have.

## What the numbers mean, and what they do not

- Tools: 33 spoken requests to a camera app with 96 tools, checked by where the camera ends up. Thinking off, 64k context, llama.cpp. One job on one test: it says nothing about writing or coding.
- Speech: 319 recorded voice commands from 16 speakers, 2,752 words. Short commands, English only.
- Memory used is the peak I measured on a Mac Studio with that 64k context loaded; a shorter context needs less.
- Machine: Mac Studio, Apple M5 Ultra. Waits will be longer on smaller machines; which turns come out right should not change.
- keep-list.csv has every model I tested, not only these seven, with its file, size, memory, licence, result, address and SHA-256, so you can pick differently.
- 4 of the 64 files I tested are no longer on Hugging Face as tested: 3 were replaced with different contents under the same name, 1 is gone from its old address (checked 2026-12-11; the last column of the sheet says which). None of the seven. That is why the script pins checksums.
- Full results and every transcript: darkgrade.com/toolbench and darkgrade.com/voicebench (data CC BY 4.0).

Data dated 2026-12-04 (tools) and 2026-12-08 (speech).
