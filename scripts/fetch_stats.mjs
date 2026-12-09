// Refresh the live-checkable numbers in public/stats.json before a build.
//
// YouTube: the subscriber count is read from the public channel page and written
// into stats.json with the date it was read. If the fetch or the parse fails the
// committed value is left alone, so the site keeps the last number anyone
// actually checked. The social strip hides any count whose read date is more
// than a week old, so a stale number is never shown as if it were current.
//
// Everything else in stats.json is read by hand (see the note field there) and
// is not touched by this script.

import fs from "node:fs";
import path from "node:path";

const FILE = path.join(process.cwd(), "public", "stats.json");
const CHANNEL_URL = process.env.STATS_YOUTUBE_URL || "https://www.youtube.com/@skillhac";
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36";

// Today's date in Syam's timezone (IST), as YYYY-MM-DD.
const today = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Calcutta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

function parseCount(text) {
  const m = String(text).match(/([\d.,]+)\s*([KM]?)\s*subscriber/i);
  if (!m) return null;
  const base = Number(m[1].replace(/,/g, ""));
  if (!Number.isFinite(base)) return null;
  const unit = m[2].toUpperCase();
  const n = unit === "M" ? Math.round(base * 1e6) : unit === "K" ? Math.round(base * 1e3) : Math.round(base);
  return n > 0 ? n : null;
}

async function youtubeSubscribers() {
  const res = await fetch(CHANNEL_URL, {
    headers: { "user-agent": UA, "accept-language": "en-US,en;q=0.9" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();
  const patterns = [
    /"subscriberCountText":\{[^}]*?"simpleText":"([^"]+)"/i,
    /"subscriberCountText":\{"accessibility":\{[^}]*?"accessibilityData":\{"label":"([^"]+)"/i,
    /([\d.,]+\s*[KM]?\s*subscribers?)/i,
  ];
  for (const re of patterns) {
    const m = html.match(re);
    if (m) {
      const n = parseCount(m[1]);
      if (n) return n;
    }
  }
  throw new Error("subscriber count not found on the channel page");
}

const stats = JSON.parse(fs.readFileSync(FILE, "utf8"));
const before = JSON.stringify(stats);

try {
  const n = await youtubeSubscribers();
  stats.youtube = n;
  stats.youtube_read = today();
  stats.updated = new Date().toISOString().slice(0, 16) + "Z";
  console.log(`stats.json: youtube subscribers = ${n} (read ${stats.youtube_read})`);
} catch (err) {
  const last = stats.youtube_read ? ` last read ${stats.youtube_read}` : " no read date recorded";
  console.warn(`stats.json: YouTube fetch failed (${err.message}); keeping ${stats.youtube ?? "nothing"}${last}`);
}

if (JSON.stringify(stats) !== before) {
  fs.writeFileSync(FILE, JSON.stringify(stats));
}
