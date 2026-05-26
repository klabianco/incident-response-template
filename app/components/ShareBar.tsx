"use client";

import { useEffect, useState } from "react";
import { SITE } from "../data";
import { track } from "../lib/track";

const SHARE_TITLE = SITE.shareTitle;
const SHARE_TEXT = SITE.shareText;
const CANONICAL_URL = `${SITE.url}/`;

function shareUrl(): string {
  if (typeof window !== "undefined") {
    if (window.location.hostname.endsWith("vercel.app")) return CANONICAL_URL;
    return window.location.origin + "/";
  }
  return CANONICAL_URL;
}

export default function ShareBar() {
  const [supportsNative, setSupportsNative] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSupportsNative(typeof navigator !== "undefined" && !!navigator.share);
  }, []);

  const url = shareUrl();

  const native = async () => {
    track("share_click", { method: "native" });
    try {
      await navigator.share({ title: SHARE_TITLE, text: SHARE_TEXT, url });
    } catch {}
  };

  const copy = async () => {
    track("share_click", { method: "copy" });
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  const onShare = (method: string) => () => track("share_click", { method });

  const sms = `sms:?&body=${encodeURIComponent(`${SHARE_TEXT} ${url}`)}`;
  const wa = `https://wa.me/?text=${encodeURIComponent(`${SHARE_TEXT} ${url}`)}`;
  const fb = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  const email = `mailto:?subject=${encodeURIComponent(SHARE_TITLE)}&body=${encodeURIComponent(`${SHARE_TEXT}\n\n${url}`)}`;
  const x = `https://twitter.com/intent/tweet?text=${encodeURIComponent(SHARE_TEXT)}&url=${encodeURIComponent(url)}`;

  const btn: React.CSSProperties = {
    background: "var(--panel2)",
    color: "var(--fg)",
    border: "1px solid var(--border)",
    borderRadius: 999,
    padding: "8px 14px",
    fontSize: 14,
    textDecoration: "none",
    fontWeight: 500,
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    minHeight: 36,
    WebkitTapHighlightColor: "transparent",
  };

  return (
    <div
      style={{
        display: "flex",
        gap: 6,
        marginBottom: 14,
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      <span className="kv" style={{ fontSize: 12, marginRight: 4 }}>
        Share this page:
      </span>
      {supportsNative && (
        <button
          onClick={native}
          style={{ ...btn, background: "var(--accent)", color: "#0f1115", fontWeight: 600 }}
        >
          ↗ Share…
        </button>
      )}
      <button onClick={copy} style={btn} title="Copy link">
        {copied ? "✓ Copied" : "🔗 Copy link"}
      </button>
      <a href={sms} style={btn} onClick={onShare("sms")}>💬 Text</a>
      <a href={wa} target="_blank" rel="noreferrer" style={btn} onClick={onShare("whatsapp")}>WhatsApp</a>
      <a href={fb} target="_blank" rel="noreferrer" style={btn} onClick={onShare("facebook")}>Facebook</a>
      <a href={email} style={btn} onClick={onShare("email")}>✉ Email</a>
      <a href={x} target="_blank" rel="noreferrer" style={btn} onClick={onShare("x")}>𝕏</a>
    </div>
  );
}
