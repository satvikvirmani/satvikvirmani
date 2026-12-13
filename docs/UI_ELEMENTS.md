# Portfolio v2: UI element inventory

The design spec for the portfolio revamp. Each element is built and checked on its own.
Direction: **brutalist and playful**, **fully immersive 3D** (scroll drives one camera through a WebGL world),
**per-project colours**, **grotesk + mono** type. Headline: *Mostly engineer. Sometimes writer. Always curious.*

Legend: `[x]` built, `[~]` partial / simplified, `[ ]` not built (reason given).

---

## 0. Design tokens (24)

- [x] 001 `--paper` #F2EDE4: base background
- [x] 002 `--ink` #0A0A0A: base text and borders
- [x] 003 `--s2s` #FF5B1F: Skip2Smooth chapter colour (signal orange)
- [x] 004 `--sched` #2B4BFF: myScheduler chapter colour (electric blue)
- [x] 005 `--wingy` #FF4FB8: Wingy chapter colour (bubblegum pink)
- [x] 006 `--devx` #7B5CFF: Commit Contract + Infinity chapter colour (halcyon violet)
- [x] 007 `--shelf` #E8332A: myShelf chapter colour (pin red)
- [x] 008 `--hand` #D4FF3A: hand-coded era colour (acid)
- [x] 009 `--muted` ink at 55%: secondary text
- [x] 010 Border scale: 2px hairline, 3px block, 6px hero
- [x] 011 Hard shadow: `6px 6px 0 var(--ink)` (brutalist offset, no blur)
- [x] 012 Hard shadow, pressed: `2px 2px 0`, with a 4px translate
- [x] 013 Radius: 0 everywhere except pills (999px) and the cursor
- [x] 014 Display font: Archivo Black (condensed, uppercase)
- [x] 015 Body font: Space Grotesk
- [x] 016 Mono font: JetBrains Mono (labels, numbers, metadata)
- [~] 017 Fluid type scale: clamp() on every display size (no separate token list)
- [~] 018 Spacing: `--pad` + clamp() per section rather than a full named scale
- [x] 019 Easing `--ease-out-expo` cubic-bezier(.16,1,.3,1)
- [x] 020 Easing `--ease-snap` cubic-bezier(.7,0,.2,1)
- [x] 021 Duration tokens: 150 / 400 / 900 / 1600ms
- [x] 022 z-index scale: canvas 0, content 10, nav 50, cursor 90, loader 100
- [x] 023 Selection colour: ink on acid
- [x] 024 Dynamic `--accent`: changes per chapter as you scroll

## 1. Global shell (22)

- [x] 025 Root layout with three font variables
- [x] 026 Lenis smooth scroll provider
- [x] 027 Scroll progress store, shared with the 3D canvas
- [x] 028 Fixed full-viewport WebGL canvas behind the DOM
- [x] 029 Device tier detection (mobile/low-power gives fewer particles, DPR 1)
- [x] 030 `prefers-reduced-motion` gives a static scene, no Lenis, no morph tweening
- [x] 031 Noise / film-grain overlay (SVG turbulence, 6% opacity)
- [x] 032 Hairline layout grid overlay (toggle with `G`)
- [x] 033 Skip-to-content link
- [x] 034 Focus ring: 3px acid outline with an ink offset
- [x] 035 Page transition curtain (ink panel sweeps on route change, via `app/template.tsx`)
- [x] 036 Accent cross-fade on `<html>` as chapters change
- [x] 037 Custom scrollbar (ink thumb, square)
- [x] 038 Metadata, OpenGraph, theme-color
- [x] 039 Brutalist OG image route (title in a big block)
- [x] 040 Sitemap with real routes (projects, poems)
- [x] 041 Robots
- [x] 042 Web manifest
- [x] 043 404 page: "Frame not found", with an interpolation joke
- [x] 044 Console greeting for devs (ASCII bolt + hire-me note)
- [x] 045 Sound context (off by default, stored in localStorage)
- [x] 046 Global keyboard shortcuts map

## 2. Preloader (10)

- [x] 047 Full-screen ink panel
- [x] 048 0→100 counter in giant mono digits
- [x] 049 Counter eases non-linearly (fast, stall at 87, finish)
- [x] 050 "Interpolating frames…" status line, cycling verbs
- [x] 051 Frame strip: 12 boxes that fill as progress grows (alternating solid / hatched)
- [~] 052 Progress bar: the frame strip doubles as the bar; no separate bar
- [x] 053 Exit: panel splits into two halves that slide away
- [x] 054 Hand-off: particles start the morph as the loader exits
- [x] 055 Shown once per session (sessionStorage)
- [x] 056 Skippable with any key or click

## 3. Custom cursor (12)

- [x] 057 Dot cursor (8px, follows exactly)
- [x] 058 Ring cursor (40px, lerped follow)
- [x] 059 `mix-blend-mode: difference` so it reads on any colour
- [x] 060 Grows over links (ring 64px)
- [x] 061 Label mode: shows "VIEW", "OPEN", "PLAY" from `data-cursor`
- [x] 062 Text mode: thin I-beam over paragraphs
- [x] 063 Hidden on touch devices
- [x] 064 Hidden when the pointer leaves the window
- [x] 065 Click squash animation
- [~] 066 Coloured by the chapter accent: not done; the cursor uses `difference` blending so it reads on every colour
- [x] 067 Velocity stretch (ellipse along movement direction)
- [x] 068 Native cursor restored for inputs

## 4. Navigation (16)

- [x] 069 Fixed top bar, transparent over the hero
- [x] 070 Bolt logo (existing SVG), rotates on hover
- [x] 071 Name wordmark in mono
- [x] 072 Live local time (IST) in the nav
- [x] 073 Chapter indicator: "03 / WINGY", updates on scroll
- [x] 074 Menu button (square, hard shadow)
- [x] 075 Full-screen menu overlay, slides down
- [x] 076 Menu links in giant display type, staggered in
- [x] 077 Menu link hover: text fills with the link's chapter colour
- [x] 078 Menu footer: socials + email
- [x] 079 Menu closes on Escape and on route change
- [x] 080 Sound toggle (equaliser bars animate when on)
- [x] 081 Nav hides on scroll down, shows on scroll up
- [x] 082 Side chapter rail (dots + labels), desktop only
- [x] 083 Rail dot click scrolls to the chapter
- [x] 084 Body scroll locked while the menu is open

## 5. Hero (18)

- [x] 085 Particle field (12k desktop / 4k mobile) in a single `Points` draw call
- [x] 086 Sphere shape (used by the About chapter)
- [~] 087 Bolt logo shape: a hand-traced polygon of the bolt + three speed lines, not sampled from the SVG path
- [x] 088 Torus knot shape (used by the Numbers chapter)
- [x] 089 Film strip shape (used by Skip2Smooth)
- [~] 090 Morph between shapes: time-based on chapter change, with a per-particle stagger and arc; scroll drives the camera, not the morph
- [x] 091 Idle drift with curl-noise wobble in the shader
- [x] 092 Cursor repulsion field in the vertex shader
- [x] 093 Particle colour lerps to the chapter accent
- [x] 094 Headline in three lines: "MOSTLY ENGINEER." / "SOMETIMES WRITER." / "ALWAYS CURIOUS."
- [x] 095 Per-line reveal (mask slide-up, staggered)
- [x] 096 "Curious" line gets a hand-drawn underline that draws in (SVG stroke)
- [x] 097 Sub-line: ML + software engineer · NIT Kurukshetra · India
- [x] 098 Status sticker: "Currently: teaching videos to travel lighter", rotated -4°
- [x] 099 Scroll cue: "SCROLL ↓" in mono, bobbing
- [x] 100 Marquee ticker along the hero bottom (skills, looping)
- [x] 101 Hero parallax: text moves slower than the canvas
- [x] 102 Frame counter in the corner: "FRAME 0042 / 1200" tied to scroll

## 6. About / "Now" chapter (16)

- [x] 103 Chapter header block: number, title, colour swatch
- [x] 104 Intro paragraph with word-by-word scroll reveal (opacity scrub)
- [x] 105 Highlighted keywords get an acid marker background
- [x] 106 "NOW" card grid in three tiles
- [x] 107 Now/Building tile: frame-interpolation video transmission framework
- [x] 108 Now/Learning tile: database ops ("stop treating DBs like black boxes")
- [x] 109 Now/Ask me tile: fixing broken code, "works on my machine" ×2
- [x] 110 Tile tilt on hover (3D perspective transform)
- [x] 111 Tile hard-shadow press on click
- [x] 112 Fun facts deck (stacked cards, click to cycle)
- [x] 113 Fun fact 1: the backspace bug (3 hours)
- [x] 114 Fun fact 2: "works on my machine" counter
- [x] 115 Fun fact 3: Wingy was built on a whim
- [x] 116 Fun fact 4: first website shipped at 17 (COVID Track)
- [x] 117 Deck shuffle sound (when sound is on)
- [x] 118 Small career strip: 9.08 CGPA · Wells Fargo · MeitY · Birlasoft (kept light, as asked)

## 7. Project chapter, shared anatomy (26)

Each featured project is a full chapter with its own colour that floods the page.

- [~] 119 Chapter colour: the whole page cross-fades to the chapter colour (a fade, not a wipe)
- [x] 120 Giant chapter number (outline stroke, 30vw)
- [~] 121 Title reveal: masked line slide-up (not per letter)
- [x] 122 Category tag pill ("RESEARCH · ML", "END-TO-END", "JUST FOR FUN", …)
- [x] 123 Year + stack in a mono metadata row
- [x] 124 "Why I built it" story pull-quote, oversized
- [x] 125 Three-beat story: Problem → Build → Outcome
- [x] 126 Stats row with count-up numbers
- [x] 127 Count-up triggers once in view, with tabular figures
- [x] 128 Stat unit suffix in a smaller weight
- [x] 129 Stat caption in mono
- [x] 130 Image / media frame with a hard border + offset shadow
- [ ] 131 Media parallax inside its frame: not built
- [x] 132 Media hover: RGB split
- [x] 133 Tech stack chips
- [x] 134 Chip hover: invert
- [x] 135 Primary CTA "Read the story →" (magnetic)
- [x] 136 Secondary CTA "GitHub ↗" (magnetic)
- [x] 137 3D object per chapter in the canvas (particles re-form per project)
- [x] 138 Chapter scroll pin on desktop (sticky media while the story scrolls)
- [x] 139 Mobile: stacked, no pin
- [x] 140 Per-chapter cursor label ("READ")
- [x] 141 Chapter enter sound blip
- [x] 142 Chapter accent pushed to the global `--accent`
- [x] 143 Divider: a marquee of the next project's name
- [x] 144 Keyboard: `J`/`K` jumps to the next/previous chapter

## 8. Chapter 01: Skip2Smooth (research + ML) (10)

- [x] 145 Tag: RESEARCH · ML · VIDEO
- [x] 146 Story: "Why am I sending every frame when half of them barely change?"
- [x] 147 Stat: up to 90% smaller files
- [x] 148 Stat: 3 perceptual metrics (MSE · SSIM · LPIPS)
- [x] 149 Stat: 120+ frame GPU batches (s2s-gpu-metrics)
- [x] 150 Interactive frame-skip demo: slider drops frames, shows "sent vs reconstructed" strip
- [x] 151 Pipeline diagram: Sender → keyframes → Supabase → FILM → Receiver
- [x] 152 Sister repos: VidCompressorX, s2s-gpu-metrics
- [x] 153 Particle form: film strip with gaps that fill in
- [x] 154 Colour: signal orange

## 9. Chapter 02: myScheduler (end-to-end) (9)

- [x] 155 Tag: END-TO-END · FLUTTER · SUPABASE
- [x] 156 Story: "Five apps to answer 'do I have class tomorrow?'. So I built one."
- [x] 157 Stat: 5 apps replaced by 1
- [x] 158 Stat: 6 modules (timetable, attendance, exams, marks, GPA, chat)
- [x] 159 Stat: real-time team chat
- [x] 160 Attendance meter widget (animated ring, "you can skip 2 more")
- [x] 161 Phone mockup frame with app screenshots
- [x] 162 Particle form: calendar grid
- [x] 163 Colour: electric blue

## 10. Chapter 03: Wingy (just for fun) (10)

- [x] 164 Tag: JUST FOR FUN · SWIFT · macOS
- [x] 165 Story: "Randomly decided to build a tiny friend that lives on my screen."
- [x] 166 Stat: 340 KB download
- [x] 167 Stat: ~13–17% CPU while roaming
- [x] 168 Stat: 30s until drowsy, 75s until asleep
- [x] 169 Reaction chips: popcorn (YouTube), headphones (music), laptop (coding), nap (idle)
- [x] 170 Mini Wingy (CSS/SVG creature) that follows the cursor inside the chapter
- [x] 171 Mini Wingy falls asleep if you stop moving for 5s
- [x] 172 Particle form: a pair of wings, flapping
- [x] 173 Colour: bubblegum pink

## 11. Chapter 04: Better coding experience (Commit Contract + Infinity) (10)

- [x] 174 Tag: DEV EXPERIENCE · VS CODE
- [x] 175 Shared story: "I wanted a nicer place to write code, so I fixed my editor."
- [x] 176 Split panel: two projects side by side
- [x] 177 Commit Contract: fake terminal typing a bad commit, then a good conventional commit
- [x] 178 Commit Contract stat: 1-command setup
- [x] 179 Infinity: palette swatches of the theme (halcyon-inspired)
- [x] 180 Infinity: code block rendered in the theme colours
- [x] 181 Infinity stat: 2★ on GitHub (real)
- [x] 182 Particle form: an infinity (lemniscate) curve
- [x] 183 Colour: halcyon violet

## 12. Chapter 05: myShelf (9)

- [x] 184 Tag: AI · PERSONAL TOOL
- [x] 185 Story: "Pinterest wasn't giving me the freedom I wanted."
- [x] 186 Demo: paste-a-link input that "files" a card into a category tree (animated, client-only)
- [x] 187 Card shows name, tags, confidence %
- [x] 188 Stat: 1 link in, 1 categorised card out
- [x] 189 Stat: confidence score per card
- [x] 190 Masonry board of example saved sites
- [x] 191 Particle form: a scattered masonry/board
- [x] 192 Colour: pin red

## 13. Hand-coded era (musicfp + playmedia) (10)

- [x] 193 Section title: "BEFORE AUTOCOMPLETE"
- [x] 194 Note: "Built when I wrote every line by hand."
- [x] 195 Retro terminal window chrome
- [x] 196 musicfp: fake TUI player (track, progress, controls)
- [x] 197 musicfp: play/pause actually toggles the progress animation
- [x] 198 playmedia: Python snippet with syntax highlighting
- [x] 199 Stats: musicfp 3★, playmedia 2★ + 1 fork (from GitHub)
- [x] 200 CRT scanline overlay
- [x] 201 Blinking block cursor
- [x] 202 Colour: acid on ink

## 14. Numbers chapter (12)

- [x] 203 Big-number wall (bento grid)
- [x] 204 90%: Skip2Smooth max size cut
- [x] 205 340 KB: Wingy Lite
- [x] 206 76★ / 31 forks: Artist Portfolio (stats only, as asked)
- [x] 207 49: public repos
- [x] 208 94%: crop-yield model accuracy (MeitY)
- [x] 209 30%: MTTR reduction (Wells Fargo)
- [x] 210 9.08: CGPA
- [x] 211 Numbers roll like an odometer (per-digit columns)
- [x] 212 Tile hover: flips to reveal the context line
- [x] 213 Grid reflows 4 → 2 → 1 columns
- [x] 214 Artist Portfolio tile labelled "beginner work, 2021"

## 15. Writing / poems (12)

- [x] 215 Chapter title: "SOMETIMES, WORDS"
- [x] 216 Poem cards list (title, first line, year)
- [x] 217 Card hover: first line types out
- [x] 218 `/poems` index page
- [x] 219 `/poems/[slug]` reading page: centred serif-free display, generous leading
- [x] 220 Stanza-by-stanza fade-in on the reading page
- [x] 221 Reading progress bar
- [x] 222 Poems from MDX in `app/poems/posts`
- [x] 223 Placeholder poems clearly marked TODO, to swap for real ones
- [x] 224 Prev / next poem navigation
- [x] 225 Medium link for more writing
- [x] 226 Calm mode: canvas dims on the poem pages

## 16. Experience (light) (8)

- [x] 227 Horizontal timeline rail
- [x] 228 Wells Fargo: Intern Analyst, 2025
- [x] 229 MeitY: Research Fellow, 2024–25
- [x] 230 Birlasoft: SysAdmin Intern, 2024
- [x] 231 NIT Kurukshetra: B.Tech CE, 2022–
- [x] 232 Node expands on hover/focus with one-line impact
- [x] 233 Link to the full `/resume`
- [x] 234 Resume download button

## 17. Contact (14)

- [x] 235 Giant "SAY HI" headline, letters bounce on hover
- [x] 236 Email shown big with copy-to-clipboard
- [x] 237 "Copied!" toast
- [x] 238 Form: name, email, message (existing `/api/contact`)
- [x] 239 Brutalist inputs (thick bottom border, mono labels)
- [x] 240 Floating label animation
- [x] 241 Inline validation messages
- [x] 242 Submit button: magnetic, hard shadow, press state
- [x] 243 Sending state: frame-strip spinner
- [x] 244 Success state replaces `alert()` with an inline card
- [x] 245 Error state with a retry
- [x] 246 Socials as big rows: LinkedIn, GitHub, Medium, X, Instagram
- [x] 247 Social row hover: arrow slides, row inverts
- [x] 248 Location badge: "Kurukshetra, India · IST" with a pulsing dot (no "open to roles" claim)

## 18. Footer (8)

- [x] 249 Huge outline wordmark "SATVIK" spanning the width
- [x] 250 Wordmark letters lift on hover
- [x] 251 Back-to-top button
- [x] 252 Copyright + year
- [x] 253 "Built with Next.js, three.js, too much coffee"
- [x] 254 Local time again
- [x] 255 Easter-egg hint: "psst, try ↑↑↓↓←→←→BA"
- [x] 256 Footer links: Projects, Poems, Resume

## 19. Projects index page `/projects` (10)

- [x] 257 Page hero "ALL THE THINGS"
- [x] 258 Filter pills: All / Featured / Hand-coded / Archive
- [x] 259 Index list rows (number, title, year, tag)
- [x] 260 Row hover: floating image preview follows the cursor
- [x] 261 Row hover: background floods with the project's colour
- [x] 262 Every existing post stays reachable (LegalEase, COVID Track, etc.)
- [x] 263 Count badge per filter
- [x] 264 Sorted by featured order, then date
- [x] 265 Keyboard navigable rows
- [x] 266 Mobile: preview hidden, thumbnail inline

## 20. Project story page `/projects/[slug]` (14)

- [x] 267 Coloured hero band in the project's accent
- [x] 268 Title + subtitle in display type
- [x] 269 Meta row: year, read time, stack
- [x] 270 Cover image with a hard frame
- [x] 271 Prose restyled (grotesk body, mono code, big h2)
- [x] 272 Headings get chapter-style numbering
- [x] 273 Code blocks in Infinity-theme colours
- [x] 274 Images framed with a hard shadow
- [x] 275 Reading progress bar in the accent colour
- [x] 276 Next-project card at the end
- [x] 277 Back link "← All projects"
- [x] 278 New posts: Wingy and myShelf (from their READMEs)
- [x] 279 Project colour / tag / order live in `app/data/site.ts` (`PROJECT_META`), not frontmatter
- [x] 280 JSON-LD fixed (`CreativeWork`, real author)

## 21. Resume page (8)

- [x] 281 Restyled in the brutalist system
- [x] 282 Experience blocks as hard-bordered cards
- [x] 283 Education blocks
- [x] 284 Skills as chip groups (icons kept)
- [x] 285 Download button with a hard shadow
- [x] 286 Print stylesheet (no canvas, black on white)
- [x] 287 Accordion → native `<details>` for accessibility
- [x] 288 Typo fix: "Convolutional"

## 22. Micro-interactions (16)

- [x] 289 Magnetic buttons (pull toward the cursor within 80px)
- [x] 290 Button press: shadow collapses, element shifts 4px
- [x] 291 Link underline draws left → right
- [~] 292 Text scramble on hover: the nav wordmark only
- [~] 293 Split-letter hover bounce: "SAY HI." only
- [~] 294 Image wipe-in: CSS scroll-driven animation (Chromium; other browsers show the image without the wipe)
- [x] 295 Section titles: mask slide-up on enter
- [x] 296 Marquee pauses on hover
- [x] 297 Marquee speed reacts to scroll velocity
- [x] 298 Count-up numbers
- [x] 299 Odometer digits
- [x] 300 Tilt cards
- [x] 301 Toasts slide in from the bottom-left
- [~] 302 Stat tooltip: native `title` attribute
- [x] 303 Copy-to-clipboard feedback
- [x] 304 Hover sounds (tick) when sound is on

## 23. Easter eggs (8)

- [~] 305 Konami: particles scatter, then form a smiley; Wingy flies across; toast
- [x] 306 Type "wingy" anywhere: Wingy appears and waves
- [x] 307 Click the bolt logo 5 times: "works on my machine" toast
- [x] 308 Console ASCII art + hidden message
- [x] 309 `G` toggles the layout grid
- [x] 310 Idle 60s: the page "falls asleep" (Zzz sticker)
- [x] 311 Triple-click the hero: particles form a smiley
- [x] 312 Secret `/frame-0000` route

## 24. Sound (6)

- [x] 313 Web Audio synth (no audio files to download)
- [x] 314 Tick on hover
- [x] 315 Thock on click
- [x] 316 Blip on chapter change
- [x] 317 Shuffle on the fun-fact deck
- [x] 318 Master toggle, off by default, remembered

## 25. Performance & accessibility (16)

- [x] 319 Canvas loaded with `next/dynamic` (`ssr: false`)
- [x] 320 Single particle system re-used for every chapter (no scene swaps)
- [x] 321 Shapes precomputed once into typed arrays
- [x] 322 DPR clamp [1, 1.75]; DPR 1 on mobile
- [x] 323 Pause the render loop when the tab is hidden
- [x] 324 Reduced motion: static particles, instant reveals
- [x] 325 All interactive bits keyboard reachable
- [~] 326 Contrast: ink or paper text chosen per chapter colour by eye; not measured with a tool
- [x] 327 Alt text on every image
- [x] 328 Semantic landmarks (`header`, `main`, `section[aria-labelledby]`, `footer`)
- [x] 329 `aria-live` for toasts
- [x] 330 Canvas `aria-hidden`
- [x] 331 Fonts via `next/font` (no layout shift)
- [x] 332 Images via `next/image`
- [x] 333 Static generation for all project/poem pages
- [x] 334 Lint + type-check clean build

---

**Total: 334 elements.** 319 built `[x]`, 14 simplified `[~]`, 1 not built `[ ]`.

## Still to do

- Replace the two placeholder poems in `app/poems/posts/` with real ones.
- Set `NEXT_PUBLIC_SITE_URL` to the real domain (used by the sitemap, OG tags, RSS).
- 131: parallax inside the media frames.
