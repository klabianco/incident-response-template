"use client";

import { useT } from "../i18n/context";
import type { Locale } from "../i18n/strings";
import { track } from "../lib/track";

const OPTIONS: { code: Locale; label: string; flag: string }[] = [
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "es", label: "Español", flag: "🇲🇽" },
  { code: "vi", label: "Tiếng Việt", flag: "🇻🇳" },
];

export default function LanguageSwitcher() {
  const { locale, setLocale } = useT();

  return (
    <div
      role="group"
      aria-label="Language"
      style={{ display: "inline-flex", gap: 4 }}
    >
      {OPTIONS.map((o) => {
        const active = o.code === locale;
        return (
          <button
            key={o.code}
            onClick={() => {
              setLocale(o.code);
              track("language_change", { locale: o.code });
            }}
            style={{
              background: active ? "var(--accent)" : "var(--panel2)",
              color: active ? "#0f1115" : "var(--fg)",
              border: "1px solid var(--border)",
              borderRadius: 999,
              padding: "6px 10px",
              fontSize: 13,
              fontWeight: active ? 600 : 500,
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
            aria-pressed={active}
            title={o.label}
          >
            {o.flag} {o.label}
          </button>
        );
      })}
    </div>
  );
}
