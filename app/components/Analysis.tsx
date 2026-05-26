"use client";

import { useT } from "../i18n/context";
import PredictionHistory from "./PredictionHistory";

type Outcome = {
  labelKey: string;
  odds: string;
  whyKey: string;
};

const OUTCOMES: Outcome[] = [
  { labelKey: "analysis.outcome1Label", odds: "~20%", whyKey: "analysis.outcome1Why" },
  { labelKey: "analysis.outcome2Label", odds: "~55%", whyKey: "analysis.outcome2Why" },
  { labelKey: "analysis.outcome3Label", odds: "~15%", whyKey: "analysis.outcome3Why" },
  { labelKey: "analysis.outcome4Label", odds: "~7%", whyKey: "analysis.outcome4Why" },
  { labelKey: "analysis.outcome5Label", odds: "~1–3%", whyKey: "analysis.outcome5Why" },
];

type ListItem = { titleKey: string; noteKey: string };

const GETTING_RIGHT: ListItem[] = [
  { titleKey: "analysis.gettingRight1Title", noteKey: "analysis.gettingRight1Note" },
  { titleKey: "analysis.gettingRight2Title", noteKey: "analysis.gettingRight2Note" },
  { titleKey: "analysis.gettingRight3Title", noteKey: "analysis.gettingRight3Note" },
  { titleKey: "analysis.gettingRight4Title", noteKey: "analysis.gettingRight4Note" },
  { titleKey: "analysis.gettingRight5Title", noteKey: "analysis.gettingRight5Note" },
  { titleKey: "analysis.gettingRight6Title", noteKey: "analysis.gettingRight6Note" },
  { titleKey: "analysis.gettingRight7Title", noteKey: "analysis.gettingRight7Note" },
  { titleKey: "analysis.gettingRight8Title", noteKey: "analysis.gettingRight8Note" },
  { titleKey: "analysis.gettingRight9Title", noteKey: "analysis.gettingRight9Note" },
  { titleKey: "analysis.gettingRight10Title", noteKey: "analysis.gettingRight10Note" },
  { titleKey: "analysis.gettingRight11Title", noteKey: "analysis.gettingRight11Note" },
];

type Question = { titleKey: string; detailKey: string };

const OPEN_QUESTIONS: Question[] = [
  { titleKey: "analysis.openQuestion1Title", detailKey: "analysis.openQuestion1Detail" },
  { titleKey: "analysis.openQuestion2Title", detailKey: "analysis.openQuestion2Detail" },
  { titleKey: "analysis.openQuestion3Title", detailKey: "analysis.openQuestion3Detail" },
  { titleKey: "analysis.openQuestion4Title", detailKey: "analysis.openQuestion4Detail" },
  { titleKey: "analysis.openQuestion5Title", detailKey: "analysis.openQuestion5Detail" },
  { titleKey: "analysis.openQuestion6Title", detailKey: "analysis.openQuestion6Detail" },
  { titleKey: "analysis.openQuestion7Title", detailKey: "analysis.openQuestion7Detail" },
  { titleKey: "analysis.openQuestion8Title", detailKey: "analysis.openQuestion8Detail" },
  { titleKey: "analysis.openQuestion9Title", detailKey: "analysis.openQuestion9Detail" },
  { titleKey: "analysis.openQuestion10Title", detailKey: "analysis.openQuestion10Detail" },
  { titleKey: "analysis.openQuestion11Title", detailKey: "analysis.openQuestion11Detail" },
];

const INTERVENTIONS: ListItem[] = [
  { titleKey: "analysis.intervention1Title", noteKey: "analysis.intervention1Note" },
  { titleKey: "analysis.intervention2Title", noteKey: "analysis.intervention2Note" },
  { titleKey: "analysis.intervention3Title", noteKey: "analysis.intervention3Note" },
  { titleKey: "analysis.intervention4Title", noteKey: "analysis.intervention4Note" },
  { titleKey: "analysis.intervention5Title", noteKey: "analysis.intervention5Note" },
  { titleKey: "analysis.intervention6Title", noteKey: "analysis.intervention6Note" },
  { titleKey: "analysis.intervention7Title", noteKey: "analysis.intervention7Note" },
];

// Renders **bold** and *italic* markdown inline. Lightweight on purpose —
// only used for the two "thing to watch" paragraphs.
function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**"))
      return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (p.startsWith("*") && p.endsWith("*"))
      return <em key={i}>{p.slice(1, -1)}</em>;
    return <span key={i}>{p}</span>;
  });
}

export default function Analysis() {
  const { t } = useT();
  return (
    <section id="analysis">
      <h2>{t("analysis.title")}</h2>

      <div
        style={{
          background: "rgba(255, 82, 82, 0.10)",
          border: "1px solid rgba(255, 82, 82, 0.50)",
          color: "#ffb3b3",
          padding: "12px 14px",
          borderRadius: 8,
          fontSize: 13,
          marginBottom: 10,
        }}
      >
        <div style={{ fontWeight: 700, marginBottom: 6 }}>{t("analysis.freshAlertLabel")}</div>
        <div>{t("analysis.freshAlertBody")}</div>
      </div>

      <div
        style={{
          background: "#3a2a14",
          border: "1px solid #6b4a1f",
          color: "#ffd58a",
          padding: "10px 12px",
          borderRadius: 8,
          fontSize: 13,
          marginBottom: 12,
        }}
      >
        {t("analysis.disclaimer")}
      </div>

      <h3 style={{ fontSize: 15, margin: "10px 0 6px" }}>
        {t("analysis.interventionsTitle")}
      </h3>
      <ul style={{ paddingLeft: 18, margin: "0 0 14px" }}>
        {INTERVENTIONS.map((i) => (
          <li key={i.titleKey} style={{ marginBottom: 6 }}>
            <strong>{t(i.titleKey)}.</strong>{" "}
            <span className="kv" style={{ fontSize: 13 }}>{t(i.noteKey)}</span>
          </li>
        ))}
      </ul>

      <h3 style={{ fontSize: 15, margin: "12px 0 6px" }}>
        {t("analysis.outcomesTitle")}
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 8,
          marginBottom: 12,
        }}
      >
        {OUTCOMES.map((o) => (
          <div
            key={o.labelKey}
            style={{
              background: "var(--panel2)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: 10,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <strong style={{ fontSize: 14 }}>{t(o.labelKey)}</strong>
              <span style={{ color: "var(--warn)", fontWeight: 700, whiteSpace: "nowrap" }}>{o.odds}</span>
            </div>
            <div className="kv" style={{ fontSize: 12, lineHeight: 1.4 }}>{t(o.whyKey)}</div>
          </div>
        ))}
      </div>

      <div className="kv" style={{ fontSize: 12, fontStyle: "italic", marginBottom: 12 }}>
        {t("analysis.bleveGloss")}
      </div>

      <PredictionHistory />

      <h3 style={{ fontSize: 15, margin: "12px 0 6px" }}>
        {t("analysis.thingToWatchTitle")}
      </h3>
      <p style={{ fontSize: 14, margin: "0 0 6px" }}>
        {renderInline(t("analysis.thingToWatchP1"))}
      </p>
      <p style={{ fontSize: 14, margin: 0 }}>
        {renderInline(t("analysis.thingToWatchP2"))}
      </p>

      <h3 style={{ fontSize: 15, margin: "24px 0 6px" }}>
        {t("analysis.responseRightTitle")}
      </h3>
      <p className="countdown-meta" style={{ marginBottom: 10 }}>
        {renderInline(t("analysis.responseRightIntro"))}
      </p>

      <h4 style={{ fontSize: 13, color: "var(--ok)", textTransform: "uppercase", letterSpacing: "0.05em", margin: "14px 0 6px" }}>
        {t("analysis.gettingRightTitle")}
      </h4>
      <ul style={{ paddingLeft: 18, margin: "0 0 14px" }}>
        {GETTING_RIGHT.map((i) => (
          <li key={i.titleKey} style={{ marginBottom: 6 }}>
            <strong>{t(i.titleKey)}.</strong>{" "}
            <span className="kv" style={{ fontSize: 13 }}>{t(i.noteKey)}</span>
          </li>
        ))}
      </ul>

      <h4 style={{ fontSize: 13, color: "var(--warn)", textTransform: "uppercase", letterSpacing: "0.05em", margin: "14px 0 6px" }}>
        {t("analysis.openQuestionsTitle")}
      </h4>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 8,
        }}
      >
        {OPEN_QUESTIONS.map((q) => (
          <div
            key={q.titleKey}
            style={{
              background: "var(--panel2)",
              border: "1px solid var(--border)",
              borderLeft: "3px solid var(--warn)",
              borderRadius: 8,
              padding: 10,
            }}
          >
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{t(q.titleKey)}</div>
            <div className="kv" style={{ fontSize: 12, lineHeight: 1.45 }}>{t(q.detailKey)}</div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: 14,
          background: "var(--panel2)",
          border: "1px solid var(--border)",
          borderRadius: 8,
          padding: 12,
        }}
      >
        <div style={{ fontSize: 13, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6 }}>
          {t("analysis.singleQuestionLabel")}
        </div>
        <div style={{ fontSize: 14, fontStyle: "italic" }}>
          {t("analysis.singleQuestion")}
        </div>
        <div className="kv" style={{ fontSize: 12, marginTop: 8 }}>
          {t("analysis.singleQuestionFooter")}
        </div>
      </div>
    </section>
  );
}
