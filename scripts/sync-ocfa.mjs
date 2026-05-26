#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { existsSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";

const HANDLE = "OCFireAuthority";
const LIMIT = 8;
const SYNC_URL = process.env.SYNC_URL ?? "https://gardengrove.vercel.app/api/x/sync";
const SYNC_SECRET = process.env.SYNC_SECRET;
const TRANSCRIPT_DIR = path.join(os.homedir(), ".config", "meltdown", "transcripts");
const OPENAI_KEY_PATH = path.join(os.homedir(), ".config", "meltdown", "openai_key");

if (!SYNC_SECRET) {
  console.error("ERROR: set SYNC_SECRET env var.");
  process.exit(1);
}

let OPENAI_KEY = null;
try {
  OPENAI_KEY = (await readFile(OPENAI_KEY_PATH, "utf8")).trim();
} catch {
  console.warn("[warn] no OpenAI key — videos will not be transcribed.");
}

const BROWSER_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_7_0) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15",
  Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9",
};

function toMedia(t) {
  if (!t?.media?.all) return [];
  return t.media.all
    .map((m) => {
      if (m.type === "video" || m.type === "gif")
        return { type: m.type, url: m.url, thumbnail: m.thumbnail_url };
      if (m.type === "photo") return { type: "photo", url: m.url };
      return null;
    })
    .filter(Boolean);
}

async function scrapeIds(handle) {
  const headerArgs = Object.entries(BROWSER_HEADERS).flatMap(([k, v]) => ["-H", `${k}: ${v}`]);
  const result = spawnSync(
    "curl",
    [
      "-sL",
      "--compressed",
      "-m",
      "20",
      "-w",
      "\\n__HTTP_CODE__%{http_code}",
      ...headerArgs,
      `https://twstalker.com/${handle}`,
    ],
    { encoding: "utf8", maxBuffer: 32 * 1024 * 1024 }
  );
  if (result.status !== 0) {
    throw new Error(`curl exit ${result.status}: ${result.stderr?.slice(0, 200)}`);
  }
  const out = result.stdout ?? "";
  const codeMatch = out.match(/__HTTP_CODE__(\d+)$/);
  const code = codeMatch ? Number(codeMatch[1]) : 0;
  if (code !== 200) throw new Error(`twstalker ${code}`);
  const html = out.replace(/__HTTP_CODE__\d+$/, "");
  const re = new RegExp(`/${handle}/status/(\\d+)`, "g");
  const ids = [];
  const seen = new Set();
  let m;
  while ((m = re.exec(html))) {
    if (!seen.has(m[1])) {
      seen.add(m[1]);
      ids.push(m[1]);
    }
    if (ids.length >= LIMIT) break;
  }
  return ids;
}

async function hydrate(handle, id) {
  const res = await fetch(`https://api.fxtwitter.com/${handle}/status/${id}`);
  if (!res.ok) return null;
  const j = await res.json();
  const t = j?.tweet;
  if (!t) return null;
  return {
    id: t.id,
    text: t.text,
    createdAt: new Date(t.created_timestamp * 1000).toISOString(),
    url: t.url,
    authorName: t.author?.name ?? handle,
    authorHandle: t.author?.screen_name ?? handle,
    authorAvatar: t.author?.avatar_url,
    authorVerified: t.author?.verification?.verified,
    media: toMedia(t),
  };
}

async function getCachedTranscript(postId) {
  const p = path.join(TRANSCRIPT_DIR, `${postId}.txt`);
  try {
    await access(p);
    return await readFile(p, "utf8");
  } catch {
    return null;
  }
}

async function writeCachedTranscript(postId, text) {
  await mkdir(TRANSCRIPT_DIR, { recursive: true });
  await writeFile(path.join(TRANSCRIPT_DIR, `${postId}.txt`), text, "utf8");
}

function downloadVideo(url, outPath) {
  const result = spawnSync(
    "curl",
    [
      "-sL",
      "-m",
      "60",
      "-H",
      `User-Agent: ${BROWSER_HEADERS["User-Agent"]}`,
      "-H",
      "Referer: https://x.com/",
      "-H",
      "Origin: https://x.com",
      "-o",
      outPath,
      url,
    ],
    { encoding: "utf8" }
  );
  return result.status === 0 && existsSync(outPath);
}

function extractAudio(videoPath, audioPath) {
  const result = spawnSync(
    "ffmpeg",
    [
      "-i", videoPath,
      "-vn",        // no video
      "-ac", "1",   // mono
      "-ar", "16000", // 16kHz (plenty for speech)
      "-b:a", "32k",  // 32kbps (Whisper does fine with this)
      "-f", "mp3",
      "-y",
      "-loglevel", "error",
      audioPath,
    ],
    { encoding: "utf8" }
  );
  return result.status === 0 && existsSync(audioPath);
}

async function transcribeWithWhisper(filePath, contentType = "audio/mpeg") {
  const buf = await readFile(filePath);
  const blob = new Blob([buf], { type: contentType });
  const fd = new FormData();
  fd.append("file", blob, path.basename(filePath));
  fd.append("model", "whisper-1");
  fd.append("response_format", "text");
  const res = await fetch("https://api.openai.com/v1/audio/transcriptions", {
    method: "POST",
    headers: { Authorization: `Bearer ${OPENAI_KEY}` },
    body: fd,
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`whisper ${res.status}: ${body.slice(0, 300)}`);
  }
  return (await res.text()).trim();
}

async function maybeTranscribe(post) {
  if (!OPENAI_KEY) return null;
  const video = post.media?.find((m) => m.type === "video");
  if (!video) return null;

  const cached = await getCachedTranscript(post.id);
  if (cached) return cached;

  const videoFile = path.join(os.tmpdir(), `ocfa-${post.id}.mp4`);
  const audioFile = path.join(os.tmpdir(), `ocfa-${post.id}.mp3`);
  console.log(`  [transcribe] ${post.id}: downloading…`);
  const ok = downloadVideo(video.url, videoFile);
  if (!ok) {
    console.warn(`  [transcribe] ${post.id}: download failed`);
    return null;
  }
  console.log(`  [transcribe] ${post.id}: extracting audio…`);
  const audioOk = extractAudio(videoFile, audioFile);
  if (!audioOk) {
    console.warn(`  [transcribe] ${post.id}: ffmpeg failed`);
    return null;
  }
  console.log(`  [transcribe] ${post.id}: calling Whisper…`);
  try {
    const text = await transcribeWithWhisper(audioFile, "audio/mpeg");
    await writeCachedTranscript(post.id, text);
    console.log(`  [transcribe] ${post.id}: ✓ ${text.length} chars cached`);
    return text;
  } catch (err) {
    console.warn(`  [transcribe] ${post.id}: ${err.message}`);
    return null;
  }
}

async function main() {
  const start = Date.now();
  const ids = await scrapeIds(HANDLE);
  if (ids.length === 0) {
    console.log(`[${new Date().toISOString()}] no ids scraped`);
    return;
  }
  const posts = (await Promise.all(ids.map((id) => hydrate(HANDLE, id)))).filter(Boolean);
  posts.sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  // Sequentially transcribe video posts (avoid hammering Whisper)
  let newTranscripts = 0;
  for (const post of posts) {
    if (post.media?.some((m) => m.type === "video")) {
      const t = await maybeTranscribe(post);
      if (t) {
        post.transcript = t;
        // Only count "new" if it wasn't already cached at the start
        const existed = await getCachedTranscript(post.id);
        if (!existed || existed === t) post.transcript = t;
        newTranscripts++;
      }
    }
  }

  const res = await fetch(SYNC_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${SYNC_SECRET}`,
    },
    body: JSON.stringify({ handle: HANDLE, posts }),
  });
  const out = await res.json().catch(() => ({}));
  console.log(
    `[${new Date().toISOString()}] scraped=${ids.length} hydrated=${posts.length} transcripts=${newTranscripts} push=${res.status} ${JSON.stringify(out)} elapsed=${Date.now() - start}ms`
  );
}

main().catch((e) => {
  console.error(`[${new Date().toISOString()}] ERROR`, e);
  process.exit(1);
});
