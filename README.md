# Ian Pierce Pactol — E-Portfolio

E-Portfolio for **BPE 117 – Coordinated School Health Program** (MSU-IIT, College of Education, Department of Physical Education).
Plain HTML, CSS and JavaScript, no build step. Deployed free on [Vercel](https://vercel.com).

## Pages

| Page | Sections |
|---|---|
| `index.html` (Home) | Hero, Course Description, MSU-IIT Mission & Vision, CV, CLO/PLO, Clinical Duty |
| `documentation.html` | Clinical Duty Series, Clinical Duty Site, Day 1–4 photos, Documentation (DTR) |
| `report.html` | Concept Report, Narrative Explanation, Implication Writing, SDG Proposal, Barangay Health Center, Community-wide Health Campaign (PED-Sharing Topic Report), First Aid & BLS, Acknowledgement |

## Files

- `assets/css/style.css`: all styles (colors and fonts at the top)
- `assets/js/main.js`: header, full-screen menu, smooth scrolling, scroll animations, image viewer, page transitions
- `assets/img/`: photos (`clinic/`), rendered document pages (`docs/`), portrait and logo
- `assets/pdf/`: downloadable PDFs
- `ASSET-MAP.md`: which file goes in which section, and what is still missing
- `DESIGN.md`: visual direction

Animation libraries ([GSAP](https://gsap.com), [Lenis](https://lenis.darkroom.engineering)) and fonts (Anton, Inter) load from CDNs. Without them the content still shows, just without motion.

## Preview locally

```bash
python3 -m http.server 8123
```

Then open http://localhost:8123.

## Deploy to Vercel (free)

1. Sign in at [vercel.com](https://vercel.com) with your GitHub account.
2. Click **Add New → Project**, pick this repository and click **Import**.
3. Leave the framework preset as **Other** and click **Deploy**.

Every push to `main` redeploys automatically.
