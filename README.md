# SecMAS — project site

Static GitHub Pages site for the **SecMAS** project (DTU Compute × ColleaiQ) and the associated student project catalogue.

No build step. Plain HTML + CSS + a small JS renderer.

---

## Editing the site

**Everything visible on the site is defined in one file:**

```
data/content.js
```

Open it in any editor. Change the strings, save, refresh the browser.

| Want to change… | Edit this field in `data/content.js` |
| --- | --- |
| Browser tab title / meta description | `meta` |
| Top navigation links                 | `nav.links` |
| Hero headline + tagline + buttons    | `hero` |
| The three “Problem / Approach / Validation” cards | `pillars` |
| The big SecMAS section (intro, body, deliverables, timeline) | `secmas` |
| Track A intro + the 3 cards          | `trackA` |
| Track B intro + the 3 cards          | `trackB` |
| Adversarial add-on box               | `adversarial` |
| Team members                         | `team.groups` |
| “Interested in joining?” steps       | `involve.steps` |
| Email / website / phone in contact   | `contact` |
| Footer line + funder names           | `footer` |

### Add a new student project

In `data/content.js`, append a new object to `trackA.projects` or `trackB.projects`:

```js
{
  id: "A4",
  icon: "◎",
  title: "Project title here",
  focus: "Comma-separated focus areas",
  group: "2–4 students",
  description: "One short paragraph.",
  objectives: [
    "First objective",
    "Second objective",
    "Third objective"
  ]
}
```

Save and refresh — the card grid renders automatically.

### Remove a project

Delete its object from the array. That's it.

### Re-skin (colour, fonts)

All colours and fonts are CSS variables at the top of `css/style.css` under `:root`.
Change `--accent`, `--bg-0`, `--f-serif`, etc. to retheme the whole site.

---

## File layout

```
SecMAS.github.io/
├── index.html         ← page structure (rarely needs editing)
├── css/style.css      ← styling + theme variables
├── js/main.js         ← renders content.js into the page
├── data/content.js    ← ★ EDIT THIS — all visible text + projects
├── assets/
│   ├── poster.png     ← ColleaiQ poster (hero background)
│   └── logo.png       ← favicon + nav logo
└── README.md
```

---

## Running locally

It is a static site — open `index.html` directly:

```bash
open index.html
```

Or run a tiny local server (recommended, so relative paths behave like on Pages):

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

---

## Deploying to GitHub Pages

The site is pure static (HTML + CSS + JS) and ships with `.nojekyll` so Pages serves files exactly as committed.

**Option A — project page** (URL like `https://<user>.github.io/secmas/`)

1. Create an empty repo on GitHub, e.g. `secmas`.
2. From inside this folder:

   ```bash
   git init
   git add .
   git commit -m "Initial SecMAS site"
   git branch -M main
   git remote add origin https://github.com/<user>/secmas.git
   git push -u origin main
   ```

3. In the repo, **Settings → Pages → Build and deployment**: set Source to `Deploy from a branch`, Branch `main`, folder `/ (root)`. Save.
4. After ~1 minute the site is live at `https://<user>.github.io/secmas/`.

**Option B — user/org page** (URL like `https://<user>.github.io/`)

Name the repo exactly `<user>.github.io` and push as above. Site is live at `https://<user>.github.io/`.

**Custom domain (optional).** Add a file called `CNAME` at the repo root containing the apex domain (e.g. `secmas.colleaiq.dk`), then point a DNS `CNAME` record for that subdomain to `<user>.github.io`. GitHub Pages auto-provisions HTTPS.

No build action, no Jekyll, no Node. Every visible string still lives in `data/content.js` — edit, commit, push, refresh.

---

## Credits

- Content based on the **SecMAS** DIREC / NFC project template and the **ColleaiQ Cybersecurity Project Catalogue** for DTU Cyberteknologi.
- Visual identity inspired by the ColleaiQ A0 poster (dark navy + cyan, neuro-symbolic).
- Structure inspired by [robust-nids.github.io](https://robust-nids.github.io/).
