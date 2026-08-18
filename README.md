# Praveen MP — Portfolio

A premium, dark-mode developer portfolio built with **React (Vite)**, **Tailwind CSS**, and **Framer Motion**.

## Stack

- React 18 + Vite
- Tailwind CSS (custom design tokens in `tailwind.config.js`)
- Framer Motion (page-load sequence, scroll reveals, hover micro-interactions)
- React Icons

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

The dev server runs at `http://localhost:5173`.

## Project structure

```
portfolio/
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── portfolioData.js     # All editable content lives here
    └── components/
        ├── Loader.jsx
        ├── ScrollProgress.jsx
        ├── CustomCursor.jsx
        ├── BackToTop.jsx
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── Timeline.jsx
        ├── Services.jsx
        ├── GithubStats.jsx
        ├── Testimonials.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

## Editing content

Almost everything text-based (name, intro, skills, projects, timeline, services,
testimonials, contact links) lives in **`src/data/portfolioData.js`**. Update that
file rather than digging through components.

To point the GitHub stats section at your own account, change `github` in
`portfolioData.js` — the contribution graph and stats cards resolve the username
automatically from that URL.

To wire the contact form up to a real backend or service (e.g. Formspree,
EmailJS, or your own Django REST endpoint), replace the `handleSubmit` logic in
`src/components/Contact.jsx` with your API call.

## Design notes

- Color tokens, fonts, gradients, and shadows are defined once in
  `tailwind.config.js` and `src/index.css` — change them there to re-theme the
  whole site.
- The custom cursor only activates on devices with a fine pointer (desktop);
  it's automatically disabled on touch devices.
- `prefers-reduced-motion` is respected globally.
- Below-the-fold sections (Timeline, Services, GitHub Stats, Testimonials,
  Contact, Footer) are lazy-loaded for faster initial paint.

## Deployment

This is a static Vite build, so it deploys as-is to **Vercel**, **Netlify**, or
**Render**:

- **Vercel / Netlify**: import the repo, build command `npm run build`, output
  directory `dist`.
- **Render**: create a Static Site, build command `npm run build`, publish
  directory `dist`.
