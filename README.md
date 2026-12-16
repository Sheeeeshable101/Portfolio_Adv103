# Alfonz Viene R. Toong — Educational Tour & Tech Portfolio

A minimalist editorial **Light / Dark** portfolio built with **Next.js App Router**, **TypeScript**, and **Tailwind CSS**, showcasing the Davao City Educational Tour (**Jairosoft Inc.** & **PLDT VITRO Inc.** reflections, photography spreads, and verified **Completion Certificate**) and configured for permanent free hosting on **Vercel**.

## Highlights

- **Swiss Editorial Light & Dark Theme** — Crisp high-contrast light mode (`#f8f8f6`) and matte obsidian dark mode (`#09090b`) with persistent toggle in the navbar and `Ctrl+K` quick index.
- **Profile, Tech Stack & Curriculum Vitae (`#about`, `#education`)** — Full biography, core tech stack (`HTML`, `CSS`, `JavaScript`, `C++`, `GitHub`), experience (`School Librarian`), expandable CV personal details, and educational background timeline.
- **Showcase Hero** — Interactive spotlight, display masthead, and instant preview cards jumping straight to **Jairosoft Inc.**, **PLDT VITRO Inc.**, and the **Completion Certificate**.
- **Magazine Gallery Spreads** — Dedicated sections for **Jairosoft Inc.** (`#jairosoft`) and **PLDT VITRO Inc.** (`#pldt`) pairing lead photography, reflection journals, secondary gallery spreads, and a keyboard-navigable lightbox (`←`, `→`, `Esc`).
- **Archival Certificate Exhibition (`#certificates`)** — Uncropped matted display of the official Educational Tour Completion Certificate with specification table and full-resolution zoom.
- **Learning Journal Scans & Tour Documents (`#documents`)** — Filterable archival showcase for the HCDC Learning Journal cover & handwritten notes (Jairosoft & PLDT), Educational Tour Evaluation Survey confirmation, and validated Final Examination Permit with full-resolution lightbox.
- **Contact Form API (`POST /api/contact`)** — Server-validated correspondence form with optional Resend email delivery on Vercel.

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Updating Your Reflections or Bio

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts):
- `about.paragraphs` — Personal bio
- `tourJournals` → `jairosoft` & `pldt` → `reflection` & `highlights`
- `personal.email` / `personal.socials` — Optional direct email & social links

---

## Deploying Permanently to Vercel

```bash
git init
git add .
git commit -m "Educational tour portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Import the repository at [vercel.com/new](https://vercel.com/new) and click **Deploy**.
