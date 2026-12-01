# e-kosi · Investor demo

A clickable demo of **e-kosi**, the online learning platform for Rwandan beginners by 10 Bitz (Kigali). Video lessons from approved teachers, one monthly subscription, feedback pinned to the exact frame of a learner's work, and a public portfolio.

This is a demo for investors. It runs on sample data: no real accounts, payments, uploads or video. It is built on the stack suggested for the first real version (Next.js, React, TypeScript), so the screens carry over.

## Run it

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a faster, production-like run:

```bash
npm run build
npm start
```

## Presenting

A **Demo menu** button sits in the bottom-left corner of every screen. Use it to jump to any screen.

Suggested five-minute walkthrough:

1. **Landing** (`/`): the pitch, the feedback showcase, paths, one price.
2. **Sign up** (`/signup`): phone first, then the SMS code step (any 6 digits work).
3. **Checkout** (`/checkout`): MTN MoMo, Airtel Money or card. Nothing is charged.
4. **My courses** (`/my-courses`): the learner's dashboard.
5. **Lesson** (`/learn/edit-your-first-video`): press play. After about 6 seconds the **surprise quiz** pops up. Try a wrong answer to see the explanation and "Rewatch from" link.
6. **Project feedback** (`/feedback`): the signature feature. Click the numbered markers on the timeline, step frame by frame, click the video to pin a new comment. Then press **Upload version 2**: the teacher approves it and the learner adds it to the portfolio in one click.
7. **Project page** and **Profile** (`/profile`): the public portfolio with the activity grid.

## Screens

| Screen | Route | Source |
|---|---|---|
| Landing page | `/` | Figma |
| Sign up / Log in | `/signup`, `/login` | Figma |
| Choose plan and pay | `/checkout` | New (not yet in Figma) |
| Explore + Apply to teach | `/explore` | Figma |
| My courses | `/my-courses` | Figma |
| Lesson page + surprise quiz | `/learn/[course]` | Figma |
| Project feedback | `/feedback` | Figma |
| Profile / portfolio | `/profile` | Figma |
| My Projects (+ empty state) | `/projects`, `/projects?empty=1` | Figma |
| Create project | `/projects/new` | Figma |
| Project page | `/projects/[slug]` | Figma |
| Loading screen | `/loading-demo` | Figma (Branding) |
| Cat expressions, logo, colours | `/brand` | Figma (Branding) |

## Placeholders to replace

All in `src/lib/data.ts` unless noted:

- **Monthly price**: `DEMO_CONFIG.priceRwf` (currently 5,000 RWF as a placeholder).
- **Payment methods**: `DEMO_CONFIG.paymentMethods`, and the checkout screen in `src/app/checkout/page.tsx`.
- **Teachers, courses, learner**: `TEACHERS`, `COURSES`, `DEMO_CONFIG.learner`. All names are fictional.
- **Images and video**: every picture is brand-coloured placeholder art (`src/components/media.tsx`). Swap in real photos and lesson stills when ready.
- **Kinyarwanda text**: `src/lib/i18n.tsx` and the subtitles in `src/app/learn/[course]/lesson-view.tsx`. **A native speaker must check these before the demo is shown.**
- **Landing stats**: the Figma has placeholders for learners, teachers and reviewed projects. Before launch there are no real numbers, so the demo shows launch facts instead (4 areas, 4 paths, 2 languages, 1 price).

## Brand

- Colours: hill green `#1E7A4C`, sun yellow `#FFC531`, navy `#13233A`, mist `#F6F8F2`, cat crimson `#D40046` (mascot only).
- Fonts: Orbitron (headings), Poppins (body), Oswald (hero lines). Loaded from npm via Fontsource, so no internet is needed at build time.
- The logo and the six cat expressions are exported from the Figma file as SVG (`src/components/brand.tsx`). The cat never appears during lessons or quizzes.

## Project structure

```
src/
  app/            one folder per screen (Next.js App Router)
  components/     brand (logo, cat), nav, media placeholders, project blocks
  lib/            sample data, language switch, small browser storage helpers
docs/PLAN.md      the demo plan
```
