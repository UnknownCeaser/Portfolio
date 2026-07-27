# Bukola Oludiran — Product Engineering Portfolio

A recruiter-focused portfolio presenting selected product work, client delivery, and experimental
systems by Bukola Oludiran, a full-stack product engineer.

## Portfolio structure

- **Featured products** — ASA and Complyflow
- **Client work** — Ayoé Event House, AKILI, and HomeAPP
- **Experimental systems** — Regulated Retrieval Cascade, GraphReact Rust, and Foundry

Projects are labeled by maturity so shipped work, active development, rebuilding efforts, and
private R&D are not presented as equivalent. Source links appear only where a repository has been
intentionally prepared for public review.

## Technical overview

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Server-rendered project data with small client-side motion components
- Responsive layouts and reduced-motion support
- Illustrated poster fallback for the optional local scroll-scrub video

## Local development

Requirements:

- Node.js 20 or newer
- npm

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Production validation:

```bash
npm run lint
npm run build
npm start
```

The large motion-background MP4 is intentionally excluded from the public repository. The tracked
poster provides the production fallback, so the site remains visually complete without it.

## Key files

- `src/app/page.tsx` — homepage and product-engineering narrative
- `src/app/projects/page.tsx` — complete selected-work page
- `src/data/projects.ts` — project descriptions, maturity labels, and links
- `src/components/ProjectCard.tsx` — reusable project presentation
- `src/components/VideoBackdrop.tsx` — optional scroll-linked motion background

## Contact

- GitHub: [UnknownCeaser](https://github.com/UnknownCeaser)
- Email: [sayhitojayjay@gmail.com](mailto:sayhitojayjay@gmail.com)
