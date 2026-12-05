# FORGEHOUSE Athletic Club — Gym Management & Fitness Website

A modern, responsive, production-grade frontend website for **ForgeHouse Athletic Club**, built with React, Vite, Tailwind CSS, Framer Motion, Lucide React, and React Router DOM.

## Tech Stack

- **Frontend Framework:** React 19 (JavaScript)
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Framer Motion (`framer-motion`)
- **Icons:** Lucide React (`lucide-react`)
- **Routing:** React Router DOM (`react-router-dom`)

## Pages & Implemented Modules

1. **Home (`/`)** — Full-bleed hero with gym background photography, tagline, CTA buttons, live club metrics, brief gym introduction, 4-zone facility highlights, popular fitness programs, interactive membership plan selection highlights, member testimonials, and quick trial enquiry form.
2. **About Us (`/about`)** — Founding history timeline, mission & vision cards, club metrics, reasons to choose ForgeHouse, and interactive facility & equipment overview tabs.
3. **Fitness Programs (`/programs`)** — Filterable & searchable catalog covering Weight Training, Strength Training, Cardio Training, Personal Training, Weight Loss Programs, Muscle Building, Yoga, and HIIT & Athletic Turf, each with interactive detail modals.
4. **Membership Plans (`/plans`)** — Monthly, Quarterly, Half-Yearly, and Annual plans with visual selection feedback, side-by-side comparison table, FAQ accordion, and Join Now pre-fill flow.
5. **Trainers (`/trainers`)** — Specialty-filterable roster displaying trainer portraits, experience, specializations, certifications, and coaching bios.
6. **Gallery (`/gallery`)** — Category-filtered responsive photo gallery (Interior & Equipment, Workout & Training, Trainers & Members, Recovery & Mobility) with keyboard-accessible lightbox preview modal.
7. **Contact & Enquiry (`/contact`)** — Club address, phone, email, operating hours, embedded Google Maps location, validated Contact Enquiry & Membership Enquiry forms, and WhatsApp quick-connect button.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Deployment

```bash
npm run build
npm run preview
```

SPA routing fallback files are included for both **Vercel** (`vercel.json`) and **Netlify** (`public/_redirects`).
