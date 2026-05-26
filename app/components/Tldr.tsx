"use client";

import { useT } from "../i18n/context";

export default function Tldr() {
  const { t } = useT();

  return (
    <section
      style={{
        background: "rgba(255, 176, 32, 0.08)",
        border: "1px solid rgba(255, 176, 32, 0.45)",
        borderRadius: 10,
        padding: "14px 16px",
        marginBottom: 16,
      }}
      aria-label="Status summary"
    >
      <div
        style={{
          fontSize: 11,
          fontWeight: 700,
          color: "var(--warn)",
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          marginBottom: 6,
        }}
      >
        {t("tldr.label")} · {t("tldr.timestamp")}
      </div>
      <div style={{ fontSize: 15, lineHeight: 1.5 }}>
        {t("tldr.body")}
      </div>
    </section>
  );
}
