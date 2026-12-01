# e-kosi: Investor Demo Plan

Client: Beta (10 Bitz), Kigali
Prepared: 1 December 2026
Source: e-kosi Developer Brief (29 November 2026), Figma file, design canvas

## 1. Goal

Build a clickable, good-looking web demo that an investor can use on a laptop or phone and understand in five minutes:

1. What e-kosi is (courses for Rwandan beginners, one monthly price).
2. Why it is different (feedback pinned to the exact frame, spot or line of a learner's work, and a public portfolio).
3. That the team can build it (real code on the stack we will use for the MVP, not just pictures).

The demo is not the MVP. It uses sample data, no real payments and no real video pipeline. But it is built on the MVP stack, so the work carries over.

## 2. Approach

- Next.js (App Router) + TypeScript + Tailwind CSS
- Sample data in local JSON/TS files (courses, paths, lessons, learners, feedback, projects)
- Real video playback with a few short sample clips (HLS through a free Mux or Bunny test asset, or plain MP4 if simpler)
- Kinyarwanda and English switch with next-intl (main screens translated, a native speaker to check)
- Brand: off-white background, hill green #1E7A4C, sun yellow #FFC531, navy text #13233A, Orbitron headings, Poppins body
- Deployed on Vercel so the client can share a link with investors
- Works on desktop first, with a decent phone layout (most investors will open the link on a phone)

## 3. Demo scope

### Must have (the investor story)

| # | Screen | What it must show |
|---|--------|-------------------|
| 1 | Landing page | "Learn it. Earn from it." hero, quick facts, feedback showcase, learning paths with category filters, one-price section, footer |
| 2 | Sign up / log in (fake) | Phone or email, then a mocked subscription step (price placeholder, MoMo/card shown as options) |
| 3 | Explore | Search, category filters, goal-based paths, popular courses, "Apply to teach" |
| 4 | Course / path page | Outline (modules and lessons, no quizzes listed), teacher, what you will be able to earn from |
| 5 | Lesson page | Theatre player (subtitles, speed, quality, chapters), files, notes/questions tabs, task card with upload, outline with progress |
| 6 | Surprise quiz | Pops up over the paused lesson at a set timestamp; correct and wrong states; "Skip for now" |
| 7 | My courses | Resume card, paths with progress, pending task, new feedback, plan status |
| 8 | Project feedback (signature) | Paused video with numbered pins, timeline markers, frame stepping, versions, comment thread, mark as fixed, teacher summary and status |
| 9 | Profile / portfolio | Cover, bio, skills, badges, stats, activity grid, public/private switch |
| 10 | My Projects + Project page | Grid of projects; Behance-style continuous scroll with Appreciate |
| 11 | Loading screen | The 10 Bitz cat (static or simple CSS animation) |

### Nice to have (if time allows)

- Create project editor (upload, reorder blocks, text blocks, settings)
- Simple teacher view: earnings by watch time, work waiting for review
- Simple admin view: teacher applications to approve
- A guided "investor tour" mode with short tooltips on the key screens

### Not in the demo

Real payments, real accounts, real uploads to a server, offline downloads, DRM, payouts.

## 4. Milestones

| Step | Work | Output |
|------|------|--------|
| 0 | Collect assets and access (see section 5), set up repo | Repo with Next.js, Tailwind, fonts, colour tokens |
| 1 | Design system: buttons, cards, nav, tags, progress bars, cat assets | Shared components |
| 2 | Landing, Explore, Course page, fake sign-up | Public side done |
| 3 | Lesson page with player and surprise quiz | Learning flow done |
| 4 | Project feedback with frame-pinned comments | Signature feature done |
| 5 | My courses, Profile, My Projects, Project page | Learner side done |
| 6 | Kinyarwanda strings, phone layout pass, loading screen | Polish |
| 7 | Deploy to Vercel, test on phone and laptop, fix | Shareable link for the client |

## 5. What I need from you

1. **GitHub repo link.** The link you sent for GitHub is the Figma link again.
2. **The design canvas.** The prototype link in the brief (claude.ai artifact) is not shared with this account. Ask Beta to share it with you, or send screenshots / an export of every screen.
3. **Figma access.** There is no Figma connector here. Either make sure the file is open to "anyone with the link can view" so I can read it in your Chrome, or export the frames as PNG.
4. **Brand assets.** 10 Bitz cat (SVG or PNG, all six expressions), e-kosi logo, any icons.
5. **Sample content.** 2 to 4 short video clips (30 s to 2 min) we may use, or permission to use free stock footage. Course names and teacher names (real or placeholder).
6. **Numbers to show.** Monthly price in RWF (or a placeholder), and whether to show MoMo, card or both.
7. **Deadline.** When is the investor meeting, and does the client want a live link or will you present from your laptop?
8. **Hosting.** OK to deploy on your Vercel account for now? Any domain?

## 6. Risks

- Mobile layouts are not designed yet, so the phone version will be our own take on the desktop screens.
- Kinyarwanda text needs a native speaker to check before the client shows it.
- 4K video is not needed for the demo; showing a quality menu is enough.
