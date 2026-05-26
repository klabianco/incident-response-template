# Incident Response Template

A reusable Next.js codebase for spinning up an unofficial, public-facing
status page during a localized emergency — chemical incident, wildfire,
flood, hazmat. Built and battle-tested during the May 2026 Garden Grove MMA
tank response, archived at
[gardengrove.vercel.app](https://gardengrove.vercel.app).

This repo contains:

- **An archived snapshot** of the Garden Grove site (the `main` branch, which
  is what gets deployed). API routes are removed; dynamic feeds read from
  static JSON snapshots committed under `public/snapshot/`. The deployed
  build is fully static — zero serverless functions.
- **A reuse inventory** at [`docs/TODO-REUSE.md`](docs/TODO-REUSE.md)
  describing what's already generic, what's incident-specific, and roughly
  how much work it takes to retarget the codebase for the next incident.

## What's in here

| Path | What it is |
|---|---|
| `app/page.tsx` | Single-page layout — banner, map, live updates, news, FAQ, etc. |
| `app/components/` | All sections; most are generic and incident-agnostic |
| `app/data.ts` | Incident facts (facility, address, people, shelters, zone, etc.) |
| `app/i18n/` | English / Spanish / Vietnamese strings + locale context |
| `public/snapshot/` | Frozen JSON for feeds (news, twitter timeline, evac zone, community observations) |
| `scripts/` | Local-Mac cron helpers used during the live incident (Twitter scraper, Whisper transcription, translate-and-commit). Not used by the archived deployment |
| `docs/TODO-REUSE.md` | Full reuse map — what to swap for a new incident |
| `docs/archive/` | Periodic snapshots of major moments during the live response |

## Architectural overview (for the live mode)

While running live, the site was a Next.js App Router app on Vercel with a
small set of API routes that aggregated from public sources:

- `/api/feed` — Google News RSS aggregation
- `/api/observe` + `/api/observe/aggregate` — anonymous community
  observations (Vercel Blob-backed), with city/kind/time-window aggregates
- `/api/x/timeline` + `/api/x/sync` — Twitter/X scraping via
  [rettiwt-api](https://github.com/Rishikant181/Rettiwt-API), driven by a
  local launchd cron that polled every 5 minutes and pushed snapshots into
  Vercel Blob
- `/api/zone` — Overpass API → polygon for the evacuation zone
- `/api/geocode` — Nominatim proxy for the "am I in the zone?" address check
- `/api/report` — correction-report intake form

These routes were removed before archiving. To revive the dynamic mode for a
new incident, restore them from git history (or copy from the live incident's
deploy log) — they're mostly stateless and self-contained.

## Reusing this for a new incident

See [`docs/TODO-REUSE.md`](docs/TODO-REUSE.md) — it documents what
specifically needs to change. The short version:

1. Fork or clone this repo.
2. Edit `app/data.ts` with the new incident's facts.
3. Edit `app/i18n/*.json` (~270 keys are content; ~30 are universal UI).
4. Update pinned reporter URLs in `app/components/LiveUpdates.tsx`.
5. Restore API routes from history (or trim to only those you need).
6. Point your local cron at the new primary source (see `scripts/sync-ocfa.mjs`).
7. Deploy to Vercel; alias to your domain.

Estimated effort to retarget cleanly is ~7–8 hours; less if you don't need
multilingual or community observation features.

## License

[MIT](LICENSE) — do whatever's useful in an emergency. No warranty.

## Acknowledgments

The Garden Grove deployment relied on public reporting from OCFA, NBC LA,
local reporters (especially @alexdatig), and the residents who submitted
anonymous observations. The code is open; the journalism that filled it is
theirs.
