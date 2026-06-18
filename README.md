# Syed Hafizuddin Al-Idrus — Professional Profile

A modern, fast portfolio website built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), showcasing my cybersecurity learning journey toward a Junior Penetration Tester role.

## Features

- Hero section with profile intro and CTAs
- About page with bio, experience, and education placeholders
- Skills grid grouped by domain (AppSec, SOC, DFIR, Tools)
- Certifications page with TryHackMe credentials
- Projects and blog powered by Markdown content collections
- Dark theme optimized for a professional cybersecurity aesthetic
- SEO and Open Graph meta tags

## Getting Started

### Prerequisites

- Node.js 22.12 or later
- npm

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Customizing Content

| What to edit | Where |
|---|---|
| Name, bio, contact info | `src/data/profile.ts` |
| Skills | `src/data/skills.ts` |
| Certifications | `src/data/certifications.ts` |
| Project write-ups | `src/content/projects/*.md` |
| Blog posts | `src/content/blog/*.md` |
| Site URL (for SEO) | `astro.config.mjs` → `site` |

## Deploy

### Vercel

1. Push this repo to GitHub
2. Import the project at [vercel.com](https://vercel.com)
3. Vercel auto-detects Astro — no extra config needed
4. Update `site` in `astro.config.mjs` to your production URL

### Netlify

1. Push this repo to GitHub
2. Create a new site at [netlify.com](https://netlify.com) and connect the repo
3. Build command: `npm run build`
4. Publish directory: `dist`

## Project Structure

```
src/
├── components/     # Reusable UI components
├── content/        # Markdown content (projects, blog)
├── data/           # Profile, skills, certifications
├── layouts/        # Page layouts
├── pages/          # Route pages
└── styles/         # Global CSS and Tailwind theme
```

## License

Personal portfolio — all rights reserved.
