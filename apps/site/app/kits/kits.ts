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
