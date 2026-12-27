# Sochima Ugoji: portfolio

Live at https://sochima-ugoji.vercel.app. Every push to `main` updates it.

Next.js, TypeScript and Tailwind CSS. Design notes and sources for every claim: `docs/DESIGN.md`.

```powershell
npm install
npm run dev
```

Edit the text in `src/data/` (`site.ts`, `projects.ts`, `certificates.ts`). Pictures, demo videos, certificates and the CV are in `public/`. To change the CV or a demo, read `docs/DESIGN.md` first.

The contact form needs `RESEND_API_KEY` and `CONTACT_TO` (see `.env.example`). Until they're set, it tells visitors the message didn't send and offers your email address.
