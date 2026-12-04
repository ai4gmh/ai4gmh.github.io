# Mental Health Project — Website

A lightweight, dependency-free, multipage static website for the project:
Home, People, and Publications each on their own page.

## Why it's easy to maintain

There is **no build step and no framework**. To update content you edit one
of two JSON files — you never touch HTML:

- `data/people.json` — add/remove/edit PI, Co-PIs, Manager, Team Members.
  Members are grouped by `role`; add a new group object to create a new
  section (e.g. "Alumni") automatically.
- `data/publications.json` — add/remove/edit publications. The Publications
  page automatically builds year filter buttons from whatever years appear
  in this file, and the homepage stats/previews update automatically too.
- `data/news.json` — add/remove/edit news items. Newest `date` shows first,
  automatically, on both the homepage's scrollable news strip and the full
  News page.
- `data/blog.json` — add/remove/edit blog posts. Each post shows an
  `excerpt` by default; clicking "Read more" expands the full `content`
  in place (no separate page per post to maintain).
- `data/gallery.json` — add/remove/edit the photo cards in the homepage
  hero slider. Leave `image` blank to get an automatic color-gradient
  placeholder card instead of a photo.

Each entry's fields are documented by example in the files themselves.
Leave any optional field (`email`, `website`, `photo`, `pdf`, `doi`) as an
empty string `""` if you don't have it yet.

## File structure

```
mental-health-project/
├── index.html          # Home page (hero, slider, stats, news strip, previews)
├── people.html          # Full team, grouped by role
├── publications.html    # Full publication list with year filters
├── news.html             # Full news list
├── blog.html             # Full blog list (expand-in-place posts)
├── css/style.css        # All styling (single stylesheet)
├── js/
│   ├── common.js         # Shared nav + footer behavior
│   ├── home.js            # Populates homepage stats/previews/news strip
│   ├── people.js          # Renders people.html from people.json
│   ├── publications.js    # Renders publications.html + filters
│   ├── news.js             # Renders news.html
│   ├── blog.js             # Renders blog.html
│   └── gallery-slider.js  # Powers the hero photo card slider
├── data/
│   ├── people.json
│   ├── publications.json
│   ├── news.json
│   ├── blog.json
│   └── gallery.json
└── README.md
```

## Running it locally

Because the pages load the JSON files with `fetch()`, opening `index.html`
directly from disk (`file://`) will not work in most browsers (CORS
restrictions on local files). Instead, serve the folder over HTTP:

```bash
cd mental-health-project
python3 -m http.server 8000
# then open http://localhost:8000
```

or, with Node installed:

```bash
npx serve .
```

## Deploying

This is a static site, so any static host works. Two easy free options:

**GitHub Pages**
1. Push this folder to a GitHub repository.
2. Go to Settings → Pages → set the source to your main branch, root folder.
3. Your site will be live at `https://<username>.github.io/<repo>/`.

**Netlify / Vercel**
1. Drag-and-drop the folder into Netlify's "Deploy manually" screen, or
   connect the GitHub repo.
2. No build command is needed — it's a static site.

## Adding real photos

Put image files in `assets/` (e.g. `assets/jane-doe.jpg`) and set the
`photo` field for that person in `data/people.json` to `"assets/jane-doe.jpg"`.
If `photo` is left blank, the site automatically shows a colored circle
with the person's initials instead.

## Customizing the look

All colors, fonts, and spacing are defined as CSS variables at the top of
`css/style.css` (the `:root` block) — change a value there to re-theme the
whole site at once.

## Image credits

Hero slider and publication banner photos are hot-linked from Wikimedia
Commons under open licences; each photo shows its credit on the page.

- *Community health worker in the Korail slum, Dhaka, Bangladesh* — DFID, CC BY-SA 2.0
- *A community health worker conducting a survey in the Korail slum, Bangladesh* — DFID, CC BY 2.0
- *Bangladesh Village Landscape* — Nasir Khan Saikat, CC BY-SA 2.0
- *Winter morning of Bangladeshi village* — Yousufali706, CC BY-SA 4.0

To self-host instead, download each image into `assets/` and change the
`image` field in `data/gallery.json` / `data/publications.json`.
