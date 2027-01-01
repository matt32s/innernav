# Save state — Inner Navigation site
- Content pattern: typed .ts files in lib/content; pages import, never hardcode episode data.
- Design tokens: Tailwind v4 @theme in app/globals.css → utilities bg-ink/text-cloud/border-frequency etc.
- Component classes (.in-btn, .in-card, .in-label, .in-display, .in-input) live in globals.css, not Tailwind plugins.
- Episode player logic: live+youtubeId → embed; live w/o id → channel CTA; incoming → banner state. All in app/transmission/[slug]/page.tsx.
- The gallery shows all episode records with an Incoming label for unpublished ones. The sitemap and homepage feature use live records with a YouTube ID, ordered by episode number.
- Font: geist npm package (NOT next/font/google — blocked fetch + slower). Variable: --font-geist-sans.
- params are Promise<> in Next 16 dynamic routes — always await.

## 1 January 2027 dimensional release
- Mateo authorized the new dimensional design and deployment. Original palette and episode slugs remain. IX `_hHD1-JSWL0` and X `7VMG5pfd9Rc` are verified public releases. X is titled The Remembrance and is the homepage feature.
- The original publication covers for IX and X are served at `/episodes/the-integration-protocol.jpg` and `/episodes/the-remembrance.png`. I–VIII retain their existing assets.
- `NavigationSphere` uses actual CSS 3D transforms, Motion pointer springs and a pause control. Offscreen or hidden scenes pause. Reduced motion is static. The decorative halo is clipped at its own scene boundary.
- `/podcast` and `/community` are separate routes. Podcast data lives in `lib/content/publications.ts` and is empty until actual podcast episodes publish. The existing X chapter at 308 seconds is explicitly identified as a Transmission.
- The existing Substack browser is signed out and no verified publisher URL was found. `COMMUNITY.subscribeUrl` stays null. The public page clearly states signup is not open. No simulated success is possible in the retained legacy form.
- Next 16.5.3 and React 19.2.9 replace vulnerable older releases. The compatible transitive dependency refresh reported zero known audit findings.
- Rollback source is `d84c109b61decdbd92cee49af116d10ce1e91f77`. Work was isolated in `codex/dimensional-site-20270101` to keep other production lanes untouched.
- Local verification passed the 24-page production build, lint, dependency audit, responsive geometry, keyboard menu, motion pause, reduced-motion and no-JavaScript checks. X playback and English captions were observed in a signed-out mobile browser. The Podcast chapter uses a local clickable cover linked to the verified 5:08 YouTube chapter.

## Prepared for the next genuine signup release
- Community and Podcast metadata descriptions are evergreen, without availability claims that could become stale when a verified subscription URL or first podcast episode is added.
- Share metadata uses `lib/metadata.ts` for explicit canonical, Open Graph and Twitter fields. General pages reuse `/site-share.png`, an unchanged 1440×1000 capture of the deployed January hero. It includes a thin scrollbar and is not a separately commissioned card. Individual Transmissions retain their own artwork, title and synopsis on both social formats.
- Read-only public HTML checks confirmed the deployed Community, Podcast and archive pages inherited homepage social fields. The local fix passed 286 rendered assertions over 16 routes, plus build and lint. Visible page bodies, components, styles and existing assets matched the released source after line-ending normalization. Exact evidence is retained in `website-qa/metadata-maintenance` in the local workspace.
- The Substack destination is still unverified. Signed-out mobile signup must be tested against the genuine free opt-in route when that destination is available. This preparation does not enable signup or request another sign-in.
- Before the next genuine signup release, verify one private signed-out mobile preview of the genuine free opt-in journey. After deployment, recheck the public share tags. This patch remains local with the existing evergreen preparation.
- Other episode upload dates remain optional maintenance and require verified source dates.

## Motion system (motion@12, import from "motion/react")
Rule: all motion is transform/opacity only (one sanctioned 0.7s blur pass in TuneIn,
letter-spacing in TuneIn/boot by spec) and every component guards useReducedMotion():
reduced renders final state instantly, mounts nothing animated, skips the boot.
CSS loops (.in-amber-pulse, .in-static-shimmer, .in-cursor-blink) are also killed in
the prefers-reduced-motion block in globals.css. Reveals fire once (viewport once:true).

Inventory (components/motion/ unless noted):
- BootSequence is retained and currently unmounted by the root layout. Its session flag and implementation remain available for an explicitly scoped future use.
- FrequencyWave is retained and currently unused by the dimensional homepage.
- SignalScan — section reveal wrapper: 1px frequency line sweeps, children stagger 80ms.
  Pass grid classes via className to stagger cards; itemClassName styles wrappers.
- TuneIn — h1/h2/eyebrow resolve from blur + wide tracking; Eyebrow (Footer.tsx) uses it.
- AmberPulse — breathing amber dot (nav + divider centerpoints), CSS keyframes.
- app/template.tsx — VHS route glitch, entry-only, <250ms: jitter + frequency/signal
  tint flashes + grain spike. Ghosts are tint overlays, not DOM copies (by choice).
- Altimeter — fixed right-edge FL000-FL370 scroll tape, lg+ only, rAF-throttled (layout).
- StaticShimmer — dead-signal flicker on incoming EpisodeBanner only; live stays still.
- Datalink is active in the episode-page eyebrow. Its legacy RewireForm use is retained but that form is currently unmounted.
Card lift is pure CSS: .in-episode-card / .in-episode-numeral in globals.css.

## Website-owned instruction and interface audit
`AGENTS.md` preserves the generated Next guide and adds website-only scope. `WEBSITE_WORKFLOW.md` is the current source/receipt/attribution/release procedure. Canonical application remains deployed `f8d222c`; the review branch holds `0def6a4` and `00b963c`. Repository instruction reconciliation is local documentation work.

POD01 revision 0 is preparation only. The website-owned intake receipt records an actual source read with HOLD for approved public material and the genuine destination. No new recipient acceptance by another owner is inferred. Substack authentication/destination and the existing analytics property/event definitions remain unresolved. No accepted UTM taxonomy was found. QA sample traffic and null metrics remain separate from audience results.

The 1 January audit's public links, query behavior, native-tool status and non-mutating sample evidence are under `C:/Users/Mateo Barragan/Documents/Codex/2027-01-01/new-chat/website-qa/connecting-loop-audit`. Shared Operations/Brain instructions and rollups retain their existing owners.
