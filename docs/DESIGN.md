# Portfolio design (27 Dec 2026)

**For:** employers first. A small line in the footer covers project enquiries.
**Goal:** a recruiter sees what Sochima builds, the proof and the CV within one screen, then contacts them.

## Approach
Written from scratch in Next.js. Considered and passed on: remixing the free Sawad Framer template (tied to Framer, looks like every other copy, no code to show) and restoring the July 2026 site (different look, half-finished redesign).

- Layout idea from sawad.framer.website: profile card that stays put, icon menu, two-tone headings, two large link blocks.
- Toolkit listed by area and standing still. It began as moving rows after aayushbharti.in; feedback was that constant motion is hard to read. Footer after hafiq.dev.
- Own idea: a follow spot lights the dim half of each heading. Sochima runs stage lighting.

## Colour
Warm black, cream and one accent, orange. Orange marks what to press or look at. Tool logos are one colour. Red, amber and green appear only inside the Providus example, where they are the ratings. Screenshots keep their own colours. The portrait is a cut-out of IMG_4287-2.jpg on the site orange; only the background and the light it cast on the edges were changed.

## Rules
- Every claim traces to the 20 Nov 2026 CV, a certificate or a repo. The four home page numbers, checked 27 Dec 2026. Providus is left out of them (Sochima's call):
  - 12 projects: Finance OS, Accrue, FlowDesk, Project Aura, the TEDxCovenant University site, its countdown bot, Making It Count, Project Ore, Movie Hub, the TC Electrical bot, Countdown Page and this site.
  - 271 tests: 207 Finance OS + 33 FlowDesk + 31 Accrue. Accrue needs `-p:NuGetAudit=false` until its packages are updated.
  - 20+ crew and 220+ guests: the CV, TEDxCovenant University entry.
  - 9 certificates: `src/data/certificates.ts`.
- 11 Providus report types, in the pop-up and experience: 8 newer and 3 older templates, from the project's status report (Aug 2026) and its passing parity tests. "About half a second" for 1,688 rows is a release build on Sochima's laptop: 0.44 s median, 0.51 s at worst.
- Providus Bank is named (Sochima's call). Its page has no client data or screenshots, and its example is labelled as made up.
- No WhatsApp, phone number or blog. The public CV has the phone number removed.
- The event is written TEDxCovenant University.
- No em dashes in copy. Reduced motion turns off the spotlight sweep.

## One page
Projects, certificates and the CV open over the home page in `src/components/Viewer.tsx`. Each has its own address (`/projects/accrue`, `/certificates/autocad`, `/cv`), so links can be shared and the back button closes the pop-up. Any link with `data-view` opens this way.

## Flow
Who I am and proof, projects, experience, toolkit, certificates, contact. The first and last projects run full width. Experience links to the matching demo. Every project pop-up ends with the next project and a way to get in touch. Certificates are closed on load (Sochima's call) and open from their button or the Certificates tab.

## Motion
`data-in` brings an element in when it reaches the screen (`src/components/Motion.tsx`, styles in `globals.css`). Values: none for a normal rise, `soft` for short text, `shot` for project pictures, which open up like a shutter. Only things below the fold are hidden, and only by script, so the page is complete without it. Above the fold moves but never fades, to keep the first paint fast. Menu tabs keep a fixed width and only the highlight slides, so the bar never jumps. The line in the menu and the one beside the jobs follow the scroll. Resting a mouse on a project plays its demo. Reduced motion turns all of it off.

## Project images
`public/thumbs/<slug>.webp`, 1600 x 1000. One set: a studio scene in the site's orange, cream and black, soft light from the upper left, and one physical idea that says what the project does. Providus is a roller that irons a raw export into a report. Finance OS is three kinds of money on one screen. Accrue is a balance resting on zero. FlowDesk is a task moved by Alt and an arrow key. Project Aura is three messages that matter among many that don't. TEDxCovenant University is the site's own 3D hall. The Finance OS and FlowDesk screens are the real apps with sample data. Use a new file name when an image changes, because browsers keep the old one.

## Demos
`public/demos/<slug>.mp4` is the recording. The steps in `src/data/projects.ts` are timed to the recording, so change both together. Each demo says what it is:
- Finance OS and FlowDesk: the running apps with sample data. TEDx: the live site.
- Accrue: live requests to the running API, shown on a page made for the demo.
- Providus: real output from the formatter on a made-up file, shown on a page made for the demo.
- Project Aura: an illustrated walkthrough with made-up messages, not a recording of the bot.
Export video as bt709, limited range. Full range plays too dark in Chrome.

## CV and certificates
The CV viewer shows `public/images/cv.webp` with the text in `src/data/cv.json` over it. Both come from the PDF, so all three change together. Certificates match LinkedIn. The CFOT and AutoCAD ones are training certificates and are described that way.

## Content lives in
`src/data/site.ts` (person, numbers, experience, tools), `projects.ts`, `certificates.ts` and `cv.json`.
