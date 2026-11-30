# Fathima Shafrin PT — Software Engineer Portfolio

Production-ready personal portfolio and project case study website for **Fathima Shafrin PT** (Associate Software Engineer & Full-Stack Developer).

## Tech Stack

- **Core:** React 19, TypeScript, Vite
- **Styling & Animation:** Tailwind CSS, Framer Motion, Lucide React
- **Routing:** React Router DOM (with route-based code splitting)
- **Forms & Validation:** React Hook Form + Zod + Vercel Serverless Endpoint (`/api/contact`)
- **Quality & Testing:** ESLint, Prettier, Vitest, React Testing Library
- **Deployment:** Vercel

## Architecture Highlights

- **Centralized Content Layer (`src/data/`):** Profile details, employment timeline, skills, projects, achievements, and education live in strongly typed data modules so content updates require zero component edits.
- **Company vs. Personal Project Attribution:** Production company projects (HotBook, Delifo, Tixongo, Clinicia, DocApp) are showcased first with explicit team-contribution framing, followed by independently built personal projects.
- **Accessible Dark & Light Themes:** Default midnight navy + charcoal palette with violet and cyan accents, persistent light/dark switcher, keyboard focus states, and `prefers-reduced-motion` support.
- **Security & Spam Protection:** Client/server Zod validation, honeypot field (`website`), per-IP rate limiting in `api/contact.ts`, and zero private secrets shipped to the client bundle.

## Updating Media & Resume

1. **Profile Photo:** Replace `public/images/profile/profile-placeholder.svg` (or update `photoUrl` in `src/data/profile.ts`).
2. **Resume PDF:** Replace `public/resume/Fathima-Shafrin-PT-Resume.pdf` with your approved public-safe PDF (ensure no private phone number or home address is included).
3. **Additional Project Links:** Add verified App Store, Google Play, or project-specific GitHub links in `src/data/projects.ts`.

## Local Development

```bash
npm install
npm run dev
```

## Verification Scripts

```bash
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
```

## Environment Variables

Copy `.env.example` to `.env.local` for local API relay or configure in Vercel Project Settings:

- `RESEND_API_KEY` — Resend API key for server-side email delivery from `/api/contact`
- `CONTACT_TO_EMAIL` — Destination inbox (`fathimaptsh@gmail.com`)
- `CONTACT_FROM_EMAIL` — Verified Resend sender identity
- `CONTACT_WEBHOOK_URL` — Optional fallback webhook endpoint
- `VITE_SITE_URL` — Canonical deployed domain

## GitHub & Vercel Deployment

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "feat: build Fathima Shafrin PT full-stack portfolio"
git branch -M main
git remote add origin https://github.com/shafrinpt/fathima-shafrin-portfolio.git
git push -u origin main
```

### 2. Deploy on Vercel

1. Sign in to Vercel and click **Add New Project**, then import `shafrinpt/fathima-shafrin-portfolio`.
2. Keep the detected **Vite** preset (`npm run build`, output directory `dist`).
3. Add environment variables (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `VITE_SITE_URL`) in Vercel Settings.
4. Click **Deploy** — Vercel automatically provisions HTTPS and supports custom domains in **Settings -> Domains**.
5. After deployment, update `VITE_SITE_URL`, `public/robots.txt`, and `public/sitemap.xml` with your live production domain.
