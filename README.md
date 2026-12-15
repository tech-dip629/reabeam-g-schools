# Reabeam-G Schools Website

A responsive five-page website for Reabeam-G Schools, built to help families learn about the school, its people, learning environment, and contact details.

- **Motto:** Passion for Excellence
- **Tagline:** Raising Great Minds, Building Future Leaders

## Built with

- React and JavaScript
- Vite
- React Router
- CSS
- AOS (Animate On Scroll)

## Project structure

```text
public/
  IMAGES/
    EVENTS-AND-GALLERY/   Gallery and event photographs
    HOMEPAGE/             Homepage photographs and admission artwork
    STAFF/                Staff photographs
    CO-FOUNDER/           Founder and proprietress photographs
  favicon.png             School logo browser-tab icon
src/
  assets/                 Imported assets, including the school logo
  components/             Shared header, footer, and founder carousel
  data/                   Central school contact and identity information
  pages/                  Home, About, Staff, Gallery, and Contact pages with page styles
  styles/                 Global styles and theme variables
  App.jsx                 Shared layout and route definitions
  main.jsx                React entry point, router, AOS stylesheet, and global CSS
about/index.html          About route metadata and React app entry
staff/index.html          Staff route metadata and React app entry
gallery/index.html        Gallery route metadata and React app entry
contact/index.html        Contact route metadata and React app entry
```

## Set up and run

Install [Node.js](https://nodejs.org/) and npm, then open a terminal in this project folder.

```bash
npm install
npm run dev
```

Vite prints a local address to open in your browser.

## Useful commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Create an optimized production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Check the source code with ESLint. |

## Website pages

| Page | Route |
| --- | --- |
| Home | `/` |
| About | `/about` |
| Staff | `/staff` |
| Gallery | `/gallery` |
| Contact | `/contact` |

## Features and design notes

- Shared responsive header, footer, and floating WhatsApp contact button.
- Gallery category filters and a keyboard-accessible image lightbox.
- Contact links for WhatsApp, telephone, and email, plus an embedded Google Map and directions link.
- AOS entrance animations are initialized once in the React app, and the site respects reduced-motion preferences.
- Each route has a static HTML entry with its own title, meta description, Open Graph and Twitter metadata. React updates these tags during in-app navigation. Full page-content pre-rendering is a separate possible step.
- School structured data is included in each route's HTML. `public/sitemap.xml` lists the five routes, and `public/robots.txt` points crawlers to that sitemap.
- Page layouts adapt to desktop, tablet, and mobile screens and use the school's blue, red, gold, and white theme.
- School photographs are stored in descriptive folders under `public/IMAGES`; the pages reference those files directly.

## School information

School identity and contact details are centralized in `src/data/schoolData.js`. The seven Management & Teachers cards are ordered by the supplied hierarchy: Principal, Vice Principal, Head Teacher, Assistant Head Teacher, then the remaining staff. Three staff positions and the facility photo labels still need confirmation from the school.

## GitHub version control

The project is connected to [the Reabeam-G Schools GitHub repository](https://github.com/tech-dip629/reabeam-g-schools) on the `main` branch. To save and upload future changes from the project folder:

```bash
git add .
git commit -m "Describe the change"
git push
```

## Current status and next work

The five page layouts and their main sections are in place. Each route has its own static metadata, canonical URL, and school structured data. The sitemap and robots file are in place. Remaining work includes final visual and responsive checks, confirming three staff positions and facility labels, confirming the intended live domain before sitemap submission, deciding whether full page-content pre-rendering is needed, and preparing deployment. The school logo is set as the browser favicon. See `PROJECT_NOTES.md` for the detailed progress record.
