"use client";

import { useEffect, useState } from "react";

import {
  CRACK_DISCOVERY_ISO,
  POST_CRACK_RATE_F_PER_HR,
  PRE_CRACK_RATE_F_PER_HR,
  STATED_RATE_F_PER_HR,
  TEMPERATURE_READINGS,
} from "../data";
import { useT } from "../i18n/context";
import { track } from "../lib/track";

const READINGS = TEMPERATURE_READINGS;
const FRI = READINGS[0];
const SAT = READINGS[1];
const LATEST = READINGS[READINGS.length - 1];

const SAT_MS = new Date(SAT.iso).getTime();
const CRACK_MS = new Date(CRACK_DISCOVERY_ISO).getTime();

type Threshold = {
  f: number;
  labelKey: string;
  meaningKey: string;
};

const THRESHOLDS: Threshold[] = [
  { f: 104, labelKey: "countdown.threshold104Label", meaningKey: "countdown.threshold104Meaning" },
  { f: 140, labelKey: "countdown.threshold140Label", meaningKey: "countdown.threshold140Meaning" },
  { f: 212, labelKey: "countdown.threshold212Label", meaningKey: "countdown.threshold212Meaning" },
];

const READING_LABEL_KEYS = ["countdown.fri", "countdown.sat", "countdown.sun", "countdown.mon"];

function formatRemaining(ms: number): string {
  if (ms <= 0) return "PASSED";
  const totalSec = Math.floor(ms / 1000);
  const d = Math.floor(totalSec / 86400);
  const h = Math.floor((totalSec % 86400) / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (d > 0) return `${d}d ${h}h ${m}m ${s}s`;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  return `${m}m ${s}s`;
}

function formatElapsed(ms: number): string {
  if (ms < 0) return "0s";
  const totalSec = Math.floor(ms / 1000);
  const d = Math.floor(totalSec / 86400);
  const h = Math.floor((totalSec % 86400) / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (d > 0) return `${d}d ${h}h ${m}m ${s}s`;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  return `${m}m ${s}s`;
}

/**
 * Best-guess current temperature using a piecewise model:
 * - Sat 8 AM (90°F) onward at the Fri→Sat rate (0.54°F/hr) until crack discovery
 * - From crack discovery onward at the post-crack rate (0.3°F/hr)
 *
 * The Sunday 100°F reading is a lower bound (gauge maxed) — we don't anchor on it
 * directly, but we sanity-check that the model produces a number ≥ 100°F.
 */
function bestGuessTempF(nowMs: number): number {
  if (nowMs <= SAT_MS) return SAT.f;
  if (nowMs <= CRACK_MS) {
    const hrs = (nowMs - SAT_MS) / 3_600_000;
    return SAT.f + hrs * PRE_CRACK_RATE_F_PER_HR;
  }
  const preHrs = (CRACK_MS - SAT_MS) / 3_600_000;
  const tempAtCrack = SAT.f + preHrs * PRE_CRACK_RATE_F_PER_HR;
  const postHrs = (nowMs - CRACK_MS) / 3_600_000;
  return tempAtCrack + postHrs * POST_CRACK_RATE_F_PER_HR;
}

function timeToThresholdMs(thresholdF: number, nowMs: number): number {
  const currentF = bestGuessTempF(nowMs);
  if (currentF >= thresholdF) return 0;
  const hrsToTarget = (thresholdF - currentF) / POST_CRACK_RATE_F_PER_HR;
  return hrsToTarget * 3_600_000;
}

function formatPT(ms: number, localeForDate: string): string {
  return new Date(ms).toLocaleString(localeForDate, {
    timeZone: "America/Los_Angeles",
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function Countdown() {
  const { t, locale } = useT();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const localeForDate = locale === "vi" ? "vi-VN" : locale === "es" ? "es-MX" : "en-US";

  // Best-guess current temp (modeled) — only used in the details collapse for transparency
  const currentF = bestGuessTempF(now);

  return (
    <section
      className="countdown-card"
      style={{
        background: "rgba(74, 222, 128, 0.08)",
        border: "1px solid rgba(74, 222, 128, 0.45)",
        borderRadius: 10,
        padding: 16,
      }}
    >
      {/* TLDR portion */}
      <div>
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: "var(--ok)",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            marginBottom: 6,
          }}
        >
          {t("tldr.label")} · {t("tldr.timestamp")}
        </div>
        <div style={{ fontSize: 15, lineHeight: 1.5 }}>{t("tldr.body")}</div>
      </div>

      <details
        style={{
          marginTop: 14,
          paddingTop: 12,
          borderTop: "1px solid rgba(74, 222, 128, 0.3)",
          fontSize: 13,
        }}
      >
        <summary style={{ cursor: "pointer", color: "var(--accent)", marginBottom: 6 }}>
          {t("countdown.howCalculated")}
        </summary>

        <div
          style={{
            background: "rgba(255, 176, 32, 0.10)",
            border: "1px solid rgba(255, 176, 32, 0.40)",
            color: "#ffd58a",
            padding: "10px 12px",
            borderRadius: 6,
            fontSize: 12,
            lineHeight: 1.55,
            margin: "10px 0",
          }}
        >
          {t("countdown.modelExplanation", {
            preRate: PRE_CRACK_RATE_F_PER_HR.toFixed(2),
            postRate: POST_CRACK_RATE_F_PER_HR.toFixed(2),
          })}
        </div>

        <div style={{ fontWeight: 600, margin: "10px 0 6px" }}>
          {t("countdown.readingsHeading")}
        </div>
        {READINGS.map((r, i) => {
          const date = new Date(r.iso).toLocaleString(localeForDate, {
            timeZone: "America/Los_Angeles",
            weekday: "short",
            hour: "numeric",
            minute: "2-digit",
          });
          const labelKey = READING_LABEL_KEYS[i] ?? "";
          return (
            <div className="row" key={r.iso} style={{ paddingLeft: 6 }}>
              <span className="kv">{date} — {labelKey ? t(labelKey) : r.label}</span>
              <span>{r.f}°F / {Math.round(((r.f - 32) * 5) / 9)}°C</span>
            </div>
          );
        })}

        <div className="row" style={{ paddingLeft: 6, marginTop: 6 }}>
          <span className="kv">
            {t("countdown.preCrackRate", { rate: PRE_CRACK_RATE_F_PER_HR.toFixed(2) })}
          </span>
          <span className="kv">
            {t("countdown.postCrackRate", { rate: POST_CRACK_RATE_F_PER_HR.toFixed(2) })}
          </span>
        </div>

        <div className="row" style={{ marginTop: 10 }}>
          <span className="kv">{t("countdown.bestGuessLabel")}</span>
          <span style={{ color: "var(--warn)", fontWeight: 600 }}>
            {currentF.toFixed(1)}°F / {(((currentF - 32) * 5) / 9).toFixed(1)}°C
          </span>
        </div>

        <div className="countdown-meta" style={{ marginTop: 10 }}>
          <strong>{t("countdown.notLiveThermometer")}</strong>{" "}
          {t("countdown.explanation")}
        </div>

        <div className="countdown-meta" style={{ marginTop: 8 }}>
          <strong>{t("countdown.statedRateLabel")}:</strong>{" "}
          {t("countdown.statedRateNote", { rate: STATED_RATE_F_PER_HR })}
        </div>
      </details>
    </section>
  );
}
