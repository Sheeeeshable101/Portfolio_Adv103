# Alfonz Viene R. Toong — BSIT & Educational Tour Portfolio

A portfolio built with **Next.js App Router**, **TypeScript**, and **Tailwind CSS**, featuring scroll-reactive **3D WebGL** backgrounds, Light & Dark modes, curriculum vitae, tech stack, and the **Davao City Educational Tour** archive (**Jairosoft Inc.**, **Lunch at Buffet 101 SM Lanang**, **PLDT VITRO Inc.**, Completion Certificate, and Tour Documents).

## Highlights

- **Fullscreen Tech Hero & Scroll-Reactive 3D WebGL** — High-contrast Light (`#e8f0f8`) and Dark (`#05080f`) modes with persistent theme toggle, animated WebGL wireframe landscapes, frosted surface panels, and `Ctrl+K` quick search.
- **Profile, Tech Stack & Background (`#about`, `#skills`, `#background`)** — Biography, structured CV table with expandable personal information, interactive 3D tech stack cards (`HTML`, `CSS`, `JavaScript`, `C++`, `GitHub`), experience (`School Librarian`, `Clerk`), and education timeline.
- **Educational Tour Archive (`#visits`)** — Filterable showcase covering **Jairosoft Inc.** (`#jairosoft`), **Lunch at Buffet 101** (`#buffet101`), and **PLDT VITRO Inc.** (`#pldt`), complete with field galleries, technical learnings, reflections, and a keyboard-navigable lightbox (`←`, `→`, `+`, `-`, `Esc`).
- **Completion Certificate (`#certificate`)** — Full-resolution matted view of the official Educational Tour Completion Certificate with metadata and download support.
- **Journal, Evaluation & Permit (`#documents`)** — Filterable scans for the HCDC Learning Journal cover and handwritten notes, Educational Tour Evaluation Survey confirmation, and Final Examination Permit.
- **Hardened Contact Form (`POST /api/contact`)** — Shared client/server input sanitization, honeypot protection, per-IP rate limiting, payload size checks, and email delivery via optional Resend API or zero-config FormSubmit.

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification

```bash
npm run lint
npx tsc --noEmit
npm run build
```

---

## Updating Content

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts):
- `personal` & `about.paragraphs` — Profile details and bio
- `techStack`, `experience`, `education` — Skills and background
- `tourJournals`, `tourLunchStop`, `tourCertificates`, `tourDocuments` — Tour entries, reflections, photos, and scans

---

## Environment Variables (Optional)

Copy `.env.example` to `.env.local` or configure in Vercel Project Settings to send contact form emails via [Resend](https://resend.com):

- `RESEND_API_KEY` — Resend API key
- `CONTACT_TO_EMAIL` — Destination email address
- `CONTACT_FROM_EMAIL` — Verified sender address

---

## Deploying to Vercel

```bash
git add .
git commit -m "Finalize portfolio"
git push origin main
```

Import the repository at [vercel.com/new](https://vercel.com/new) and click **Deploy**.
