"use client";

import { useState } from "react";
import { track } from "../lib/track";

type Status = "idle" | "sending" | "sent" | "error";

export default function ReportForm() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim().length < 10) {
      setError("Tell me a bit more — at least 10 characters.");
      return;
    }
    setStatus("sending");
    setError(null);
    track("report_submit");
    try {
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, name, contact, website }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus("error");
        setError(json?.error ?? "Something went wrong. Try again?");
        return;
      }
      setStatus("sent");
      setMessage("");
      setName("");
      setContact("");
    } catch (err) {
      setStatus("error");
      setError(String(err));
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "var(--panel2)",
    border: "1px solid var(--border)",
    color: "var(--fg)",
    borderRadius: 6,
    padding: "8px 10px",
    font: "inherit",
    fontSize: 14,
  };

  if (!open) {
    return (
      <section id="report">
        <button
          onClick={() => {
            setOpen(true);
            track("report_open");
          }}
          style={{
            width: "100%",
            background: "var(--panel)",
            border: "1px dashed var(--border)",
            color: "var(--fg)",
            borderRadius: 10,
            padding: 14,
            fontSize: 14,
            cursor: "pointer",
            textAlign: "left",
          }}
        >
          <strong>📝 Spot something wrong? Tell me.</strong>
          <div className="kv" style={{ fontSize: 12, marginTop: 4 }}>
            Wrong phone number, closed shelter, stale info, broken link — send a
            note and I'll fix it.
          </div>
        </button>
      </section>
    );
  }

  return (
    <section id="report">
      <div
        style={{
          background: "var(--panel)",
          border: "1px solid var(--border)",
          borderRadius: 10,
          padding: 14,
        }}
      >
        {status === "sent" ? (
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: "var(--ok)", marginBottom: 4 }}>
              ✓ Thanks — got it.
            </div>
            <div className="kv" style={{ fontSize: 13 }}>
              I'll review and update the page if it's a real issue.
            </div>
            <button
              onClick={() => {
                setStatus("idle");
                setOpen(false);
              }}
              style={{
                marginTop: 10,
                background: "var(--panel2)",
                border: "1px solid var(--border)",
                color: "var(--fg)",
                borderRadius: 6,
                padding: "6px 12px",
                fontSize: 13,
                cursor: "pointer",
              }}
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <div style={{ fontWeight: 600, marginBottom: 8 }}>
              Report a correction
            </div>

            <label style={{ display: "block", marginBottom: 8 }}>
              <span className="kv" style={{ fontSize: 12 }}>What's wrong? (required)</span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="e.g. 'Cypress Recreation Center is actually still open. Source: their Facebook post 2 hours ago.'"
                rows={4}
                style={{ ...inputStyle, resize: "vertical", marginTop: 4 }}
                maxLength={2000}
              />
            </label>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 8 }}>
              <label>
                <span className="kv" style={{ fontSize: 12 }}>Your name (optional)</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  style={{ ...inputStyle, marginTop: 4 }}
                  maxLength={100}
                />
              </label>
              <label>
                <span className="kv" style={{ fontSize: 12 }}>Contact (optional)</span>
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="email or phone, if you want a reply"
                  style={{ ...inputStyle, marginTop: 4 }}
                  maxLength={200}
                />
              </label>
            </div>

            {/* honeypot — invisible to humans, attractive to bots */}
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              style={{
                position: "absolute",
                left: "-9999px",
                width: 1,
                height: 1,
                opacity: 0,
              }}
              aria-hidden="true"
            />

            {error && (
              <div className="error" style={{ marginBottom: 8 }}>{error}</div>
            )}

            <div style={{ display: "flex", gap: 8 }}>
              <button
                type="submit"
                disabled={status === "sending"}
                style={{
                  background: "var(--accent)",
                  color: "#0f1115",
                  border: "none",
                  borderRadius: 6,
                  padding: "8px 16px",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontSize: 14,
                }}
              >
                {status === "sending" ? "Sending…" : "Send"}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                style={{
                  background: "var(--panel2)",
                  border: "1px solid var(--border)",
                  color: "var(--fg)",
                  borderRadius: 6,
                  padding: "8px 16px",
                  fontSize: 14,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
