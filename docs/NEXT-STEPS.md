# Where we left off (1 December 2026)

## Done

- Demo built from the Figma file and the developer brief, every Figma screen included.
- Matches the design exactly: Figma placeholders kept (`[PRICE]`, `[Teacher name]`, `[Course image]`, etc.), nothing added that is not in the Figma or the brief.
- Pushed to GitHub (`main`) and copied to `C:\Users\ineza\Documents\e-kosi`.

## In progress: running it on the Windows PC

`npm install` kept failing with `ECONNRESET` (the connection to the npm registry drops). Already done:

- deleted `node_modules`, ran `npm cache verify`
- checked there is no npm proxy set

Next, in `C:\Users\ineza\Documents\e-kosi`:

```
npm config set fetch-retries 5
npm config set fetch-retry-mintimeout 20000
npm config set fetch-retry-maxtimeout 120000
npm install
npm run dev
```

If `ECONNRESET` comes back, run `npm install` on another connection (phone hotspot). Close VS Code and other terminals first to avoid `EPERM` errors.

To get the latest code on the PC: `git pull` in that folder.

## Open items for the client (10 Bitz)

- Real content for the placeholders: price, landing stats, teacher names and photos, course images, lesson video, subtitles, quiz questions 2 and 3 and explanations.
- The Figma cat sheet says the cat appears in quizzes; the brief says it does not. The demo follows the brief. Needs a decision.
- Hosting: to be decided later (Vercel works as is).
- The `_to_delete` folder in the PC copy holds old zips and removed files and can be deleted.
