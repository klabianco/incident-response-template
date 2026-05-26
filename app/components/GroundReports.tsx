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
};

// Posts we've vouched for after independent verification.
const PINNED = [
  {
    url: "https://x.com/alexdatig/status/2058454300628803646",
    note: "12:45 AM PT Sunday signoff (transcribed from her 2-min video): Datig says \"the tank is presently leaking,\" firefighters told her conditions were \"incredibly dangerous even for them,\" police are tightening the perimeter. ✓ VINDICATED — OCFA Interim Chief TJ McGovern confirmed in his 10:47 AM PT briefing that a recon mission found a crack in the tank potentially relieving pressure. Datig's \"presently leaking\" framing was correct. The \"too dangerous, planning to leave\" Datig observed at 11 PM was the deliberate recon team withdrawing after their mission, not pre-failure panic.",
  },
  {
    url: "https://x.com/alexdatig/status/2058429574871224422",
    note: "11:07 PM PT Saturday: Datig reports from the GKN site that ~20 firefighters in full SCBA had her gear up, then told her it was \"too dangerous\" and they \"were planning to leave.\" Personnel withdrawal from the perimeter is the standard pre-failure operational playbook. Probability stack updated in Analysis section: BLEVE up, controlled cure down. Does not mean failure has occurred — does mean OCFA may be assessing risk as high enough to pull personnel back.",
  },
  {
    url: "https://x.com/alexdatig/status/2058342892838818104",
    note: "Verified: Goodwin Co. is a real EPA-registered chemical contract manufacturer. We measured the distance to GKN (~2,086 ft / 0.4 mi SW) and confirmed via EPA TRI filings that the site stores methanol, isopropyl alcohol, ammonia, ethylene glycol, phosphoric acid, glycol ethers and others. See the Analysis section's open questions for the full picture.",
  },
];

const REPORTERS = [
  {
    handle: "alexdatig",
    name: "Alexandra Datig",
    desc: "Independent credentialed press (LASD/LAPD). Has been at the OCFA Command Post in Cypress documenting on-the-ground response staging. Identified Goodwin Co. as an adjacent chemical facility we then independently verified via EPA records.",
  },
];

function proxied(url: string): string {
  return `/api/x/media?url=${encodeURIComponent(url)}`;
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

function PinnedPostCard({ url, note }: { url: string; note: string }) {
  const [post, setPost] = useState<Post | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch(`/api/x?url=${encodeURIComponent(url)}`, {
          cache: "no-store",
        });
        const json = (await res.json()) as { post?: Post; error?: string };
        if (cancelled) return;
        if (json.post) setPost(json.post);
        else setError(json.error ?? "could not load");
      } catch (e) {
        if (!cancelled) setError(String(e));
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [url]);

  if (error || !post) {
    return (
      <div
        style={{
          background: "var(--panel2)",
          border: "1px solid var(--border)",
          borderRadius: 10,
          padding: 12,
        }}
      >
        <div className="kv" style={{ fontSize: 12 }}>
          {error ? `Couldn't load: ${error}` : "Loading…"} ·{" "}
          <a href={url} target="_blank" rel="noreferrer">Open on X →</a>
        </div>
      </div>
    );
  }

  const video = post.media.find((m) => m.type === "video" || m.type === "gif");
  const photos = post.media.filter((m) => m.type === "photo");

  return (
    <div
      style={{
        background: "var(--panel2)",
        border: "1px solid var(--border)",
        borderLeft: "3px solid var(--ok)",
        borderRadius: 10,
        padding: 12,
      }}
    >
      <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 6 }}>
        {post.authorAvatar && (
          <img
            src={post.authorAvatar}
            alt=""
            width={40}
            height={40}
            style={{ borderRadius: "50%" }}
          />
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 600 }}>
            {post.authorName}
            {post.authorVerified && <span style={{ color: "#1d9bf0", marginLeft: 4 }}>✓</span>}
          </div>
          <a
            href={`https://x.com/${post.authorHandle}`}
            target="_blank"
            rel="noreferrer"
            className="kv"
            style={{ fontSize: 12 }}
          >
            @{post.authorHandle}
          </a>
        </div>
        <a
          href={post.url}
          target="_blank"
          rel="noreferrer"
          className="kv"
          style={{ fontSize: 12 }}
          onClick={() => track("ground_post_open", { post_id: post.id })}
        >
          {relativeTime(post.createdAt)}
        </a>
      </div>
      <div style={{ fontSize: 14, lineHeight: 1.45, whiteSpace: "pre-wrap" }}>
        {post.text}
      </div>
      {video && (
        <video
          controls
          playsInline
          preload="metadata"
          poster={video.thumbnail ? proxied(video.thumbnail) : undefined}
          style={{ width: "100%", marginTop: 8, borderRadius: 8, background: "#000" }}
          src={proxied(video.url)}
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
        {note}
      </div>
    </div>
  );
}

export default function GroundReports() {
  return (
    <section id="ground-reports">
      <h2>Ground reporting</h2>
      <div className="countdown-meta" style={{ marginBottom: 10 }}>
        Independent reporters surfacing facts the major networks missed. Posts
        below are pinned after we independently verified the claim. Open the
        author's handle for their full feed — we don't endorse every post.
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 10 }}>
        {PINNED.slice(0, 1).map((p) => (
          <PinnedPostCard key={p.url} url={p.url} note={p.note} />
        ))}
      </div>

      {PINNED.length > 1 && (
        <details style={{ marginBottom: 14 }}>
          <summary
            style={{
              cursor: "pointer",
              color: "var(--accent)",
              fontSize: 13,
              padding: "4px 0",
            }}
          >
            Earlier pinned reports ({PINNED.length - 1})
          </summary>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 10 }}>
            {PINNED.slice(1).map((p) => (
              <PinnedPostCard key={p.url} url={p.url} note={p.note} />
            ))}
          </div>
        </details>
      )}

      <div
        className="kv"
        style={{
          fontSize: 12,
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          marginBottom: 6,
        }}
      >
        Reporters worth following on X
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {REPORTERS.map((r) => (
          <a
            key={r.handle}
            href={`https://x.com/${r.handle}`}
            target="_blank"
            rel="noreferrer"
            onClick={() => track("reporter_follow", { handle: r.handle })}
            style={{
              background: "var(--panel2)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: 10,
              textDecoration: "none",
              color: "var(--fg)",
              display: "block",
            }}
          >
            <div style={{ fontWeight: 600, fontSize: 14 }}>
              {r.name}{" "}
              <span className="kv" style={{ fontWeight: 400, fontSize: 12 }}>
                @{r.handle}
              </span>
            </div>
            <div className="kv" style={{ fontSize: 12, marginTop: 4, lineHeight: 1.45 }}>
              {r.desc}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
