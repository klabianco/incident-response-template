"use client";

import { useEffect, useState } from "react";
import { track } from "../lib/track";

type Media = { type: "photo" | "video" | "gif"; url: string; thumbnail?: string };
type Post = {
  id: string;
  text: string;
  createdAt: string;
  url: string;
  authorName: string;
  authorHandle: string;
  authorAvatar?: string;
  authorVerified?: boolean;
  media: Media[];
  transcript?: string;
};

type FeedItem = Post & {
  source: "ocfa" | "reporter";
  pinnedNote?: string;
};

const PINNED_REPORTERS: { url: string; note: string }[] = [
  {
    url: "https://x.com/alexdatig/status/2058780783742234819",
    note: "10:22 PM PT — Datig's second on-camera interview with OCFA PIO Brian Yau, framing tonight's mission as RECON not resolution. Yau: \"They want to test and evaluate... come up with more information so that we can move on to the next operational period.\" Said the tank is \"still volatile\" and warned that the approach itself could trigger BLEVE: \"will what we do to the tank cause more of a problem and cause it to explode.\" Called it \"a very high risk game plan.\" This contradicts McGovern's earlier framing that tonight would \"confirm BLEVE threat is eliminated.\" Two OCFA voices, two materially different descriptions.",
  },
  {
    url: "https://x.com/alexdatig/status/2058772251923923106",
    note: "✓ PRIMARY SOURCE — Datig's on-camera interview with OCFA PIO Brian Yau (Sunday evening). Yau explicitly used \"cracks\" (plural) multiple times: \"They found that there were cracks in the tank that are new... the cracks on the tank. They're obviously new cracks.\" He also said \"there's still a high risk of it failing catastrophically\" and confirmed on camera that \"both BLEVE and spill risks are still on the table at this time.\" Plus: tank at least 100°F, gauge maxed, \"anything beyond that is just a guess.\" This interview validates Datig's earlier reporting and is meaningfully more alarming than OCFA's later Twitter correction.",
  },
  {
    url: "https://x.com/alexdatig/status/2058748294835417169",
    note: "8:13 PM PT Sunday at the GKN site: Datig reported fire officials told her the tank had \"several cracks.\" OCFA's Twitter account later (9:35 PM) said \"one known crack\" + weather-stripping peeling. ✓ DATIG'S SOURCING VALIDATED by her recorded on-camera interview with OCFA PIO Brian Yau, who used \"cracks\" plural multiple times. The OCFA messaging contains internal inconsistency — both statements are now on file. We initially walked back BLEVE odds on the Twitter correction; after seeing the PIO interview, we re-revised them to ~17–22%.",
  },
  {
    url: "https://x.com/alexdatig/status/2058454300628803646",
    note: "12:45 AM PT Sunday signoff (transcribed from her 2-min video): Datig says \"the tank is presently leaking,\" firefighters told her conditions were \"incredibly dangerous even for them,\" police are tightening the perimeter. ✓ VINDICATED — OCFA Interim Chief TJ McGovern confirmed in his 10:47 AM PT briefing that a recon mission found a crack in the tank potentially relieving pressure. Datig's \"presently leaking\" framing was correct.",
  },
  {
    url: "https://x.com/alexdatig/status/2058429574871224422",
    note: "11:07 PM PT Saturday: Datig reports from the GKN site that ~20 firefighters in full SCBA had her gear up, then told her it was \"too dangerous\" and they \"were planning to leave.\" The team was conducting a planned overnight recon mission — confirmed by McGovern's 10:47 AM Sunday briefing.",
  },
  {
    url: "https://x.com/alexdatig/status/2058342892838818104",
    note: "Verified: Goodwin Co. is a real EPA-registered chemical contract manufacturer ~2,086 ft / 0.4 mi SW of GKN. EPA TRI filings confirm storage of methanol, isopropyl alcohol, ammonia, ethylene glycol, phosphoric acid, glycol ethers and others.",
  },
];

function proxied(url: string): string {
  return url;
}

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const s = Math.floor(diff / 1000);
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

function hasVideo(item: FeedItem): boolean {
  return item.media.some((m) => m.type === "video" || m.type === "gif");
}

/**
 * Visible window extends from the newest item through (and including) the first
 * item that has a video. If no video exists in the feed, only the newest is
 * visible. Everything after that is collapsed.
 */
function splitVisibleAndRest(items: FeedItem[]): { visible: FeedItem[]; rest: FeedItem[] } {
  if (items.length === 0) return { visible: [], rest: [] };
  const sortedByTime = [...items].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  let cutoff = 1;
  for (let i = 0; i < sortedByTime.length; i++) {
    if (hasVideo(sortedByTime[i])) {
      cutoff = i + 1;
      break;
    }
  }
  return {
    visible: sortedByTime.slice(0, cutoff),
    rest: sortedByTime.slice(cutoff),
  };
}

function FeedCard({ item, hero }: { item: FeedItem; hero: boolean }) {
  const video = item.media.find((m) => m.type === "video" || m.type === "gif");
  const photos = item.media.filter((m) => m.type === "photo");
  const isOcfa = item.source === "ocfa";

  return (
    <div
      style={{
        background: "var(--panel2)",
        border: "1px solid var(--border)",
        borderLeft: `3px solid ${isOcfa ? "var(--accent)" : "var(--ok)"}`,
        borderRadius: 10,
        padding: hero ? 14 : 10,
      }}
    >
      <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 6, flexWrap: "wrap" }}>
        {item.authorAvatar && (
          <img
            src={item.authorAvatar}
            alt=""
            width={hero ? 40 : 32}
            height={hero ? 40 : 32}
            style={{ borderRadius: "50%" }}
          />
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 600, fontSize: hero ? 15 : 13 }}>
            {item.authorName}
            {item.authorVerified && <span style={{ color: "#1d9bf0", marginLeft: 4 }}>✓</span>}
          </div>
          <a
            href={`https://x.com/${item.authorHandle}`}
            target="_blank"
            rel="noreferrer"
            className="kv"
            style={{ fontSize: 12 }}
          >
            @{item.authorHandle}
          </a>
        </div>
        <span
          style={{
            background: isOcfa ? "rgba(125, 178, 255, 0.15)" : "rgba(74, 222, 128, 0.15)",
            color: isOcfa ? "#7db2ff" : "var(--ok)",
            fontSize: 10,
            fontWeight: 700,
            padding: "2px 6px",
            borderRadius: 4,
            whiteSpace: "nowrap",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          {isOcfa ? "OCFA Official" : "Independent"}
        </span>
        <a
          href={item.url}
          target="_blank"
          rel="noreferrer"
          className="kv"
          style={{ fontSize: 12, whiteSpace: "nowrap" }}
          onClick={() => track("live_update_open", { source: item.source, post_id: item.id })}
        >
          {relativeTime(item.createdAt)}
        </a>
      </div>
      <div style={{ fontSize: hero ? 15 : 13, lineHeight: 1.45, whiteSpace: "pre-wrap" }}>
        {item.text}
      </div>
      {video && (
        <iframe
          src={`https://platform.twitter.com/embed/Tweet.html?id=${item.id}&theme=dark&dnt=true&hideCard=false&hideThread=true`}
          style={{
            width: "100%",
            height: hero ? 720 : 600,
            border: "none",
            marginTop: 8,
            borderRadius: 8,
            colorScheme: "normal",
          }}
          loading="lazy"
          allow="autoplay; picture-in-picture; encrypted-media"
          title={`Embedded post by @${item.authorHandle}`}
        />
      )}
      {photos.map((ph) => (
        <img
          key={ph.url}
          src={proxied(ph.url)}
          alt=""
          style={{ width: "100%", marginTop: 8, borderRadius: 8 }}
        />
      ))}
      {item.transcript && (
        <details style={{ marginTop: 8 }} open={hero}>
          <summary
            style={{
              cursor: "pointer",
              color: "var(--accent)",
              fontSize: 13,
              padding: "4px 0",
            }}
            onClick={() =>
              track("transcript_open", { post_id: item.id, source: item.source })
            }
          >
            📝 Transcript
          </summary>
          <div
            style={{
              fontSize: 13,
              lineHeight: 1.55,
              whiteSpace: "pre-wrap",
              marginTop: 6,
              padding: 10,
              background: "var(--panel)",
              border: "1px solid var(--border)",
              borderRadius: 6,
              color: "var(--fg)",
            }}
          >
            {item.transcript}
          </div>
          <div className="kv" style={{ fontSize: 11, marginTop: 4 }}>
            Auto-generated by Whisper. May contain minor errors.
          </div>
        </details>
      )}
      {item.pinnedNote && (
        <div
          style={{
            marginTop: 10,
            padding: 10,
            background: "rgba(74, 222, 128, 0.08)",
            border: "1px solid rgba(74, 222, 128, 0.25)",
            borderRadius: 8,
            fontSize: 12,
            lineHeight: 1.5,
          }}
        >
          <strong style={{ color: "var(--ok)" }}>✓ Independently verified.</strong>{" "}
          {item.pinnedNote}
        </div>
      )}
    </div>
  );
}

export default function LiveUpdates() {
  const [items, setItems] = useState<FeedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [, setTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const tlRes = await fetch("/snapshot/timeline.json");
        const tlJson = (await tlRes.json()) as { posts?: Post[] };
        const ocfaItems: FeedItem[] = (tlJson.posts ?? []).map((p) => ({
          ...p,
          source: "ocfa" as const,
        }));

        if (!cancelled) {
          setItems(ocfaItems);
          setLoading(false);
        }
      } catch {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  // Tick every 30s so "X ago" stays fresh
  useEffect(() => {
    const id = setInterval(() => setTick((n) => n + 1), 30_000);
    return () => clearInterval(id);
  }, []);

  if (loading && items.length === 0) {
    return (
      <section id="live-updates">
        <h2>📣 Live updates</h2>
        <div className="kv" style={{ fontSize: 13 }}>Loading…</div>
      </section>
    );
  }

  const { visible, rest } = splitVisibleAndRest(items);

  return (
    <section id="live-updates">
      <h2>📣 Live updates</h2>

      {visible.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 10 }}>
          {visible.map((it, i) => (
            <FeedCard key={it.id} item={it} hero={i === 0} />
          ))}
        </div>
      )}

      {rest.length > 0 && (
        <details>
          <summary
            style={{
              cursor: "pointer",
              color: "var(--accent)",
              fontSize: 13,
              padding: "6px 0",
            }}
          >
            More updates ({rest.length})
          </summary>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
            {rest.map((it) => (
              <FeedCard key={it.id} item={it} hero={false} />
            ))}
          </div>
        </details>
      )}
    </section>
  );
}
