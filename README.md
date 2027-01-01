# Sangram Ganguly — Personal Portfolio Website

A multi-page personal portfolio inspired by a hand-painted mountain travel journal and built around the supplied animated portrait GIF (`assets/images/sangram-portrait.gif`).

## Technology Stack
- **HTML5** (semantic markup, accessible navigation, SEO/Open Graph meta tags)
- **CSS3** (custom properties sampled directly from the portrait palette, responsive mobile-first layout, lightweight ambient animations respecting `prefers-reduced-motion`)
- **Vanilla JavaScript** (mobile navigation drawer, smooth page transitions, subtle mountain parallax, `mailto:` prefilled contact form)
- **SVG** (layered mountain scenery, drifting clouds, swaying leaves, project thumbnails, certificate plates)

## Directory Structure
```text
portfolio/
├── index.html
├── projects.html
├── experience.html
├── certificates.html
├── contact.html
├── projects/
│   ├── sentinelx.html
│   ├── password-generator.html
│   ├── password-strength-checker.html
│   └── system-usage-dashboard.html
├── certificates/
│   ├── cisco-endpoint-security.html
│   ├── cybersecurity-foundations.html
│   ├── mongodb-atlas-networking.html
│   ├── microsoft-defender-xdr.html
│   └── wcc-launchpad-30.html
├── assets/
│   ├── images/
│   │   ├── sangram-portrait.gif
│   │   ├── proj-*.svg
│   │   └── cert-*.svg
│   ├── animations/
│   │   └── landscape.css
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── main.js
└── README.md
```

## Running Locally
Serve the `portfolio/` directory with any static HTTP server, for example:
```bash
cd portfolio
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

## Customizing Certificate Images & Project Notes
- To display official certificate images instead of the illustrated placeholder plates, replace the corresponding `assets/images/cert-*.svg` reference on `certificates.html` and the matching file inside `certificates/`.
- Update the `issue_date` field inside any `certificates/*.html` file once you wish to display exact issue dates.
