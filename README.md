# Deepak Venkatram: Portfolio

Personal portfolio of **Deepak Venkatram**, DevOps / Platform Engineer.
A static site in plain HTML, CSS and JS, with no framework and no build step. It deploys to GitHub Pages or to any server as a Docker container.

- **Portfolio:** https://deepakvenkatram.github.io
- **LinkedIn:** https://www.linkedin.com/in/deepak-venkatram
- **GitHub:** https://github.com/deepakvenkatram

---

## Project layout

```
.
├── index.html               # the whole site (hero, impact, experience, open source, projects, stack, contact)
├── styles.css               # design tokens at the top (--bg, --lime, fonts…)
├── script.js                # scroll reveals, count-up numbers, cursor glow, copy-email
├── assets/                  # portrait (webp/jpg), social preview image, public resume PDF
├── Dockerfile               # nginx (non-root) serving the site on port 8080
├── nginx.conf               # caching rules, security headers, /healthz
├── docker-compose.yml
├── .github/workflows/pages.yml   # GitHub Pages deployment
├── resume/                  # resume source (HTML) + build script + full PDF with phone
├── github-profile/          # content for the GitHub profile README repo
├── profile-photo/           # original photo + B&W/colour edits + avatar crops
└── PROFILE_CONSISTENCY.md   # canonical title, bio, numbers and project blurbs
```

---
