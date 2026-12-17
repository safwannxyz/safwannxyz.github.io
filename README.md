# Safwan - Personal Portfolio Dashboard

A static portfolio website for Shaik Shah Ali Safwan, an MSc Artificial Intelligence student at Heriot-Watt University Dubai. Built as a clean, dependency-light site to showcase machine learning projects, research results, and contact information.

**Live URL:** https://safwannxyz.github.io

## Folder Structure

```
personal-dashboard/
  ├── index.html
  ├── assets/
  │   ├── css/
  │   │   └── styles.css
  │   ├── js/
  │   │   ├── app.js
  │   │   └── charts.js
  │   └── Safwan_Resume.pdf
  ├── data/
  │   └── data.js
  ├── .nojekyll
  ├── robots.txt
  ├── sitemap.xml
  ├── LICENSE
  └── README.md
```

## Preview Locally

Open `index.html` directly in a browser, or run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`

## Update Content

1. Edit `data/data.js` with your updated content
2. Commit and push to GitHub: `git add . && git commit -m "update content" && git push`
3. GitHub Pages redeployments occur in approximately 1 minute

## Add CV

Ensure `assets/Safwan_Resume.pdf` exists in the project folder. The "Download CV" button uses the `download` attribute to trigger a browser download.

## Technology Stack

- Plain HTML5, CSS3, vanilla JavaScript (ES2020)
- Chart.js 4.4.7 via CDN for visualizations
- No build step, no npm, no bundlers
- MIT License
