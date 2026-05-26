"use client";

import { useState } from "react";
import { useT } from "../i18n/context";
import { track } from "../lib/track";

// Currently-live, embeddable LA broadcasters. These mirror each station's
// TV broadcast — they cut to Garden Grove coverage as news lands but show
// regular programming in between. Pick the one that's currently on-story.
const STREAMS = [
  { id: "s3iVFJoxrYc", label: "ABC7 LA" },
  { id: "8u8pQ_uLGjo", label: "FOX 11 LA" },
];

const EXTERNAL_LINKS = [
  {
    label: "ABC News Live (national, 24/7) — open in new tab",
    url: "https://www.youtube.com/watch?v=iipR5yUp36o",
  },
  {
    label: "NBC News NOW (national, 24/7) — open in new tab",
    url: "https://www.youtube.com/watch?v=hHpdHz5i3z4",
  },
  {
    label: "ABC7 KABC website player — open in new tab",
    url: "https://abc7.com/watch/live/",
  },
  {
    label: "Search YouTube for other live streams",
    url: "https://www.youtube.com/results?search_query=garden+grove+chemical+tank+live&sp=EgJAAQ%253D%253D",
  },
];

export default function LiveVideo() {
  const { t } = useT();
  const [activeIdx, setActiveIdx] = useState(0);
  const active = STREAMS[activeIdx];

  return (
    <section>
      <h2>{t("liveVideo.title")}</h2>
      <div className="countdown-meta" style={{ marginBottom: 10 }}>
        Live LA broadcast — cuts to Garden Grove as news lands. Between
        updates, may show regular programming. Tap a station below to switch.
      </div>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
        {STREAMS.map((s, i) => (
          <button
            key={s.id}
            onClick={() => {
              setActiveIdx(i);
              track("live_station_switch", { station: s.label });
            }}
            style={{
              background: i === activeIdx ? "var(--accent)" : "var(--panel2)",
              color: i === activeIdx ? "#0f1115" : "var(--fg)",
              border: "1px solid var(--border)",
              borderRadius: 999,
              padding: "6px 12px",
              fontSize: 13,
              fontWeight: i === activeIdx ? 600 : 500,
              cursor: "pointer",
            }}
            aria-pressed={i === activeIdx}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div
        style={{
          position: "relative",
          paddingBottom: "56.25%",
          height: 0,
          borderRadius: 10,
          overflow: "hidden",
          border: "1px solid var(--border)",
          background: "#000",
        }}
      >
        <iframe
          key={active.id}
          title={active.label}
          src={`https://www.youtube-nocookie.com/embed/${active.id}?autoplay=1&mute=1&playsinline=1&rel=0`}
          allow="autoplay; encrypted-media; picture-in-picture; web-share; fullscreen"
          allowFullScreen
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            border: 0,
          }}
        />
      </div>

      <div style={{ marginTop: 12 }}>
        <div
          className="kv"
          style={{ fontSize: 12, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}
        >
          {t("liveVideo.otherCoverageLabel")}
        </div>
        {EXTERNAL_LINKS.map((s) => (
          <a
            key={s.url}
            href={s.url}
            target="_blank"
            rel="noreferrer"
            onClick={() => track("video_external_open", { label: s.label })}
            style={{
              display: "block",
              padding: "8px 0",
              borderBottom: "1px solid var(--border)",
              fontSize: 14,
            }}
          >
            {s.label} →
          </a>
        ))}
      </div>
    </section>
  );
}
