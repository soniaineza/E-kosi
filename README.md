# e-kosi · Investor demo

A clickable build of the **e-kosi** Figma design (10 Bitz, Kigali), following the e-kosi Developer Brief (29 November 2026).

The screens, text and colours follow the Figma file. The Figma's bracketed placeholders (`[PRICE]`, `[Teacher name]`, `[Course image]` and so on) have been filled with realistic demo content in `src/lib/data.ts`, to be swapped for the client's real content before launch.

## Run it

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production-like run: `npm run build` then `npm start`.

## Screens (all from the Figma file)

| Figma frame | Route |
|---|---|
| Landing page · Light | `/` |
| Sign up | `/signup` |
| Log in | `/login` |
| Explore | `/explore` |
| My courses | `/my-courses` |
| Lesson page · v2 (theatre) | `/learn/edit-your-first-video` |
| Surprise quiz | appears on the lesson page at 04:18 (press play) |
| Project feedback | `/feedback` |
| Profile / portfolio | `/profile` |
| My Projects | `/projects` |
| My Projects · empty | `/projects?empty=1` |
| Create project | `/projects/new` |
| Project page | `/projects/kigali-cafe-intro` |
| Loading screen · Cat | shown when a lesson opens, and at `/loading-demo` |
| Logo concept C and Cat expressions | `/brand` |
| Site map (must-have pages) | `/sitemap` |
| Apply to teach (not in Figma) | `/teach` |
| Teacher studio and review queue (not in Figma) | `/teach/studio` |

## Visual reference

The layout follows [Domestika](https://www.domestika.org/en) (chosen December 2026): a pill search in the top bar, shadowed course cards with level and running time on the cover, category pills, and a courses page with filters down the side. Colours are e-kosi's own (off-white, hill green, sun yellow, navy), not Domestika's. This departs from the Figma layout on the landing and Explore screens.

## Typography

The Figma file uses Oswald, Orbitron and Poppins. On the client's request the demo uses one modern sans-serif, Plus Jakarta Sans, for everything, with weight carrying the hierarchy (800 for the hero, 700 for headings, 400 to 600 for body and labels).

> **To confirm:** this departs from the brief and Figma (Orbitron headings, Poppins body). Kept for now; confirm with the stakeholder and update the Figma or the code to match.

- It loads through `next/font/google` in `src/app/layout.tsx`. Next downloads the font at build time and serves it from the site itself, so visitors' browsers never contact Google.
- The build machine needs to reach Google Fonts (Vercel can). To build offline, point `NEXT_FONT_GOOGLE_MOCKED_RESPONSES` at a file of local font CSS.
- Type tokens (`type-h1`, `type-h2`, `type-h3`, `type-lead`, `type-body`, `type-label`, `type-caption`) and the page container and section spacing (`container-page`, `section-y`) live in `src/app/globals.css`.

## What works when clicked

Behaviour comes from the brief (section 5):

- Lesson player: play and pause, skip 10 s, seek, subtitles, speed, quality, course outline, mark complete, next lesson.
- Surprise quiz at a set time; not listed in the outline; Check shows right or wrong with the correct answer; Skip for now.
- Task upload with progress, saved as a numbered version.
- Feedback: comments tied to a frame, timeline markers, frame-by-frame stepping, click the video to pin a comment, reply, mark as fixed, upload the next version, approval, then add to portfolio.
- Create project: upload MP4, MOV, PDF, PNG and JPEG (several at once), reorder, remove, add text, project settings, publish.
- Landing and Explore category filters and search.

- Sign up and log in check the form in the browser (required fields, a Rwandan mobile number, 8+ character password, Terms ticked). There are no real accounts yet.
- Share profile link copies the profile address.
- Controls for things not built yet (Terms, Privacy, password reset, plan and download management, offline downloads, profile editing, social links) show a short "not part of this demo yet" notice instead of doing nothing.

## Not designed yet (per the brief), so not in the demo

Payment and subscription flow, teacher earnings, admin panel, settings, notifications, mobile layouts.

## Content still to come from the client

- Monthly price: the demo uses 5,000 RWF (agreed as the demo figure, December 2026); the launch price is still to be set.
- Real teacher names and photos, course images, lesson video, subtitles and quiz content. The demo stand-ins live in `src/lib/data.ts`.
- Note: the Figma cat sheet says the cat appears in quizzes, but the brief's decisions table says it is not shown during lessons or quizzes. The demo follows the brief (no cat in the quiz). Confirm with the client.
