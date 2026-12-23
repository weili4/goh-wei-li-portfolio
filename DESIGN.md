# DESIGN.md — Goh Wei Li Portfolio (`weili4.github.io`)

## 1. Purpose, Positioning & File Layout

- **Owner:** Goh Wei Li (`weili4`), Yishun, Singapore (UTC+8 / SGT)
- **Positioning:** Strictly **Game Design and Programming**. No Art or Video project tabs, no art branding, and Adobe tools omitted or tucked quietly at the bottom of skills.
- **Live target:** `https://weili4.github.io/` (GitHub Pages, Public repo, `main` branch / `(root)`).
- **Root directory layout (`E:\Portfolio\`):**
  ```text
  E:\Portfolio\
  ├── DESIGN.md
  ├── index.html
  ├── style.css
  ├── projects.js
  ├── main.js
  ├── manifest.json
  ├── assets/
  │   ├── favicon.svg
  │   ├── og-card.png (or placeholder slot until ready)
  │   ├── GohWeiLi_Resume.pdf (local link/download target)
  │   ├── vendor/gsap.min.js (local GSAP library for 60fps offline-safe motion)
  │   └── media/ (drop-in folder for project screenshots, GIFs, GDDs)
  └── webdevA2/ (untouched archive if present in repo)
  ```
- **Privacy rule:** Never place student admission numbers anywhere in public repo files, filenames, URLs, comments, or HTML. Because the Dash & Dine repo slug contains admission numbers, omit that URL from public HTML and present the project details and contributions without the link.

---

## 2. Visual Identity & Show-Don't-Tell Rules

- **Direction:** High-contrast stylized menu energy inspired by Atlus RPG UIs (100% original geometry and copy; zero copyrighted assets, logos, or characters) paired with a *Flatland* geometric metaphor where more polygon sides represent larger project scope.
- **Show, don't tell:** Never display on-screen text explaining shape names, side counts, or Flatland. No `SHAPE: WOBBLY CIRCLE`, no `12 SIDES`, no decorative edge watermarks (`.edge-type`), and no meta-labels (`.shape-key`). The geometry speaks visually on its own.
- **Anti-slop dials:**
  - `ENERGY`: high (bold diagonal split planes, sharp active highlights, crisp game-UI micro-interactions)
  - `RHYTHM`: varied per page (open hero landing on Home, filterable list + detail modal on Work, structured timeline + skills on About, direct action layout on Contact)
  - `MOTION`: purposeful (smooth background-plane morphs, curved top-to-bottom ease-in-out shape travel on route switch, gentle idle drift, snappy control feedback; zero harsh screen wipes)

---

## 3. Color Palette & Verified Contrast

Every foreground/background pair is checked against WCAG 2.x AA (4.5:1 normal text, 3.0:1 large text & UI boundaries).

### Per-View Background Planes
| View | `--bg-a` (Primary Base) | `--bg-b` (Diagonal Plane) | `--accent` (Key Moment Only) |
| :--- | :--- | :--- | :--- |
| `#home` | `#12101a` (Deep Ink) | `#f4c418` (Signal Gold) | `#ff2d6f` (Magenta) |
| `#work` | `#0d0e14` (Charcoal) | `#e63946` (Crimson) | `#f4c418` (Signal Gold) |
| `#about` | `#0c2685` (Royal Cobalt) | `#08b2ff` (Electric Cyan) | `#f4c418` (Signal Gold) |
| `#contact` | `#170f2e` (Deep Indigo) | `#10b981` (Emerald) | `#f4c418` (Signal Gold) |

### Foreground Surfaces & Verified Ratios
- **Primary dark content panel (`rgba(17, 14, 23, 0.94)` over `#110e17`):**
  - Primary text `#f7f5ee` on `#110e17` — **17.52:1** (PASS)
  - Secondary text `#d5d8e2` on `#110e17` — **13.42:1** (PASS)
  - Gold accent text `#f4c418` on `#110e17` — **11.61:1** (PASS)
- **Case-study modal paper (`#f5f1e6`):**
  - Primary ink `#110e17` on `#f5f1e6` — **16.93:1** (PASS)
  - Secondary muted ink `#434652` on `#f5f1e6` — **8.32:1** (PASS)
  - Section subheadings `#b51745` on `#f5f1e6` — **5.86:1** (PASS)
- **Interactive controls:**
  - Active nav / white button: `#110e17` on `#ffffff` — **19.11:1** (PASS)
  - Gold CTA hover/fill: `#110e17` on `#f4c418` — **11.61:1** (PASS)
  - Magenta CTA fill: `#110e17` on `#ff2d6f` — **5.33:1** (PASS; never use white text on `#ff2d6f`, which fails normal text at 3.59:1)
  - Focus ring: `3px solid #ffffff` on dark surfaces and `3px solid #110e17` on light paper surfaces (both well above 3:1).

---

## 4. Typography (Google Fonts CDN)

- **Display & Navigation (`Anton`, sans-serif):** Condensed, high-impact uppercase display face for top nav items, hero headline, and view headings. Matches the sharp, graphic game-menu feel without needing custom font files.
- **Body & Case Studies (`Space Grotesk`, sans-serif):** Clean geometric sans-serif for paragraphs, timelines, and case-study breakdowns. Echoes the geometric motif while staying crisp at 15px–18px and 200% zoom.
- **Tags, Dates & Keyboard Hints (`Space Mono`, monospace):** Reserved strictly for short metadata (years, tech stack tags, status labels, `1`–`4` / `Esc` hints) — never used for large headings.
- **Fluid scale:** Use `clamp()` for display and section headings so type scales smoothly from 360px phones through tablets to 1440px+ desktops.

---

## 5. Layout, Navigation & Routing

### Asymmetrical Desktop Layout & Mobile Top Nav
- **Desktop (`> 800px`):**
  - Two-column asymmetrical grid: left column holds the `GOH WEI LI / GAME DESIGN & CODE` badge above a stacked, slightly tilted, borderless vertical game menu (`Home`, `Work`, `About`, `Contact`).
  - Right column holds the active page content occupying the middle-to-right area so it intersects the diagonal background seam directly, using a clean matte ink surface integrated with the background instead of a rigid white-bordered card box.
  - The Work project list maintains a stable desktop `min-height` so switching category filters never shrinks or snaps the window height.
- **Mobile (`<= 800px`):**
  - Collapses cleanly to a single column with a compact horizontal top navigation bar (4 equal targets, `>= 44x44px` touch areas, zero horizontal overflow).

### Hash Routing
- Views map to `#home`, `#work`, `#about`, and `#contact` (defaulting to `#home` when empty or unrecognized).
- Uses `window.location.hash` + `hashchange` listener so direct links, browser back/forward buttons, and page refreshes never 404 on GitHub Pages.
- Keyboard shortcuts `1`–`4` switch views (ignored when the modal is open or focus is inside an interactive input); `Esc` closes the case-study modal and returns focus to the triggering project row.

### Page Structure
1. **Home (`#home`):**
   - Focused, uncluttered landing: name & role (`Goh Wei Li — Game Design and Programming` without em dashes), bold display headline, short direct bio line (Year 2 NYP Game Dev student, shipped Meta Quest VR title during internship), and two primary actions (`View Work` and `GitHub`).
2. **Work (`#work`):**
   - Clean category filter bar (`All`, `Gameplay`, `VR`, `Shaders & C++`, `Level Design`) with `aria-pressed` state and real filtering (plus an honest empty state if a filter has no matches).
   - Scannable project rows (no nested box soup): each row displays an inline polygon emblem (visual scope cue, no side-count text), project title, concise one-line summary, and status tag (`Shipped`, `Public Repo`, `Playable`, or `Private Repo`).
   - **Included projects (9 total):**
     - *Public / linked (5):* **The Mysterious Case of the Stolen Artefact** (Meta Quest Store), **NYP Cloud Computing Game** (GitHub), **2D Game Project (DX1231)** (GitHub), **UE5 FPS Level 4 Design** (GitHub), **Dungeon Game** (itch.io).
     - *Public without repo link (1):* **Dash & Dine** (Android Kotlin / Compose / MVVM — repo link omitted to keep admission numbers out of public HTML).
     - *Private case studies without public links (3–4, labelled "Code available on request"):* **Multiplayer TCP Chat Server** (C++ / Winsock), **Toon Shaders & 3D FPS Systems** (Unity / URP / HLSL), **BoomTeam_WIU & HawkerHavoc** (C++/OpenGL & Lua/PICO-8, grouped or separate as concise case studies).
   - **Case-Study Modal:**
     - Warm paper surface (`#f5f1e6`), clear header + `Close (Esc)` button, keyboard focus trap, and click-outside-to-close.
     - Structured sections: **Overview / Goal**, **What I Built**, **What I Did Not Build & Assets Used**, **Tech Stack**, **External Link** (or "Code available on request"), and **Media Slots**.
     - **Swappable Media Slots:** Data-driven `media` array in `projects.js` supporting `image`, `gif`, `youtube` (privacy-friendly embed or click-to-load), and `gdd` link items. When a project's `media` array is empty, render a clean, honest reserved media area or omit empty clutter until you drop files into `assets/media/`.
3. **About (`#about`):**
   - Short plain-English intro focused on gameplay systems, game feel, and player interaction.
   - Education & experience timeline: NYP (2025–2028, 3.88 GPA, Director's List Sem 2 2025/26 & Sem 1 2026/27, plus all 6 Distinction modules listed cleanly), Vthere Studios internship (2023–2024, Agile, Plastic SCM, VR systems, rigged characters, baked lighting, Meta Quest 3 optimisation), ITE College Central (2022–2025, 3.9 GPA, fast-tracked 2.5 years, Top Student of the Course), Google IT Support Certificate (2023).
   - Skills grouped by **Engines & Graphics**, **Programming**, **Design & Workflow** (Adobe Photoshop / Premiere Pro tucked quietly at the bottom or omitted).
   - Direct local button/link to `assets/GohWeiLi_Resume.pdf` (view/download).
4. **Contact (`#contact`):**
   - Direct availability line (internships, collaborations, game jams) + location (`Yishun, Singapore · UTC+8`).
   - Primary email (`gohweili280@gmail.com`) with one-click **Copy Email** button + toast feedback (`role="status"`).
   - Phone number (`+65 8889 5562`) as a clickable `tel:` link + copy button.
   - Links to **GitHub** (`https://github.com/weili4`) and **LinkedIn** (`https://www.linkedin.com/in/wei-li-goh-598117271/`).

---

## 6. Detailed Custom SVG Shape System & Stacking Context

### Stacking Context Rule (Critical for `mix-blend-mode: difference`)
- `.bg-stage` (`position: fixed; inset: 0; z-index: 0;`) contains `.bg-plane`, `.bg-halftone`, `.bg-hatch`, and `.bg-shapes` directly as siblings in the **same stacking context**.
- Never apply `isolation: isolate`, `filter`, `backdrop-filter`, or `opacity < 1` on `.bg-shapes` or any wrapper between `.bg-plane` and the `.blend-diff` SVG shapes, so `mix-blend-mode: difference` always inverts cleanly across the diagonal split and overlapping shapes.
- Foreground `.shell` (`position: relative; z-index: 10;`) and `.modal-bg` (`z-index: 700;`) sit cleanly above `.bg-stage` on solid/high-opacity surfaces so text remains legible even while shapes glide behind them.

### Bold, Clean Per-Page SVG Silhouettes & Intentional Overlaps
Each page renders 2–3 bold, instantly recognizable silhouettes in pure `#ffffff` (`mix-blend-mode: difference`) with subtle, crisp halftone or diagonal-hatch accents — no cluttered double-stacked outlines. Shapes are placed so they intentionally cross the diagonal `.bg-plane` seam and overlap each other, creating crisp geometric color inversions:
- **Home:** Bold organic wobbly circle crossing the diagonal seam + overlapping secondary circle with subtle halftone crescent + lower seam accent circle.
- **Work:** Classic crisp 5-point star crossing the diagonal seam + overlapping clean 8-sided octagon with subtle diagonal hatch + small 4-point accent star (plus clean polygon emblems on each project row).
- **About:** Clean bold trapezium crossing the diagonal seam + overlapping secondary trapezium with subtle halftone accent + lower accent trapezium.
- **Contact:** Clean bold 4-petal clover crossing the diagonal seam + overlapping rotated 4-petal clover with subtle diagonal hatch + crisp accent ring.

---

## 7. GSAP Background-Driven Transitions & Game-Feel Micro-Interactions

### GSAP Motion Engine (`assets/vendor/gsap.min.js`)
- **Diagonal plane morph:** Switching views smoothly morphs `.bg-plane` `clip-path` and `--bg-a` / `--bg-b` colors (`0.65s cubic-bezier(0.45, 0, 0.55, 1)`) in sync with the GSAP shape timeline.
- **Curved top-to-bottom shape travel (`power3.inOut`):**
  - Outgoing shapes glide downward along a gentle curved arc (`y`, subtle `x`, `rotation`, `autoAlpha: 0`) with light stagger before cleanup.
  - Incoming shapes glide smoothly from above along a curved arc into their resting positions, then hand off seamlessly to 60fps `sine.inOut` yoyo floating and slow linear rotation on inner `<g>` groups.
  - Strictly GPU-composited transforms only (`x`, `y`, `rotation`, `scale`, `autoAlpha`, `clip-path`).
- **Smooth Work filter transitions:** Clicking category filters keeps the Work list height stable (`min-height` on desktop) while GSAP fades and slides the filtered rows cleanly into place.

### Game-Feel Micro-Interactions
- **Interactive affordances:** Every button, nav item, filter chip, project row, and link has `cursor: pointer`, a snappy hover response wrapped in `@media (hover: hover)`, a clear `:focus-visible` outline, and an immediate `:active` press snap (`transform: translateY(1px) scale(0.98)` — tactile on both mouse click and mobile tap).
- **Subtle background reaction:** Hovering a top nav item or primary project row applies a gentle, clamped CSS custom-property nudge (`--bg-shift`) to the diagonal plane / resting shapes so the UI feels alive like a responsive game menu without visual noise.
- **Reduced motion (`@media (prefers-reduced-motion: reduce)`):** Disables continuous idle drift, curved travel animations, and hover nudges; view changes swap cleanly and instantly.

---

## 8. Hosting, PWA & Metadata Rules (NYP Lecture 14 + GitHub Pages)

- **Metadata in `<head>`:**
  - `<meta charset="UTF-8">`
  - `<meta name="viewport" content="width=device-width, initial-scale=1.0">` (keeps pinch-zoom enabled for WCAG 1.4.4)
  - `<meta name="mobile-web-app-capable" content="yes">`
  - `<meta name="apple-mobile-web-app-capable" content="yes">`
  - `<meta name="theme-color" content="#12101a">`
  - Open Graph tags: `og:type`, `og:title`, `og:description`, `og:url` (`https://weili4.github.io/`), `og:image`.
  - `<link rel="icon" type="image/svg+xml" href="assets/favicon.svg">`
  - `<link rel="manifest" href="manifest.json">`
- **`manifest.json`:** `name`, `short_name`, `start_url: "index.html"`, `display: "standalone"`, `background_color: "#12101a"`, `theme_color: "#12101a"`, and `icons` pointing to local `assets/` icons.
- **Script loading:** `<script src="projects.js" defer></script>` and `<script src="main.js" defer></script>` (matching `webdevA2` style, non-render-blocking).

---

## 9. Anti-Slop Filter (`During` Mode) & Code Comment Rules

- **Plugin:** `miqdadbadjuber/anti-slop` installed **project-local only** at `.agents/plugins/anti-slop/` (ignored from Git deploys via `.gitignore`).
- **Active skills in `During` mode:** `antislop-ui`, `antislop-copywriting`, `antislop-human`, `antislop-layoutmobile`, `antislop-code`.
- **Banned patterns:**
  - Graph-paper grids, fake stat boxes, watermarks, rainbow SaaS cards, generic blue-purple gradients, excessive glassmorphism, nested card soup, emojis in buttons/headings, decorative status dots, eyebrow pill badges above `<h1>`, arrows (`→`/`↗`) stamped on every button, and filler corporate copy or em dashes.
- **Code comment standard (strict):**
  - Every comment in HTML, CSS, and JS must be **all lowercase**, **simple plain english**, **easy to understand**, and contain **zero special characters** (no `!@#$%^&*(){}_+=/|<>:;` etc.).
  - Keep comments concise (one short line per logical block explaining why, never decorative banners or line-by-line narration).
