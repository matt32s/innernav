# Inner Navigation — Web Ecosystem

Next.js 16.5.3 · React 19.2.9 · TypeScript strict · Tailwind v4 · Geist (bundled). Static-first with typed content and no CMS or database.

## Run
npm ci
npm run dev        # local
npm run build      # verify (passes, zero TS errors)

## Deploy (Vercel)
Review the local changes and get Mateo's approval before deploying to production.
Production is hosted on Vercel. The GitHub repository is `matt32s/innernav`, with `main` as its default branch.
Mateo authorized the dimensional website release and production deployment on 1 January 2027. Future changes follow the current approval scope.

## Where content lives
- `lib/content/episodes.ts` holds episode records.
- `lib/content/site.ts` holds socials, navigation, and the disclaimer.
- `app/contact/page.tsx` shows the official social links.
- `lib/content/publications.ts` holds the separate podcast catalogue and the verified Substack subscription destination.

## Publish an episode
1. Add or update the record in `lib/content/episodes.ts`. Keep the slug for an existing episode URL.
2. Add the approved artwork to `public/episodes/`, set `thumb`, and enter the verified YouTube video ID in `youtubeId`.
3. Set `status` to `"live"` once the video is public. The gallery removes the Incoming label, the sitemap includes the episode, and the highest published episode number becomes the homepage feature.
4. Run `npm run lint` and `npm run build`, then review the homepage, gallery, and new player locally.

## Future sections
- Reprogramming, Sessions, and Flight Deck page code is retained. Temporary redirects in `next.config.ts` hide those routes while the sections are unavailable.
- Restore resource download links when the PDFs are ready. Enable newsletter signup only after a working signup endpoint is configured and verified.
- The original plan also tracks a Flight Deck app at `/deck.html` and a dedicated 1200×630 share card.

## Podcast and free publication
- Podcast episodes are distinct from the ten Transmissions. Add only verified public podcast episodes, each no longer than 15 minutes, to `podcastEpisodes`.
- The chapter linked on `/podcast` is identified as Transmission X, starting at 5:08. It is not listed as a podcast release.
- No Substack publisher or free subscription URL is verified yet. The existing browser session is signed out. Sign in to the existing account, verify the publisher and its free subscription page, and set `COMMUNITY.subscribeUrl` only then.
- While that field is empty, the public site explains that email signup is not open. It collects no email addresses. The retained legacy form also displays an unavailable state without a configured endpoint.

## Design and motion
The January direction supersedes the earlier visual lock. The original ink, horizon, frequency, lift, cloud, haze and scarce amber palette remains in `app/globals.css`.
The navigation instrument uses CSS 3D geometry with pointer springs. It has a pause control, stops its loop when offscreen or hidden, and renders a static composition for reduced motion. No WebGL download is required. Content and core links remain available with JavaScript disabled.

## Rollback
The pre-release production commit is `d84c109b61decdbd92cee49af116d10ce1e91f77`.
The dimensional release is one isolated commit. Reverting that release commit on `main` restores the prior source and retriggers Vercel. Preserve later work if other commits have landed. The prior production deployment also remains in Vercel history.
