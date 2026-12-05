// Chooses which encode of the two hero videos to load so the whole page can finish in about 30 s.
// Budget per tier = page code (about 1 MB) + both videos. Needed speed includes a safety margin.
//   1080 (original files): 46.9 MB, needs about 18 Mbps   (browsers report at most 10, so 10 means "fast")
//   720:  10.9 MB, needs about 4.2 Mbps
//   480:   4.6 MB, needs about 1.8 Mbps
//   240:   0.5 MB, needs about 0.35 Mbps (tiny clip, 15 fps)
//   none: poster picture only, about 1.1 MB, needs about 0.42 Mbps
// The original 1080p files are always used on fast links. If a tier is still not playing after a few
// seconds (browsers that hide connection info), the page steps down one tier.
export const TIERS = ["1080", "720", "480", "240", "none"];

export function estimateMbps() {
  try {
    const c = navigator.connection;
    if (!c) return null;
    if (c.saveData) return 0.3;
    const et = c.effectiveType || "";
    let dl = typeof c.downlink === "number" && c.downlink > 0 ? c.downlink : null;
    const cap = et === "slow-2g" ? 0.05 : et === "2g" ? 0.25 : et === "3g" ? 1.6 : null;
    if (cap !== null) dl = dl === null ? cap : Math.min(dl, cap);
    return dl;
  } catch {
    return null;
  }
}

export function startTier() {
  const mbps = estimateMbps();
  let small = false;
  try { small = Math.min(window.innerWidth, window.innerHeight * 1.8) <= 820; } catch {}
  if (mbps === null) return small ? "720" : "1080";
  if (mbps >= 9.5) return small ? "720" : "1080";
  if (mbps >= 4.2) return "720";
  if (mbps >= 1.8) return "480";
  if (mbps >= 0.35) return "240";
  return "none";
}

export function slowLink() {
  const mbps = estimateMbps();
  return mbps !== null && mbps < 9.5;
}

export function videoSrc(base, tier) {
  return tier === "1080" ? `${base}.mp4` : `${base}-${tier}.mp4`;
}

// Starts a video at the chosen tier and steps down if it is not playing in time.
export function attachAdaptive(video, base) {
  let i = TIERS.indexOf(startTier());
  let timer;
  const apply = () => {
    clearTimeout(timer);
    const t = TIERS[i];
    if (t === "none") { video.removeAttribute("src"); video.load(); return; }
    video.src = videoSrc(base, t);
    video.play().catch(() => {});
    if (i < TIERS.length - 2) { // never steps down into "none"
      timer = setTimeout(() => {
        if (video.readyState < 3 && i < TIERS.length - 2) { i += 1; apply(); }
      }, i === 0 ? 9000 : 12000);
    }
  };
  apply();
  return () => clearTimeout(timer);
}
