"use client";

export type SnapshotOutcome = {
  label: string;
  odds: string;
};

export type PredictionSnapshot = {
  /** ISO timestamp of when this estimate was made */
  timestamp: string;
  /** Short human label e.g. "Initial estimate" or "After Covey 5:58 PM update" */
  label: string;
  /** One-line summary of what changed in this revision */
  summary: string;
  /** The 5 outcome estimates, in display order */
  outcomes: SnapshotOutcome[];
};

/**
 * Chronological list of every probability estimate I've published.
 * Latest entry is what's shown prominently in the Analysis section.
 * Earlier entries appear in the collapsible "Prediction history" below.
 *
 * Append a new snapshot here when revising; do not edit older ones.
 */
export const PREDICTION_HISTORY: PredictionSnapshot[] = [
  {
    timestamp: "2026-05-23T15:30:00-07:00",
    label: "Initial estimate",
    summary:
      "First analysis after the Saturday morning OCFA briefing confirmed the temperature was rising (90°F, +1°F/hr) and the manufacturer chemists weren't yet publicly visible.",
    outcomes: [
      { label: "Controlled spill (firefighters' preferred path)", odds: "~50%" },
      { label: "Uncontrolled slow leak", odds: "~25%" },
      { label: "Cooling holds, they ride it out", odds: "~10–15%" },
      { label: "BLEVE (explosion)", odds: "~5–10%" },
    ],
  },
  {
    timestamp: "2026-05-23T17:15:00-07:00",
    label: "After learning about the 15k second tank",
    summary:
      "Transcribed Covey's morning briefing revealed a second 15,000-gal tank near the failing one, plus that manufacturer chemists were already on-site. Added the explicit \"controlled cure\" outcome.",
    outcomes: [
      { label: "Controlled spill", odds: "~50%" },
      { label: "Controlled cure — slow polymerization without rupture", odds: "~20%" },
      { label: "Uncontrolled slow leak", odds: "~15%" },
      { label: "Cooling holds, they ride it out", odds: "~5–8%" },
      { label: "BLEVE (explosion)", odds: "~8–12%" },
    ],
  },
  {
    timestamp: "2026-05-23T18:30:00-07:00",
    label: "After Covey 5:58 PM update",
    summary:
      "Covey: state-level experts brought in, drones poll every 10 min, strategy shifted from \"steer toward best failure mode\" to \"prevent any failure.\" Less likely to fail at all, and less catastrophic if it does.",
    outcomes: [
      { label: "Controlled spill", odds: "~35%" },
      { label: "Controlled cure or new intervention works", odds: "~30%" },
      { label: "Uncontrolled slow leak", odds: "~15%" },
      { label: "Cooling holds, they ride it out", odds: "~3–5%" },
      { label: "BLEVE (explosion)", odds: "~7–10%" },
    ],
  },
  {
    timestamp: "2026-05-23T20:45:00-07:00",
    label: "After verifying Goodwin Co. cascade risk",
    summary:
      "Independent reporter Alex Datig flagged Goodwin Co. (chemical contract manufacturer ~0.4 mi SW). Verified via EPA TRI: they store methanol, IPA, ammonia, and other flammables. BLEVE probability unchanged but severity worsened — a GKN explosion could cascade into a larger event at Goodwin's facility.",
    outcomes: [
      { label: "Controlled spill", odds: "~35%" },
      { label: "Controlled cure or new intervention works", odds: "~30%" },
      { label: "Uncontrolled slow leak", odds: "~15%" },
      { label: "Cooling holds, they ride it out", odds: "~3–5%" },
      { label: "BLEVE (now with potential cascade)", odds: "~7–10%" },
    ],
  },
  {
    timestamp: "2026-05-23T21:30:00-07:00",
    label: "After 12-facility cluster + 9 PM silence-on-tank signal",
    summary:
      "EPA Envirofacts query found 12 TRI-listed chemical facilities within 1 mi of GKN, not just Goodwin. The 9:18 PM CRITICAL UPDATE was delivered by AQMD + EPA on air quality (clean — good news), but conspicuously skipped any tank-status update from Covey. That's the silence-on-the-number signal flagged earlier. Bumping BLEVE odds slightly up and shifting the controlled-outcomes down a touch.",
    outcomes: [
      { label: "Controlled spill", odds: "~33%" },
      { label: "Controlled cure or new intervention works", odds: "~28%" },
      { label: "Uncontrolled slow leak", odds: "~17%" },
      { label: "Cooling holds, they ride it out", odds: "~3–5%" },
      { label: "BLEVE (with cluster cascade)", odds: "~8–12%" },
    ],
  },
  {
    timestamp: "2026-05-23T23:11:00-07:00",
    label: "After Datig site report of firefighter pull-back",
    summary:
      "Alex Datig (verified-reliable; previously vetted on the Goodwin Co. find) reported from the GKN site at 11:07 PM PT that 20+ firefighters in full SCBA had her gear up, then told her it was \"too dangerous\" and they \"were planning to leave.\" Personnel withdrawal from the perimeter is the pre-failure operational playbook. Combined with CBS LA's earlier \"temperature spike\" detail and 15+ hours of silence on a public tank reading, the probability mass is shifting from controlled-cure toward slow-leak and BLEVE.",
    outcomes: [
      { label: "Controlled spill", odds: "~30%" },
      { label: "Controlled cure or new intervention works", odds: "~22%" },
      { label: "Uncontrolled slow leak", odds: "~20%" },
      { label: "Cooling holds, they ride it out", odds: "~3–5%" },
      { label: "BLEVE (with cluster cascade)", odds: "~12–18%" },
    ],
  },
  {
    timestamp: "2026-05-25T18:30:00-07:00",
    label: "Evacuation zone contracted at 6 PM PT",
    summary:
      "Following the 8 AM PT BLEVE-eliminated announcement, OCFA held a 6 PM PT press conference and contracted the evacuation zone effective immediately. Updated incident map shows the new (smaller, red-shaded) zone vs the previous (red-outlined) zone. Residents now outside the smaller zone may begin returning home. Inner perimeter remains active for cleanup and verification. The morning prediction of Tue May 26 – Thu May 28 return window is being validated in real time — outer-ring returns starting tonight, inner-ring later in the window. Probability stack holds; the resolution path is playing out as expected.",
    outcomes: [
      { label: "Tank stabilizes (cure/cooling working)", odds: "~55%" },
      { label: "Controlled spill / managed drain (still possible)", odds: "~20%" },
      { label: "Uncontrolled slow leak", odds: "~15%" },
      { label: "Cooling holds, they ride it out", odds: "~7%" },
      { label: "BLEVE (residual)", odds: "~1–3%" },
    ],
  },
  {
    timestamp: "2026-05-25T08:30:00-07:00",
    label: "RESOLUTION EVENT — OCFA: BLEVE \"off the table\"",
    summary:
      "Monday 8:03 AM PT briefing — Incident Commander Covey (alongside Interim Chief McGovern) announced \"the threat of a BLEVE is now off the table. That threat has been eliminated.\" Tank temperature now 93°F, DOWN from 100°F+ Sunday. Crack confirmed; pressure released; tank cooling. Evacuation still in place pending verification and cleanup, but the worst case is closed. The overnight recon mission worked. This is the resolution event we've been tracking against. Probability stack restructured around tank-stabilization (now dominant); BLEVE drops to residual.",
    outcomes: [
      { label: "Tank stabilizes (cure/cooling working)", odds: "~55%" },
      { label: "Controlled spill / managed drain (still possible)", odds: "~20%" },
      { label: "Uncontrolled slow leak", odds: "~15%" },
      { label: "Cooling holds, they ride it out", odds: "~7%" },
      { label: "BLEVE (residual)", odds: "~1–3%" },
    ],
  },
  {
    timestamp: "2026-05-24T22:05:00-07:00",
    label: "After Datig surfaces OCFA PIO interview (receipts)",
    summary:
      "Datig replied with the on-camera interview that was her source for \"several cracks.\" OCFA PIO Brian Yau used \"cracks\" plural multiple times AND said \"both BLEVE and spill risks are still on the table\" plus \"high risk of catastrophic failure.\" This contradicts OCFA's Twitter correction. Internal OCFA messaging inconsistency, not a Datig error. BLEVE odds re-revised up to ~17–22% — the Twitter correction may be damage control rather than new information.",
    outcomes: [
      { label: "Controlled spill (managing leak / draining)", odds: "~32%" },
      { label: "Uncontrolled slow leak", odds: "~28%" },
      { label: "Controlled cure or new intervention works", odds: "~5%" },
      { label: "Cooling holds, they ride it out", odds: "~1–2%" },
      { label: "BLEVE (with cluster cascade)", odds: "~17–22%" },
    ],
  },
  {
    timestamp: "2026-05-24T21:45:00-07:00",
    label: "After OCFA corrects \"several cracks\" report",
    summary:
      "OCFA posted at 9:35 PM PT: there is ONE known crack on the tank, not several. The appearance of additional cracks was weather-stripping peeling on the exterior. No active leak; atmospheric monitoring confirms no chemicals leaking. This walks back the Datig-driven escalation but doesn't fully revert to the morning baseline — gauge still maxed at 100°F, McGovern's \"any time\" admission still stands, overnight mission still needed.",
    outcomes: [
      { label: "Controlled spill (managing leak / draining)", odds: "~33%" },
      { label: "Uncontrolled slow leak", odds: "~28%" },
      { label: "Controlled cure or new intervention works", odds: "~6%" },
      { label: "Cooling holds, they ride it out", odds: "~1–2%" },
      { label: "BLEVE (with cluster cascade)", odds: "~12–16%" },
    ],
  },
  {
    timestamp: "2026-05-24T20:30:00-07:00",
    label: "After Datig reports \"several cracks\" Sunday evening",
    summary:
      "Datig at the GKN site (8:13 PM PT) reported fire officials told her the tank now has \"several cracks\" — plural, not the single controlled-venting point from McGovern's morning. Additional fire hoses + engines visible for aggressive cooling. The progressive-structural-failure hypothesis (cracks-as-first-failure rather than cracks-as-relief) is now substantially more credible. BLEVE odds raised materially; cure path effectively closed.",
    outcomes: [
      { label: "Controlled spill (managing leak / draining)", odds: "~30%" },
      { label: "Uncontrolled slow leak", odds: "~30%" },
      { label: "Controlled cure or new intervention works", odds: "~4%" },
      { label: "Cooling holds, they ride it out", odds: "~1%" },
      { label: "BLEVE (with cluster cascade)", odds: "~20–25%" },
    ],
  },
  {
    timestamp: "2026-05-24T10:47:00-07:00",
    label: "After McGovern confirms tank crack relieving pressure",
    summary:
      "OCFA Interim Fire Chief TJ McGovern confirmed in his 10:47 AM PT public briefing that an overnight recon mission found a crack in the tank that may be \"relieving some of the pressure.\" This validates Datig's overnight \"presently leaking\" claim. Pressure relief materially reduces BLEVE risk (the gas can't accumulate to catastrophic levels), but confirms we are now in the slow-leak / managed-spill regime. The controlled-cure scenario is largely off the table — a leaking tank can't polymerize cleanly into a solid plug. FEMA's 14-day mass care planning now has explanatory context.",
    outcomes: [
      { label: "Controlled spill (managing the leak)", odds: "~35%" },
      { label: "Uncontrolled slow leak", odds: "~30%" },
      { label: "Controlled cure or new intervention works", odds: "~10%" },
      { label: "Cooling holds, they ride it out", odds: "~1–2%" },
      { label: "BLEVE (with cluster cascade)", odds: "~8–12%" },
    ],
  },
];

function formatWhen(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    timeZone: "America/Los_Angeles",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }) + " PT";
}

export default function PredictionHistory() {
  const older = PREDICTION_HISTORY.slice(0, -1).reverse(); // newest-first, excluding current

  if (older.length === 0) return null;

  return (
    <details style={{ marginTop: 14 }}>
      <summary
        style={{
          cursor: "pointer",
          color: "var(--accent)",
          fontSize: 13,
          padding: "4px 0",
        }}
      >
        Prediction history ({older.length} earlier {older.length === 1 ? "estimate" : "estimates"})
      </summary>

      <div className="kv" style={{ fontSize: 12, marginTop: 4, marginBottom: 10 }}>
        Earlier snapshots, newest first. Kept for context — only the current
        estimate above is the one I'd stand behind right now.
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {older.map((snap) => (
          <div
            key={snap.timestamp}
            style={{
              background: "var(--panel2)",
              border: "1px solid var(--border)",
              borderLeft: "3px solid var(--muted)",
              borderRadius: 8,
              padding: 10,
              opacity: 0.85,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                gap: 8,
                marginBottom: 4,
                flexWrap: "wrap",
              }}
            >
              <strong style={{ fontSize: 13 }}>{snap.label}</strong>
              <span className="kv" style={{ fontSize: 11 }}>{formatWhen(snap.timestamp)}</span>
            </div>
            <div className="kv" style={{ fontSize: 12, lineHeight: 1.45, marginBottom: 8 }}>
              {snap.summary}
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr auto",
                gap: "2px 12px",
                fontSize: 12,
                rowGap: 4,
              }}
            >
              {snap.outcomes.map((o, i) => (
                <div key={i} style={{ display: "contents" }}>
                  <span>{o.label}</span>
                  <span style={{ color: "var(--warn)", fontWeight: 600, whiteSpace: "nowrap" }}>
                    {o.odds}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </details>
  );
}
