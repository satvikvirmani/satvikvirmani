/**
 * Site content. Every number here comes from a project README, a post or the resume.
 */

export const EMAIL = "virmanisatvik01@gmail.com";
export const GITHUB = "https://github.com/satvikvirmani";

export const SOCIALS = [
  { label: "GitHub", href: GITHUB },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/satvikvirmani/" },
  { label: "Medium", href: "https://satvikvirmani.medium.com/" },
  { label: "X", href: "https://x.com/satvikvirmani" },
  { label: "Instagram", href: "https://instagram.com/satvikvirmani" },
];

export const SKILLS = [
  "Python", "PyTorch", "TensorFlow", "Computer vision", "TypeScript", "Next.js", "React",
  "Flutter", "Supabase", "FastAPI", "Swift", "C++", "Docker", "CUDA", "Splunk", "Grafana",
];

export type Stat = { value: number; prefix?: string; suffix?: string; caption: string; decimals?: number };

export type Featured = {
  slug: string;
  chapter: string;
  title: string;
  tag: string;
  year: string;
  stack: string[];
  quote: string;
  problem: string;
  build: string;
  outcome: string;
  stats: Stat[];
  github: string;
  image?: string;
  cta: string;
};

export const FEATURED: Featured[] = [
  {
    slug: "myScheduler",
    chapter: "sched",
    title: "myScheduler",
    tag: "End-to-end · Flutter · Supabase",
    year: "2026",
    stack: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Realtime"],
    quote: "I was juggling five apps to answer one question: do I have class tomorrow?",
    problem:
      "At college, my timetable, attendance, exam dates and group chats all lived in different places, and exam schedules were buried in a PDF from 2007.",
    build:
      "So I built the whole thing myself, from database to UI: a Flutter app on Supabase with timetables, attendance tracking, exam schedules, marks, a GPA calculator and real-time team chat.",
    outcome:
      "One app instead of five. It even tells you how many more classes you can skip, which is either helpful or dangerous.",
    stats: [
      { value: 5, suffix: "→1", caption: "apps replaced" },
      { value: 6, caption: "modules, one login" },
      { value: 10, suffix: " h", caption: "day on one scaled timeline, 08:00 to 18:00" },
    ],
    github: "https://github.com/satvikvirmani/my_scheduler",
    image: "/assets/projects/myScheduler/primary.png",
    cta: "READ",
  },
  {
    slug: "rl-derivative-hedging",
    chapter: "hedge",
    title: "RL Hedging",
    tag: "Research · RL · Quant finance",
    year: "2026",
    stack: ["Python", "PyTorch", "PPO", "Heston model", "NumPy", "pytest"],
    quote: "A paper said a learning agent could out-hedge the textbook once trading gets expensive. I wanted to check that myself.",
    problem:
      "A trading desk has sold an option and must hedge it with the stock and a second option. The textbook Delta-Vega hedge re-trades both at every step, and every trade costs money.",
    build:
      "I rebuilt Colombi, Di Francesco and Rossi (2026) in typed, tested Python: a Heston market simulator and pricer, checked against Monte Carlo and finite differences, a batched PyTorch environment and a PPO agent that sees only what a trader can see. Then I added a variant that learns faster, and tested it on markets it never trained on.",
    outcome:
      "Once option trades cost 5%, the agent beats the textbook hedge by trading half as much. With cheap trading the textbook still wins, and one version fell short of the paper. The write-up says so plainly.",
    stats: [
      { value: 49, prefix: "↓", suffix: "%", caption: "trading costs vs the textbook hedge, at 1bp / 5%" },
      { value: 10, suffix: "k", caption: "test episodes per scenario, 300 trades each" },
      { value: 4, suffix: "/4", caption: "unseen market regimes where it beat the desk’s hedge" },
    ],
    github: "https://github.com/satvikvirmani/rl-derivative-hedging",
    image: "/assets/projects/rl-derivative-hedging/episode.jpg",
    cta: "READ",
  },
  {
    slug: "skip2smooth",
    chapter: "s2s",
    title: "Skip2Smooth",
    tag: "Research · ML · Video",
    year: "2025",
    stack: ["Python", "PyTorch", "FILM", "LPIPS", "CUDA", "Supabase", "Streamlit"],
    quote: "Why am I sending every single frame when half of them barely change from the last one?",
    problem:
      "Sharing a video on a weak connection takes forever, and most of what you send is frames that barely differ from the ones before them.",
    build:
      "The sender scores every frame with MSE, SSIM and LPIPS, normalized so all three actually count, and spaces the keyframes so no gap runs long. The receiver uses Google’s FILM model to rebuild the frames in between. A separate CUDA service, s2s-gpu-metrics, computes the metrics in GPU batches.",
    outcome:
      "On a 30 fps test clip it sends 61% less data than H.264, and at the same size it looks better, with 56% lower perceptual error. Below about 15 fps plain H.264 wins, and the write-up says so. It grew into three repos and is what I am researching now: a frame-interpolation video transmission framework.",
    stats: [
      { value: 61, prefix: "↓", suffix: "%", caption: "less data than H.264, 30 fps test clip" },
      { value: 56, prefix: "↓", suffix: "%", caption: "perceptual error vs H.264 at the same size" },
      { value: 3, caption: "repos: app, VidCompressorX, GPU metrics API" },
    ],
    github: "https://github.com/satvikvirmani/skip2smooth",
    image: "/assets/projects/skip2smooth/skip2smooth.jpg",
    cta: "READ",
  },
  {
    slug: "wingy",
    chapter: "wingy",
    title: "Wingy",
    tag: "Just for fun · Swift · macOS",
    year: "2026",
    stack: ["Swift", "AppKit", "WebKit", "SVG", "Ollama"],
    quote: "One day I randomly decided my Mac needed a tiny friend.",
    problem: "There was no problem. I just wanted something cute flying around my screen while I worked.",
    build:
      "Wingy is a menu-bar app with an SVG character in a transparent window. It watches which app is in front and reacts: popcorn for YouTube, headphones for Apple Music (it sings the chorus from synced lyrics), a tiny laptop when you code, and a nap when you walk away.",
    outcome:
      "A 340 KB universal app, free and open source. There is also a chat edition you can talk to through a local model.",
    stats: [
      { value: 340, suffix: " KB", caption: "Wingy Lite download" },
      { value: 15, prefix: "~", suffix: "%", caption: "CPU while roaming" },
      { value: 75, suffix: "s", caption: "idle before it falls asleep" },
    ],
    github: "https://github.com/satvikvirmani/wingy",
    image: "/assets/projects/wingy/wingy.jpg",
    cta: "MEET",
  },
  {
    slug: "commit-contract",
    chapter: "devx",
    title: "Better coding, by hand",
    tag: "Dev experience · VS Code",
    year: "2022 – 2026",
    stack: ["TypeScript", "VS Code API", "Copilot", "JSON themes"],
    quote: "I spend all day in my editor, so I made it a nicer place to be.",
    problem:
      "Default themes were either harsh on the eyes or hard to scan. Years later, Copilot started writing commit messages that ignored every convention we had.",
    build:
      "Infinity is a dark VS Code theme, inspired by Halcyon, tuned for long sessions. Commit Contract is a VS Code extension that injects a strict Conventional Commits instruction file, so Copilot writes commits the way the team agreed.",
    outcome: "Two small tools I use every day. One makes code easier to read, the other makes history easier to read.",
    stats: [
      { value: 1, caption: "command to set up Commit Contract" },
      { value: 2, caption: "tools, built for myself first" },
    ],
    github: "https://github.com/satvikvirmani/commit-contract",
    image: "/assets/projects/commit-contract/commit-contract.jpg",
    cta: "READ",
  },
  {
    slug: "myshelf",
    chapter: "shelf",
    title: "myShelf",
    tag: "AI · Personal tool",
    year: "2026",
    stack: ["Node.js", "Gemini", "Redis", "Vercel"],
    quote: "Pinterest wasn’t giving me the freedom I wanted.",
    problem: "I save a lot of websites. Boards on someone else’s platform never fit the way I actually think about them.",
    build:
      "Paste any link and an AI reads the page, then files it into my own category tree with a name, a description, tags and a confidence score. It works without JavaScript and stores everything in Redis.",
    outcome: "A shelf that organises itself, on my terms.",
    stats: [
      { value: 1, caption: "link in, one filed card out" },
      { value: 4, caption: "fields per card: name, description, tags, confidence" },
    ],
    github: "https://github.com/satvikvirmani/myshelf",
    cta: "READ",
  },
];

export const HAND_CODED = [
  {
    slug: "musicfp",
    title: "musicfp",
    line: "A terminal music player, so I never had to leave the command line to skip a song.",
    stars: 3,
    forks: 0,
    github: "https://github.com/satvikvirmani/musicfp",
  },
  {
    slug: "playmedia",
    title: "playmedia",
    line: "A Python module that wraps VLC in a clean, Pythonic API: play, pause, seek, queue.",
    stars: 2,
    forks: 1,
    github: "https://github.com/satvikvirmani/playmedia",
  },
];

export const NOW = [
  { k: "Building", v: "A frame-interpolation video transmission framework: teaching videos to travel lighter, faster and smoother." },
  { k: "Learning", v: "Database ops, because it is time to stop treating databases like mysterious black boxes." },
  { k: "Ask me about", v: "Fixing your broken code. No promises, but I will say “works on my machine” at least twice." },
];

export const FUN_FACTS = [
  "I once spent three hours debugging a bug that disappeared the moment I pressed backspace. I still have trust issues.",
  "Wingy exists because one afternoon I randomly decided my Mac needed a friend.",
  "I built my first real website at 17, a COVID-19 tracker, during the pandemic.",
  "Every project here started as a personal annoyance. Spite is an excellent product manager.",
  "Before autocomplete, I wrote musicfp and playmedia line by line, by hand.",
];

export const NUMBERS = [
  { value: "61%", label: "Skip2Smooth", back: "Less data than H.264 on a 30 fps clip, rebuilt with AI interpolation." },
  { value: "340KB", label: "Wingy Lite", back: "A whole animated companion, smaller than most images." },
  { value: "76★", label: "Artist Portfolio", back: "Beginner work from 2021. Still my most-starred repo, with 31 forks." },
  { value: "49", label: "Public repos", back: "From hand-coded Python modules to CUDA services." },
  { value: "94%", label: "Crop-yield accuracy", back: "Deep learning on drone imagery, as a MeitY research fellow." },
  { value: "30%", label: "Faster fixes", back: "MTTR cut at Wells Fargo with Splunk and Grafana alerting." },
  { value: "9.08", label: "CGPA", back: "B.Tech, Computer Engineering, NIT Kurukshetra." },
  { value: "31", label: "Forks", back: "People building on the Artist Portfolio template." },
];

export const EXPERIENCE = [
  { when: "2025", org: "Wells Fargo", role: "Intern Analyst", impact: "Splunk + Grafana monitoring that cut mean time to resolution by 30%." },
  { when: "2024–25", org: "MeitY, Govt. of India", role: "Research Fellow", impact: "Crop-health models on drone imagery, 94% yield-prediction accuracy." },
  { when: "2024", org: "Birlasoft", role: "System Administrator Intern", impact: "Incident and change workflows that improved operational efficiency by 25%." },
  { when: "2022–", org: "NIT Kurukshetra", role: "B.Tech, Computer Engineering", impact: "CGPA 9.08." },
];

/** Colour and story order for the projects index and story pages. */
export const PROJECT_META: Record<string, { color: string; fg: string; tag: string; order: number; group: "featured" | "hand" | "archive" }> = {
  skip2smooth: { color: "#FF5B1F", fg: "#0A0A0A", tag: "Research · ML", order: 3, group: "featured" },
  "rl-derivative-hedging": { color: "#1FD18E", fg: "#0A0A0A", tag: "Research · RL", order: 2, group: "featured" },
  myScheduler: { color: "#2B4BFF", fg: "#F2EDE4", tag: "End-to-end", order: 1, group: "featured" },
  wingy: { color: "#FF4FB8", fg: "#0A0A0A", tag: "Just for fun", order: 4, group: "featured" },
  "commit-contract": { color: "#7B5CFF", fg: "#0A0A0A", tag: "Dev experience", order: 5, group: "featured" },
  "infinity-theme": { color: "#7B5CFF", fg: "#0A0A0A", tag: "Dev experience", order: 6, group: "featured" },
  myshelf: { color: "#E8332A", fg: "#0A0A0A", tag: "AI tool", order: 7, group: "featured" },
  musicfp: { color: "#0A0A0A", fg: "#D4FF3A", tag: "Hand-coded", order: 8, group: "hand" },
  playmedia: { color: "#0A0A0A", fg: "#D4FF3A", tag: "Hand-coded", order: 9, group: "hand" },
};
