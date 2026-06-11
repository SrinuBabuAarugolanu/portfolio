# A. Srinu Babu — Personal Portfolio

A modern, premium, fully responsive personal portfolio built with **vanilla HTML, CSS and JavaScript only** — no React, no Tailwind, no Bootstrap, no build step.

## Live structure

```
portfolio/
├── index.html        # All page sections (nav, hero, about, academics, ...)
├── style.css         # Design system, glassmorphism, responsive layout
├── script.js         # Theme toggle, typing, reveal, counters, filters, modal, form
├── README.md
└── assets/
    ├── resume/       # Place your resume PDF here (default: Resume_Srinu_Babu.pdf)
    ├── certificates/ # Add cert images here, then reference in index.html
    ├── icons/
    └── images/
```

## How to run

Just open `index.html` in a browser, or serve the folder with any static server:

```bash
# from the portfolio/ directory
python3 -m http.server 8080
# then visit http://localhost:8080
```

## How to update your content

### 1. Resume
Replace `assets/resume/Resume_Srinu_Babu.pdf` with your latest PDF (keep the same filename), or update the two `href` links in the Resume and Hero sections of `index.html`.

### 2. Academic scores
In `index.html`, find the `<!-- ============== ACADEMICS ============== -->` section.

- **CGPA / Percentage cards** — edit the `data-count` attribute and the visible text:
  ```html
  <span class="metric-value" data-count="8.54">0</span>
  ```
- **Semester chart** — each `<div class="bar">` has `--h:` (height %) and a `<b>` label. Update both:
  ```html
  <div class="bar" data-sgpa="8.9" style="--h:89%"><span>S7</span><b>8.9</b></div>
  ```
- **Subject performance** — edit the `<li>` items: change label, `--p:` percent and the visible number.

### 3. Skills
In the **Skills** section, each `.skill` card uses `--p:` for the progress bar and a visible percent:
```html
<div class="glass skill" data-cat="lang"><span>Python</span><div class="track"><span style="--p:90%"></span></div><b>90%</b></div>
```
`data-cat` controls filtering — valid values: `lang`, `data`, `ml`, `tools`, `soft`.

### 4. Projects
Duplicate or edit an `<article class="glass project">` block in the **Projects** section. Update title, summary, badges and the two action links (GitHub + Live Demo).

### 5. Certifications
Each `<article class="glass cert">` is a card. Update:
- `data-cat` — for filtering: `data | prog | bi | web`
- `data-title` — used by search
- `.cert-thumb` text (or replace with `<img src="assets/certificates/your.jpg" />`)
- `<h4>` title and `<span>` issuer/date

To preview an image inside the modal, replace the `<div class="cert-thumb">` text with an `<img>` and adjust `script.js` (the modal currently copies the thumb text).

### 6. Hero / typing roles
Open `script.js` and edit the `phrases` array at the top.

### 7. Theme colors
All design tokens live in `style.css` under `:root` (dark) and `[data-theme="light"]`. Tweak `--primary`, `--primary-2`, `--accent` or `--grad` to rebrand.

## Features

- Dark theme by default with one-click light/dark toggle (saved in `localStorage`)
- Sticky glass navigation with active-section highlighting and mobile hamburger menu
- Hero with dynamic typing animation and animated stat counters
- Academic Performance dashboard with semester chart, CGPA & subject bars
- Skills grid with category filtering and animated progress bars
- Project cards with expandable details and tech badges
- Certifications gallery with **search** + category filters + modal preview
- Achievements, Resume preview, Why-Hire-Me and Contact sections
- Contact form with full client-side validation and toast notification
- Back-to-top button, smooth scroll, scroll-reveal animations
- Fully responsive (mobile, tablet, laptop, desktop) and accessible
- Respects `prefers-reduced-motion`

## Credits

Designed & built by A. Srinu Babu — 2026.
"# portfolio" 
