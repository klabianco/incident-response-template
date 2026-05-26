"use client";

import { useEffect, useState } from "react";
import { track } from "../lib/track";

type FeedItem = {
  source: string;
  title: string;
  link: string;
  publishedAt: string;
};

type FeedResponse = {
  fetchedAt: string;
  items: FeedItem[];
  error?: string;
};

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

export default function LiveFeed() {
  const [data, setData] = useState<FeedResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch("/snapshot/feed.json");
        const json = (await res.json()) as FeedResponse;
        if (!cancelled) setData(json);
      } catch {
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section>
      <h2>
        News articles
        <span className="refresh-indicator">
          {loading ? "loading…" : data ? `updated ${relativeTime(data.fetchedAt)}` : ""}
        </span>
      </h2>
      {data?.error && <div className="error">Feed error: {data.error}</div>}
      {data?.items.length === 0 && !loading && (
        <div className="error">No items returned.</div>
      )}
      {data?.items.map((item, i) => (
        <div className="feed-item" key={`${item.link}-${i}`}>
          <div className="src">{item.source}</div>
          <div className="title">
            <a
              href={item.link}
              target="_blank"
              rel="noreferrer"
              onClick={() => track("news_article_open", { source: item.source })}
            >
              {item.title}
            </a>
          </div>
          <div className="when">{relativeTime(item.publishedAt)}</div>
        </div>
      ))}
    </section>
  );
}
