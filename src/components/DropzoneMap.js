"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import { DROPZONES, TUNNELS } from "@/data/dropzones";

const km = (a, b, c, d) => {
  const r = Math.PI / 180;
  const x = Math.sin(((c - a) * r) / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(((d - b) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(x));
};
const loc = (d) => (d.t.endsWith(d.c) ? d.t : `${d.t}, ${d.c}`);
const money = (n) => "$" + n.toLocaleString("en-US");
const tag = (u) => {
  try {
    const x = new URL(u);
    x.searchParams.set("utm_source", "skillhac.com");
    x.searchParams.set("utm_medium", "referral");
    x.searchParams.set("utm_campaign", "map");
    return x.toString();
  } catch { return u; }
};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function dzHtml(d) {
  const price = d.p
    ? `<b>Learn (AFF course): about ${money(d.p)}</b>${d.pn ? ` <i>(${esc(d.pn)})</i>` : ""}`
    : "<b>Price on request</b>, ask the dropzone";
  return `<div class="fmap-pop"><h4>${esc(d.n)}</h4><p>${esc(loc(d))}</p>
  <p>${price}</p>
  ${d.pb ? `<p class="fmap-small">As published: ${esc(d.pb)}</p>` : ""}
  <p class="fmap-small">Tandem: ${d.tw ? "mentioned on their site" : "check their site"}${d.m ? ` · Open: ${esc(d.m)}` : ""}</p>
  ${d.tn ? `<p class="fmap-small">Nearest tunnel: ${esc(d.tn)}${d.tk ? `, about ${esc(d.tk)} km` : ""}</p>` : ""}
  <p class="fmap-small">${d.x ? "Details from their own website, Dec 2026. Price: see their site." : d.v ? "Price checked on the official site" : "Price from our research, Nov 2026. Not rechecked, please confirm."}</p>
  ${d.u ? `<a class="fmap-link" href="${esc(tag(d.u))}" target="_blank" rel="noopener">Visit their site</a>` : ""}
  <button type="button" class="fmap-enq" data-enq="dz:${DROPZONES.indexOf(d)}">Send an enquiry about this one</button></div>`;
}
function tHtml(t) {
  return `<div class="fmap-pop"><h4>${esc(t.n)}</h4><p>${esc(t.c)}</p>
  <p><b>${t.p ? `About ${money(t.p)} an hour` : "Price: see their site"}</b></p>
  <p class="fmap-small">${t.p ? "From Syam's own plan, Dec 2026. Confirm with the tunnel." : t.x ? "Listed from their own website, Dec 2026." : "No price in our data yet."}</p>
  <a class="fmap-link" href="${esc(tag(t.u))}" target="_blank" rel="noopener">Visit their site</a>
  <button type="button" class="fmap-enq" data-enq="tn:${TUNNELS.indexOf(t)}">Send an enquiry about this one</button></div>`;
}

const BROWSE = [...new Set([...DROPZONES, ...TUNNELS].map((x) => (x.c === "United States" ? "USA" : x.c)))]
  .filter((c) => c !== "Russia" && c !== "Belarus").sort()
  .map((c) => [c, c.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")]);

export default function DropzoneMap() {
  const el = useRef(null);
  const map = useRef(null);
  const L = useRef(null);
  const layer = useRef(null);
  const geo = useRef({ c: null, s: null, lc: null, ls: null, bc: null, bs: null, loadingS: false });
  const [mode, setMode] = useState("learn");
  const [place, setPlace] = useState("");
  const [me, setMe] = useState(null);
  const [msg, setMsg] = useState("");
  const [ready, setReady] = useState(false);
  const [hint, setHint] = useState(false);
  const [where, setWhere] = useState("");
  const [show, setShow] = useState("both");

  const dz = useMemo(() => DROPZONES.filter((d) => (mode === "tandem" ? d.tw : mode === "learn" ? d.lr : true)), [mode]);
  const near = useMemo(() => {
    if (!me) return null;
    const f = (a) => a.map((x) => ({ ...x, d: km(me[0], me[1], x.la, x.lo) })).sort((a, b) => a.d - b.d);
    return { t: f(TUNNELS).slice(0, 3), z: f(dz).slice(0, 6) };
  }, [me, dz]);

  useEffect(() => {
    let dead = false;
    import("leaflet").then((m) => {
      if (dead || map.current) return;
      L.current = m.default || m;
      const l = L.current;
      const touch = typeof window !== "undefined" && ("ontouchstart" in window || navigator.maxTouchPoints > 0);
      map.current = l.map(el.current, { worldCopyJump: true, minZoom: 2, zoomSnap: 0.5, zoomDelta: 0.5, wheelPxPerZoomLevel: 90, scrollWheelZoom: false, touchZoom: true, doubleClickZoom: true, zoomControl: true, dragging: !touch, tap: false }).setView([25, 20], 2);
      if (touch) {
        const box = el.current;
        box.addEventListener("touchstart", (e) => { if (e.touches.length === 1) { setHint(true); clearTimeout(window.__fmh); window.__fmh = setTimeout(() => setHint(false), 1600); } else setHint(false); }, { passive: true });
      }
      l.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        minZoom: 5,
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',
      }).addTo(map.current);
      map.current.on("click focus", () => map.current.scrollWheelZoom.enable());
      map.current.on("mouseout blur", () => map.current.scrollWheelZoom.disable());
      layer.current = l.layerGroup().addTo(map.current);
      const paintLabels = () => {
        const z = Math.floor(map.current.getZoom());
        const g = geo.current;
        const mk = (list, group, max, minz, maxz) => {
          group.clearLayers();
          if (z < minz || z > maxz) return;
          list.filter((f) => f.properties.r < max).forEach((f) => {
            const [x, y] = f.properties.p;
            l.marker([y, x], { interactive: false, keyboard: false, zIndexOffset: -1000, icon: l.divIcon({ className: "fmap-lbl", html: `<span>${esc(f.properties.n)}</span>`, iconSize: [0, 0] }) }).addTo(group);
          });
        };
        if (g.c) mk(g.c.features, g.lc, z <= 2 ? 14 : z === 3 ? 45 : z === 4 ? 90 : 300, 2, 4);
        if (g.s) mk(g.s.features, g.ls, z === 4 ? 40 : z === 5 ? 120 : 400, 4, 7);
        if (g.bc) g.bc.setStyle(z >= 5 ? { fill: false } : { fill: true, fillColor: "#FFD313", fillOpacity: 1 });
        if (g.s) { if (z >= 4 && !map.current.hasLayer(g.bs)) g.bs.addTo(map.current); if (z < 4 && map.current.hasLayer(g.bs)) map.current.removeLayer(g.bs); }
      };
      geo.current.lc = l.layerGroup().addTo(map.current);
      geo.current.ls = l.layerGroup().addTo(map.current);
      fetch("/data/countries.json").then((r) => r.json()).then((d) => {
        if (dead || !map.current) return;
        geo.current.c = d;
        geo.current.bc = l.geoJSON(d, { interactive: false, style: { color: "#000", weight: 1.2, fill: true, fillColor: "#FFD313", fillOpacity: 1 } }).addTo(map.current);
        paintLabels();
      }).catch(() => {});
      map.current.on("zoomend", () => {
        const g = geo.current;
        if (Math.floor(map.current.getZoom()) >= 4 && !g.s && !g.loadingS) {
          g.loadingS = true;
          fetch("/data/states.json").then((r) => r.json()).then((d) => {
            if (dead || !map.current) return;
            g.s = d;
            g.bs = l.geoJSON(d, { interactive: false, style: { color: "#000", weight: 0.8, dashArray: "4 3", fill: false } });
            paintLabels();
          }).catch(() => {});
        } else paintLabels();
      });
      setReady(true);
    });
    return () => { dead = true; if (map.current) { map.current.remove(); map.current = null; } };
  }, []);

  useEffect(() => {
    const h = (e) => {
      const b = e.target.closest && e.target.closest("[data-enq]");
      if (!b) return;
      window.dispatchEvent(new CustomEvent("skh-enquire", { detail: b.getAttribute("data-enq") }));
      const f = document.getElementById("book");
      if (f) f.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    document.addEventListener("click", h);
    return () => document.removeEventListener("click", h);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const l = L.current;
    layer.current.clearLayers();
    if (show !== "tn") dz.forEach((d) => {
      l.marker([d.la, d.lo], { icon: l.divIcon({ className: "", html: '<span class="fmap-pin fmap-pin-dz"></span>', iconSize: [20, 20] }), title: d.n })
        .bindPopup(dzHtml(d), { maxWidth: 260 }).addTo(layer.current);
    });
    if (show !== "dz") TUNNELS.forEach((t) => {
      l.marker([t.la, t.lo], { icon: l.divIcon({ className: "", html: '<span class="fmap-pin fmap-pin-tn"></span>', iconSize: [20, 20] }), title: t.n })
        .bindPopup(tHtml(t), { maxWidth: 260 }).addTo(layer.current);
    });
  }, [ready, dz, show]);

  useEffect(() => {
    if (!ready || !me || !near) return;
    const l = L.current;
    const pts = [me, ...near.t.slice(0, 1).map((x) => [x.la, x.lo]), ...near.z.slice(0, 3).map((x) => [x.la, x.lo])];
    map.current.fitBounds(l.latLngBounds(pts).pad(0.3), { maxZoom: 9 });
    l.circleMarker(me, { radius: 8, color: "#000", fillColor: "#fff", fillOpacity: 1, weight: 3 }).addTo(layer.current);
  }, [me, ready, near]);

  const search = async (e) => {
    e.preventDefault();
    const q = place.trim();
    if (!q) return;
    setMsg("Looking…");
    const tryNom = async () => {
      const r = await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&accept-language=en&q=" + encodeURIComponent(q));
      const j = await r.json();
      return j.length ? { c: [parseFloat(j[0].lat), parseFloat(j[0].lon)], n: j[0].display_name } : null;
    };
    const tryPho = async () => {
      const r = await fetch("https://photon.komoot.io/api/?limit=1&lang=en&q=" + encodeURIComponent(q));
      const j = await r.json();
      const f = j.features && j.features[0];
      return f ? { c: [f.geometry.coordinates[1], f.geometry.coordinates[0]], n: [f.properties.name, f.properties.state, f.properties.country].filter(Boolean).join(", ") } : null;
    };
    let hit = null, failed = false;
    try { hit = await tryNom(); } catch { failed = true; }
    if (!hit) { try { hit = await tryPho(); failed = false; } catch { failed = true; } }
    if (hit) { setMe(hit.c); setWhere(hit.n.split(",").slice(0, 3).join(",")); setMsg(""); }
    else setMsg(failed ? "Place search is not available now. You can still tap the pins." : "I could not find that place. Try a city and country.");
  };
  const locate = () => {
    if (!navigator.geolocation) { setMsg("Your browser cannot share a location."); return; }
    setMsg("Asking your browser…");
    navigator.geolocation.getCurrentPosition(
      (p) => { setMe([p.coords.latitude, p.coords.longitude]); setWhere("your location"); setMsg(""); },
      () => setMsg("Location was not shared. Type a place instead."),
      { timeout: 10000 }
    );
  };
  const open = (x, z) => {
    if (!map.current) return;
    map.current.setView([x.la, x.lo], 10);
    L.current.popup({ maxWidth: 260 }).setLatLng([x.la, x.lo]).setContent(z ? dzHtml(x) : tHtml(x)).openOn(map.current);
    el.current.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section className="fmap" id="map" aria-label="Find a wind tunnel and a dropzone">
      <div className="container fmap-wrap">
        <h2 className="fmap-title">Find your wind tunnel and dropzone</h2>
        <p className="fmap-sub">Pick what you want, then type where you are. Tap a pin for details. Zoom with the + and - buttons. On a phone you can also pinch with two fingers. On a laptop, click the map once, then scroll.</p>
        <div className="fmap-modes" role="group" aria-label="What do you want to do">
          <button type="button" className={mode === "learn" ? "on" : ""} aria-pressed={mode === "learn"} onClick={() => { setMode("learn"); setShow("both"); }}>Learn to skydive</button>
          <button type="button" className={mode === "tandem" ? "on" : ""} aria-pressed={mode === "tandem"} onClick={() => { setMode("tandem"); setShow("both"); }}>Tandem</button>
          <button type="button" className={mode === "tunnel" ? "on" : ""} aria-pressed={mode === "tunnel"} onClick={() => { setMode("tunnel"); setShow("tn"); }}>Wind tunnel</button>
        </div>
        <form className="fmap-form" onSubmit={search}>
          <input value={place} onChange={(e) => setPlace(e.target.value)} placeholder="Your city and country" aria-label="Your city and country" />
          <button type="submit">Show nearest</button>
          <button type="button" className="fmap-loc" onClick={locate}>Use my location</button>
        </form>
        {msg && <p className="fmap-msg" role="status">{msg}</p>}
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
          <filter id="fmap-duo" colorInterpolationFilters="sRGB">
            <feColorMatrix in="SourceGraphic" type="matrix" values="0.299 0.587 0.114 0 -0.6  0.299 0.587 0.114 0 -0.6  0.299 0.587 0.114 0 -0.6  0 0 0 1 0" result="l" />
            <feComponentTransfer in="l" result="la"><feFuncR type="linear" slope="9" intercept="0" /><feFuncG type="linear" slope="9" intercept="0" /><feFuncB type="linear" slope="9" intercept="0" /></feComponentTransfer>
            <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 -1 0 0.1  1 0 -1 0 0.1  1 0 -1 0 0.1  0 0 0 1 0" result="d" />
            <feComponentTransfer in="d" result="da"><feFuncR type="linear" slope="9" intercept="0" /><feFuncG type="linear" slope="9" intercept="0" /><feFuncB type="linear" slope="9" intercept="0" /></feComponentTransfer>
            <feComposite in="la" in2="da" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="w" />
            <feColorMatrix in="w" type="matrix" values="1 0 0 0 0  0.827 0 0 0 0  0.075 0 0 0 0  0 0 0 0 1" />
          </filter>
        </svg>
        <div className="fmap-mapbox"><div className="fmap-map" ref={el}></div>{hint && <div className="fmap-hint">Use two fingers to move and zoom the map</div>}</div>
        <div className="fmap-key" role="group" aria-label="Show on the map">
          <button type="button" className={show === "dz" ? "on" : ""} aria-pressed={show === "dz"} onClick={() => setShow(show === "dz" ? "both" : "dz")}><span className="fmap-pin fmap-pin-dz"></span> Dropzone</button>
          <button type="button" className={show === "tn" ? "on" : ""} aria-pressed={show === "tn"} onClick={() => setShow(show === "tn" ? "both" : "tn")}><span className="fmap-pin fmap-pin-tn"></span> Wind tunnel</button>
          <span className="fmap-keyhint">{show === "both" ? "Tap one to show only that kind. Tap it again to show both." : "Tap it again to show both."}</span>
        </div>

        {near && (
          <div className="fmap-results">
            <p className="fmap-where">Nearest to {where}, across borders. Distances are in a straight line.</p>
            {show !== "dz" && <div>
              <h3>Nearest wind tunnels</h3>
              {near.t[0].d > 1500 && <p className="fmap-small">No tunnel in our list is close to you. These are the nearest, in other countries or far away.</p>}
              <ul>{near.t.map((t) => (
                <li key={t.n}><button type="button" onClick={() => open(t, false)}><b>{t.n}</b><span>{t.c}, about {Math.round(t.d).toLocaleString("en-US")} km · {t.p ? `about ${money(t.p)} an hour` : "price: see their site"}</span></button></li>
              ))}</ul>
            </div>}
            {show !== "tn" && <div>
              <h3>{mode === "tandem" ? "Nearest dropzones with tandem" : "Nearest dropzones to learn"}</h3>
              <ul>{near.z.map((d) => (
                <li key={d.n}><button type="button" onClick={() => open(d, true)}><b>{d.n}</b><span>{loc(d)}, about {Math.round(d.d).toLocaleString("en-US")} km · {mode === "tandem" ? "tandem price: see their site" : d.p ? `learn from about ${money(d.p)}` : d.x ? "price: see their site" : "price on request"}</span></button></li>
              ))}</ul>
            </div>}
          </div>
        )}
        <p className="fmap-note">
          {DROPZONES.length} dropzones and {TUNNELS.length} wind tunnels so far, most in the USA and Europe, more being added. Pins are placed by town, so they are approximate. Prices are in dollars, taken from our own research in November 2026 and not rechecked on each dropzone&apos;s site, except where marked. Other currencies are converted at the November 2026 rate. Please confirm every price and date with the dropzone. Learn to skydive shows only dropzones whose own site mentions student training (such as AFF or static line). Tandem shows only where the dropzone&apos;s site mentions it. Some dropzones were found through OpenStreetMap and confirmed on their own websites. Map data from OpenStreetMap contributors.
        </p>
        <p className="fmap-note">
          Browse by country:{" "}
          {BROWSE.map(([c, sl], i) => (
            <span key={sl}>{i ? ", " : ""}<a href={`/skydive/${sl}/`}>{c}</a></span>
          ))}
        </p>
      </div>
    </section>
  );
}
