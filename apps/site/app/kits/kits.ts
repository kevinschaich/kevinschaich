/** One entry per file given away at /kits. A post links its own with /kits/<slug>. */
export const HANDLE = "kevinschaich";

export type Kit = {
  slug: string;
  tag: string;
  title: string;
  desc: string;
  file: { url: string; name: string; meta: string };
  extras: { url: string; name: string; label: string }[];
  steps: string[];
  listPrefix: string;
  list: string[];
};

export const KITS: Kit[] = [
  {
    slug: "keep-list",
    tag: "Local AI · 7 files, 41.9 GB",
    title: "The open models worth the disk space",
    desc: "I ran 39 local models through one tool-use test and 26 speech models through one voice test on the same machine. A 3.5 GB file got 30 of 33 turns right. A 16.8 GB file got all 33. These are the seven I would keep, all Apache-2.0 or MIT, with a script that fetches them and checks each against the exact file I tested.",
    file: {
      url: "/kit-files/keep-list.zip",
      name: "keep-list.zip",
      meta: "Zip · the list, fetch.sh, and a sheet of all 65 models with checksums",
    },
    extras: [
      { url: "/kit-files/keep-list.md", name: "keep-list.md", label: "Just the list" },
      { url: "/kit-files/fetch.sh", name: "fetch.sh", label: "Just the script" },
      { url: "/kit-files/keep-list.csv", name: "keep-list.csv", label: "All 65 models" },
    ],
    steps: [
      "Unzip",
      "sh fetch.sh small (5.6 GB), mid (23.4 GB) or all (41.9 GB)",
      "It resumes broken downloads and stops if a file is not the one tested",
      "Run it again any time to re-verify what you have",
    ],
    listPrefix: "",
    list: ["README.md (the seven, measured)", "fetch.sh (curl + shasum only)", "keep-list.csv (all 65 models)"],
  },
  {
    slug: "film",
    tag: "Claude Code · 1 skill + kit",
    title: "The skill that made a 13-minute documentary",
    desc: "A topic in, a narrated, animated film out: researched script, ElevenLabs voice, a 3D world behind typeset pages, score and sound effects, native 4K. It took eight versions to get right. The skill is everything version 8 knows, so the next film starts there.",
    file: {
      url: "/kit-files/darkgrade-film.zip",
      name: "darkgrade-film.zip",
      meta: "Zip · SKILL.md, the render kit, and notes on all eight versions",
    },
    extras: [
      { url: "/kit-files/darkgrade-film.md", name: "darkgrade-film.md", label: "Just the skill file" },
      { url: "/kit-files/film-process.md", name: "film-process.md", label: "What each version got wrong" },
    ],
    steps: [
      "Unzip into ~/.claude/skills/",
      "You need bun, ffmpeg, Chrome, an ElevenLabs key and a clone of github.com/darkgrade/darkgrade (for the 3D models)",
      "Type /darkgrade-film and say what the film is about",
      "It is built in Darkgrade's look. Change kit/brand.css to make it yours",
    ],
    listPrefix: "",
    list: ["SKILL.md", "kit/engine.js, layout.js, motion.js", "kit/world/ (the 3D sets)", "kit/tools/ (voice, score, mix, render)", "references/process.md"],
  },
  {
    slug: "skills",
    tag: "Claude Code · 26 skills",
    title: "The 26 skills I type at Claude every day",
    desc: "Short instruction files, one per habit. /bs makes it drop a claim instead of arguing. /nuke starts the thing over with a post-mortem. /ffs turns a repeated mistake into a permanent rule and a test.",
    file: {
      url: "/kit-files/kev-skills.zip",
      name: "kev-skills.zip",
      meta: "Zip · 26 folders, one SKILL.md each · MIT",
    },
    extras: [
      { url: "/kit-files/bs.md", name: "bs.md", label: "Just /bs" },
      { url: "/kit-files/nuke.md", name: "nuke.md", label: "Just /nuke" },
      { url: "/kit-files/ffs.md", name: "ffs.md", label: "Just /ffs" },
    ],
    steps: [
      "Unzip. Copy the folders you want into ~/.claude/skills/",
      "Restart Claude Code",
      "Type the name with a slash: /bs",
    ],
    listPrefix: "/",
    list: ["amf","bs","cagematch","cold-read","dogfood","eli5","ffs","fmk","google-images","handoff","install-on-claude","knobs","name-it","not-my-job","nuke","optimize-fidelity","optimize-perf","osha","prior-art","reference-driven-visual-fix","scroll-the-fuck-up","shitshow","speedrun","tldr","unsplash","visual-debug-loop"],
  },
  {
    slug: "reply-study",
    tag: "X · 1,012 replies measured",
    title: "How many people see a reply on X",
    desc: "Views of 1,012 replies under four big posts, by minute, by length and by whether the author answered. First five minutes: median 83 views. After four hours: 2. In one thread, the nine replies the author answered: 17,986.",
    file: {
      url: "/kit-files/reply-study.zip",
      name: "reply-study.zip",
      meta: "Zip · tables (README.md) + replies.csv, 1,012 rows, no names or text",
    },
    extras: [{ url: "/kit-files/reply-study.md", name: "reply-study.md", label: "Just the tables" }],
    steps: [
      "Unzip",
      "Read README.md for the tables",
      "Open replies.csv in any spreadsheet to cut it your own way",
    ],
    listPrefix: "",
    list: ["README.md (tables)", "replies.csv (1,012 rows)"],
  },
];
