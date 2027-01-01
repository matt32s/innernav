# Inner Navigation — Web Ecosystem

Next.js 16.5.3 · React 19.2.9 · TypeScript strict · Tailwind v4 · Geist (bundled). Static-first with typed content and no CMS or database.

## Run
npm ci
npm run dev        # local
npm run build      # verify (passes, zero TS errors)

## Deploy (Vercel)
Use the latest scoped release authority and the gates in `WEBSITE_WORKFLOW.md`. Mateo's 1 January 17:04 Vietnam correction authorizes the futuristic exploration workspace and deployment after checks. It supersedes the prior question-led funnel presentation. Enabling signup still requires the authentic approved destination and private route checks.
Production is hosted on Vercel. The GitHub repository is `matt32s/innernav`, with `main` as its default branch.
Mateo authorized the dimensional website release and production deployment on 1 January 2027. Future changes follow the current approval scope.

## Where content lives
- `lib/content/episodes.ts` holds episode records.
- `lib/content/site.ts` holds socials, navigation, and the disclaimer.
- `app/contact/page.tsx` shows the official social links.
- `lib/content/publications.ts` holds the separate podcast catalogue and the verified Substack subscription destination.
- `components/Collections.tsx` composes the server-rendered Transmission, Podcast and Deeper sections from typed content. `lib/content/journey.ts` is historical unused copy from the superseded presentation.

## Publish an episode
1. Add or update the record in `lib/content/episodes.ts`. Keep the slug for an existing episode URL.
2. Add the approved artwork to `public/episodes/`, set `thumb`, and enter the verified YouTube video ID in `youtubeId`.
3. Set `status` to `"live"` once the video is public. The gallery removes the Incoming label and the sitemap includes the episode. The homepage and direct collection page share the same ordered episode catalogue. Present episodes simply using their approved titles and artwork.
4. Run `npm run lint` and `npm run build`, then review the homepage, gallery, and new player locally.

## Future sections
- Reprogramming, Sessions, and Flight Deck page code is retained. Temporary redirects in `next.config.ts` hide those routes while the sections are unavailable.
- Restore resource download links when the PDFs are ready. Enable newsletter signup only after a working signup endpoint is configured and verified.
- The original plan also tracks a Flight Deck app at `/deck.html` and a dedicated 1200×630 share card.

## Podcast and free publication
- Podcast episodes are distinct from the ten Transmissions. Add only verified public podcast episodes, each no longer than 15 minutes, to `podcastEpisodes`.
- The chapter linked on `/podcast` is identified as Transmission X, starting at 5:08. It is not listed as a podcast release.
- No Substack publisher or free subscription URL is verified yet. The existing authentication handoff remains recorded. Await the verified existing-publisher destination through Social, then validate its free route before binding `COMMUNITY.subscribeUrl`.
- While that field is empty, the public site explains that email signup is not open. It collects no email addresses. The retained legacy form also displays an unavailable state without a configured endpoint.

## Exploration workspace
The 17:04 January correction restores the futuristic 3D minimalist identity while keeping the readable controls and fast rendering. The original ink, horizon, frequency, lift, cloud, haze and scarce amber palette remains in `app/globals.css`.
The homepage is a section workspace: Transmissions, Podcast and Deeper switch in place, with ordinary direct route links when JavaScript is disabled. All ten episodes appear as a simple ordered collection. The compact navigation instrument uses CSS geometry and native React, with pause, visibility and reduced-motion guards. No boot sequence or full-screen grain is mounted. Body text is at least 18px, action labels 16px and standalone controls 48px. Video embeds load only after intent. Follow the mobile, keyboard, zoom and measured-loading contract in `WEBSITE_WORKFLOW.md`.

## Rollback
The rollback baseline for the exploration workspace is `ea07edea1c7520f0f78a886562f1b0e89df61eab`. The dimensional identity and its verified independent backup are at `f8d222c3d0a513a90a6031fa717056991e945e46`; the earlier baseline is `d84c109b61decdbd92cee49af116d10ce1e91f77`.
Use the exact release receipt and verified backup. Prepare an isolated revert or restore commit preserving later work, verify it, and deploy through the normal route. Do not reset shared history. The prior production deployment also remains in Vercel history.

## Current owner workflow
Read `AGENTS.md`, `system_architecture.md` and `WEBSITE_WORKFLOW.md` for canonical locations, producer receipts, source assets, aggregate attribution and release/rollback checks. Earlier metadata maintenance `0def6a4` and `00b963c` remains included. Verify the actual public revision in the website-owned exploration workspace receipt.

The verified independent release backup is recorded at `C:/Users/Mateo Barragan/Documents/Codex/2027-01-01/new-chat/website-backups/release-f8d222c/verification.json`. It covers the deployed release and earlier history. Preserve its restore evidence and scratch QA.
