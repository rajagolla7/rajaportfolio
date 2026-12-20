# Golla Raja Venkata Satya Sai Nadh — Personal Portfolio

A multi-page, animated personal portfolio built with **React + Vite + TypeScript**, **Tailwind CSS**, **Framer Motion**, **React Router**, **tsparticles**, and **lucide-react**.

## Features

- Dark futuristic glassmorphism UI with a single neon accent color (`--accent`, default cyan `#22d3ee`)
- Fonts: **Space Grotesk** (headings) + **Inter** (body)
- Lazy-loaded routes with animated `AnimatePresence` page transitions
- Top scroll progress bar and lightweight `tsparticles` background (scaled down on mobile and disabled for `prefers-reduced-motion`)
- Home typing effect, animated number counters, tilt+glow project cards, hover-lift skill chips, and scroll-drawing experience timeline
- **Ask My AI** (`/ask-ai`) chat UI powered by the Gemini API using a system prompt built directly from `src/data.ts`, with a friendly fallback when `VITE_GEMINI_API_KEY` is missing
- Per-route `<title>` and meta description SEO updates, Open Graph tags, and custom SVG favicon
- SPA routing fallback files for both Vercel (`vercel.json`) and Netlify (`public/_redirects`)

## Project Structure

```text
├── public/
│   ├── _redirects          # Netlify SPA fallback
│   ├── favicon.svg         # Geometric monogram icon
│   └── resume.pdf          # Add your resume PDF here
├── src/
│   ├── components/         # Layout, Navbar, Footer, Reveal, TiltCard, etc.
│   ├── hooks/              # useDocumentMeta, useMediaQuery, useTypingEffect, useCountUp
│   ├── pages/              # Home, About, Projects, ProjectDetail, Experience, Certifications, Contact, AskAI, NotFound
│   ├── styles/index.css    # Tailwind v4 + CSS variables + glass utilities
│   ├── data.ts             # Single source of truth for ALL content
│   ├── App.tsx             # Lazy-loaded routes + AnimatePresence
│   └── main.tsx            # Entry point + MotionConfig reducedMotion="user"
├── .env.example
├── vercel.json
└── vite.config.ts
```

## Setup & Run Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Optional — Enable live Gemini responses on `/ask-ai`:**
   ```bash
   cp .env.example .env
   ```
   Then set `VITE_GEMINI_API_KEY` in `.env` to your Gemini API key.
   > **Security note:** Client-side Vite environment variables are embedded into the browser bundle. For production deployments, proxy Gemini API requests through a backend or serverless function so your key stays private.

3. **Start the dev server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173`.

## Build & Type-Check

```bash
npm run lint   # TypeScript type-check (tsc --noEmit)
npm run build  # Type-check + production bundle into dist/
npm run preview
```

## Editing Portfolio Content

All text, links, stats, education, skills, projects, experience, certifications, and Ask My AI settings live in **`src/data.ts`**.

- **Add your resume PDF:** Place your file at `public/resume.pdf`. Every "Download Resume" button points to `/resume.pdf`.
- **Add project screenshots:** Place images inside `public/images/` (e.g., `public/images/authentiscan.png`) and set the `screenshot` field on the matching project in `src/data.ts`.
- **Add certificate verification links:** Populate the optional `certificateUrl` field on each item in `certifications` inside `src/data.ts`.
- **Switch accent color (Cyan → Violet):** Update `--accent` and `--accent-rgb` in `src/styles/index.css`.

## Deploy

### Vercel
1. Push this repository to GitHub.
2. Import the project in Vercel (Framework Preset: **Vite**).
3. `vercel.json` is already configured so client-side routes work on refresh.
4. Optionally add `VITE_GEMINI_API_KEY` under **Project Settings → Environment Variables**.

### Netlify
1. Push this repository to GitHub.
2. Create a new site from Git in Netlify:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
3. `public/_redirects` is already configured so client-side routes work on refresh.
4. Optionally add `VITE_GEMINI_API_KEY` under **Site configuration → Environment variables**.
