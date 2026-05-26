"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "../i18n/context";
import type { Locale } from "../i18n/strings";
import { track } from "../lib/track";

const OPTIONS: { code: Locale; label: string; flag: string }[] = [
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "es", label: "Español", flag: "🇲🇽" },
  { code: "vi", label: "Tiếng Việt", flag: "🇻🇳" },
];

export default function LanguageMenu() {
  const { locale, setLocale } = useT();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = OPTIONS.find((o) => o.code === locale) ?? OPTIONS[0];

  return (
    <div ref={ref} style={{ position: "relative", display: "inline-block" }}>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Choose language"
        aria-haspopup="menu"
        aria-expanded={open}
        title="Language / Idioma / Ngôn ngữ"
        style={{
          background: "var(--panel2)",
          border: "1px solid var(--border)",
          borderRadius: 999,
          padding: "6px 10px",
          fontSize: 14,
          cursor: "pointer",
          color: "var(--fg)",
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          whiteSpace: "nowrap",
          minHeight: 32,
        }}
      >
        <span aria-hidden="true">🌐</span>
        <span style={{ fontSize: 13 }}>{current.flag}</span>
      </button>

      {open && (
        <div
          role="menu"
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            right: 0,
            background: "var(--panel)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            padding: 4,
            display: "flex",
            flexDirection: "column",
            gap: 2,
            minWidth: 160,
            zIndex: 200,
            boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
          }}
        >
          {OPTIONS.map((o) => {
            const active = o.code === locale;
            return (
              <button
                key={o.code}
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  setLocale(o.code);
                  track("language_change", { locale: o.code });
                  setOpen(false);
                }}
                style={{
                  background: active ? "var(--accent)" : "transparent",
                  color: active ? "#0f1115" : "var(--fg)",
                  border: "none",
                  borderRadius: 6,
                  padding: "8px 10px",
                  fontSize: 14,
                  textAlign: "left",
                  cursor: "pointer",
                  fontWeight: active ? 600 : 500,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span aria-hidden="true">{o.flag}</span>
                <span>{o.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
