# Site content archive

Frozen snapshots of i18n + data files at key moments in the incident timeline.
Useful for (a) historical record of how the site framed events as they unfolded,
and (b) future reuse of this codebase for similar incidents.

For per-deploy granularity, see git history (every deploy = a commit).
The snapshots here are curated key-moment freezes.

## Snapshots

### `2026-05-25-evac-contracted/`

State at the evac-zone-contraction event: Monday May 25, 2026, ~6:30 PM PT.

Captured shortly after OCFA contracted the evacuation zone (effective 6 PM PT)
following the 6 PM press conference at Los Alamitos. The previous zone
(Ball / Trask / Valley View / Dale) was reduced to the contracted zone
(Orangewood / Garden Grove Blvd / Knott / Dale). Outer-ring residents began
returning home that evening.

This snapshot is where we **stopped using the 5-scenario probability stack**
for the Return Prediction section. Going forward the section uses a 2-card
phased-return framing (outer ring / inner ring). The earlier 5-scenario data
(Cooling holds / Spill / Cure / Leak / BLEVE with weighted probabilities and
predicted return windows for each) lives in the `bleve-resolution/` snapshot
below.

### `2026-05-25-bleve-resolution/`

State at the resolution event: Monday May 25, 2026, ~8:30 AM PT.

Captured shortly after OCFA Incident Commander Craig Covey and Interim Fire Chief
TJ McGovern jointly announced (8:03 AM PT briefing) that "the threat of a BLEVE
is now off the table. That threat has been eliminated." Tank temperature had
dropped from 100°F+ on Sunday to 93°F on Monday. Crack confirmed; pressure
released; tank cooling.

This snapshot captures:
- The full multilingual i18n state (en/es/vi)
- The data.ts with all four temperature readings (Fri 77 → Sat 90 → Sun 100+ → Mon 93)
- The probability stack updated to reflect tank-stabilization as dominant outcome
- The "Status snapshot" framing on the home page hero (green/OK)
- All the open questions marked resolved where applicable
- The "thing to watch" section reframed for cleanup phase
- The "what they got right" addition crediting the strategy that worked

## How to use these for future incidents

1. Copy the i18n keys structure (the schema, not the content)
2. Replace incident-specific values with new-incident values
3. Re-translate to es/vi as needed
4. The component code consumes any i18n key set with the same shape
