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

// Highest tier this screen should end up on.
function topTier() {
  let small = false;
  try { small = Math.min(window.innerWidth, window.innerHeight * 1.8) <= 820; } catch {}
  return small ? "720" : "1080";
}

// What the current video actually achieved, from the browser's own resource timing. More honest
// than navigator.connection, which under-reports on many phones and makes the ladder climb every rung.
function measuredMbps(video) {
  try {
    const src = video.currentSrc || video.src;
    if (!src) return null;
    const e = performance.getEntriesByName(src).find((x) => x.transferSize > 0 && x.duration > 0);
    if (!e) return null;
    const mbps = (e.transferSize * 8) / (e.duration / 1000) / 1e6;
    return Number.isFinite(mbps) && mbps > 0 ? mbps : null;
  } catch { return null; }
}

// Quiet background upgrade: once the page is loaded and the video plays, fetch the next better encode in a
// hidden element. When it is fully buffered, swap it in at the same position (same paused state).
function upgrader(video, base, getTier, setTier) {
  let dead = false, probe = null, timer;
  const stop = () => { dead = true; clearTimeout(timer); if (probe) { probe.removeAttribute("src"); probe.load(); probe = null; } };
  const next = () => {
    if (dead) return;
    try { if (navigator.connection && navigator.connection.saveData) return stop(); } catch {}
    const cur = TIERS.indexOf(getTier());
    const top = TIERS.indexOf(topTier());
    if (cur <= top || cur < 0 || TIERS[cur] === "none") return stop();
    // 31 Dec: jump straight to the best encode this screen is allowed when the link can carry it,
    // instead of downloading every rung on the way up. A slow link keeps stepping one rung at a time.
    const NEED = { "1080": 18, "720": 4.2, "480": 1.8, "240": 0.35 };
    const speed = measuredMbps(video) ?? estimateMbps();
    const target = (speed !== null && speed >= (NEED[TIERS[top]] || 0)) ? TIERS[top] : TIERS[cur - 1];
    if (document.hidden || video.readyState < 3) { timer = setTimeout(next, 4000); return; }
    const ctl = new AbortController();
    probe = { removeAttribute() { ctl.abort(); }, load() {} };
    fetch(videoSrc(base, target), { signal: ctl.signal })
      .then((r) => { if (!r.ok) throw new Error("bad"); return r.blob(); })
      .then((blob) => {
        if (dead) return;
        const url = URL.createObjectURL(blob);
        const old = video.src;
        const wasPaused = video.paused, t = video.currentTime;
        // Hold the current frame as the poster so the swap never shows a blank.
        const oldPoster = video.getAttribute("poster");
        try {
          const c = document.createElement("canvas");
          c.width = video.videoWidth; c.height = video.videoHeight;
          c.getContext("2d").drawImage(video, 0, 0);
          video.poster = c.toDataURL("image/jpeg", 0.8);
        } catch {}
        const restore = () => {
          video.removeEventListener("playing", restore);
          video.removeEventListener("seeked", restore);
          setTimeout(() => { if (oldPoster) video.setAttribute("poster", oldPoster); else video.removeAttribute("poster"); }, 300);
        };
        video.addEventListener("seeked", restore);
        const onMeta = () => {
          video.removeEventListener("loadedmetadata", onMeta);
          try { video.currentTime = t; } catch {}
          if (!wasPaused) video.play().catch(() => {});
          if (old.startsWith("blob:")) setTimeout(() => URL.revokeObjectURL(old), 3000);
        };
        video.addEventListener("loadedmetadata", onMeta);
        video.src = url;
        setTier(target);
        probe = null;
        timer = setTimeout(next, 2500);
      })
      .catch(() => stop());
  };
  const start = () => { timer = setTimeout(next, 3000); };
  if (document.readyState === "complete") start(); else window.addEventListener("load", start, { once: true });
  return stop;
}

// Starts a video at the chosen tier, steps down if it is not playing in time, then upgrades quietly.
export function attachAdaptive(video, base) {
  let i = TIERS.indexOf(startTier());
  let timer, stopUp = () => {};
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
  if (TIERS[i] !== "none") stopUp = upgrader(video, base, () => TIERS[i], (t) => { i = TIERS.indexOf(t); clearTimeout(timer); });

  return () => { clearTimeout(timer); stopUp(); };
}
