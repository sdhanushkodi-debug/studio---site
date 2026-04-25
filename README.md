# Theera Photography — React + Vite + Tailwind

Clean white-mode portfolio for Theera Photography with auto-rotating hero cards, gallery pages, downloadable packages, and social-first booking flow.

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`.

## Assets & Content

Place optimized images (400px thumbs, 1200px medium) inside:

- `public/images/baby/thumb|medium`
- `public/images/babyshower/thumb|medium`
- `public/images/pre-and-post/thumb|medium`
- `public/images/wedding/thumb|medium`

Name files like `baby_001.jpg` and update `public/images/manifest.json` (or the optional headless CMS feed) to match. The collage + gallery views read directly from `/public` so no imports are required.

Package PDFs live at:

- `public/Wedding Package Theera Photography.pdf`
- `public/Engagement Package Theera Photography.pdf`

Replace the placeholders with your latest offerings.

## Tailwind & Fonts

Tailwind is configured in `tailwind.config.js` with the custom brand gold and 600 ms transitions:

```js
module.exports = {
  theme: {
    extend: {
      colors: { brandGold: '#F2A900' },
      transitionDuration: { 600: '600ms' },
    },
  },
};
```

Typography stacks:

- Headings: `Playfair Display`, fallback serif
- Body: `Inter`, system sans-serifs

## Key Components

- `Header` — Sticky navigation with gold accents, booking note, and social links.
- `HomeHero` — Four rotating cards (3000 ms interval, 600 ms fade) powered by validated manifest thumbnails.
- `GalleryPage` — Responsive grid pulling `/public/images/<category>/medium`, gold-bordered cards, and an accessible lightbox.
- `Packages` — Downloadable Wedding & Engagement PDFs plus booking instructions.

Routing is handled with React Router:

- `/` — Hero grid + about section
- `/galleries` — Hero grid + instructions
- `/gallery/:category` — Category gallery
- `/packages` — PDF downloads
- `/about` — About section

## Booking & Contact

Per brief: no contact forms. Encourage DM/phone inside Header, Packages, and Footer. Social links open new tabs.

## Performance Notes

- All `<img>` tags use `loading="lazy"` plus `srcset` on gallery cards.
- Keep medium images ≤1200px wide; thumbs ≤400px.
- Configure host (Vercel/Netlify/Firebase) to cache `/images/**` with long-lived headers (e.g., `Cache-Control: public, max-age=604800, immutable`).

## Deployment

1. `npm run build`
2. Deploy `dist/` to Vercel, Netlify, or Firebase Hosting.
3. Ensure the `/public/images` folders + PDFs accompany every deployment.

## Manifest & Images

- Update `/public/images/manifest.json` whenever you add, remove, or rename files. Each entry must include `id`, `category`, `thumb`, `src`, and `alt`.
- The app fetches and validates every manifest entry at runtime (HEAD request with fallback GET). Invalid files are skipped.
- Restart the dev server after changing manifest or adding new files so Vite serves the updated `/public` assets.

## Customization

- Update rotation timing or concurrency limits inside `src/components/CategoryCard.jsx` and `src/utils/manifest.js`.
- Adjust social handles/phone in `Header.jsx` and `Footer.jsx`.
- Replace the validation logic with an API/ CMS feed by editing `useValidatedManifest`.
