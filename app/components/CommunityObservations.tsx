"use client";

import { useEffect, useState } from "react";

type Kind = "smell" | "sound" | "sight" | "nothing";
type City =
  | "garden_grove"
  | "cypress"
  | "westminster"
  | "buena_park"
  | "anaheim"
  | "stanton"
  | "outside_zone"
  | "unknown";

type Aggregate = {
  fetchedAt: string;
  windows: {
    h1: { total: number; byKind: Record<Kind, number>; byCity: Record<string, number> };
    h6: { total: number; byKind: Record<Kind, number>; byCity: Record<string, number> };
    h24: { total: number; byKind: Record<Kind, number>; byCity: Record<string, number> };
  };
};

const CITY_LABELS: Record<City, string> = {
  garden_grove: "Garden Grove",
  cypress: "Cypress",
  westminster: "Westminster",
  buena_park: "Buena Park",
  anaheim: "Anaheim (W)",
  stanton: "Stanton",
  outside_zone: "Outside the zone",
  unknown: "Not sure",
};

const KIND_LABELS: Record<Kind, string> = {
  smell: "🌫 Smell",
  sound: "🔊 Sound",
  sight: "👁 Visible",
  nothing: "✓ Nothing unusual",
};

export default function CommunityObservations() {
  const [data, setData] = useState<Aggregate | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch("/snapshot/observations.json");
        const json = (await res.json()) as Aggregate;
        if (!cancelled) setData(json);
      } catch {
        // silent fail
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const h1 = data?.windows.h1;
  const h24 = data?.windows.h24;

  return (
    <section id="community-reports">
      <h2>👥 Community reports</h2>

      <div className="countdown-meta" style={{ marginBottom: 12 }}>
        Anonymous observations from people inside and around the evacuation zone.
        Counts only — no individual reports are published. Helps fill the gaps
        between official monitoring stations.
      </div>

      {/* Aggregate display */}
      {data && (
        <div
          style={{
            background: "var(--panel2)",
            border: "1px solid var(--border)",
            borderRadius: 10,
            padding: 12,
            marginBottom: 14,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "var(--muted)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              marginBottom: 8,
            }}
          >
            In the last hour
          </div>
          {h1 && h1.total > 0 ? (
            <>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
                  gap: 8,
                  marginBottom: 10,
                }}
              >
                {(Object.keys(KIND_LABELS) as Kind[]).map((k) => (
                  <div
                    key={k}
                    style={{
                      background: "var(--panel)",
                      border: "1px solid var(--border)",
                      borderRadius: 6,
                      padding: "8px 10px",
                    }}
                  >
                    <div style={{ fontSize: 12, color: "var(--muted)" }}>{KIND_LABELS[k]}</div>
                    <div style={{ fontSize: 22, fontWeight: 700, marginTop: 2 }}>
                      {h1.byKind[k] ?? 0}
                    </div>
                  </div>
                ))}
              </div>
              {Object.keys(h1.byCity).length > 0 && (
                <div className="kv" style={{ fontSize: 12 }}>
                  By city:{" "}
                  {(Object.keys(h1.byCity) as City[])
                    .sort((a, b) => h1.byCity[b] - h1.byCity[a])
                    .map((c) => `${CITY_LABELS[c] ?? c} (${h1.byCity[c]})`)
                    .join(" · ")}
                </div>
              )}
            </>
          ) : (
            <div className="kv" style={{ fontSize: 13 }}>
              No reports in the last hour yet.
            </div>
          )}

          {h24 && h24.total > 0 && (
            <div className="kv" style={{ fontSize: 12, marginTop: 8, paddingTop: 8, borderTop: "1px solid var(--border)" }}>
              Last 24 hours: <strong>{h24.total}</strong> total reports
              {" · "}
              {(Object.keys(KIND_LABELS) as Kind[])
                .filter((k) => (h24.byKind[k] ?? 0) > 0)
                .map((k) => `${KIND_LABELS[k]} ${h24.byKind[k]}`)
                .join(" · ")}
            </div>
          )}
        </div>
      )}

      {/* Submission form — disabled in archived mode */}
      <div
        style={{
          background: "var(--panel)",
          border: "1px dashed var(--border)",
          borderRadius: 10,
          padding: 14,
          color: "var(--muted)",
          fontSize: 13,
        }}
      >
        Submissions closed — this site is archived. Counts above are a final
        snapshot from May 26, 2026.
      </div>
    </section>
  );
}
