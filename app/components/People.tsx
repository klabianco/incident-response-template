"use client";

import { PEOPLE, type Person, type PersonCategory } from "../data";
import { track } from "../lib/track";

const CATEGORY_ORDER: { key: PersonCategory; label: string }[] = [
  { key: "command", label: "Incident command" },
  { key: "health", label: "Health & environment" },
  { key: "law", label: "Law enforcement & local government" },
  { key: "state_federal", label: "State & federal" },
  { key: "press", label: "Independent press" },
];

function PersonCard({ p }: { p: Person }) {
  return (
    <div
      style={{
        background: "var(--panel2)",
        border: "1px solid var(--border)",
        borderRadius: 8,
        padding: 12,
      }}
    >
      <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>
        {p.name}
      </div>
      <div className="kv" style={{ fontSize: 12 }}>
        {p.title}
      </div>
      <div className="kv" style={{ fontSize: 12, marginBottom: 6 }}>
        {p.agency}
      </div>
      <div style={{ fontSize: 13, lineHeight: 1.5 }}>{p.contribution}</div>
      {p.link && (
        <a
          href={p.link}
          target="_blank"
          rel="noreferrer"
          onClick={() => track("person_link_open", { name: p.name })}
          style={{
            display: "inline-block",
            marginTop: 8,
            fontSize: 12,
            background: "var(--panel)",
            border: "1px solid var(--border)",
            borderRadius: 999,
            padding: "3px 10px",
            textDecoration: "none",
            color: "var(--fg)",
          }}
        >
          {p.linkLabel ?? p.link} →
        </a>
      )}
    </div>
  );
}

export default function People() {
  return (
    <section id="people">
      <h2>People involved</h2>
      <div className="countdown-meta" style={{ marginBottom: 14 }}>
        Named individuals quoted or referenced across the analysis and
        transcripts on this page. Helpful when you're reading a quote and want
        to know who said it. We include independent press only when they've
        contributed original reporting we've verified.
      </div>

      {CATEGORY_ORDER.map(({ key, label }) => {
        const people = PEOPLE.filter((p) => p.category === key);
        if (people.length === 0) return null;
        return (
          <div key={key} style={{ marginBottom: 16 }}>
            <h3
              style={{
                fontSize: 13,
                color: "var(--muted)",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                margin: "6px 0 8px",
              }}
            >
              {label}
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: 10,
              }}
            >
              {people.map((p) => (
                <PersonCard key={p.name} p={p} />
              ))}
            </div>
          </div>
        );
      })}
    </section>
  );
}
