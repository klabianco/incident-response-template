"use client";

import { HOTLINES, SHELTERS, type Shelter, type ShelterStatus } from "../data";
import { useT } from "../i18n/context";
import { track } from "../lib/track";

function statusColor(s: ShelterStatus): string {
  if (s === "open") return "#4ade80";
  if (s === "full") return "#ff5252";
  return "#ffb020";
}

function ShelterCard({ s }: { s: Shelter }) {
  const { t } = useT();
  const q = encodeURIComponent(`${s.address}, ${s.city}, CA`);
  const statusLabel =
    s.status === "open" ? t("shelters.statusOpen") :
    s.status === "full" ? t("shelters.statusFull") :
    t("shelters.statusUnknown");

  return (
    <div
      style={{
        background: "var(--panel2)",
        border: "1px solid var(--border)",
        borderRadius: 10,
        padding: 12,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 8,
          marginBottom: 6,
        }}
      >
        <div style={{ fontWeight: 600 }}>{s.name}</div>
        <span
          style={{
            background: statusColor(s.status),
            color: s.status === "open" ? "#0f1115" : "#fff",
            fontSize: 10,
            fontWeight: 700,
            padding: "2px 6px",
            borderRadius: 4,
            whiteSpace: "nowrap",
          }}
        >
          {statusLabel}
        </span>
      </div>
      <div className="kv" style={{ fontSize: 13 }}>
        {s.address}
        <br />
        {s.city}, CA
      </div>

      {(s.phone || s.petsAllowed || s.hours) && (
        <div style={{ marginTop: 8, display: "flex", flexWrap: "wrap", gap: 6 }}>
          {s.phone && (
            <a
              href={`tel:${s.phone}`}
              onClick={() => track("shelter_call", { shelter: s.name })}
              style={{
                background: "var(--panel)",
                border: "1px solid var(--border)",
                borderRadius: 999,
                padding: "3px 10px",
                fontSize: 12,
                textDecoration: "none",
                color: "var(--fg)",
              }}
            >
              📞 {s.phone}
            </a>
          )}
          {s.petsAllowed && (
            <span
              style={{
                background: "var(--panel)",
                border: "1px solid var(--border)",
                borderRadius: 999,
                padding: "3px 10px",
                fontSize: 12,
              }}
              title={s.petsNote ?? ""}
            >
              {t("shelters.petsChip")}
            </span>
          )}
          {s.hours && (
            <span
              style={{
                background: "var(--panel)",
                border: "1px solid var(--border)",
                borderRadius: 999,
                padding: "3px 10px",
                fontSize: 12,
              }}
            >
              🕗 {s.hours}
            </span>
          )}
        </div>
      )}

      {s.managedBy && (
        <div className="kv" style={{ fontSize: 11, marginTop: 6 }}>
          {t("shelters.managedBy")} {s.managedBy}
        </div>
      )}
      {s.petsNote && (
        <div className="kv" style={{ fontSize: 11, marginTop: 2 }}>
          {s.petsNote}
        </div>
      )}
      {s.note && (
        <div style={{ fontSize: 12, marginTop: 6, color: "var(--warn)" }}>
          {s.note}
        </div>
      )}

      {s.status !== "full" && (
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${q}&travelmode=driving`}
          target="_blank"
          rel="noreferrer"
          onClick={() => track("shelter_directions", { shelter: s.name })}
          style={{
            display: "inline-block",
            marginTop: 10,
            background: "var(--accent)",
            color: "#0f1115",
            fontWeight: 600,
            padding: "6px 12px",
            borderRadius: 6,
            fontSize: 13,
            textDecoration: "none",
          }}
        >
          {t("shelters.driveHere")}
        </a>
      )}
    </div>
  );
}

export default function Shelters() {
  const { t } = useT();
  const overnight = SHELTERS.filter((s) => s.kind !== "care_center");
  const dayUse = SHELTERS.filter((s) => s.kind === "care_center");

  return (
    <section>
      <h2>{t("shelters.title")}</h2>
      <div className="countdown-meta" style={{ marginBottom: 10 }}>
        {t("shelters.verifiedNote", { phone: HOTLINES.ocPublicInfo.number })
          .split(HOTLINES.ocPublicInfo.number)
          .flatMap((seg, i, arr) =>
            i < arr.length - 1
              ? [
                  <span key={`s${i}`}>{seg}</span>,
                  <a key={`l${i}`} href={`tel:${HOTLINES.ocPublicInfo.number}`}>
                    {HOTLINES.ocPublicInfo.number}
                  </a>,
                ]
              : [<span key={`s${i}`}>{seg}</span>]
          )}
      </div>

      <div
        style={{
          background: "rgba(74, 222, 128, 0.10)",
          border: "1px solid rgba(74, 222, 128, 0.35)",
          borderRadius: 8,
          padding: "8px 12px",
          fontSize: 13,
          marginBottom: 8,
        }}
      >
        {t("shelters.uberCallout")}
      </div>

      <div
        style={{
          background: "rgba(125, 178, 255, 0.08)",
          border: "1px solid rgba(125, 178, 255, 0.30)",
          borderRadius: 8,
          padding: "8px 12px",
          fontSize: 13,
          marginBottom: 12,
        }}
      >
        {t("shelters.nguyenCallout")}
      </div>

      <h3 style={{ fontSize: 13, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.05em", margin: "6px 0 8px" }}>
        {t("shelters.overnight")}
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 10,
          marginBottom: 16,
        }}
      >
        {overnight.map((s) => (
          <ShelterCard key={s.name} s={s} />
        ))}
      </div>

      {dayUse.length > 0 && (
        <>
          <h3 style={{ fontSize: 13, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.05em", margin: "6px 0 8px" }}>
            {t("shelters.dayUse")}
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 10,
            }}
          >
            {dayUse.map((s) => (
              <ShelterCard key={s.name} s={s} />
            ))}
          </div>
        </>
      )}

      <div className="countdown-meta" style={{ marginTop: 12, fontSize: 12 }}>
        {t("shelters.otherOptions")}
      </div>
    </section>
  );
}
