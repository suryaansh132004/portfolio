# suryaansh.dev — Portfolio

A developer portfolio built with **Next.js 15**, styled with **Tailwind CSS v4**, and designed around a VS Code / terminal IDE aesthetic.

## Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Database**: Supabase (optional)
- **Deployment**: Vercel

## Project Structure

```
portfolio/
├── public/              # Static assets
│   ├── profile.jpeg     # Profile photo
│   ├── CV.pdf           # Resume / CV
│   └── *.svg            # Next.js default icons
├── src/
│   ├── app/             # Next.js App Router pages
│   │   ├── api/
│   │   │   ├── game-info/route.ts    # Steam game info proxy
│   │   │   └── instagram/route.ts   # Instagram feed proxy
│   │   ├── photography/page.tsx      # Full photography gallery
│   │   ├── projects/[slug]/page.tsx  # Project case study pages
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   └── page.tsx                  # Home page
│   ├── components/
│   │   ├── ide/
│   │   │   ├── IDEShell.tsx          # Top chrome / window wrapper
│   │   │   ├── IDETabBar.tsx         # Tab navigation bar
│   │   │   └── StickerCanvas.tsx     # Interactive sticker sandbox
│   │   ├── photography/
│   │   │   └── InstagramEmbedCard.tsx
│   │   └── sections/
│   │       ├── HeroSection.tsx
│   │       ├── AboutSection.tsx
│   │       ├── WorkStrip.tsx
│   │       ├── TechStackSection.tsx
│   │       ├── ProjectsSection.tsx
│   │       ├── PhotographySection.tsx
│   │       ├── MiscSection.tsx       # Gaming section with Steam API
│   │       └── ContactFooter.tsx
│   ├── data/
│   │   ├── games.ts
│   │   ├── photography.ts
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   └── stickers.ts
│   └── lib/
│       ├── instagram.ts   # Instagram fetch logic (Behold / Meta API)
│       └── supabase.ts    # Supabase client
├── .env.local             # Environment variables (not committed)
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables** — copy `.env.local` and fill in your values:
   - `INSTAGRAM_ACCESS_TOKEN` — Meta Instagram Basic Display API token (optional)
   - `NEXT_PUBLIC_INSTAGRAM_BEHOLD_URL` — Behold.so feed URL (optional, easier)
   - `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase project (optional)

3. **Run the dev server**:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

## Deployment

Deploy to **Vercel** — connect the GitHub repo, set environment variables in the Vercel dashboard, and push.
