"use client";

import dynamic from "next/dynamic";
import { fullAddress } from "../data";
import { useT } from "../i18n/context";

const ADDRESS = fullAddress();
const Q = encodeURIComponent(ADDRESS);

const LeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        height: 420,
        borderRadius: 10,
        background: "var(--panel2)",
        border: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "var(--muted)",
      }}
    >
      Loading map…
    </div>
  ),
});

export default function SiteMap() {
  const { t } = useT();
  const sheltersQ = encodeURIComponent("Oceanview High School, Huntington Beach, CA");
  return (
    <section>
      <h2>{t("map.title")}</h2>
      <div className="countdown-meta" style={{ marginBottom: 10 }}>
        {t("map.intro")}
      </div>

      <div
        style={{
          background: "rgba(125, 178, 255, 0.08)",
          border: "1px solid rgba(125, 178, 255, 0.35)",
          color: "var(--fg)",
          padding: "10px 12px",
          borderRadius: 8,
          fontSize: 13,
          lineHeight: 1.5,
          marginBottom: 10,
        }}
      >
        {t("map.contractedNotice")}{" "}
        <a
          href="https://x.com/OCFireAuthority/status/2059078026672193566"
          target="_blank"
          rel="noreferrer"
        >
          {t("map.contractedNoticeLink")}
        </a>
      </div>

      <LeafletMap />

      <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
        <a
          className="tile"
          href={`https://www.google.com/maps/dir/?api=1&destination=${sheltersQ}&travelmode=driving`}
          target="_blank"
          rel="noreferrer"
          style={{ flex: "1 1 200px" }}
        >
          <div className="lbl">{t("map.driveShelter")}</div>
          <div className="num" style={{ fontSize: 14 }}>{t("map.driveShelterDest")}</div>
        </a>
        <a
          className="tile"
          href={`https://www.google.com/maps/search/?api=1&query=${Q}`}
          target="_blank"
          rel="noreferrer"
          style={{ flex: "1 1 200px" }}
        >
          <div className="lbl">{t("map.tankFullscreen")}</div>
          <div className="num" style={{ fontSize: 14 }}>{t("map.openInMaps")}</div>
        </a>
      </div>
    </section>
  );
}
