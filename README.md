# Praveen MP — Developer Portfolio

Personal portfolio website for **Praveen MP**, a Python Full Stack Developer from Kerala, India, building web applications with Python, Django, Django REST Framework, React, and PostgreSQL.

**Live Site:** [https://praveenmp.vercel.app/](https://praveenmp.vercel.app/)  
**Repository:** [https://github.com/praveenAppuss/portfolio](https://github.com/praveenAppuss/portfolio)

---

## Technology Stack

- **Frontend:** React 18, Vite 5, JavaScript (ES Modules)
- **Styling & Animation:** Tailwind CSS 3, Framer Motion, React Icons
- **Contact Delivery:** EmailJS (`@emailjs/browser`)
- **Tooling:** PostCSS, Autoprefixer

---

## Main Sections

1. **Loading Screen (`Loader.jsx`):** Developer-themed typing animation (`const dev = "Praveen MP"`) with circular profile photograph (`/public/images/profile.jpg`), progress bar, `onError` fallback, and `prefers-reduced-motion` support.
2. **Sticky Navigation (`Navbar.jsx`):** Smooth-scrolling links (`Home`, `About`, `Skills`, `Projects`, `Education`, `Contact`), active section highlighting via `IntersectionObserver`, keyboard-accessible mobile drawer, and conditional Resume download button.
3. **Hero (`Hero.jsx`):** Professional introduction, role summary, availability status badge, CTA buttons (`View My Projects`, `Contact Me`, `Download Resume`), social links (`GitHub`, `LinkedIn`), and a `developer.py` code card.
4. **About (`About.jsx`):** Development background covering Diploma in Computer Engineering, Brototype Python Full Stack training, backend/frontend focus, and highlight cards.
5. **Technical Skills (`Skills.jsx`):** Categorized skills across `Frontend`, `Backend`, `Database`, and `Tools`.
6. **Projects (`Projects.jsx`):** Featured full-stack platform (**CycleKart**) and web/practice project cards (**REFLEX**, **User Management System**, **OLX Clone**, **Netflix Clone**).
7. **Education & Development Journey (`Timeline.jsx`):** Verified academic credentials and a 9-step chronological learning and project timeline.
8. **Services (`Services.jsx`):** Full-stack, backend, REST API, frontend, authentication, bug-fixing, and maintenance offerings.
9. **GitHub Activity (`GithubStats.jsx`):** Live contribution graph and profile statistics with graceful API fallbacks.
10. **Contact (`Contact.jsx`):** Client-side validated contact form backed by EmailJS with duplicate-submit protection, retry action, sanitized error messages, and direct `mailto:` fallback.

---

## Featured Projects

- **CycleKart — Full Stack E-commerce Platform** ([GitHub](https://github.com/praveenAppuss/cyclekart))  
  Django and PostgreSQL e-commerce platform featuring user authentication, OTP signup, product and category management, cart and checkout, Razorpay integration, coupons and offers, order management, inventory management, and an admin dashboard.
- **REFLEX – Reaction Time Challenge** ([Live Demo](https://reflex-game.mppraveen7312.workers.dev/) · [GitHub](https://github.com/praveenAppuss/reflex-game))  
  Browser-based five-round reaction-time game built with React and Vite featuring false-start detection, millisecond timing, persistent `localStorage` statistics, keyboard/touch controls, sound effects, and X sharing.
- **User Management System** ([GitHub](https://github.com/praveenAppuss/ReactRedux-WebApplication))  
  Full-stack authentication and user administration app built with Django REST Framework, React, Redux Toolkit, JWT tokens, and PostgreSQL.
- **OLX Clone** ([GitHub](https://github.com/praveenAppuss/OLX-CLONE))  
  Classifieds marketplace app built with React, Firebase Authentication, image uploads, and Tailwind CSS.
- **Netflix Clone** ([GitHub](https://github.com/praveenAppuss/React-Netflix))  
  Responsive React and Tailwind CSS streaming catalog UI with category rows and trailer modal previews.

---

## Project Structure

```text
portfolio/
├── index.html                   # SEO metadata, Open Graph, Twitter Card, JSON-LD
├── package.json
├── postcss.config.js
├── tailwind.config.js           # Color tokens, typography, shadows
├── vite.config.js
├── .env.example                 # EmailJS environment variable template
├── public/
│   ├── favicon.svg
│   ├── og-image.jpg
│   ├── resume.pdf
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/
│       └── profile.jpg          # Loading screen profile photograph
└── src/
    ├── main.jsx
    ├── App.jsx                  # Root layout + lazy-loaded lower sections
    ├── index.css                # Global styles & design system utilities
    ├── data/
    │   └── portfolioData.js     # Profile, about, skills, projects, education, timeline, services
    ├── hooks/
    │   └── useResumeAvailable.js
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
        ├── Contact.jsx
        └── Footer.jsx
```

---

## Installation & Development

```bash
# 1. Clone the repository and move into the portfolio directory
git clone https://github.com/praveenAppuss/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Create your local environment file
cp .env.example .env

# 4. Start the development server (http://localhost:5173)
npm run dev
```

### Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server at `http://localhost:5173` |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |

---

## Environment Variables & EmailJS Configuration

The contact form (`src/components/Contact.jsx`) sends emails client-side using `@emailjs/browser` and reads three Vite build-time variables:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
```

1. Create an EmailJS account at [dashboard.emailjs.com](https://dashboard.emailjs.com/).
2. Under **Email Services**, connect your email provider (e.g., Gmail). If Gmail returns an `Invalid grant` error, reconnect your Google account inside the EmailJS service settings and re-approve Gmail send permissions.
3. Under **Email Templates**, configure a template using these parameters sent by `Contact.jsx`:
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{subject}}`
   - `{{message}}`
   - `{{to_email}}`
4. Add your Service ID, Template ID, and Public Key to `.env` locally (never commit `.env` to Git).

---

## Vercel Deployment

This project builds to a static Vite SPA (`dist/`) and deploys directly on **Vercel**:

1. Import the `praveenAppuss/portfolio` GitHub repository in Vercel.
2. Set **Framework Preset** to **Vite** (`Build Command`: `npm run build`, `Output Directory`: `dist`).
3. Open **Project Settings → Environment Variables** and add:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
4. Trigger a production deployment (or **Redeploy** whenever `VITE_*` variables change, since Vite injects them at build time).
