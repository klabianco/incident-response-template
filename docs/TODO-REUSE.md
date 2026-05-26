# Reuse inventory — what needs to happen to make this codebase a template

This is the map for refactoring this codebase into a reusable incident-response
site template. Written during the active Garden Grove MMA incident; some files
will continue to evolve. Don't refactor anything load-bearing while an active
site is using the codebase.

## Quick summary

**Already reusable as-is:** ~70% of the components and all the API endpoints.
The fetching/caching/cron/Whisper/i18n architecture, the community-reports
pipeline, the report form + admin panel, the X/Twitter media pipeline — all
generic.

**Needs config extraction:** incident facts (`data.ts`), pinned reporter URLs,
cron scraper target. Maybe 4 hours of work.

**Needs content swap per incident:** i18n files (~300 keys, most are
content). Maybe 3-6 hours per incident, depending on translation lift.

**Needs opt-in flags:** Countdown (heating-rate model), NearbyFacilities (EPA
TRI specific), some FAQ entries. These apply to chemical incidents; would be
omitted or replaced for wildfires/earthquakes/etc.

## Files by reusability

### Reusable infrastructure (zero changes for new incident)

- `app/api/feed/route.ts` — RSS news aggregator (Google News + others)
- `app/api/geocode/route.ts` — Nominatim address-to-coords proxy
- `app/api/observe/route.ts` — Community observation submission
- `app/api/observe/aggregate/route.ts` — Anonymized aggregation
- `app/api/report/route.ts` — Correction/report form
- `app/api/x/route.ts` — Single-tweet hydration via fxtwitter
- `app/api/x/media/route.ts` — Twitter media proxy (likely unused post-iframe)
- `app/api/x/sync/route.ts` — Cron push endpoint (generic — accepts any handle)
- `app/api/x/timeline/route.ts` — Timeline reader from blob
- `app/api/zone/route.ts` — Evacuation polygon (uses Overpass API)
- `app/i18n/context.tsx` — Language provider + browser auto-detect
- `app/i18n/strings.ts` — Type definitions
- `app/lib/track.ts` — GA event tracking
- `middleware.ts` — Admin basic auth
- `app/admin/reports/page.tsx` — Admin report viewer
- `app/components/Banner.tsx`
- `app/components/CallTiles.tsx` — Universal "call X" tiles
- `app/components/CommunityObservations.tsx` — Universal smell/sound/sight
- `app/components/LanguageMenu.tsx` — Universal language switcher
- `app/components/LiveFeed.tsx` — Universal RSS news feed
- `app/components/LiveVideo.tsx` — Universal TV news station picker
- `app/components/QuickNav.tsx` — Universal section nav
- `app/components/ReportForm.tsx` — Universal report form
- `app/components/ShareBar.tsx` — Universal share bar
- `app/components/Shelters.tsx` — Universal (any evacuation incident)
- `app/components/ZoneSection.tsx` — Universal (address-in-zone checker)
- `scripts/deploy.sh` — Universal deploy + alias repointer
- `scripts/run-sync.sh` — Wrapper around cron sync (needs config swap below)

### Incident-specific (must be swapped per incident)

- `app/data.ts` — MIXED. Contains incident facts (INCIDENT, SHELTERS, NEARBY_FACILITIES,
  PEOPLE, TEMPERATURE_READINGS, ZONE) AND type definitions (NearbyFacility,
  Person, Shelter). Split into `incident.config.ts` (data) + `schema.ts` (types).
- `app/i18n/en.json` — Mixed structural/content (see i18n section below)
- `app/i18n/es.json`, `vi.json` — Translations of the above
- `app/components/Analysis.tsx` — STRUCTURE reusable, OUTCOMES list is incident-specific
- `app/components/PredictionHistory.tsx` — STRUCTURE reusable, snapshot array is incident-specific
- `app/components/LiveUpdates.tsx` — STRUCTURE reusable, `PINNED_REPORTERS` is hardcoded
- `app/components/NearbyFacilities.tsx` — Chemical-incident specific (EPA TRI)
- `app/components/FaqSection.tsx` — Heavily chemistry-specific
- `app/components/Countdown.tsx` — Chemical-incident specific (heating model)
- `app/components/ReturnPrediction.tsx` — STRUCTURE reusable, scenarios incident-specific
- `app/components/Tldr.tsx` — STRUCTURE reusable, content from i18n
- `app/components/People.tsx` — STRUCTURE reusable, PEOPLE list is incident-specific
- `app/components/GroundReports.tsx` — Legacy (now folded into LiveUpdates); STRUCTURE reusable
- `app/components/StatusSection.tsx` — STRUCTURE reusable, fields are incident-specific
- `app/components/SiteMap.tsx` — STRUCTURE reusable, evac polygon ENV/coords are incident-specific
- `app/components/LeafletMap.tsx` — STRUCTURE reusable, polygon-walking depends on data
- `scripts/sync-ocfa.mjs` — Hard-coded to `@OCFireAuthority`. Generalize to take handle as arg.

### Components with chemical-incident assumptions

These should become opt-in features driven by `incident.config.ts`:

| Component | Chemical assumption | Generalization path |
|---|---|---|
| `Countdown` | Heating rate model, MMA thresholds 104/140/212°F | Opt-in feature; could support other metrics (wind speed for wildfire, water level for flood) |
| `NearbyFacilities` | EPA TRI integration | Opt-in chemical-only feature; alternatives for other incident types |
| FAQ entries | "Why is it heating up?", "If it explodes" | Per-incident FAQ template |
| Status section "tempValue" | Temperature in Fahrenheit | Generic "current metric" with units |
| `ReturnPrediction` scenarios | Spill, leak, cure, BLEVE | Per-incident scenario library |

## i18n key organization

Roughly 300 keys in `en.json`. Categorize:

### Universal UI strings (~30 keys, should stay in shared i18n)

- `nav.*` — labels (Countdown, Live updates, Map, etc.) — universal navigation
- `shelters.statusOpen`, `statusFull`, `statusUnknown`, `petsChip`, `managedBy`,
  `driveHere`, `overnight`, `dayUse` — universal evacuation labels
- `share.*` — universal share copy
- `call.gardenGroveLabel`, etc. — labels universal, phone numbers data-driven
- `liveVideo.title`, `autoplayNote`, `otherCoverageLabel` — universal video labels
- Form labels: "Send", "Cancel", "Sending…", error states

### Per-incident content (~270 keys, swap entirely per incident)

- `banner.title`, `banner.sub`
- `header.activePill`, `siteLabel`
- All of `status.*` — incident facts
- All of `analysis.*` — interventions, outcomes, open questions, getting right, etc.
- All of `countdown.*` — threshold meanings, rate explanations
- All of `faq.*` — chemistry questions
- All of `tldr.*` — status snapshot
- All of `returnPrediction.*` — scenarios
- All of `zone.*` — affected streets/cities

### Approach

Split `en.json` (and translations) into:
- `i18n/shared/en.json` — universal UI labels
- `i18n/incident/en.json` — per-incident content (this gets swapped)

Component contract: `useT()` reads from both, incident overrides shared if both
have same key.

## Cron infrastructure

Current: `scripts/sync-ocfa.mjs` hard-codes `@OCFireAuthority` + scrapes
twstalker.com. Generic for any agency Twitter handle.

For reuse, add a config block at the top:

```js
const PRIMARY_SOURCE = {
  handle: process.env.SYNC_HANDLE ?? "OCFireAuthority",
  cadenceMin: 5,
  enableTranscription: true,
  enableVideoArchive: false,
};
```

Then the launchd plist can pass `SYNC_HANDLE` per deployment.

Also worth: support multiple primary sources (e.g., `@CalFire` + `@LACoFD` for a
wildfire, instead of just one agency).

## "New incident" deployment runbook (Phase 1 deliverable)

Should be a one-page `docs/NEW-INCIDENT.md` covering:

1. Fork repo to new dir / new GitHub repo
2. Edit `app/incident.config.ts`:
   - Incident name, facility, address, coords
   - Affected cities + zone
   - Hotlines
   - People
   - Shelters
   - Nearby facilities (if chemical)
   - Feature flags (countdown? cluster analysis? etc.)
3. Edit i18n content files (or use AI to fill from a brief)
4. Update pinned reporter URLs in `LiveUpdates.tsx` (or move to config)
5. Set up Vercel project + custom domain
6. Configure cron on local Mac:
   - Set `SYNC_HANDLE` for primary source
   - Adjust transcription on/off
   - Launch plist
7. Deploy
8. Smoke test: visit URL, submit a community observation, verify it appears in aggregate

## Things NOT to do (counterproductive)

- **Don't try to make this multi-tenant.** Incident sites work because they're
  dedicated. Don't run a SaaS.
- **Don't over-abstract the analysis framework.** The probability stack pattern
  is good, but trying to generalize "outcomes" too aggressively (e.g., a generic
  "Scenario Library") will make it harder, not easier, to write good content fast.
- **Don't strip the Whisper transcription pipeline.** Briefing transcripts are
  load-bearing for the analytical value. Every emergency response will need it.

## Suggested Phase 1 deliverables (post-incident)

1. **`app/incident.config.ts`** — single source of truth for incident-specific data.
   Mostly a move-and-rename from `data.ts`. ~2 hr.
2. **i18n shared/incident split** — separate universal labels from per-incident
   content. ~2 hr.
3. **`docs/NEW-INCIDENT.md` runbook** — step-by-step deployment guide. ~1 hr.
4. **Cron sync handle config** — generalize OCFA scraper. ~30 min.
5. **Feature flag scaffolding** — Countdown / NearbyFacilities / etc. opt-in via
   config. ~1 hr.
6. **Smoke test checklist** — what to verify before going live with a new
   incident. ~30 min.

Total: ~7-8 hours of focused work after the current incident resolves.

## Things to do during the active incident (zero risk)

- Continue archiving snapshots in `docs/archive/` at key moments
- Update this TODO doc as you spot incident-specific assumptions
- Take notes on what kinds of content needed updating most often (those are the
  things that should be config-driven, not hardcoded)
