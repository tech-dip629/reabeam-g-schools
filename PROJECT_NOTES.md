
# REABEAM-G SCHOOLS WEBSITE
## Project Documentation and Development Progress

---

## 1. Project Overview

We are building a professional, responsive website for Reabeam-G Schools.

The website will help parents and visitors learn about the school, its programmes, teachers, facilities and contact information.

**Project Details**
- School Name: Reabeam-G Schools
- Domain: reabeamgschools.com
- Motto: Passion for Excellence
- Tagline: Raising Great Minds, Building Future Leaders
- Deadline: One month

---

## 2. Technologies We Are Using

| Technology | Purpose |
|---|---|
| React | Building the website |
| Vite | Running and developing the project |
| JavaScript | Website functionality |
| CSS3 | Website styling and responsiveness |
| React Router | Moving between pages |
| AOS | Adding scroll animations |
| Git and GitHub | Managing project versions |
| Vercel or Netlify | Hosting the website |

Route-specific HTML entry files provide page-specific metadata at the requested route. Full page-content pre-rendering remains a separate optional step.

---

## 3. Website Pages

The website will have only five pages:

1. Home — `/`
2. About — `/about`
3. Staff — `/staff`
4. Gallery — `/gallery`
5. Contact — `/contact`

No extra pages will be added without approval.

---

## 4. Design Requirements

- Follow the supplied PDF designs closely.
- Use the school's blue, red, gold and white colours.
- Make the website responsive on desktop, tablet and mobile.
- Use the official school logo and photographs when available.
- Maintain consistent fonts, spacing and layouts.
- Keep the design professional and welcoming.
- Avoid unnecessary animations and visual clutter.

Major design changes must be approved first.

---

## 5. Important Website Features

- Responsive navigation menu.
- Floating WhatsApp contact button on every page.
- Telephone contact links.
- School photograph gallery.
- Gallery lightbox.
- Gallery filters if photographs are grouped into categories.
- Google Maps on the Contact page.
- Direct contact links for visitors.

### School Contact Information

- WhatsApp: 0806 035 5540
- WhatsApp URL: https://wa.me/2348060355540
- Telephone: 0803 386 1216
- Email: reabeamgschools@gmail.com
- Address: 4 & 12 Road 1, Awotan GRA, Apete, Ibadan, Oyo State, Nigeria.

---

## 6. Google SEO Requirements

SEO means Search Engine Optimization. It helps Google understand the website and makes it easier for people to discover the school through relevant searches.

Implemented:

- Unique page titles and meta descriptions for all five routes, present in route-specific HTML files and updated during client-side navigation.
- Open Graph and Twitter title/description metadata for each route.
- Canonical URLs and Open Graph URLs for the five routes, using the domain recorded in this document.
- School structured data (`School` JSON-LD) with the supplied name, address, telephone, WhatsApp and email.
- `public/sitemap.xml` lists all five routes, and `public/robots.txt` allows crawling and points to the sitemap.
- School logo favicon linked from `index.html`.

Still planned:

- Final audit of heading structure and image alt text.
- Full page-content pre-rendering (the current route HTML files contain metadata and the React app shell).
- Confirm the intended live domain before submitting the sitemap or deploying.
- Google Search Console setup.
- Google Business Profile guidance and setup.

SEO does not guarantee first-page ranking, but these steps help establish a good foundation.

---

## 7. Animation Requirements

AOS (Animate On Scroll) is integrated in the React app lifecycle and initialized once.
Homepage animations use a 700 ms duration, ease-out-cubic easing, an 80 px offset and once-only playback.

Current uses:

- Selected school facts, founder content, school level cards, mission content, gallery photos and the homepage call-to-action.
- Fade-up for content and staggered cards and gallery items; fade-right and fade-left for two-column content.
- The hero remains unanimated so it appears immediately.

Animations remain subtle, run once, and are disabled for reduced-motion preferences. A CSS fallback keeps animated content visible if AOS fails to initialize.

---

## 8. Project Rules

1. Follow the supplied PDF designs.
2. Do not invent extra sections or pages.
3. Do not change approved designs without asking.
4. Build one section or component at a time.
5. Explain code before implementation.
6. Give instructions step by step.
7. Ask for existing code whenever something is unclear.
8. Test each completed section.
9. Check desktop, tablet and mobile layouts.
10. Keep the project organised.
11. Update this document after every milestone.
12. Maintain a separate README.md file.

The goal is to build a professional website while understanding the code, not simply copying and pasting instructions.

---

## 9. Project Assets and Information

### Available

- School logo: `src/assets/school-logo.jpeg`.
- School identity, contact information and theme colours: `src/data/schoolData.js` and `src/styles/variables.css`.
- School building and student photographs: `public/IMAGES/HOMEPAGE` and `public/IMAGES/STUDENTS-AND-LEARNING`.
- Founder and proprietress photographs: `public/IMAGES/CO-FOUNDER`.
- Staff photographs: `public/IMAGES/STAFF`.
- Gallery and event photographs: `public/IMAGES/EVENTS-AND-GALLERY`.

### Still Needed or To Be Confirmed

- Positions for Joel Oluwagbemileke Babalola, Popoola Elizabeth and Oluwaferanmi Adeyemo.
- Confirmation of facility photo labels.
- School opening hours, if they should be published.
- Any additional official photos the school wants to include.

---

## 10. Current Project Progress

### Completed

- Node.js and npm installed and verified.
- React + Vite project created.
- ESLint selected.
- VS Code workspace opened.
- Project folders created and organised.
- Global CSS established.
- School theme colours established.
- School contact information added to schoolData.js.
- React Router installed and configured.
- Local Git repository initialized and connected to GitHub; the first project commit was pushed to the `main` branch.
- All five routes created and tested.
- Responsive website header completed.
- School logo added to the header.
- Desktop and mobile navigation implemented.
- Homepage hero section completed.
- Homepage school facts section completed.
- School facts alignment adjusted.
- Full-width facts divider added.
- Floating WhatsApp button created.
- WhatsApp button responsive positioning completed.
- Founder introduction section created.
- Founder section desktop, tablet and mobile layouts adjusted.
- Founder read-more link styled.
- School level cards section created and made responsive.
- Mission section created and made responsive.
- Homepage gallery preview created with desktop, tablet and mobile layouts.
- Gallery preview responsive CSS added for desktop, tablet and mobile layouts.
- Homepage contact call-to-action created with responsive WhatsApp and telephone links.
- Responsive shared footer created with the school logo, quick links, contact links and copyright line.
- AOS integrated once through the React app lifecycle, with homepage animations and reduced-motion support.
- ESLint and production build pass after AOS integration.
- About page hero section created with the supplied pale-blue background and responsive school-blue heading.
- About page story section added with the school history, a school-building photo, and 2016/2020 milestone cards.
- About page Vision and Mission cards added on the pale-blue background with responsive stacking.
- About page founder welcome section added with a responsive founder photo carousel, welcome message and signatures.
- About page Levels Offered section added with five responsive school-level cards.
- About page Facilities section added with four responsive school photos, the supplied heading and description, and labels awaiting confirmation from the school.
- Calm AOS animations added to About page content and staggered card grids, using the existing one-time initialization and reduced-motion support.
- Fixed WhatsApp button added to the About page using the homepage button styling.
- Staff page opening section added with the pale-blue background, reference heading breaks, responsive text sizing, and a fixed WhatsApp button.
- Staff page Leadership section added with founder and proprietress photo cards, responsive layouts, and AOS entrance animations.
- Staff page Management & Teachers section has seven responsive photo cards, ordered by the supplied hierarchy. Names and four positions are added; three positions are still to be confirmed.
- Staff names were added and arranged as Principal, Vice Principal, Head Teacher, Assistant Head Teacher, followed by the three staff members whose positions are not yet confirmed.
- Gallery page opening section added with the pale-blue background, school-colored heading, responsive supporting text, and fixed WhatsApp button.
- Gallery photo section added with the reference mosaic layout, working category filters, school photographs and captions, and a keyboard-accessible lightbox with left/right navigation.
- Contact page opening section added with the supplied pale-blue background, moderate responsive heading and paragraph, and fixed WhatsApp button.
- Contact details section added with working WhatsApp, telephone and email links, an embedded Google Map for the school address, and a directions link to Google Maps.
- AOS fade animations added across content sections on all five pages, with staggered gallery images and the shared reduced-motion support; page hero sections remain static.
- Route-specific HTML entry files added for all five pages, each with its own title, description and Open Graph/Twitter metadata. React Router continues to update metadata during client-side navigation.

### Currently Working On

All five page section layouts are implemented, and school photos are in use across the homepage, About, Staff and Gallery pages. Route-specific metadata is now present in the corresponding HTML entry files and updated during client-side navigation. Continue the remaining SEO setup, then finish site-wide visual and responsive checks.

### Not Yet Completed

- Positions for the three staff members whose titles have not yet been provided.
- Confirmation of facility labels.
- Manual check of the Contact WhatsApp, phone, email and Google Maps links on a device/browser.
- Visual check of AOS scroll behavior at desktop, tablet and mobile sizes, including reduced-motion preference.
- Full page-content pre-rendering (optional follow-up for having page text in the initial HTML).
- Confirm the intended live domain before submitting the sitemap or deploying.
- Final visual and responsive checks.
- Website deployment.

---

## 11. Homepage Development Plan

We will complete the homepage in this order:

1. Hero section — Completed.
2. School facts — Completed.
3. Founder introduction — Completed.
4. School level cards — Completed.
5. Mission section — Completed.
6. Gallery preview — Completed.
7. Call-to-action section — Completed.
8. Footer — Completed.

Each section must be checked on desktop, tablet and mobile before moving forward.

---

## 12. Development Schedule

### Day 1 — Project Foundation

**Completed**
- Created the React + Vite project.
- Installed and verified Node.js and npm.
- Created the main project folders.
- Created variables.css.
- Created global.css.
- Connected global styling in main.jsx.
- Created schoolData.js.
- Added school contact information.

### Day 2 — React Router

**Completed**
- Installed react-router-dom.
- Created the five page components.
- Configured all five routes in App.jsx.
- Connected BrowserRouter in main.jsx.
- Tested all five page URLs.

### Day 3 — Header and Homepage Development

**Completed**
- Created the responsive header.
- Added the school logo.
- Built desktop and mobile navigation.
- Built the homepage hero.
- Added WhatsApp and About buttons.
- Built the school facts section.
- Added the full-width divider.
- Created the floating WhatsApp button.
- Built the founder introduction section.
- Adjusted desktop, tablet and mobile layouts.

### Next Development Task

Continue SEO setup by adding structured data, sitemap.xml and robots.txt.

---

## 13. Next Steps

1. Homepage and About page are complete.
2. Staff page sections are complete.
3. Gallery page sections are complete.
4. Contact page sections are complete.
5. Visually check AOS at desktop, tablet and mobile sizes, including reduced-motion preference.
6. Check all contact links and map behavior in a browser or on a device.
7. Add structured data, sitemap.xml and robots.txt.
8. Decide whether full page-content pre-rendering is needed after the route metadata files are verified.
9. Test all pages and screen sizes.
10. Set up Google Search Console and Google Business Profile with the school owner.
11. Deploy the website.
12. Complete the project handover.

---

## 14. Project Ownership and Handover

The school must own or have shared access to:

- The domain.
- The hosting account.
- The GitHub source-code repository.
- Website credentials and relevant services.

At the end of the project, provide:

- Complete website source code.
- GitHub repository access.
- Hosting access.
- Domain access.
- Setup and maintenance instructions.
- A short handover guide or video.

---

## 15. Current Development Status

**Project:** Reabeam-G Schools Website

**Current Stage:** All five page section layouts and photo placements are implemented; final visual, responsive and link checks remain.

**Last Completed Section:** Added the seven Management & Teachers names and arranged the cards in hierarchy order.

**Next Task:** Confirm the intended live domain, then complete remaining SEO and launch checks; decide whether full page-content pre-rendering is needed.

**Main Priority:** Complete the five-page responsive website according to the supplied PDF designs, then finish SEO, testing and deployment.
