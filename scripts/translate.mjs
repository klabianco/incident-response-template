#!/usr/bin/env node
/**
 * Translates app/i18n/strings.ts into Vietnamese and Spanish using OpenAI.
 * Preserves existing translations; only translates new/changed keys.
 *
 * Usage: SYNC_SECRET unused; reads OpenAI key from ~/.config/meltdown/openai_key.
 */

import { readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import process from "node:process";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const I18N_DIR = path.join(ROOT, "app", "i18n");
const OPENAI_KEY_PATH = path.join(os.homedir(), ".config", "meltdown", "openai_key");

const KEY = (await readFile(OPENAI_KEY_PATH, "utf8")).trim();

// Load English source by importing the .ts file via a small JS wrapper.
// Simpler: parse it directly with a regex hack, since the file is structured.
const tsSource = await readFile(path.join(I18N_DIR, "strings.ts"), "utf8");
const objectMatch = tsSource.match(/export const STRINGS = (\{[\s\S]*?\n\});/);
if (!objectMatch) throw new Error("Could not parse STRINGS object from strings.ts");

// Convert TS object literal to JSON: replace key: with "key": and handle template strings.
// Simpler: use eval on the matched object (we control the source).
const STRINGS = new Function(`"use strict"; return ${objectMatch[1]};`)();

function flatten(obj, prefix = "") {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      Object.assign(out, flatten(v, key));
    } else {
      out[key] = v;
    }
  }
  return out;
}

function unflatten(flat) {
  const out = {};
  for (const [path, value] of Object.entries(flat)) {
    const keys = path.split(".");
    let cur = out;
    for (let i = 0; i < keys.length - 1; i++) {
      if (!cur[keys[i]]) cur[keys[i]] = {};
      cur = cur[keys[i]];
    }
    cur[keys[keys.length - 1]] = value;
  }
  return out;
}

async function loadExisting(locale) {
  try {
    const raw = await readFile(path.join(I18N_DIR, `${locale}.json`), "utf8");
    return flatten(JSON.parse(raw));
  } catch {
    return {};
  }
}

async function translateBatch(entries, targetName) {
  // entries: [[key, englishText], ...]
  const payload = Object.fromEntries(entries);
  const sys = `You are translating UI strings for an emergency-information webpage about a chemical tank incident in Garden Grove, California. Translate values from English to ${targetName}. Keep these rules absolutely:

1. Preserve interpolation placeholders like {phone}, {n}, {url} EXACTLY as written, do not translate or move them.
2. Preserve emoji exactly.
3. Keep tone urgent but calm. Match the original brevity.
4. For phone numbers, addresses, agency names like "OCFA" / "OC Sheriff" — keep them in English/numerals as they appear.
5. Output ONLY a JSON object with the same keys and translated values. No commentary, no markdown fence.`;

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: sys },
        { role: "user", content: JSON.stringify(payload, null, 2) },
      ],
      temperature: 0.2,
    }),
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`OpenAI ${res.status}: ${body.slice(0, 500)}`);
  }
  const json = await res.json();
  const text = json.choices?.[0]?.message?.content ?? "{}";
  return JSON.parse(text);
}

async function translateLocale(locale, targetName) {
  console.log(`\n=== ${locale} (${targetName}) ===`);
  const enFlat = flatten(STRINGS);
  const existing = await loadExisting(locale);
  const newKeys = Object.keys(enFlat).filter((k) => !(k in existing));
  if (newKeys.length === 0) {
    console.log(`No new keys to translate.`);
    return existing;
  }
  console.log(`${newKeys.length} keys to translate.`);
  const entries = newKeys.map((k) => [k, enFlat[k]]);
  const translated = await translateBatch(entries, targetName);
  const merged = { ...existing, ...translated };
  // Ensure every English key has a value (fall back to English if missing)
  for (const k of Object.keys(enFlat)) {
    if (!(k in merged)) merged[k] = enFlat[k];
  }
  await writeFile(
    path.join(I18N_DIR, `${locale}.json`),
    JSON.stringify(unflatten(merged), null, 2) + "\n"
  );
  console.log(`Wrote ${locale}.json`);
  return merged;
}

await writeFile(
  path.join(I18N_DIR, "en.json"),
  JSON.stringify(STRINGS, null, 2) + "\n"
);
console.log("Wrote en.json (passthrough)");

await translateLocale("vi", "Vietnamese");
await translateLocale("es", "Spanish");

console.log("\n✓ Done");
