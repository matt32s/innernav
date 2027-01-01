# Save state — Inner Navigation site
## Current creative correction — 17:04 Vietnam, 1 January 2027

The exploration workspace supersedes the question-led `ea07ede` presentation. The homepage uses `ExplorationDeck` with server-rendered `Collections` slots: Transmissions, Podcast and Deeper. JavaScript enhances ordinary route anchors into keyboard-operable section tabs with shareable hashes; native pages remain available without it. Episode pages use original titles, hooks and descriptions, without recognition mappings or added private prompts. The historical `lib/content/journey.ts` is unmounted.

The compact `NavigationSphere` is restored from the original CSS 3D geometry. It now uses native React and CSS variables rather than Motion imports. Its rotation starts paused until IntersectionObserver confirms visibility, pauses offscreen or in a hidden tab, and becomes static under reduced motion or without JavaScript. Its accessible control reserves layout space. Other motion utilities and full-screen grain remain unmounted. Readability floors remain 18px body, 16px action labels and 48px standalone controls, with short 320×568 and enlarged-text checks.

Podcast is still a separate forthcoming format; the existing native 5:08 link remains a Transmission X chapter. Deeper offers the verified existing YouTube discussion, with honest closed email/Substack status until the genuine destination returns. No reflection answers, emails or fake subscriptions are collected. General share art must show this collection identity, preserving prior captures as historical assets.

The prior live `ea07ede` revision is rollback for this release. Local `22b9976` was a short-phone refinement of the rejected layout and was never deployed. Exact release, checks, independent Growth handoff and limitations belong in `WEBSITE_EXPLORATION_DECK_20270101.json` under the January workspace's `website-owner-records`.

## Content conventions
- `EpisodeCard` supplies responsive image sizes matching the three-column desktop and single-column phone collection. Preserve the original assets; let the image pipeline serve the appropriate variant. Shared `EpisodeBanner` retains its separate default for other contexts. Update hints alongside actual grid breakpoint changes.
- Content pattern: typed .ts files in lib/content; pages import, never hardcode episode data.
- Design tokens: Tailwind v4 @theme in app/globals.css → utilities bg-ink/text-cloud/border-frequency etc.
- Component classes (.in-btn, .in-card, .in-label, .in-display, .in-input) live in globals.css, not Tailwind plugins.
- Episode player logic: live+youtubeId → local poster with a native watch link, then embed only after intent; live w/o id → channel CTA; incoming → banner state. Page composition is in app/transmission/[slug]/page.tsx; player state is isolated in components/VideoPlayer.tsx.
- The gallery shows all episode records with an Incoming label for unpublished ones. The sitemap uses live records with a YouTube ID. Homepage and direct collection share the approved ordered catalogue; the beginning remains Episode I.
- Font: geist npm package (NOT next/font/google — blocked fetch + slower). Variable: --font-geist-sans.
- params are Promise<> in Next 16 dynamic routes — always await.

## Historical 1 January 2027 dimensional release (f8d222c)
- Mateo authorized the new dimensional design and deployment. Original palette and episode slugs remain. IX `_hHD1-JSWL0` and X `7VMG5pfd9Rc` are verified public releases. X is titled The Remembrance and is the homepage feature.
- The original publication covers for IX and X are served at `/episodes/the-integration-protocol.jpg` and `/episodes/the-remembrance.png`. I–VIII retain their existing assets.
- `NavigationSphere` uses actual CSS 3D transforms, Motion pointer springs and a pause control. Offscreen or hidden scenes pause. Reduced motion is static. The decorative halo is clipped at its own scene boundary.
- `/podcast` and `/community` are separate routes. Podcast data lives in `lib/content/publications.ts` and is empty until actual podcast episodes publish. The existing X chapter at 308 seconds is explicitly identified as a Transmission.
- The existing Substack browser is signed out and no verified publisher URL was found. `COMMUNITY.subscribeUrl` stays null. The public page clearly states signup is not open. No simulated success is possible in the retained legacy form.
- Next 16.5.3 and React 19.2.9 replace vulnerable older releases. The compatible transitive dependency refresh reported zero known audit findings.
- Rollback source is `d84c109b61decdbd92cee49af116d10ce1e91f77`. Work was isolated in `codex/dimensional-site-20270101` to keep other production lanes untouched.
- Local verification passed the 24-page production build, lint, dependency audit, responsive geometry, keyboard menu, motion pause, reduced-motion and no-JavaScript checks. X playback and English captions were observed in a signed-out mobile browser. The Podcast chapter uses a local clickable cover linked to the verified 5:08 YouTube chapter.

## Earlier metadata preparation, included in the visitor-first release
- Community and Podcast metadata descriptions are evergreen, without availability claims that could become stale when a verified subscription URL or first podcast episode is added.
- Share metadata uses `lib/metadata.ts` for explicit canonical, Open Graph and Twitter fields. The earlier preparation used `/site-share.png`, an unchanged 1440×1000 capture of the dimensional hero, preserved as an asset. The visitor-first release uses `/site-share-community.png`, an unchanged 1200×630 capture of its new homepage. Individual Transmissions retain their own artwork, title and synopsis on both social formats.
- Read-only public HTML checks confirmed the deployed Community, Podcast and archive pages inherited homepage social fields. The local fix passed 286 rendered assertions over 16 routes, plus build and lint. Visible page bodies, components, styles and existing assets matched the released source after line-ending normalization. Exact evidence is retained in `website-qa/metadata-maintenance` in the local workspace.
- The Substack destination is still unverified. Signed-out mobile signup must be tested against the genuine free opt-in route when that destination is available. This preparation does not enable signup or request another sign-in.
- Before enabling genuine signup, verify one private signed-out mobile preview of the exact free opt-in journey. The visitor-first release includes this metadata patch under the later functional-release authority and requires a public share-tag recheck.
- Other episode upload dates remain optional maintenance and require verified source dates.

## Retained motion utilities (NavigationSphere exception described above)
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
- TuneIn — retained h1/h2/eyebrow reveal. Current Eyebrow is plain server-rendered text.
- AmberPulse — breathing amber dot (nav + divider centerpoints), CSS keyframes.
- app/template.tsx now returns its children directly. The earlier VHS route glitch was removed in the visitor-first release.
- Altimeter and FilmGrain are retained source, unmounted from layout.
- StaticShimmer — dead-signal flicker on incoming EpisodeBanner only; live stays still.
- Datalink and its legacy RewireForm are retained source, unmounted from public pages.
Current global CSS provides static layout, readable typography, focus states and responsive controls. Old motion classes are no longer part of the public experience.

## Historical visitor-first release — ea07ede, superseded at 17:04

Mateo's 15:47 Vietnam direction on 1 January authorizes a substantive visitor-first redesign and deployment. It supersedes the earlier emphasis on 3D spectacle and permits a functional release with honest closed signup. Social v01 and Growth's completed QA handoff were opened; exact hashes and bounded acceptance are in the website-owned redesign receipt. Their proposals informed the two VIII/X entry points, optional private reflection and useful continuation. Existing episode descriptions, slugs, IDs and artwork remain unchanged.

Public pages are server rendered. Only the accessible mobile menu and intent-loaded video player require client interaction. No decorative motion or YouTube embed is mounted before intent. Body text is at least 18px, action labels 16px, standalone targets 48px. A working YouTube discussion route replaces the closed signup loop; the absent email destination and absent Podcast release remain explicit. No reflection answers or emails are collected.

Verify the current release with build, lint, actual private mobile/desktop paths, zoom, keyboard, no-JavaScript, rendered metadata and matched cold-profile production measurements. Full methodology, rollback and recipient return rules are in WEBSITE_WORKFLOW.md. Earlier measurements below are historical, not a current acceptance result.

## Website-owned instruction and interface audit
`AGENTS.md` preserves the generated Next guide and adds website-only scope. `WEBSITE_WORKFLOW.md` is the current source/receipt/attribution/release procedure. At the earlier audit, the deployed application was `f8d222c` and metadata commits `0def6a4` and `00b963c` were local. The later visitor-first release includes those patches. Check its website-owned release receipt for the actual deployed revision.

POD01 revision 0 is preparation only. The website-owned intake receipt records an actual source read with HOLD for approved public material and the genuine destination. No new recipient acceptance by another owner is inferred. Substack authentication/destination and the existing analytics property/event definitions remain unresolved. No accepted UTM taxonomy was found. QA sample traffic and null metrics remain separate from audience results.

The 1 January audit's public links, query behavior, native-tool status and non-mutating sample evidence are under `C:/Users/Mateo Barragan/Documents/Codex/2027-01-01/new-chat/website-qa/connecting-loop-audit`. Shared Operations/Brain instructions and rollups retain their existing owners.
