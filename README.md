# e-kosi · Investor demo

A clickable build of the **e-kosi** Figma design (10 Bitz, Kigali), following the e-kosi Developer Brief (29 November 2026).

The screens, text, colours and placeholders are taken from the Figma file as they are. Bracketed values such as `[PRICE]`, `[Teacher name]`, `[Course image]` and `[00K]` are the placeholders used in the design, kept on purpose until the client supplies the real content.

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

## Typography

The Figma file uses Oswald, Orbitron and Poppins. The demo keeps every layout, size and spacing from the file but uses a more refined pair:

- Instrument Serif for headings (hero, page titles, section titles, big numbers). It has one weight, so headings are set in normal case rather than all caps, and `font-size-adjust` keeps them at the Figma's visual size.
- Instrument Sans for everything else: body text, buttons, labels, small titles and the logo wordmark.

Both load from `@fontsource`, so nothing is fetched from Google at runtime. The font tokens live in `src/app/globals.css`.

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

Payment and subscription flow, teacher application and teacher studio, admin panel, settings, notifications, mobile layouts.

## Content still to come from the client

- Monthly price (`[PRICE]`), real numbers for the landing stats, teacher names and photos, course images, lesson video, subtitles, quiz questions 2 and 3 and the quiz explanations. Placeholders live in `src/lib/data.ts`.
- Note: the Figma cat sheet says the cat appears in quizzes, but the brief's decisions table says it is not shown during lessons or quizzes. The demo follows the brief (no cat in the quiz). Confirm with the client.
