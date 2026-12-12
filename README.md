# Shrouq Ahmed — AI & Data Analytics Engineer · Portfolio

Personal portfolio for **Shrouq Ahmed**, AI & Analytics Engineer and fourth-year
Information Systems student at Modern Academy Maadi (Class of 2027). Built as a
data-dashboard-style site: hero KPI panel, college, six certificates with a
full-screen viewer, an interactive Power BI-style projects dashboard (tool
slicers, per-project KPIs/charts, GitHub links), experience timeline, skills,
and contact links. The prominent "Download CV" button lives in the hero
(home) section. Dark theme by default, with a light
theme toggle.

**Live site:** https://shrouq-ahmed-portfolio.vercel.app

## Project structure

```
.
├── index.html                  # Page markup only (all sections)
├── css/
│   └── style.css               # All styles, organised by section
├── js/
│   └── main.js                 # All behaviour + content data
├── assets/
│   ├── images/
│   │   ├── cert-gdg.jpg        # Certificate images
│   │   ├── cert-orange.jpg
│   │   ├── cert-ibm.jpg
│   │   ├── cert-365.jpg
│   │   ├── cert-vibe.jpg
│   │   ├── cert-itida-gigs.jpg
│   │   ├── logo-mark.png       # SA monogram (light theme)
│   │   ├── logo-mark-light.png # SA monogram (dark theme)
│   │   ├── logo-full.png       # Full logo with name (light theme)
│   │   ├── logo-full-light.png # Full logo with name (dark theme)
│   │   └── university.webp     # Modern Academy emblem
│   └── cv/
│       ├── Shrouq_Ahmed_CV.pdf # Downloadable CV (linked from the site)
│       └── Shrouq_Ahmed_CV.docx# Editable CV source
└── README.md
```

Plain HTML/CSS/JavaScript — no framework, no build step, no dependencies
(only Google Fonts loaded from CDN).

## Run locally

Open `index.html` in a browser, or serve the folder with any static server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## How to edit

- **Content (certificates, projects, experience):** edit the data arrays at
  the top of `js/main.js` — `CERTS`, `PROJECTS`, `SLICERS`, `EXPERIENCE`.
  Each entry is a plain object; add or change one and the page re-renders it.
  Project GitHub links live in each project's `github` field.
- **Colours / themes:** both themes are built from one burgundy-rose palette
  — `#713B4B` deep burgundy, `#A36072` mauve rose, `#E0A7B0` soft pink and
  `#FEEAE3` warm cream. Every colour is a CSS variable in `css/style.css`
  under `html[data-theme="dark"]` (default; deep-wine background with clearly
  lighter card and inner-panel layers) and `html[data-theme="light"]` (cream
  background, white cards, burgundy headings). Essential elements keep their
  own recognisable colours in both modes: SQL syntax highlighting, the green
  live/status indicators, distinct chart series, the purple SA logo and the
  near-black GitHub buttons. Change a variable and the whole site follows.
- **Layout / sections:** markup is in `index.html`, styles are grouped by
  section in `css/style.css` with comment banners (nav, hero, college,
  certificates, projects dashboard, experience, skills, contact, footer,
  lightbox; responsive rules sit at the end of each section).
- **Images:** drop replacements into `assets/images/` keeping the same file
  names, or update the paths in `index.html` / the `CERTS` array in
  `js/main.js`.
- **CV:** replace `assets/cv/Shrouq_Ahmed_CV.pdf` (keep the name) and the
  prominent "Download CV" button in the hero (home) keeps working. There is
  no separate CV section or nav link — the hero button is the only CV entry
  point.

## Deployment

Hosted on Vercel and linked to this repository: **every push to `main`
deploys automatically** to https://shrouq-ahmed-portfolio.vercel.app — no
build command or output settings needed (static site, root directory).
