# Lumière Med Spa

A production-quality, fully responsive website for a fictional luxury medical spa in Scottsdale, Arizona. Built as a front-end-only showcase — no backend, all data is mocked.

![Lumière Med Spa](public/video/hero-poster.jpg)

## ✨ Features

- **6 core pages** — Home, Services, About, Gallery, Book Appointment, Contact
- **Auth** — Sign In / Sign Up with validation and show/hide password (mocked)
- **Continuous hero video** — full-screen looping background video engineered to never pause (survives scroll, tab-switching, and mobile power-saving), plus a second looping video mid-page
- **Deliberate dark & light themes** — warm cream/champagne by day, deep charcoal/gold by night, persisted to `localStorage`
- **Multi-step booking** — service → date → time → details → animated confirmation, with an interactive calendar (past dates & Sundays disabled)
- **Masonry gallery** with keyboard-accessible lightbox
- **Before/after** draggable comparison sliders
- **Framer Motion** — scroll reveals, parallax images, hover lifts, animated mobile menu, page transitions
- **Embedded Google Map** on the Contact page
- **SEO metadata** on every page, sticky navbar that shrinks on scroll, footer with newsletter signup, custom 404, and favicon
- **Accessibility** — respects `prefers-reduced-motion`, 44px+ touch targets, semantic markup, alt text on every image

## 🧱 Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [next-themes](https://github.com/pacocoursey/next-themes)
- `next/font` (Cormorant Garamond + Inter) and `next/image`

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm run start
```

## 🌐 Deploy to Netlify

This repo is Netlify-ready via [`netlify.toml`](netlify.toml). Netlify's official
Next.js runtime (`@netlify/plugin-nextjs`) is installed automatically, so App
Router pages, `next/image` optimization, and redirects all work with no extra setup.

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/skylinewebco/lumiere-med-spa)

**Option A — Git (recommended):**
1. Push this repo to GitHub (already done).
2. In Netlify: **Add new site → Import an existing project → GitHub → `lumiere-med-spa`**.
3. Leave the defaults — `netlify.toml` sets build command `npm run build`, publish `.next`, and Node 20. Click **Deploy**.
4. Every push to `main` redeploys automatically.

**Option B — Netlify CLI:**

```bash
npm i -g netlify-cli
netlify init      # link this folder to a new/existing site
netlify deploy --build --prod
```

No environment variables are required — the site is front-end only.

## 📁 Project Structure

```
.
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata, providers
│   ├── template.tsx        # Page-transition fades
│   ├── page.tsx            # Home
│   ├── globals.css         # Theme tokens (light/dark) + utilities
│   ├── not-found.tsx       # 404
│   ├── providers.tsx       # next-themes provider
│   ├── services/           # Services & pricing
│   ├── about/              # Story + team
│   ├── gallery/            # Masonry + lightbox
│   ├── book/               # Multi-step booking
│   ├── contact/            # Map + contact form
│   ├── sign-in/            # Auth
│   └── sign-up/            # Auth
├── components/             # Reusable UI (Navbar, Footer, cards, forms, video…)
├── lib/
│   └── data.ts             # All mock content (services, team, testimonials…)
├── public/
│   └── favicon.svg
├── tailwind.config.ts
├── next.config.js
└── tsconfig.json
```

## 🖼️ Assets

All media is **self-hosted** under `public/` — no external image/video hosts, so nothing breaks from hotlink or CORS limits:

- `public/video/` — `hero.mp4` (sunlit treatment room) and `ritual.mp4` (candle-lit serum pour), H.264/MP4 with audio stripped, plus extracted poster stills. The hero loads eagerly; the ritual clip lazy-loads as it nears the viewport.
- `public/images/services/` — the six treatment photos.
- `public/images/atmosphere/` — `room.jpg`, `products.jpg`, `glow.jpg` (reused across gallery, home, about, and auth).
- `public/images/before-after/` — illustrative radiance visualizations.
- **Team** photos aren't included, so the About page renders elegant monogram avatars; drop real 3:4 photos in and switch `TeamCard` to `next/image` to use them.

## 🎨 Customization

- **Content** — edit `lib/data.ts` (services, prices, team, testimonials, hours, media paths).
- **Theme colors** — edit the CSS variables in `app/globals.css` (`:root` for light, `.dark` for dark) and the palette in `tailwind.config.ts`.
- **Media** — replace files in `public/` (keep the same paths) or point `VIDEO` / image paths in `lib/data.ts` at new files.

## 📝 Notes

- This is a **front-end demo**. Booking, auth, contact, and newsletter forms simulate submission with local state — nothing is sent or stored.
- Image optimization uses `sharp` in production (`next/image`); all sources are local.

## 📄 License

Provided as a demonstration project. Replace placeholder media and copy before any commercial use.
