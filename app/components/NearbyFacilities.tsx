"use client";

import { NEARBY_FACILITIES } from "../data";

function feetToMiles(ft: number): string {
  return (ft / 5280).toFixed(2);
}

export default function NearbyFacilities() {
  const sorted = [...NEARBY_FACILITIES].sort((a, b) => a.distFt - b.distFt);

  return (
    <section id="nearby-chemicals">
      <h2>Nearby chemical facilities — cluster risk</h2>
      <div className="countdown-meta" style={{ marginBottom: 10 }}>
        Every EPA-registered chemical-handling facility (Toxic Release Inventory)
        within ~1 mile of GKN, sorted by distance. Independent verification from
        the EPA Envirofacts database — distance computed via haversine from GKN's
        verified coordinates.
      </div>
      <div className="countdown-meta" style={{ marginBottom: 14, fontSize: 12, color: "var(--warn)" }}>
        ⚠ This changes the BLEVE worst-case considerably: if the GKN tank
        explodes, the pressure wave, radiant heat, and debris could trigger
        secondary releases at these facilities. The total inventory of
        flammable/toxic chemicals in this cluster substantially exceeds
        the 7,000 gallons of MMA in the failing tank.
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {sorted.map((f) => (
          <div
            key={f.triId ?? f.name}
            style={{
              background: "var(--panel2)",
              border: "1px solid var(--border)",
              borderLeft:
                f.chemicals.length > 0
                  ? "3px solid var(--warn)"
                  : "3px solid var(--muted)",
              borderRadius: 8,
              padding: 10,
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
              <strong style={{ fontSize: 14 }}>{f.name}</strong>
              <span
                className="kv"
                style={{ fontSize: 12, whiteSpace: "nowrap" }}
              >
                {f.distFt.toLocaleString()} ft &middot; {feetToMiles(f.distFt)} mi
              </span>
            </div>
            <div className="kv" style={{ fontSize: 12 }}>{f.address}</div>

            {f.chemicals.length > 0 && (
              <div style={{ marginTop: 8 }}>
                <div
                  className="kv"
                  style={{
                    fontSize: 11,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    marginBottom: 4,
                  }}
                >
                  Chemicals on site (most recent EPA TRI filing)
                </div>
                <table
                  style={{
                    width: "100%",
                    fontSize: 12,
                    borderCollapse: "collapse",
                  }}
                >
                  <tbody>
                    {f.chemicals.map((c) => (
                      <tr key={c.name}>
                        <td style={{ padding: "2px 8px 2px 0" }}>{c.name}</td>
                        <td
                          style={{
                            padding: "2px 8px 2px 0",
                            color: "var(--warn)",
                            fontWeight: 600,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {c.range}
                        </td>
                        <td
                          className="kv"
                          style={{
                            padding: "2px 0",
                            fontSize: 11,
                            textAlign: "right",
                          }}
                        >
                          {c.year}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {f.note && (
              <div className="kv" style={{ fontSize: 12, marginTop: 6, lineHeight: 1.45 }}>
                {f.note}
              </div>
            )}

            {f.epaRegistryId && (
              <a
                href={`https://echo.epa.gov/detailed-facility-report?fid=${f.epaRegistryId}`}
                target="_blank"
                rel="noreferrer"
                style={{ fontSize: 11, marginTop: 6, display: "inline-block" }}
              >
                EPA ECHO facility report →
              </a>
            )}
            {f.source === "community_report" && (
              <div
                className="kv"
                style={{ fontSize: 11, marginTop: 6, fontStyle: "italic" }}
              >
                📍 Identified by community report (not on EPA TRI)
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="countdown-meta" style={{ marginTop: 14, fontSize: 12 }}>
        <strong>Notes on this data:</strong> "Max on-site" is the upper bound of
        the range the facility reported having on the property at any time during
        the year. Actual current inventory may be lower (operations are likely
        shut down during the evacuation). Older years' filings may reflect
        previous operations that no longer exist. We pulled the most recent
        non-zero filing for each chemical at each facility. None of OCFA's public
        briefings have mentioned coordination with any of these facilities.
      </div>
    </section>
  );
}
