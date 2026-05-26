"use client";

import { useT } from "../i18n/context";

type Scenario = {
  labelKey: string;
  probability: string;
  returnKey: string;
  tone: "good" | "ok" | "warn" | "bad";
};

const SCENARIOS: Scenario[] = [
  {
    labelKey: "returnPrediction.outerRingLabel",
    probability: "Released",
    returnKey: "returnPrediction.outerRingReturn",
    tone: "good",
  },
  {
    labelKey: "returnPrediction.innerRingLabel",
    probability: "Active",
    returnKey: "returnPrediction.innerRingReturn",
    tone: "warn",
  },
];

const TONE_COLORS: Record<Scenario["tone"], string> = {
  good: "var(--ok)",
  ok: "#7fb3ff",
  warn: "var(--warn)",
  bad: "var(--danger)",
};

export default function ReturnPrediction() {
  const { t } = useT();

  return (
    <section id="return-prediction" style={{ marginTop: 24 }}>
      <h2>{t("returnPrediction.title")}</h2>

      <div
        style={{
          background: "var(--panel2)",
          border: "1px solid var(--border)",
          borderRadius: 10,
          padding: "16px 18px",
          marginBottom: 12,
        }}
      >
        <div style={{ fontSize: 12, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>
          {t("returnPrediction.headlineLabel")}
        </div>
        <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.1, marginBottom: 6 }}>
          {t("returnPrediction.headlineRange")}
        </div>
        <div style={{ fontSize: 14, color: "var(--muted)" }}>
          {t("returnPrediction.headlineSub")}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 8, marginBottom: 10 }}>
        {SCENARIOS.map((s) => (
          <div
            key={s.labelKey}
            style={{
              background: "var(--panel2)",
              border: "1px solid var(--border)",
              borderLeft: `3px solid ${TONE_COLORS[s.tone]}`,
              borderRadius: 8,
              padding: 10,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, marginBottom: 4 }}>
              <strong style={{ fontSize: 14 }}>{t(s.labelKey)}</strong>
              <span style={{ color: TONE_COLORS[s.tone], fontWeight: 700, fontSize: 13, whiteSpace: "nowrap" }}>{s.probability}</span>
            </div>
            <div className="kv" style={{ fontSize: 13 }}>{t(s.returnKey)}</div>
          </div>
        ))}
      </div>

      <div className="kv" style={{ fontSize: 12, marginTop: 10, fontStyle: "italic" }}>
        {t("returnPrediction.disclaimer")}
      </div>
    </section>
  );
}
